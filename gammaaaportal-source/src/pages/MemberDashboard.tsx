import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronRight, CreditCard, Vote, Ticket, FileBadge2, Percent, Lock, CheckCircle2, CalendarClock, Sparkles, Flame } from "lucide-react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MemberAvatar, Rosette } from "@/components/shared";
import { QuickActions, EventsList, Announcements } from "@/components/shared/member-widgets";
import { usePortal } from "@/store/portal";
import { ANNUAL_DUES_ONE_TIME, ANNUAL_SAVINGS, CURRENT_YEAR, MEMBERSHIP_FEE, MONTHLY_DUES, amountOwed, fullName, monthLabel, monthsBehind } from "@/data/sample";
import { cn, peso } from "@/lib/utils";

function Welcome({ migs }: { migs: boolean }) {
  const { me } = usePortal();
  const name = fullName(me);
  return (
    <div className="flex items-center gap-4 text-white">
      <MemberAvatar name={name} ring="white" className="size-16 text-xl lg:size-20 lg:text-2xl" />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-cream-100/85">Magandang araw,</p>
        <h1 className="truncate text-[24px] font-black leading-tight lg:text-[34px]">{name}!</h1>
        <p className="mt-0.5 text-[13px] text-cream-100/85 lg:text-sm">
          {me.chapter} Alumnus · {me.batchName} ’{String(me.batchYear).slice(2)} {migs && <span className="font-semibold text-gold-200">· Member in Good Standing</span>}
        </p>
      </div>
    </div>
  );
}

const BENEFITS = [
  { icon: Vote, t: "Voting rights", d: "Vote at the Jan 23 General Assembly" },
  { icon: Ticket, t: "MIGS-only events", d: "Fellowship nights & mentoring" },
  { icon: FileBadge2, t: "Certificate of Good Standing", d: "Request a signed copy anytime" },
  { icon: Percent, t: "Partner discounts", d: "Exclusive alumni partner perks" },
];

function MigsStatusCard() {
  const { me } = usePortal();
  return (
    <Card className="relative overflow-hidden border-gold-300/70 p-0">
      <div className="absolute inset-0 bg-[radial-gradient(80%_120%_at_100%_0%,rgba(237,199,101,.25),transparent_60%)]" />
      <div className="relative flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        <Rosette className="size-16 shrink-0" />
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-600">Membership Status</p>
          <p className="mt-1 font-display text-[22px] font-black text-navy-800">Member in Good Standing</p>
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink-soft">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-emerald-600" /> Membership fee paid</span>
            <span className="flex items-center gap-1.5"><CalendarClock className="size-4 text-gold-600" /> Dues paid through {monthLabel(me.duesPaidThrough)}</span>
            <span className="flex items-center gap-1.5"><Flame className="size-4 text-brand-600" /> 3 consecutive years</span>
          </div>
        </div>
        <Button variant="gold" asChild className="shrink-0">
          <Link to="/digital-id">View Digital ID <ChevronRight /></Link>
        </Button>
      </div>
      <div className="relative grid grid-cols-2 gap-px border-t border-gold-200 bg-gold-200/60 lg:grid-cols-4">
        {BENEFITS.map((b) => (
          <div key={b.t} className="flex items-start gap-3 bg-white/95 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold-100 text-gold-600"><b.icon className="size-[18px]" /></span>
            <div>
              <p className="text-[13.5px] font-semibold text-ink">{b.t}</p>
              <p className="text-xs text-ink-soft">{b.d}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function GeneralStatusCard() {
  const { me } = usePortal();
  const behind = monthsBehind(me);
  const owed = amountOwed(me);
  const steps = [
    { done: true, label: "Account approved" },
    { done: !!me.membershipFeePaid, label: `Membership fee (${peso(MEMBERSHIP_FEE)})` },
    { done: behind === 0, label: behind ? `Dues: ${behind} mo behind` : "Dues current" },
  ];
  const done = steps.filter((x) => x.done).length;
  return (
    <Card className="overflow-hidden p-0">
      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-600"><Sparkles className="size-8" /></span>
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-navy-500">Membership Status</p>
          <p className="mt-1 font-display text-[22px] font-black text-navy-800">General Member</p>
          <p className="mt-1 text-sm text-ink-soft">
            {!me.membershipFeePaid && <>Pay the one-time membership fee of <span className="font-semibold text-ink">{peso(MEMBERSHIP_FEE)}</span>{behind ? " and " : " "}</>}
            {behind > 0 && <>{me.membershipFeePaid ? "Settle" : "settle"} <span className="font-semibold text-ink">{behind} month{behind > 1 ? "s" : ""}</span> of dues ({peso(behind * MONTHLY_DUES)}) </>}
            to become a <span className="font-semibold text-gold-700">Member in Good Standing (MIGS)</span>.
          </p>
          <div className="mt-3 max-w-md">
            <div className="mb-1.5 flex justify-between text-xs font-semibold text-ink-soft">
              <span>Path to MIGS</span><span>{done} of 3 complete</span>
            </div>
            <Progress value={(done / 3) * 100} label="Path to MIGS" />
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink-soft">
              {steps.map((x) => (
                <span key={x.label} className={cn("flex items-center gap-1", !x.done && "font-semibold text-brand-700")}>
                  {x.done ? <CheckCircle2 className="size-3.5 text-emerald-600" /> : <CreditCard className="size-3.5" />} {x.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Button asChild className="shrink-0">
          <Link to="/dues"><CreditCard /> Pay {peso(owed)}</Link>
        </Button>
      </div>
      <div className="grid grid-cols-2 gap-px border-t border-cream-200 bg-cream-200 lg:grid-cols-4">
        {BENEFITS.map((b) => (
          <div key={b.t} className="flex items-start gap-3 bg-cream-50 p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-cream-200 text-ink-faint"><Lock className="size-4" /></span>
            <div>
              <p className="text-[13.5px] font-semibold text-ink-soft">{b.t}</p>
              <p className="text-xs text-ink-faint">Unlocks with MIGS</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function DuesSnapshot({ migs }: { migs: boolean }) {
  const { me } = usePortal();
  const behind = monthsBehind(me);
  const owed = amountOwed(me);
  return (
    <Card className="p-5">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-ink-faint">Dues</p>
      {migs ? (
        <>
          <p className="mt-1 font-display text-lg font-bold text-navy-800">Paid through {monthLabel(me.duesPaidThrough)}</p>
          <p className="mt-1 text-sm text-ink-soft">Pay all of {CURRENT_YEAR + 1} in one payment before Jan 31 and save {peso(ANNUAL_SAVINGS)}.</p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl border border-gold-300 bg-gold-100/60 p-2.5">
              <p className="text-[11px] font-semibold text-gold-700">One payment</p>
              <p className="font-display text-xl font-black text-brand-700">{peso(ANNUAL_DUES_ONE_TIME)}</p>
              <p className="text-[11px] text-ink-faint">for the year</p>
            </div>
            <div className="rounded-xl border border-cream-300 p-2.5">
              <p className="text-[11px] font-semibold text-ink-soft">Monthly</p>
              <p className="font-display text-xl font-black text-ink">{peso(MONTHLY_DUES)}</p>
              <p className="text-[11px] text-ink-faint">per month</p>
            </div>
          </div>
          <Button variant="outline" className="mt-4 w-full" asChild><Link to="/dues">Pay {CURRENT_YEAR + 1} dues</Link></Button>
        </>
      ) : (
        <>
          <p className="mt-1 font-display text-lg font-bold text-navy-800">Balance due</p>
          <div className="mt-2 flex items-end justify-between">
            <p className="font-display text-3xl font-black text-brand-700">{peso(owed)}</p>
            <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-700">{behind} mo behind</span>
          </div>
          <ul className="mt-3 space-y-1 text-[13px] text-ink-soft">
            {!me.membershipFeePaid && <li className="flex justify-between"><span>Membership fee (one-time)</span><span className="tabular-nums">{peso(MEMBERSHIP_FEE)}</span></li>}
            {behind > 0 && <li className="flex justify-between"><span>Dues · {behind} × {peso(MONTHLY_DUES)}</span><span className="tabular-nums">{peso(behind * MONTHLY_DUES)}</span></li>}
          </ul>
          <Button className="mt-4 w-full" asChild><Link to="/dues">View payment options</Link></Button>
        </>
      )}
    </Card>
  );
}

function VoteCard() {
  return (
    <Card className="relative overflow-hidden bg-navy-700 p-5 text-white">
      <div className="absolute -right-8 -top-8 size-32 rounded-full border-[14px] border-gold-300/20" />
      <Vote className="size-7 text-gold-300" />
      <p className="mt-3 font-display text-lg font-bold">You're eligible to vote</p>
      <p className="mt-1 text-sm text-navy-100">2027–2028 Board of Trustees election at the General Assembly, Jan 23, 2027.</p>
      <Button variant="gold" size="sm" className="mt-4">Nominate a candidate</Button>
    </Card>
  );
}

export default function MemberDashboard({ force }: { force?: "general" | "migs" }) {
  const { me, dispatch } = usePortal();
  const loc = useLocation();
  React.useEffect(() => {
    if (force && me.status !== force) dispatch({ type: "setViewerStatus", status: force });
  }, [force]); // eslint-disable-line
  React.useEffect(() => {
    if (loc.hash) setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
  }, [loc.hash]);
  const migs = (force ?? me.status) === "migs";

  return (
    <MemberLayout hero={<Welcome migs={migs} />}>
      <div className="space-y-8">
        <div className="animate-fade-up">{migs ? <MigsStatusCard /> : <GeneralStatusCard />}</div>
        <div className="animate-fade-up [animation-delay:80ms]"><QuickActions /></div>
        <div className={cn("grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]")}>
          <div className="space-y-8">
            <EventsList migs={migs} />
            <Announcements />
          </div>
          <aside className="space-y-4 lg:pt-10">
            <DuesSnapshot migs={migs} />
            {migs && <VoteCard />}
          </aside>
        </div>
      </div>
    </MemberLayout>
  );
}
