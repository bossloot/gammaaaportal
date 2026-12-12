import * as React from "react";
import { Check, Eye, EyeOff, Lock, BadgeCheck, Clock3, XCircle, UserRound } from "lucide-react";
import { cn, initials } from "@/lib/utils";
import { Input, type InputProps } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import type { MemberStatus } from "@/data/sample";

export function Field({
  label, htmlFor, error, hint, children, optional, className,
}: { label: string; htmlFor: string; error?: string; hint?: React.ReactNode; children: React.ReactNode; optional?: boolean; className?: string }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={htmlFor} className="flex items-center gap-1.5">
        {label}
        {optional && <span className="font-normal text-ink-faint">(optional)</span>}
      </Label>
      {children}
      {error ? (
        <p role="alert" className="animate-fade-in text-[12.5px] font-medium text-red-700">{error}</p>
      ) : hint ? (
        <p className="text-[12.5px] text-ink-faint">{hint}</p>
      ) : null}
    </div>
  );
}

export const PasswordInput = React.forwardRef<HTMLInputElement, Omit<InputProps, "type" | "trailing">>((props, ref) => {
  const [show, setShow] = React.useState(false);
  return (
    <Input
      ref={ref}
      type={show ? "text" : "password"}
      icon={<Lock />}
      trailing={
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="grid size-8 place-items-center rounded-lg text-ink-faint transition hover:bg-cream-100 hover:text-ink"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="size-[18px]" /> : <Eye className="size-[18px]" />}
        </button>
      }
      {...props}
    />
  );
});
PasswordInput.displayName = "PasswordInput";

export function passwordStrength(pw: string) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export function StrengthMeter({ value }: { value: string }) {
  const s = passwordStrength(value);
  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  const colors = ["bg-cream-300", "bg-red-500", "bg-amber-500", "bg-gold-400", "bg-emerald-600"];
  return (
    <div className="flex items-center gap-3" aria-live="polite">
      <div className="grid flex-1 grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={cn("h-1.5 rounded-full transition-colors duration-300", i <= s ? colors[s] : "bg-cream-200")} />
        ))}
      </div>
      <span className="w-14 text-right text-xs font-semibold text-ink-soft">{value ? labels[s] : ""}</span>
    </div>
  );
}

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-start justify-center" aria-label="Registration progress">
      {steps.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li key={label} className="flex items-start" aria-current={active ? "step" : undefined}>
            <div className="flex w-20 flex-col items-center gap-1.5 sm:w-28">
              <span
                className={cn(
                  "grid size-9 place-items-center rounded-full border-2 text-sm font-bold transition-all duration-300",
                  done && "border-brand-600 bg-brand-600 text-white",
                  active && "border-brand-600 bg-brand-600 text-white ring-4 ring-brand-500/15",
                  !done && !active && "border-cream-400 bg-white text-ink-faint"
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </span>
              <span className={cn("text-center text-[11.5px] font-semibold leading-tight", active ? "text-brand-700" : done ? "text-ink-soft" : "text-ink-faint")}>{label}</span>
            </div>
            {i < steps.length - 1 && (
              <span className="mt-[17px] h-0.5 w-6 overflow-hidden rounded bg-cream-300 sm:w-12">
                <span className={cn("block h-full bg-brand-600 transition-all duration-500", done ? "w-full" : "w-0")} />
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export function MemberAvatar({ name, className, ring }: { name: string; className?: string; ring?: "gold" | "white" | "none" }) {
  const palette = ["bg-navy-600", "bg-brand-700", "bg-gold-600", "bg-navy-500", "bg-brand-800"];
  const idx = name.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length;
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white",
        palette[idx],
        ring === "gold" && "ring-[3px] ring-gold-300 ring-offset-2 ring-offset-white",
        ring === "white" && "ring-4 ring-white/90",
        className
      )}
      aria-hidden
    >
      {initials(name) || <UserRound className="size-1/2" />}
    </span>
  );
}

export function StatusBadge({ status, className }: { status: MemberStatus; className?: string }) {
  if (status === "migs")
    return (
      <Badge variant="gold" className={className}>
        <BadgeCheck /> MIGS
      </Badge>
    );
  if (status === "general") return <Badge variant="navy" className={className}>General Member</Badge>;
  if (status === "pending")
    return (
      <Badge variant="warning" className={className}>
        <Clock3 /> Pending
      </Badge>
    );
  return (
    <Badge variant="danger" className={className}>
      <XCircle /> Declined
    </Badge>
  );
}

/** MIGS rosette, echoing the ribbon medal in the mockup */
export function Rosette({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 56" className={cn("size-10", className)} aria-hidden>
      <path d="M14 30 L8 54 L16 49 L21 56 L25 34 Z" fill="#C8360D" />
      <path d="M34 30 L40 54 L32 49 L27 56 L23 34 Z" fill="#A62A0B" />
      <circle cx="24" cy="22" r="20" fill="#E2AF3A" />
      <circle cx="24" cy="22" r="15" fill="#F5DE9C" stroke="#C9921F" strokeWidth="1.5" />
      <path d="M24 12 l3 6.2 6.8 1 -4.9 4.8 1.2 6.8 -6.1 -3.2 -6.1 3.2 1.2 -6.8 -4.9 -4.8 6.8 -1 z" fill="#C9921F" />
    </svg>
  );
}

export function PageHeader({ title, description, actions, eyebrow }: { title: string; description?: React.ReactNode; actions?: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-600">{eyebrow}</p>}
        <h1 className="text-2xl font-black text-navy-800 sm:text-[28px]">{title}</h1>
        {description && <p className="mt-1 text-sm text-ink-soft">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  icon, label, value, sub, tone = "brand", onClick, active,
}: { icon: React.ReactNode; label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: "brand" | "gold" | "navy" | "emerald"; onClick?: () => void; active?: boolean }) {
  const tones = {
    brand: "bg-brand-50 text-brand-600",
    gold: "bg-gold-100 text-gold-600",
    navy: "bg-navy-50 text-navy-600",
    emerald: "bg-emerald-50 text-emerald-700",
  };
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      onClick={onClick}
      className={cn(
        "group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-cream-300/70 bg-white p-4 text-left shadow-card transition-all duration-200 sm:p-5",
        onClick && "hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-brand-500",
        active && "border-brand-300 ring-2 ring-brand-500/20"
      )}
    >
      <span className={cn("grid size-12 shrink-0 place-items-center rounded-xl [&_svg]:size-6", tones[tone])}>{icon}</span>
      <div className="min-w-0">
        <p className="text-[13px] font-semibold leading-tight text-ink-soft">{label}</p>
        <p className="mt-0.5 font-display text-[26px] font-black leading-none text-brand-700 tabular-nums">{value}</p>
        {sub && <p className="mt-1 text-xs text-ink-faint">{sub}</p>}
      </div>
    </Comp>
  );
}

export function SectionTitle({ children, action, className }: { children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-3 flex items-center justify-between gap-3", className)}>
      <h2 className="font-display text-lg font-bold text-navy-800">{children}</h2>
      {action}
    </div>
  );
}

export function EmptyState({ icon, title, body }: { icon: React.ReactNode; title: string; body?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-cream-100 text-ink-faint [&_svg]:size-7">{icon}</span>
      <p className="font-display font-bold text-ink">{title}</p>
      {body && <p className="max-w-xs text-sm text-ink-soft">{body}</p>}
    </div>
  );
}

export function Spinner({ className }: { className?: string }) {
  return <span className={cn("inline-block size-4 animate-spin rounded-full border-2 border-current border-r-transparent", className)} aria-hidden />;
}
