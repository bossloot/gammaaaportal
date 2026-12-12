import { Link, useLocation } from "react-router-dom";
import { Check, Hourglass, IdCard, PartyPopper, Mail, Phone, LogOut, PencilLine, FileSearch } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const TIMELINE = [
  { icon: Check, title: "Application submitted", body: "Dec 12, 2026 · 10:42 AM", state: "done" },
  { icon: FileSearch, title: "Membership Committee review", body: "Checking your details against the chapter roster", state: "current" },
  { icon: IdCard, title: "APO ID & batch verification", body: "Confirmed with your batch representative", state: "todo" },
  { icon: PartyPopper, title: "Account activated", body: "Full portal access; then settle the ₱2,000 one-time membership fee", state: "todo" },
] as const;

export default function PendingApproval() {
  const loc = useLocation() as { state?: { name?: string; email?: string } };
  const name = loc.state?.name ?? "Maria";
  const email = loc.state?.email ?? "maria.santos@email.com";
  return (
    <AuthLayout mobileTitle="Application Status" className="lg:max-w-[520px]">
      <div className="animate-fade-up">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <span className="relative grid size-16 place-items-center rounded-2xl bg-gradient-to-b from-gold-300 to-gold-400 text-brand-950 shadow-[0_10px_24px_-10px_rgba(164,115,23,.7)]">
            <Hourglass className="size-8" />
            <span className="absolute -right-1 -top-1 size-4 animate-ping rounded-full bg-brand-500/60" />
            <span className="absolute -right-1 -top-1 size-4 rounded-full bg-brand-600 ring-2 ring-cream-100" />
          </span>
          <Badge variant="warning" className="mt-5">Pending admin approval</Badge>
          <h1 className="mt-2 text-[26px] font-black text-navy-800 lg:text-[30px]">Thank you, {name}!</h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            Your application is with the Membership Committee. We'll email <span className="font-semibold text-ink">{email}</span> once it's approved — usually within <span className="font-semibold text-ink">3–5 business days</span>.
          </p>
        </div>

        <Card className="mt-6 p-5">
          <ol className="relative space-y-5">
            {TIMELINE.map((t, i) => (
              <li key={t.title} className="relative flex gap-4">
                {i < TIMELINE.length - 1 && (
                  <span className={cn("absolute left-[17px] top-10 h-[calc(100%-12px)] w-0.5", t.state === "done" ? "bg-brand-500" : "bg-cream-300")} />
                )}
                <span
                  className={cn(
                    "relative z-10 grid size-9 shrink-0 place-items-center rounded-full border-2 [&_svg]:size-4",
                    t.state === "done" && "border-brand-600 bg-brand-600 text-white",
                    t.state === "current" && "border-brand-500 bg-brand-50 text-brand-600 ring-4 ring-brand-500/10",
                    t.state === "todo" && "border-cream-300 bg-white text-ink-faint"
                  )}
                >
                  <t.icon />
                </span>
                <div className="pt-1">
                  <p className={cn("text-[15px] font-semibold", t.state === "todo" ? "text-ink-faint" : "text-ink")}>
                    {t.title} {t.state === "current" && <span className="ml-1 text-xs font-bold text-brand-600">· In progress</span>}
                  </p>
                  <p className="text-[13px] text-ink-soft">{t.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <div className="mt-4 rounded-2xl border border-cream-300 bg-white/70 p-4 text-sm">
          <p className="font-semibold text-ink">Questions about your application?</p>
          <div className="mt-2 flex flex-col gap-1.5 text-ink-soft sm:flex-row sm:gap-5">
            <span className="flex items-center gap-2"><Mail className="size-4 text-brand-600" /> membership@gammaalumni.org</span>
            <span className="flex items-center gap-2"><Phone className="size-4 text-brand-600" /> +63 917 000 0000</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="outline" asChild><Link to="/register"><PencilLine /> Edit application</Link></Button>
          <Button variant="secondary" asChild><Link to="/login"><LogOut /> Log out</Link></Button>
        </div>
      </div>
    </AuthLayout>
  );
}
