import * as React from "react";
import { CURRENT_MONTH, CURRENT_USER_ID, INITIAL_DUES, isDuesCurrent, INITIAL_MEMBERS, OFFSITE_COUNTS, type DuesRecord, type Member, type MemberStatus } from "@/data/sample";

type State = { members: Member[]; dues: DuesRecord[] };
type Action =
  | { type: "setStatus"; ids: string[]; status: MemberStatus; note?: string }
  | { type: "addMember"; member: Member }
  | { type: "recordDues"; record: DuesRecord }
  | { type: "verifyDues"; id: string }
  | { type: "setViewerStatus"; status: MemberStatus };

/** Apply a verified payment: settle the fee or extend paid-through, then promote to MIGS when fully current */
function applyPayment(m: Member, r: DuesRecord): Member {
  const next: Member = { ...m };
  if (r.type === "membership_fee") next.membershipFeePaid = true;
  else if (r.through && (!m.duesPaidThrough || r.through > m.duesPaidThrough)) next.duesPaidThrough = r.through;
  if (next.status === "general" && next.membershipFeePaid && isDuesCurrent(next)) next.status = "migs";
  return next;
}

function reducer(state: State, a: Action): State {
  switch (a.type) {
    case "setStatus":
      return {
        ...state,
        members: state.members.map((m) =>
          a.ids.includes(m.id)
            ? {
                ...m,
                status: a.status,
                note: a.note ?? m.note,
                approvedOn: a.status === "general" || a.status === "migs" ? m.approvedOn ?? "2026-12-12" : m.approvedOn,
                memberNo: m.memberNo ?? (a.status === "general" || a.status === "migs" ? `GAA-${m.batchYear}-${String(Math.floor(Math.random() * 9000) + 1000)}` : undefined),
                // Tagging as MIGS is an admin override: fee settled and dues marked current
                membershipFeePaid: a.status === "migs" ? true : m.membershipFeePaid,
                duesPaidThrough: a.status === "migs" && !isDuesCurrent(m) ? CURRENT_MONTH : m.duesPaidThrough,
              }
            : m
        ),
      };
    case "setViewerStatus":
      return {
        ...state,
        members: state.members.map((m) =>
          m.id === CURRENT_USER_ID ? { ...m, status: a.status, membershipFeePaid: true, duesPaidThrough: a.status === "migs" ? "2026-12" : "2026-08" } : m
        ),
      };
    case "addMember":
      return { ...state, members: [a.member, ...state.members] };
    case "recordDues":
      return {
        ...state,
        dues: [a.record, ...state.dues],
        members: a.record.status === "verified" ? state.members.map((m) => (m.id === a.record.memberId ? applyPayment(m, a.record) : m)) : state.members,
      };
    case "verifyDues": {
      const rec = state.dues.find((d) => d.id === a.id);
      return {
        ...state,
        dues: state.dues.map((d) => (d.id === a.id ? { ...d, status: "verified" } : d)),
        members: state.members.map((m) => (rec && m.id === rec.memberId ? applyPayment(m, rec) : m)),
      };
    }
  }
}

type Ctx = State & {
  dispatch: React.Dispatch<Action>;
  me: Member;
  counts: { pending: number; general: number; migs: number; total: number };
  byId: (id: string) => Member | undefined;
};
const PortalCtx = React.createContext<Ctx | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = React.useReducer(reducer, { members: INITIAL_MEMBERS, dues: INITIAL_DUES });
  const value = React.useMemo<Ctx>(() => {
    const c = (s: MemberStatus) => state.members.filter((m) => m.status === s).length;
    const general = OFFSITE_COUNTS.general + c("general");
    const migs = OFFSITE_COUNTS.migs + c("migs");
    const map = new Map(state.members.map((m) => [m.id, m]));
    return {
      ...state,
      dispatch,
      me: map.get(CURRENT_USER_ID)!,
      counts: { pending: c("pending"), general, migs, total: general + migs },
      byId: (id) => map.get(id),
    };
  }, [state]);
  return <PortalCtx.Provider value={value}>{children}</PortalCtx.Provider>;
}

export function usePortal() {
  const ctx = React.useContext(PortalCtx);
  if (!ctx) throw new Error("usePortal outside provider");
  return ctx;
}
