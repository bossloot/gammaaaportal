import * as React from "react";
import { NavLink, Link } from "react-router-dom";
import { LayoutDashboard, UserCheck, Users, Wallet, BarChart3, Settings, LogOut, Menu, Bell, Search, X } from "lucide-react";
import { Logo } from "@/components/brand/brand";
import { MemberAvatar } from "@/components/shared";
import { usePortal } from "@/store/portal";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  const { counts } = usePortal();
  const toast = useToast();
  const soon = (label: string) => () => toast({ title: `${label} is outside this design round`, description: "Included in the next phase after design approval.", tone: "info" });
  const items = [
    { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/approvals", label: "Membership Approval", icon: UserCheck, badge: counts.pending },
    { to: "/admin/dues", label: "Dues Management", icon: Wallet },
  ];
  const later = [
    { label: "Members", icon: Users },
    { label: "Reports", icon: BarChart3 },
    { label: "Settings", icon: Settings },
  ];
  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <div className="flex flex-col items-center px-6 pb-6 pt-8 text-center">
        <Logo ring className="size-24" />
        <p className="mt-3 font-display text-[17px] font-black leading-tight">Alpha Phi Omega</p>
        <p className="font-display text-[14px] font-bold leading-tight text-cream-100/90">Gamma Alumni Association</p>
        <span className="mt-3 rounded-full border border-gold-300/40 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-200">Admin Console</span>
      </div>
      <nav className="flex-1 space-y-1 px-3" aria-label="Admin">
        {items.map((i) => (
          <NavLink
            key={i.to}
            to={i.to}
            end
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex h-11 items-center gap-3 rounded-xl px-3 text-[14px] font-semibold text-cream-100/90 transition hover:bg-white/10 hover:text-white",
                isActive && "bg-cream-50 text-brand-700 shadow-[0_6px_16px_-8px_rgba(0,0,0,.5)] hover:bg-cream-50 hover:text-brand-700"
              )
            }
          >
            <i.icon className="size-[19px]" />
            <span className="flex-1">{i.label}</span>
            {!!i.badge && <span className="rounded-full bg-gold-300 px-2 py-0.5 text-[11px] font-bold text-brand-950">{i.badge}</span>}
          </NavLink>
        ))}
        <div className="mx-3 my-3 h-px bg-white/15" />
        {later.map((i) => (
          <button key={i.label} onClick={soon(i.label)} className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-[14px] font-semibold text-cream-100/70 transition hover:bg-white/10 hover:text-white">
            <i.icon className="size-[19px]" /> {i.label}
          </button>
        ))}
      </nav>
      <Link to="/login" className="relative z-10 m-3 flex h-11 items-center gap-3 rounded-xl px-3 text-[14px] font-semibold text-cream-100/90 hover:bg-white/10">
        <LogOut className="size-[19px]" /> Log Out
      </Link>
      <svg viewBox="0 0 300 80" className="pointer-events-none absolute -bottom-1 left-0 w-full" aria-hidden preserveAspectRatio="none">
        <path d="M0 50 C 100 20 200 30 300 10 L300 80 L0 80Z" fill="#22406A" />
        <path d="M0 50 C 100 20 200 30 300 10" stroke="#E2AF3A" strokeWidth="5" fill="none" />
      </svg>
    </div>
  );
}

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const toast = useToast();
  return (
    <div className="min-h-dvh bg-cream-100 lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <aside className="brand-gradient-soft sticky top-0 hidden h-dvh text-white lg:block">
        <SidebarBody />
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal aria-label="Admin menu">
          <div className="absolute inset-0 animate-fade-in bg-brand-950/50" onClick={() => setOpen(false)} />
          <div className="brand-gradient-soft absolute inset-y-0 left-0 w-[84%] max-w-[300px] animate-slide-in-left text-white">
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-xl hover:bg-white/10" aria-label="Close menu">
              <X className="size-5" />
            </button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
      <div className="relative min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-cream-300/80 bg-cream-50/90 px-4 backdrop-blur lg:px-8">
          <button className="grid size-11 place-items-center rounded-xl text-ink hover:bg-cream-200 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="size-6" />
          </button>
          <Logo className="size-9 lg:hidden" />
          <label className="ml-auto hidden h-10 w-full max-w-sm items-center gap-2 rounded-xl border border-cream-300 bg-white px-3 text-sm text-ink-faint focus-within:border-brand-500 md:flex lg:ml-0">
            <Search className="size-4" />
            <input className="w-full bg-transparent text-ink outline-none placeholder:text-ink-faint" placeholder="Search members, APO ID, batch…" aria-label="Search" />
            <kbd className="rounded border border-cream-300 px-1.5 text-[10px] font-semibold">/</kbd>
          </label>
          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => toast({ title: "No new admin alerts", tone: "info" })} className="relative grid size-10 place-items-center rounded-xl text-ink-soft hover:bg-cream-200" aria-label="Notifications">
              <Bell className="size-5" />
              <span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-brand-600" />
            </button>
            <div className="flex items-center gap-2.5 rounded-xl py-1 pl-1 pr-3">
              <MemberAvatar name="Ramon Tolentino" className="size-9 text-xs" />
              <div className="hidden text-sm leading-tight sm:block">
                <p className="font-semibold text-ink">Ramon Tolentino</p>
                <p className="text-[11px] text-ink-faint">Membership Chair</p>
              </div>
            </div>
          </div>
        </header>
        <main className="relative mx-auto max-w-[1240px] p-4 pb-24 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
