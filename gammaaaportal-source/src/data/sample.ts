export type MemberStatus = "pending" | "general" | "migs" | "rejected";

export interface Member {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  suffix?: string;
  email: string;
  phone: string;
  address: string;
  age: number;
  chapter: string;
  apoId: string;
  batchName: string;
  batchYear: number;
  status: MemberStatus;
  memberNo?: string;
  appliedOn: string; // ISO date
  approvedOn?: string;
  duesPaidThrough?: string; // "YYYY-MM": last month covered by dues
  membershipFeePaid?: boolean;
  profession?: string;
  company?: string;
  city: string;
  note?: string;
}

export type PaymentType = "membership_fee" | "annual" | "monthly";

export interface DuesRecord {
  id: string;
  memberId: string;
  type: PaymentType;
  /** Months of dues covered (0 for the membership fee) */
  months: number;
  /** Human label of what the payment covers, e.g. "Jan–Dec 2026" */
  coverage: string;
  /** Last month this payment covers, "YYYY-MM" (dues only) */
  through?: string;
  amount: number;
  method: "GCash" | "Bank Transfer" | "Cash" | "Maya";
  reference: string;
  date: string;
  status: "verified" | "for_verification";
  recordedBy: string;
}

// ── Fee schedule ────────────────────────────────────────────────
export const MEMBERSHIP_FEE = 2000; // one-time, on joining
export const MONTHLY_DUES = 100; // per month
export const ANNUAL_DUES_ONE_TIME = 1000; // full year paid in a single payment
export const ANNUAL_SAVINGS = MONTHLY_DUES * 12 - ANNUAL_DUES_ONE_TIME; // ₱200

export const CURRENT_YEAR = 2026;
export const CURRENT_MONTH = "2026-12";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const ym = (y: number, m: number) => `${y}-${String(m).padStart(2, "0")}`;
export const parseYm = (s: string) => ({ y: Number(s.slice(0, 4)), m: Number(s.slice(5, 7)) });
export const addMonths = (s: string, n: number) => {
  const { y, m } = parseYm(s);
  const t = y * 12 + (m - 1) + n;
  return ym(Math.floor(t / 12), (t % 12) + 1);
};
export const monthLabel = (s?: string) => (s ? `${MONTHS[parseYm(s).m - 1]} ${parseYm(s).y}` : "—");
export const rangeLabel = (from: string, to: string) => {
  const a = parseYm(from), b = parseYm(to);
  if (from === to) return monthLabel(from);
  if (a.y === b.y) return `${MONTHS[a.m - 1]}–${MONTHS[b.m - 1]} ${a.y}`;
  return `${monthLabel(from)} – ${monthLabel(to)}`;
};
/** First month a new dues payment should cover */
export const nextDueMonth = (m: Pick<Member, "duesPaidThrough" | "approvedOn">) =>
  m.duesPaidThrough ? addMonths(m.duesPaidThrough, 1) : (m.approvedOn ?? `${CURRENT_MONTH}-01`).slice(0, 7);
/** Unpaid months up to and including the current month */
export const monthsBehind = (m: Pick<Member, "duesPaidThrough" | "approvedOn">) => {
  const start = parseYm(nextDueMonth(m)), now = parseYm(CURRENT_MONTH);
  return Math.max(0, (now.y - start.y) * 12 + (now.m - start.m) + 1);
};
export const isDuesCurrent = (m: Pick<Member, "duesPaidThrough">) => (m.duesPaidThrough ?? "") >= CURRENT_MONTH;
/** What a member owes today: unpaid membership fee + monthly arrears */
export const amountOwed = (m: Member) => (m.membershipFeePaid ? 0 : MEMBERSHIP_FEE) + monthsBehind(m) * MONTHLY_DUES;
export const PAYMENT_LABEL: Record<PaymentType, string> = {
  membership_fee: "Membership Fee",
  annual: "Annual Dues (one-time)",
  monthly: "Monthly Dues",
};

export const CHAPTERS = ["Gamma Chapter", "Alpha Chapter", "Beta Chapter", "Delta Chapter", "Epsilon Chapter", "Zeta Chapter"];
export const SUFFIXES = ["None", "Jr.", "Sr.", "II", "III", "IV"];
export const BATCH_YEARS = Array.from({ length: 2026 - 1970 + 1 }, (_, i) => 2026 - i);

export const fullName = (m: Pick<Member, "firstName" | "lastName" | "middleName" | "suffix">, withMiddle = false) =>
  [m.firstName, withMiddle && m.middleName ? m.middleName[0] + "." : "", m.lastName, m.suffix && m.suffix !== "None" ? m.suffix : ""]
    .filter(Boolean)
    .join(" ");

const FIRST = ["Maria", "Paolo", "Angela", "Miguel", "Kristine", "Rafael", "Patricia", "Carlo", "Bea", "Jerome", "Camille", "Enrico", "Joanna", "Ramon", "Liza", "Vincent", "Trisha", "Arnel", "Denise", "Gabriel", "Hazel", "Mark Anthony", "Rowena", "Jose Mari", "Andrea", "Noel", "Clarisse", "Dennis", "Katrina", "Francis", "Ivy", "Rodel", "Sheila", "Benjie", "Aileen", "Teodoro", "Mylene", "Lorenzo", "Grace", "Emmanuel"];
const LAST = ["Santos", "Reyes", "Lim", "Bautista", "Villanueva", "Garcia", "Mendoza", "Aquino", "Ramos", "Castillo", "Navarro", "Flores", "Domingo", "Cruz", "Torres", "Soriano", "Manalo", "Pascual", "Salazar", "Mercado", "Tolentino", "Rivera", "Dizon", "Gonzales", "Fernandez", "Ocampo", "Valdez", "De Leon", "Aguilar", "Samonte", "Lopez", "Javier", "Morales", "Hernandez", "Panganiban", "Del Rosario", "Concepcion", "Yap", "Tan", "Mallari"];
const MIDDLE = ["Agustin", "Bernardo", "Cabrera", "Dela Paz", "Esguerra", "Fajardo", "Gatchalian", "Ilagan"];
const BATCHES = ["Batch Tanglaw", "Batch Bayanihan", "Batch Liwanag", "Batch Sinag", "Batch Dakila", "Batch Magiting", "Batch Alab", "Batch Diwa", "Batch Kalasag", "Batch Silahis"];
const CITIES = ["Quezon City", "Makati City", "Pasig City", "Manila", "Taguig City", "Mandaluyong City", "Parañaque City", "Antipolo City", "Cebu City", "Davao City", "San Juan City", "Las Piñas City"];
const JOBS: [string, string][] = [
  ["Civil Engineer", "DMCI Homes"], ["Public School Teacher", "DepEd"], ["Product Manager", "Globe Telecom"], ["Registered Nurse", "St. Luke's Medical Center"],
  ["Lawyer", "Private Practice"], ["Accountant", "SGV & Co."], ["Software Engineer", "Thinking Machines"], ["Architect", "Palafox Associates"],
  ["Small Business Owner", "Self-employed"], ["Physician", "PGH"], ["Government Employee", "DPWH"], ["Marketing Director", "Jollibee Foods Corp."],
];

function seeded(i: number) {
  const x = Math.sin(i * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}
const pick = <T,>(arr: T[], i: number) => arr[Math.floor(seeded(i) * arr.length)];
const pad = (n: number, w = 2) => String(n).padStart(w, "0");

// The 12 pending applications shown in Membership Approval (first 3 mirror the approved mockup)
const pendingSeed: Array<Partial<Member> & { firstName: string; lastName: string; batchYear: number; appliedOn: string }> = [
  { firstName: "Maria", lastName: "Santos", batchYear: 2009, appliedOn: "2026-12-10", batchName: "Batch Tanglaw" },
  { firstName: "Paolo", lastName: "Reyes", batchYear: 2012, appliedOn: "2026-12-10", batchName: "Batch Bayanihan" },
  { firstName: "Angela", lastName: "Lim", batchYear: 2015, appliedOn: "2026-12-09", batchName: "Batch Liwanag" },
  { firstName: "Miguel", lastName: "Bautista", batchYear: 2004, appliedOn: "2026-12-09" },
  { firstName: "Kristine", lastName: "Villanueva", batchYear: 2018, appliedOn: "2026-12-08" },
  { firstName: "Rafael", lastName: "Garcia", batchYear: 1998, appliedOn: "2026-12-07", note: "APO ID not found in chapter roster — verify with batch head." },
  { firstName: "Patricia", lastName: "Mendoza", batchYear: 2011, appliedOn: "2026-12-06" },
  { firstName: "Carlo", lastName: "Aquino", batchYear: 2007, appliedOn: "2026-12-05" },
  { firstName: "Bea", lastName: "Ramos", batchYear: 2020, appliedOn: "2026-12-04" },
  { firstName: "Jerome", lastName: "Castillo", batchYear: 1993, appliedOn: "2026-12-03" },
  { firstName: "Camille", lastName: "Navarro", batchYear: 2016, appliedOn: "2026-12-02", note: "Possible duplicate of an existing record (same email)." },
  { firstName: "Enrico", lastName: "Flores", batchYear: 2001, appliedOn: "2026-12-01" },
];

function makeMember(i: number, base: Partial<Member>): Member {
  const firstName = base.firstName ?? pick(FIRST, i + 3);
  const lastName = base.lastName ?? pick(LAST, i + 11);
  const [profession, company] = pick(JOBS, i + 7);
  const batchYear = base.batchYear ?? 1990 + Math.floor(seeded(i + 5) * 33);
  return {
    id: `m${pad(i, 3)}`,
    firstName,
    lastName,
    middleName: pick(MIDDLE, i + 2),
    email: `${firstName.split(" ")[0].toLowerCase()}.${lastName.replace(/\s/g, "").toLowerCase()}@email.com`,
    phone: `+63 9${pad(Math.floor(seeded(i + 1) * 100))} ${pad(Math.floor(seeded(i + 2) * 1000), 3)} ${pad(Math.floor(seeded(i + 4) * 10000), 4)}`,
    city: pick(CITIES, i + 9),
    address: `${10 + Math.floor(seeded(i + 6) * 980)} ${pick(["Mabini", "Rizal", "Bonifacio", "Luna", "Del Pilar", "Katipunan"], i)} St., ${pick(CITIES, i + 9)}`,
    age: CURRENT_YEAR - batchYear + 20,
    chapter: "Gamma Chapter",
    apoId: `APO-G-${batchYear}-${pad(Math.floor(seeded(i + 8) * 900) + 100, 3)}`,
    batchName: base.batchName ?? pick(BATCHES, i + 1),
    batchYear,
    profession,
    company,
    status: "general",
    appliedOn: base.appliedOn ?? `20${pad(22 + Math.floor(seeded(i) * 4))}-${pad(1 + Math.floor(seeded(i + 3) * 12))}-${pad(1 + Math.floor(seeded(i + 2) * 27))}`,
    ...base,
  } as Member;
}

export const CURRENT_USER_ID = "m000";

const juan: Member = {
  id: CURRENT_USER_ID,
  firstName: "Juan",
  middleName: "Santiago",
  lastName: "Dela Cruz",
  email: "juan.delacruz@email.com",
  phone: "+63 917 555 0142",
  address: "24 Kalayaan Ave., Diliman, Quezon City",
  city: "Quezon City",
  age: 38,
  chapter: "Gamma Chapter",
  apoId: "APO-G-2008-117",
  batchName: "Batch Tanglaw",
  batchYear: 2008,
  status: "migs",
  memberNo: "GAA-2008-0117",
  appliedOn: "2024-03-11",
  approvedOn: "2024-03-15",
  duesPaidThrough: "2026-12",
  membershipFeePaid: true,
  profession: "Civil Engineer",
  company: "DMCI Homes",
};

const pending = pendingSeed.map((p, i) => makeMember(i + 1, { ...p, status: "pending" }));
const active = Array.from({ length: 36 }, (_, k) => {
  const i = k + 20;
  const migs = seeded(i + 13) > 0.45;
  const feePaid = migs || seeded(i + 4) > 0.25;
  // Members who haven't paid the fee yet are recent approvals (Sep–Nov 2026) with no dues so far
  const recent = `2026-${pad(9 + Math.floor(seeded(i + 12) * 3))}-${pad(2 + Math.floor(seeded(i + 14) * 25))}`;
  const m = makeMember(i, feePaid ? {} : { appliedOn: recent });
  return {
    ...m,
    status: (migs ? "migs" : "general") as MemberStatus,
    memberNo: `GAA-${m.batchYear}-${pad(Math.floor(seeded(i + 21) * 9000) + 1000, 4)}`,
    approvedOn: m.appliedOn,
    membershipFeePaid: feePaid,
    duesPaidThrough: migs ? "2026-12" : feePaid ? ym(2026, 1 + Math.floor(seeded(i + 6) * 10)) : undefined,
  };
});

export const INITIAL_MEMBERS: Member[] = [juan, ...pending, ...active];

// Real totals in the association beyond the sample records loaded in this prototype.
export const OFFSITE_COUNTS = {
  general: 286 - active.filter((m) => m.status === "general").length,
  migs: 178 - 1 - active.filter((m) => m.status === "migs").length,
};

const METHODS: DuesRecord["method"][] = ["GCash", "Bank Transfer", "Cash", "Maya"];
export const INITIAL_DUES: DuesRecord[] = [
  { id: "d001", memberId: CURRENT_USER_ID, type: "annual", months: 12, coverage: "Jan–Dec 2026", through: "2026-12", amount: 1000, method: "GCash", reference: "GC-8814 2210 5531", date: "2026-01-14", status: "verified", recordedBy: "Treasurer" },
  { id: "d002", memberId: CURRENT_USER_ID, type: "annual", months: 12, coverage: "Jan–Dec 2025", through: "2025-12", amount: 1000, method: "Bank Transfer", reference: "BPI-77120-0098", date: "2025-01-20", status: "verified", recordedBy: "Treasurer" },
  { id: "d003", memberId: CURRENT_USER_ID, type: "monthly", months: 10, coverage: "Mar–Dec 2024", through: "2024-12", amount: 1000, method: "Cash", reference: "OR-2024-0312", date: "2024-03-15", status: "verified", recordedBy: "Treasurer" },
  { id: "d004", memberId: CURRENT_USER_ID, type: "membership_fee", months: 0, coverage: "One-time", amount: 2000, method: "Cash", reference: "OR-2024-0311", date: "2024-03-15", status: "verified", recordedBy: "Treasurer" },
  ...active
    .filter((m) => m.duesPaidThrough)
    .map((m, k): DuesRecord => {
      const through = m.duesPaidThrough!;
      const annual = through === "2026-12" && k % 3 !== 0;
      const months = annual ? 12 : Math.min(parseYm(through).m, 3 + (k % 4));
      const from = addMonths(through, -(months - 1));
      return {
        id: `d${pad(k + 10, 3)}`,
        memberId: m.id,
        type: annual ? "annual" : "monthly",
        months,
        coverage: rangeLabel(from, through),
        through,
        amount: annual ? ANNUAL_DUES_ONE_TIME : months * MONTHLY_DUES,
        method: pick(METHODS, k + 3),
        reference: `REF-${pad(Math.floor(seeded(k + 30) * 900000) + 100000, 6)}`,
        date: annual ? `2026-0${1 + (k % 3)}-${pad(3 + ((k * 7) % 24))}` : `${from}-${pad(3 + ((k * 5) % 24))}`,
        status: k % 9 === 4 ? "for_verification" : "verified",
        recordedBy: k % 3 === 0 ? "Treasurer" : "Online submission",
      };
    }),
  ...active
    .filter((m) => m.membershipFeePaid && m.approvedOn && m.approvedOn >= "2026-01-01")
    .map((m, k): DuesRecord => ({
      id: `f${pad(k + 1, 3)}`, memberId: m.id, type: "membership_fee", months: 0, coverage: "One-time", amount: MEMBERSHIP_FEE,
      method: pick(METHODS, k + 1), reference: `OR-2026-${pad(400 + k * 7, 4)}`, date: m.approvedOn!, status: "verified", recordedBy: "Treasurer",
    })),
];

// Monthly collections for the admin chart (₱, current year)
// Monthly collections for the admin chart (₱, current year): annual one-time dues + monthly dues + membership fees
export const MONTHLY_COLLECTIONS = [
  { month: "Jan", amount: 98400, dues: 88400, fees: 10000 }, { month: "Feb", amount: 61200, dues: 53200, fees: 8000 },
  { month: "Mar", amount: 34600, dues: 24600, fees: 10000 }, { month: "Apr", amount: 21300, dues: 15300, fees: 6000 },
  { month: "May", amount: 17800, dues: 13800, fees: 4000 }, { month: "Jun", amount: 24900, dues: 16900, fees: 8000 },
  { month: "Jul", amount: 15200, dues: 13200, fees: 2000 }, { month: "Aug", amount: 19700, dues: 13700, fees: 6000 },
  { month: "Sep", amount: 23500, dues: 15500, fees: 8000 }, { month: "Oct", amount: 22100, dues: 16100, fees: 6000 },
  { month: "Nov", amount: 26800, dues: 18800, fees: 8000 }, { month: "Dec", amount: 31600, dues: 27600, fees: 4000 },
];

export const EVENTS = [
  { id: "e1", title: "Gamma Alumni Homecoming 2026", date: "2026-12-19", time: "5:00 PM", venue: "Grand Ballroom, Quezon City", migsOnly: false, tag: "Homecoming", going: 214 },
  { id: "e2", title: "General Assembly & Officers' Election", date: "2027-01-23", time: "2:00 PM", venue: "Alumni Hall (hybrid via Zoom)", migsOnly: true, tag: "Assembly", going: 96 },
  { id: "e3", title: "Bloodletting Drive with PRC", date: "2027-02-07", time: "8:00 AM", venue: "Philippine Red Cross, Mandaluyong", migsOnly: false, tag: "Service", going: 58 },
  { id: "e4", title: "Leadership Mentoring Night", date: "2027-02-20", time: "6:30 PM", venue: "Makati Business District", migsOnly: true, tag: "Fellowship", going: 41 },
];

export const ANNOUNCEMENTS = [
  { id: "a1", title: "2027 dues now open — pay early and keep your MIGS status", date: "2026-12-08", category: "Dues", pinned: true, body: "Dues are ₱100 a month, or only ₱1,000 when you pay the whole of 2027 in one payment (you save ₱200). Settle before January 31 to keep uninterrupted MIGS privileges." },
  { id: "a2", title: "Call for nominations: 2027–2028 Board of Trustees", date: "2026-12-02", category: "Elections", pinned: false, body: "Nominations are open to all Members in Good Standing until January 10." },
  { id: "a3", title: "Thank you for 1,240 volunteer hours this year", date: "2026-11-25", category: "Service", pinned: false, body: "Our alumni gave back through 18 service projects across Metro Manila and the provinces." },
];
