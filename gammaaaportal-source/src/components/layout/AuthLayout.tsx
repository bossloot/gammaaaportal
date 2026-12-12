import * as React from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ShieldCheck, Users, HeartHandshake } from "lucide-react";
import { Logo, Wordmark, RuleLabel, HeaderCurve, MotifPillars, CornerRibbons } from "@/components/brand/brand";
import { cn } from "@/lib/utils";

/**
 * Auth shell. Mobile: red app header with a curved cream edge, as in the mockup.
 * Desktop: split layout — a branded red panel on the left and the form on cream paper.
 */
export function AuthLayout({
  children, mobileTitle, backTo, hero = false, className,
}: { children: React.ReactNode; mobileTitle?: string; backTo?: string; hero?: boolean; className?: string }) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[minmax(420px,44%)_minmax(0,1fr)]">
      {/* Desktop brand panel */}
      <aside className="brand-gradient relative hidden overflow-hidden lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
        <MotifPillars className="absolute -bottom-6 left-1/2 w-[140%] -translate-x-1/2 text-white/[.05]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_30%,rgba(255,214,160,.18),transparent)]" />
        <div className="relative flex items-center gap-3 text-sm font-semibold text-cream-100/90">
          <ShieldCheck className="size-4 text-gold-300" /> Official Membership Portal
        </div>
        <div className="relative flex flex-col items-center text-center">
          <Logo ring className="size-48 xl:size-56" />
          <Wordmark size="lg" className="mt-7" />
          <RuleLabel className="mt-5">Membership Portal</RuleLabel>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream-100/85">
            Stay connected with your brods and sisses, keep your standing current, and carry your membership wherever you go.
          </p>
        </div>
        <div className="relative grid grid-cols-3 gap-3 text-cream-100">
          {[
            { icon: <ShieldCheck />, t: "Leadership" },
            { icon: <Users />, t: "Friendship" },
            { icon: <HeartHandshake />, t: "Service" },
          ].map((x) => (
            <div key={x.t} className="flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[.06] px-3 py-2.5 text-[13px] font-semibold backdrop-blur [&_svg]:size-4 [&_svg]:text-gold-300">
              {x.icon}
              {x.t}
            </div>
          ))}
        </div>
        <div className="absolute inset-y-0 right-0 w-1.5 bg-gradient-to-b from-gold-300 via-gold-400 to-navy-600" />
      </aside>

      {/* Mobile header */}
      <header className={cn("brand-gradient relative overflow-hidden text-white lg:hidden", hero ? "pb-16 pt-10" : "pb-12 pt-4")}>
        <MotifPillars className="absolute -bottom-2 left-1/2 w-[160%] -translate-x-1/2 text-white/[.05]" />
        {hero ? (
          <div className="relative flex flex-col items-center px-6 text-center">
            <Logo ring className="size-32" />
            <Wordmark size="md" className="mt-4" />
            <RuleLabel className="mt-3">Membership Portal</RuleLabel>
          </div>
        ) : (
          <div className="relative flex h-12 items-center justify-center px-4">
            {backTo && (
              <Link to={backTo} className="absolute left-2 grid size-11 place-items-center rounded-xl hover:bg-white/10" aria-label="Back">
                <ChevronLeft className="size-6" />
              </Link>
            )}
            <span className="flex items-center gap-2 text-[17px] font-semibold">
              <Logo className="size-7" />
              {mobileTitle}
            </span>
          </div>
        )}
        <HeaderCurve />
      </header>

      <main className="cream-paper relative flex min-h-[60dvh] flex-col overflow-hidden lg:min-h-dvh">
        <CornerRibbons className="-bottom-6 -right-10 hidden opacity-90 lg:block" />
        <div className={cn("relative mx-auto flex w-full max-w-[460px] flex-1 flex-col justify-center px-5 pb-12 pt-2 sm:px-6 lg:py-16", className)}>
          {backTo && (
            <Link to={backTo} className="mb-6 hidden w-fit items-center gap-1 text-sm font-semibold text-ink-soft transition hover:text-brand-700 lg:inline-flex">
              <ChevronLeft className="size-4" /> Back
            </Link>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
