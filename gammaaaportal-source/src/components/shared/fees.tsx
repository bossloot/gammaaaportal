import * as React from "react";
import { BadgePercent, CalendarRange, CalendarDays, Check, Minus, Plus, UserCheck, Lock } from "lucide-react";
import {
  ANNUAL_DUES_ONE_TIME, ANNUAL_SAVINGS, MEMBERSHIP_FEE, MONTHLY_DUES, PAYMENT_LABEL,
  addMonths, monthsBehind, nextDueMonth, parseYm, rangeLabel, ym, type Member, type PaymentType,
} from "@/data/sample";
import { cn, peso } from "@/lib/utils";

/** The association's three rates, shown wherever money is discussed */
export function FeeSchedule({ className, compact }: { className?: string; compact?: boolean }) {
  const items = [
    { icon: UserCheck, label: "Membership Fee", amount: MEMBERSHIP_FEE, unit: "one-time", note: "Paid once when you join" },
    { icon: CalendarDays, label: "Monthly Dues", amount: MONTHLY_DUES, unit: "/ month", note: `${peso(MONTHLY_DUES * 12)} a year if paid monthly` },
    { icon: CalendarRange, label: "Annual Dues", amount: ANNUAL_DUES_ONE_TIME, unit: "/ year", note: "When paid in one payment", save: true },
  ];
  return (
    <div className={cn("grid grid-cols-1 gap-3 sm:grid-cols-3", className)}>
      {items.map((i) => (
        <div key={i.label} className={cn("relative flex items-center gap-3 rounded-2xl border bg-white p-4", i.save ? "border-gold-300 bg-gradient-to-br from-white to-gold-100/60" : "border-cream-300")}>
          <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", i.save ? "bg-gold-100 text-gold-600" : "bg-brand-50 text-brand-600")}>
            <i.icon className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-ink-soft">{i.label}</p>
            <p className="font-display text-[22px] font-black leading-tight text-brand-700">
              {peso(i.amount)} <span className="font-sans text-xs font-semibold text-ink-faint">{i.unit}</span>
            </p>
            {!compact && <p className="text-xs text-ink-faint">{i.note}</p>}
          </div>
          {i.save && (
            <span className="absolute -top-2.5 right-3 inline-flex items-center gap-1 rounded-full bg-gold-300 px-2 py-0.5 text-[11px] font-bold text-brand-950 shadow-sm">
              <BadgePercent className="size-3.5" /> Save {peso(ANNUAL_SAVINGS)}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export type PaymentQuote = { type: PaymentType; months: number; coverage: string; through?: string; amount: number };

/** Works out what a member can pay next and what each option covers */
export function usePaymentOptions(member: Member | undefined) {
  return React.useMemo(() => {
    if (!member) return null;
    const start = nextDueMonth(member);
    const behind = monthsBehind(member);
    const startsJan = parseYm(start).m === 1;
    const annualYear = parseYm(start).y;
    const fee: PaymentQuote = { type: "membership_fee", months: 0, coverage: "One-time", amount: MEMBERSHIP_FEE };
    const annual: PaymentQuote | null = startsJan
      ? { type: "annual", months: 12, coverage: rangeLabel(ym(annualYear, 1), ym(annualYear, 12)), through: ym(annualYear, 12), amount: ANNUAL_DUES_ONE_TIME }
      : null;
    const monthly = (n: number): PaymentQuote => ({
      type: "monthly", months: n, coverage: rangeLabel(start, addMonths(start, n - 1)), through: addMonths(start, n - 1), amount: n * MONTHLY_DUES,
    });
    // Months left until December, which must be paid monthly before the next one-time annual payment
    const toYearEnd = 12 - parseYm(start).m + 1;
    return { start, behind, fee, annual, monthly, toYearEnd, feeDue: !member.membershipFeePaid };
  }, [member]);
}

/** Radio-card picker used by members (pay / submit proof) and the Treasurer (record payment) */
export function PaymentPicker({ member, onChange }: { member: Member; onChange: (q: PaymentQuote) => void }) {
  const opt = usePaymentOptions(member)!;
  const [type, setType] = React.useState<PaymentType>(opt.feeDue ? "membership_fee" : opt.annual ? "annual" : "monthly");
  const [months, setMonths] = React.useState(Math.max(1, Math.min(12, opt.behind || 1)));

  React.useEffect(() => {
    setType(opt.feeDue ? "membership_fee" : opt.annual ? "annual" : "monthly");
    setMonths(Math.max(1, Math.min(12, opt.behind || 1)));
  }, [member.id]); // eslint-disable-line

  const quote: PaymentQuote = type === "membership_fee" ? opt.fee : type === "annual" && opt.annual ? opt.annual : opt.monthly(months);
  React.useEffect(() => { onChange(quote); }, [quote.type, quote.amount, quote.coverage]); // eslint-disable-line

  const card = ({ value, title, price, sub, disabled, disabledNote, children }: { value: PaymentType; title: string; price: string; sub: React.ReactNode; disabled?: boolean; disabledNote?: string; children?: React.ReactNode }) => {
    const active = type === value && !disabled;
    return (
      <div
        role="radio"
        aria-checked={active}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && setType(value)}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && !disabled && setType(value)}
        className={cn(
          "rounded-xl border-[1.5px] bg-white p-3.5 text-left transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-500",
          disabled ? "cursor-not-allowed border-cream-300 bg-cream-50 opacity-70" : "cursor-pointer hover:border-brand-300",
          active && "border-brand-500 ring-4 ring-brand-500/10"
        )}
      >
        <div className="flex items-start gap-3">
          <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2", active ? "border-brand-600 bg-brand-600 text-white" : "border-cream-400")}>
            {active ? <Check className="size-3" strokeWidth={3} /> : disabled ? <Lock className="size-2.5 text-ink-faint" /> : null}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-semibold text-ink">{title}</p>
              <p className="font-display font-black text-brand-700">{price}</p>
            </div>
            <p className="text-[13px] text-ink-soft">{disabled && disabledNote ? disabledNote : sub}</p>
            {active && children}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div role="radiogroup" aria-label="Payment type" className="space-y-2.5">
      {card({
        value: "membership_fee",
        title: PAYMENT_LABEL.membership_fee,
        price: peso(MEMBERSHIP_FEE),
        sub: "One-time fee when joining the association.",
        disabled: !opt.feeDue,
        disabledNote: "Already paid.",
      })}
      {card({
        value: "annual",
        title: "Annual Dues · one payment",
        price: peso(ANNUAL_DUES_ONE_TIME),
        sub: opt.annual ? <>Covers <b className="text-ink">{opt.annual.coverage}</b>. Save {peso(ANNUAL_SAVINGS)} vs. monthly.</> : null,
        disabled: !opt.annual,
        disabledNote: `Pay the remaining ${opt.toYearEnd} month${opt.toYearEnd > 1 ? "s" : ""} of ${parseYm(opt.start).y} monthly first (${rangeLabel(opt.start, ym(parseYm(opt.start).y, 12))}).`,
      })}
      {card({ value: "monthly", title: "Monthly Dues", price: `${peso(MONTHLY_DUES)} / mo`, sub: `Starts ${rangeLabel(opt.start, opt.start)}${opt.behind ? ` · ${opt.behind} month${opt.behind > 1 ? "s" : ""} due now` : ""}.`, children: (
        <div className="mt-3 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center rounded-lg border border-cream-300 bg-white">
            <button type="button" aria-label="Fewer months" className="grid size-9 place-items-center text-ink-soft hover:text-brand-700 disabled:opacity-40" disabled={months <= 1} onClick={() => setMonths((m) => m - 1)}><Minus className="size-4" /></button>
            <span className="w-16 text-center text-sm font-semibold tabular-nums" aria-live="polite">{months} mo</span>
            <button type="button" aria-label="More months" className="grid size-9 place-items-center text-ink-soft hover:text-brand-700 disabled:opacity-40" disabled={months >= 12} onClick={() => setMonths((m) => m + 1)}><Plus className="size-4" /></button>
          </div>
          <p className="text-[13px] text-ink-soft">Covers <b className="text-ink">{opt.monthly(months).coverage}</b></p>
        </div>
      ) })}
      <div className="flex items-center justify-between rounded-xl bg-navy-700 px-4 py-3 text-white">
        <span className="text-sm text-navy-100">Amount to pay · {PAYMENT_LABEL[quote.type]}</span>
        <span className="font-display text-xl font-black text-gold-200">{peso(quote.amount)}</span>
      </div>
    </div>
  );
}
