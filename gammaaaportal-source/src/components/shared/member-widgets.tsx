import { Link } from "react-router-dom";
import { UserRound, IdCard, CreditCard, CalendarDays, Megaphone, BookUser, Lock, MapPin, Clock, Pin, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ANNOUNCEMENTS, EVENTS } from "@/data/sample";
import { cn, fmtDate } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";
import { SectionTitle } from "@/components/shared";

export function QuickActions() {
  const toast = useToast();
  const items = [
    { to: "/profile", label: "My Profile", icon: UserRound },
    { to: "/digital-id", label: "Digital ID", icon: IdCard },
    { to: "/dues", label: "Dues / Payments", icon: CreditCard },
    { to: "#events", label: "Events", icon: CalendarDays },
    { to: "#announcements", label: "Announcements", icon: Megaphone },
    { to: "", label: "Member Directory", icon: BookUser },
  ];
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {items.map((i) => {
        const inner = (
          <>
            <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-all duration-200 group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white">
              <i.icon className="size-6" />
            </span>
            <span className="text-center text-[12.5px] font-semibold leading-tight text-ink">{i.label}</span>
          </>
        );
        const cls = "group flex min-h-[112px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-cream-300/70 bg-white p-3 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-2 focus-visible:ring-brand-500";
        if (!i.to)
          return (
            <button key={i.label} className={cls} onClick={() => toast({ title: "Member Directory comes next", description: "Planned for the phase after design approval.", tone: "info" })}>
              {inner}
            </button>
          );
        if (i.to.startsWith("#"))
          return (
            <button key={i.label} className={cls} onClick={() => document.getElementById(i.to.slice(1))?.scrollIntoView({ behavior: "smooth" })}>
              {inner}
            </button>
          );
        return <Link key={i.label} to={i.to} className={cls}>{inner}</Link>;
      })}
    </div>
  );
}

export function EventsList({ migs }: { migs: boolean }) {
  const toast = useToast();
  return (
    <section id="events" className="scroll-mt-24">
      <SectionTitle action={<Button variant="link" size="sm">View calendar</Button>}>Upcoming Events</SectionTitle>
      <div className="space-y-3">
        {EVENTS.map((e) => {
          const locked = e.migsOnly && !migs;
          const d = new Date(e.date + "T00:00:00");
          return (
            <Card key={e.id} className={cn("flex items-center gap-4 p-3.5 transition hover:shadow-lift", locked && "bg-cream-50")}>
              <div className={cn("flex w-14 shrink-0 flex-col items-center rounded-xl py-2 text-center", locked ? "bg-cream-200 text-ink-faint" : "bg-gradient-to-b from-brand-500 to-brand-700 text-white")}>
                <span className="text-[11px] font-bold uppercase tracking-wider opacity-90">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                <span className="font-display text-xl font-black leading-none">{d.getDate()}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="neutral" className="text-[11px]">{e.tag}</Badge>
                  {e.migsOnly && <Badge variant="gold" className="text-[11px]">MIGS only</Badge>}
                </div>
                <p className={cn("mt-1 truncate font-semibold", locked ? "text-ink-soft" : "text-ink")}>{e.title}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12.5px] text-ink-faint">
                  <span className="flex items-center gap-1"><Clock className="size-3.5" />{e.time}</span>
                  <span className="flex min-w-0 items-center gap-1"><MapPin className="size-3.5 shrink-0" /><span className="truncate">{e.venue}</span></span>
                </p>
              </div>
              {locked ? (
                <span className="hidden items-center gap-1.5 text-xs font-semibold text-ink-faint sm:flex"><Lock className="size-4" /> MIGS only</span>
              ) : (
                <Button size="sm" variant="outline" className="shrink-0" onClick={() => toast({ title: "You're going!", description: `RSVP saved for ${e.title}.` })}>RSVP</Button>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}

export function Announcements() {
  return (
    <section id="announcements" className="scroll-mt-24">
      <SectionTitle>Announcements</SectionTitle>
      <Card className="divide-y divide-cream-200">
        {ANNOUNCEMENTS.map((a) => (
          <button key={a.id} className="group flex w-full gap-3 p-4 text-left transition hover:bg-cream-50">
            <span className={cn("mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl", a.pinned ? "bg-gold-100 text-gold-600" : "bg-navy-50 text-navy-600")}>
              {a.pinned ? <Pin className="size-4" /> : <Megaphone className="size-4" />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-ink-faint">{a.category} · {fmtDate(a.date, { month: "short", day: "numeric" })}</p>
              <p className="mt-0.5 font-semibold leading-snug text-ink group-hover:text-brand-700">{a.title}</p>
              <p className="mt-1 line-clamp-2 text-[13px] text-ink-soft">{a.body}</p>
            </div>
            <ChevronRight className="mt-2 size-4 shrink-0 text-ink-faint transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
          </button>
        ))}
      </Card>
    </section>
  );
}
