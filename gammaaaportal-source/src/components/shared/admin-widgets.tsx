import * as React from "react";
import { Eye, Check, Award, X, AlertTriangle, Mail, Phone, MapPin, Landmark, IdCard, Users, CalendarDays, UserRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { MemberAvatar, StatusBadge, EmptyState } from "@/components/shared";
import { MEMBERSHIP_FEE, PAYMENT_LABEL, fullName, monthLabel, type Member } from "@/data/sample";
import { cn, fmtDate, peso } from "@/lib/utils";
import { usePortal } from "@/store/portal";
import { useToast } from "@/components/ui/toaster";

/** Approve / tag / reject with toast feedback, shared by the dashboard and approval pages */
export function useMemberActions() {
  const { dispatch } = usePortal();
  const toast = useToast();
  return {
    approve: (ms: Member[]) => {
      dispatch({ type: "setStatus", ids: ms.map((m) => m.id), status: "general" });
      toast({ title: ms.length > 1 ? `${ms.length} applicants approved` : `${fullName(ms[0])} approved`, description: `Added as General Member. A one-time membership fee of ${peso(MEMBERSHIP_FEE)} is now due.` });
    },
    tagMigs: (ms: Member[]) => {
      dispatch({ type: "setStatus", ids: ms.map((m) => m.id), status: "migs" });
      toast({ title: ms.length > 1 ? `${ms.length} members tagged as MIGS` : `${fullName(ms[0])} tagged as MIGS`, description: "Marked as Member in Good Standing." });
    },
    reject: (ms: Member[], reason: string) => {
      dispatch({ type: "setStatus", ids: ms.map((m) => m.id), status: "rejected", note: reason });
      toast({ title: ms.length > 1 ? `${ms.length} applications declined` : `${fullName(ms[0])}'s application declined`, description: "The applicant was notified by email.", tone: "warning" });
    },
  };
}

export function MembersTable({
  rows, selectable, selected, onSelect, onReview, compact, mode = "pending",
}: {
  rows: Member[];
  selectable?: boolean;
  selected?: Set<string>;
  onSelect?: (s: Set<string>) => void;
  onReview: (m: Member) => void;
  compact?: boolean;
  mode?: "pending" | "general" | "migs" | "rejected";
}) {
  const act = useMemberActions();
  const all = selectable && rows.length > 0 && rows.every((r) => selected?.has(r.id));
  const some = selectable && rows.some((r) => selected?.has(r.id));
  const toggle = (id: string) => {
    const s = new Set(selected);
    s.has(id) ? s.delete(id) : s.add(id);
    onSelect?.(s);
  };
  if (!rows.length) return <EmptyState icon={<ShieldCheck />} title="All caught up" body="There's nothing waiting in this list right now." />;

  const Actions = ({ m }: { m: Member }) => (
    <div className="flex items-center justify-end gap-1.5">
      <Button size="xs" variant="secondary" onClick={() => onReview(m)}><Eye /> Review</Button>
      {mode === "pending" && <Button size="xs" variant="success" onClick={() => act.approve([m])}><Check /> Approve</Button>}
      {(mode === "pending" || mode === "general") && <Button size="xs" variant="navy" onClick={() => act.tagMigs([m])}><Award /> Tag as MIGS</Button>}
    </div>
  );

  return (
    <>
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-cream-300 text-[12px] font-bold uppercase tracking-wider text-ink-faint">
              {selectable && (
                <th className="w-10 py-3 pl-5">
                  <Checkbox aria-label="Select all" checked={all ? true : some ? "indeterminate" : false} onCheckedChange={() => onSelect?.(all ? new Set() : new Set(rows.map((r) => r.id)))} />
                </th>
              )}
              <th className={cn("py-3", selectable ? "pl-2" : "pl-5")}>Applicant</th>
              <th className="py-3">Chapter</th>
              <th className="py-3">Batch</th>
              <th className="py-3">Year</th>
              <th className="py-3">{mode === "pending" ? "Date applied" : mode === "rejected" ? "Reason" : "Dues paid thru"}</th>
              <th className="py-3 pr-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-cream-200">
            {rows.map((m) => (
              <tr key={m.id} className={cn("transition-colors hover:bg-cream-50", selected?.has(m.id) && "bg-brand-50/50")}>
                {selectable && (
                  <td className="py-3 pl-5"><Checkbox aria-label={`Select ${fullName(m)}`} checked={selected?.has(m.id)} onCheckedChange={() => toggle(m.id)} /></td>
                )}
                <td className={cn("py-3", selectable ? "pl-2" : "pl-5")}>
                  <div className="flex items-center gap-3">
                    <MemberAvatar name={fullName(m)} className="size-9 text-xs" />
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 font-semibold text-ink">
                        {fullName(m)}
                        {m.note && mode === "pending" && <AlertTriangle className="size-4 text-amber-600" aria-label="Flagged for review" />}
                      </p>
                      {!compact && <p className="text-xs text-ink-faint">{m.email}</p>}
                    </div>
                  </div>
                </td>
                <td className="py-3 text-ink-soft">{m.chapter}</td>
                <td className="py-3 text-ink-soft">{m.batchName}</td>
                <td className="py-3 tabular-nums text-ink-soft">{m.batchYear}</td>
                <td className="py-3 tabular-nums text-ink-soft">
                  {mode === "pending" ? fmtDate(m.appliedOn) : mode === "rejected" ? <span className="line-clamp-1 max-w-[180px]">{m.note ?? "—"}</span> : m.duesPaidThrough ? monthLabel(m.duesPaidThrough) : <span className="text-red-700">No dues yet</span>}
                </td>
                <td className="py-3 pr-5"><Actions m={m} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile cards */}
      <ul className="divide-y divide-cream-200 md:hidden">
        {rows.map((m) => (
          <li key={m.id} className="p-4">
            <div className="flex items-start gap-3">
              {selectable && <Checkbox className="mt-2.5" aria-label={`Select ${fullName(m)}`} checked={selected?.has(m.id)} onCheckedChange={() => toggle(m.id)} />}
              <MemberAvatar name={fullName(m)} className="size-10 text-xs" />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 font-semibold text-ink">{fullName(m)} {m.note && mode === "pending" && <AlertTriangle className="size-4 text-amber-600" />}</p>
                <p className="text-[13px] text-ink-soft">{m.batchName} · {m.batchYear}</p>
                <p className="text-xs text-ink-faint">{mode === "pending" ? `Applied ${fmtDate(m.appliedOn)}` : `Dues thru ${monthLabel(m.duesPaidThrough)}`}</p>
              </div>
            </div>
            <div className="mt-3"><Actions m={m} /></div>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ReviewSheet({ member, onClose }: { member: Member | null; onClose: () => void }) {
  const act = useMemberActions();
  const { dues } = usePortal();
  const [rejecting, setRejecting] = React.useState(false);
  const [reason, setReason] = React.useState("");
  const [checks, setChecks] = React.useState<Record<string, boolean>>({});
  React.useEffect(() => { setRejecting(false); setReason(""); setChecks({}); }, [member?.id]);
  if (!member) return null;
  const m = member;
  const pending = m.status === "pending";
  const history = dues.filter((d) => d.memberId === m.id);
  const CHECKS = [
    { k: "roster", t: "APO ID matches chapter roster", auto: !m.note?.includes("APO ID") },
    { k: "batch", t: "Batch confirmed by batch representative", auto: false },
    { k: "email", t: "Email address verified", auto: !m.note?.includes("duplicate") },
  ];
  const info = [
    { i: <UserRound />, l: "Full name", v: fullName(m, true) },
    { i: <CalendarDays />, l: "Age", v: m.age },
    { i: <Landmark />, l: "Chapter", v: m.chapter },
    { i: <IdCard />, l: "APO ID", v: <span className="font-mono text-[13px]">{m.apoId}</span> },
    { i: <Users />, l: "Batch", v: `${m.batchName} · ${m.batchYear}` },
    { i: <Mail />, l: "Email", v: m.email },
    { i: <Phone />, l: "Mobile", v: m.phone },
    { i: <MapPin />, l: "Address", v: m.address },
  ];

  return (
    <Dialog open={!!member} onOpenChange={(o) => !o && onClose()}>
      <DialogContent side="right">
        <DialogHeader className="border-b border-cream-300 bg-white">
          <div className="flex items-center gap-3">
            <MemberAvatar name={fullName(m)} className="size-12" />
            <div>
              <DialogTitle>{fullName(m)}</DialogTitle>
              <DialogDescription className="flex items-center gap-2">
                <StatusBadge status={m.status} /> {pending ? `Applied ${fmtDate(m.appliedOn)}` : m.memberNo}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="flex-1 space-y-5 overflow-y-auto p-6 scrollbar-thin">
          {m.note && (
            <div className="flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900">
              <AlertTriangle className="mt-0.5 size-[18px] shrink-0" /> {m.note}
            </div>
          )}
          <section>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-faint">Applicant details</p>
            <dl className="divide-y divide-cream-200 rounded-xl border border-cream-300 bg-white px-4">
              {info.map((x) => (
                <div key={x.l} className="flex items-start gap-3 py-2.5 text-sm">
                  <span className="mt-0.5 text-ink-faint [&_svg]:size-4">{x.i}</span>
                  <dt className="w-24 shrink-0 text-ink-soft">{x.l}</dt>
                  <dd className="min-w-0 flex-1 break-words font-medium text-ink">{x.v}</dd>
                </div>
              ))}
            </dl>
          </section>
          {pending ? (
            <section>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-faint">Verification checklist</p>
              <div className="space-y-2">
                {CHECKS.map((c) => (
                  <label key={c.k} className="flex cursor-pointer items-center gap-3 rounded-xl border border-cream-300 bg-white p-3 text-sm">
                    <Checkbox checked={checks[c.k] ?? c.auto} onCheckedChange={(v) => setChecks({ ...checks, [c.k]: v === true })} />
                    <span className="flex-1 text-ink">{c.t}</span>
                    {c.auto && <Badge variant="success">Auto-matched</Badge>}
                  </label>
                ))}
              </div>
            </section>
          ) : (
            <section>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-faint">Dues history</p>
              <div className="rounded-xl border border-cream-300 bg-white">
                {history.length ? history.map((d) => (
                  <div key={d.id} className="flex justify-between border-b border-cream-200 p-3 text-sm last:border-0">
                    <span>{PAYMENT_LABEL[d.type]} · {d.coverage}</span><span className="font-semibold tabular-nums">{peso(d.amount)}</span>
                  </div>
                )) : <p className="p-3 text-sm text-ink-soft">No recorded payments.</p>}
              </div>
            </section>
          )}
          {rejecting && (
            <section className="animate-fade-in">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-faint">Reason for declining (sent to applicant)</p>
              <Textarea autoFocus value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. We couldn't verify your APO ID. Please contact your batch representative." />
            </section>
          )}
        </div>
        <DialogFooter>
          {rejecting ? (
            <>
              <Button variant="ghost" onClick={() => setRejecting(false)}>Back</Button>
              <Button variant="destructive" disabled={reason.trim().length < 5} onClick={() => { act.reject([m], reason); onClose(); }}><X /> Confirm decline</Button>
            </>
          ) : pending ? (
            <>
              <Button variant="destructive" onClick={() => setRejecting(true)}><X /> Decline</Button>
              <Button variant="navy" onClick={() => { act.tagMigs([m]); onClose(); }}><Award /> Approve & tag MIGS</Button>
              <Button variant="success" onClick={() => { act.approve([m]); onClose(); }}><Check /> Approve</Button>
            </>
          ) : m.status === "general" ? (
            <Button variant="navy" onClick={() => { act.tagMigs([m]); onClose(); }}><Award /> Tag as MIGS</Button>
          ) : (
            <Button variant="secondary" onClick={onClose}>Close</Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Single-series monthly bar chart: one hue, hover tooltip, recessive grid, direct label on the peak only */
export function CollectionsChart({ data }: { data: { month: string; amount: number; dues?: number; fees?: number }[] }) {
  const [hover, setHover] = React.useState<number | null>(null);
  const max = Math.ceil((Math.max(...data.map((d) => d.amount)) * 1.15) / 20000) * 20000;
  const ticks = [0, max / 2, max];
  const peak = data.reduce((a, d, i) => (d.amount > data[a].amount ? i : a), 0);
  return (
    <div className="relative">
      <div className="flex h-56 gap-2">
        <div className="flex flex-col justify-between pb-6 text-right text-[11px] tabular-nums text-ink-faint">
          {[...ticks].reverse().map((t) => <span key={t} className="-translate-y-1/2 first:translate-y-0 last:translate-y-1/2">₱{t / 1000}k</span>)}
        </div>
        <div className="relative flex-1">
          <div className="absolute inset-x-0 bottom-6 top-0 flex flex-col justify-between">
            {ticks.map((t) => <span key={t} className="h-px bg-cream-200" />)}
          </div>
          <div className="absolute inset-x-0 bottom-0 top-0 flex items-end gap-[2px]">
            {data.map((d, i) => (
              <div
                key={d.month}
                className="group relative flex h-full flex-1 flex-col items-center justify-end"
                onMouseEnter={() => setHover(i)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                tabIndex={0}
                aria-label={`${d.month}: ${peso(d.amount)}`}
              >
                <div className="relative flex w-full flex-1 items-end justify-center pb-0">
                  {i === peak && hover === null && (
                    <span className="absolute text-[11px] font-semibold text-ink-soft" style={{ bottom: `calc(${(d.amount / max) * 100}% + 4px)` }}>{peso(d.amount)}</span>
                  )}
                  <div
                    className={cn("w-full max-w-[28px] rounded-t-[4px] transition-colors duration-150", hover === null || hover === i ? "bg-brand-600" : "bg-brand-300")}
                    style={{ height: `${(d.amount / max) * 100}%` }}
                  />
                </div>
                <span className={cn("h-6 pt-1.5 text-[11px] font-medium", hover === i ? "text-ink" : "text-ink-faint")}>{d.month}</span>
                {hover === i && (
                  <div className="pointer-events-none absolute bottom-full z-10 mb-1 -translate-y-1 whitespace-nowrap rounded-lg border border-cream-300 bg-white px-3 py-2 text-xs shadow-lift" style={{ bottom: `${(d.amount / max) * 100}%` }}>
                    <p className="font-semibold text-ink">{d.month} 2026</p>
                    <p className="tabular-nums text-ink-soft">{peso(d.amount)} total</p>
                    {d.dues != null && <p className="tabular-nums text-ink-faint">Dues {peso(d.dues)} · Fees {peso(d.fees ?? 0)}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
