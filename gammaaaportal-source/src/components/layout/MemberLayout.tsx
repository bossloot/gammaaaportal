import * as React from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { Bell, Home, CreditCard, IdCard, CalendarDays, UserRound, Menu, LogOut, Settings, BookUser, Megaphone, X } from "lucide-react";
import { Logo, HeaderCurve, MotifPillars } from "@/components/brand/brand";
import { MemberAvatar, StatusBadge } from "@/components/shared";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { usePortal } from "@/store/portal";
import { fullName } from "@/data/sample";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

const NAV = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/digital-id", label: "Digital ID", icon: IdCard },
  { to: "/dues", label: "Dues", icon: CreditCard },
  { to: "/dashboard#events", label: "Events", icon: CalendarDays },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export function MemberLayout({ children, title, hero }: { children: React.ReactNode; title?: string; hero?: React.ReactNode }) {
  const { me } = usePortal();
  const navigate = useNavigate();
  const toast = useToast();
  const [drawer, setDrawer] = React.useState(false);
  const name = fullName(me);

  return (
    <div className="cream-paper min-h-dvh pb-24 lg:pb-12">
      <header className="brand-gradient relative overflow-hidden text-white">
        <MotifPillars className="absolute -bottom-6 right-0 w-[900px] text-white/[.045]" />
        <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 lg:h-20 lg:px-6">
          <button className="grid size-11 place-items-center rounded-xl hover:bg-white/10 lg:hidden" onClick={() => setDrawer(true)} aria-label="Open menu">
            <Menu className="size-6" />
          </button>
          <Link to="/dashboard" className="flex items-center gap-3">
            <Logo className="hidden size-12 lg:block" />
            <div className="hidden leading-tight lg:block">
              <div className="font-display text-[15px] font-black">Alpha Phi Omega</div>
              <div className="text-[12.5px] font-semibold text-cream-100/85">Gamma Alumni Portal</div>
            </div>
          </Link>
          <div className="flex-1 text-center text-[17px] font-semibold lg:hidden">{title ?? "Gamma Alumni Portal"}</div>
          <nav className="ml-8 hidden flex-1 items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end
                className={({ isActive }) =>
                  cn(
                    "relative rounded-lg px-3.5 py-2 text-sm font-semibold text-cream-100/85 transition hover:bg-white/10 hover:text-white",
                    isActive && !n.to.includes("#") && "bg-white/15 text-white after:absolute after:inset-x-3 after:-bottom-[13px] after:h-[3px] after:rounded-full after:bg-gold-300"
                  )
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button
            className="relative grid size-11 place-items-center rounded-xl hover:bg-white/10"
            aria-label="Notifications, 3 unread"
            onClick={() => toast({ title: "3 new notifications", description: "Homecoming RSVP closes Dec 15 · 2027 dues now open · New announcement", tone: "info" })}
          >
            <Bell className="size-[22px]" />
            <span className="absolute right-2 top-2 size-2.5 rounded-full bg-gold-300 ring-2 ring-brand-600" />
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger className="hidden items-center gap-2.5 rounded-xl py-1.5 pl-1.5 pr-3 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-gold-300 lg:flex">
              <MemberAvatar name={name} ring="white" className="size-9 text-xs" />
              <span className="text-left text-sm font-semibold leading-tight">
                {me.firstName}
                <span className="block text-[11px] font-medium text-cream-100/80">{me.status === "migs" ? "MIGS" : "General Member"}</span>
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>{name}</DropdownMenuLabel>
              <DropdownMenuItem onSelect={() => navigate("/profile")}><UserRound /> My Profile</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => navigate("/digital-id")}><IdCard /> Digital ID</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => navigate("/profile#settings")}><Settings /> Account settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => navigate("/login")}><LogOut /> Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {hero && <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-2 lg:px-6 lg:pb-20 lg:pt-6">{hero}</div>}
        {!hero && <div className="h-8" />}
        <HeaderCurve />
      </header>

      <main className={cn("relative mx-auto max-w-6xl px-4 lg:px-6", hero ? "-mt-10 lg:-mt-14" : "-mt-4")}>{children}</main>

      {/* Mobile bottom navigation */}
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-800/20 bg-gradient-to-b from-brand-600 to-brand-700 pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-8px_24px_-12px_rgba(59,13,5,.5)] lg:hidden">
        <ul className="mx-auto grid max-w-md grid-cols-5">
          {NAV.map((n) => (
            <li key={n.to}>
              <NavLink
                to={n.to}
                end
                className={({ isActive }) =>
                  cn("flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold text-cream-100/75 transition", isActive && !n.to.includes("#") && "text-white")
                }
              >
                {({ isActive }) => (
                  <>
                    <span className={cn("grid h-7 w-12 place-items-center rounded-full transition", isActive && !n.to.includes("#") && "bg-white/20")}>
                      <n.icon className="size-[21px]" />
                    </span>
                    {n.label}
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal aria-label="Menu">
          <div className="absolute inset-0 animate-fade-in bg-brand-950/50" onClick={() => setDrawer(false)} />
          <div className="brand-gradient absolute inset-y-0 left-0 flex w-[84%] max-w-xs animate-slide-in-left flex-col text-white">
            <div className="flex items-center justify-between p-4">
              <Logo className="size-14" />
              <button onClick={() => setDrawer(false)} className="grid size-11 place-items-center rounded-xl hover:bg-white/10" aria-label="Close menu">
                <X className="size-5" />
              </button>
            </div>
            <div className="flex items-center gap-3 border-y border-white/15 px-4 py-4">
              <MemberAvatar name={name} ring="white" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{name}</p>
                <StatusBadge status={me.status} className="mt-1" />
              </div>
            </div>
            <ul className="flex-1 space-y-1 p-3">
              {[...NAV, { to: "/dashboard#announcements", label: "Announcements", icon: Megaphone }, { to: "/dashboard", label: "Member Directory", icon: BookUser }].map((n) => (
                <li key={n.label}>
                  <Link to={n.to} onClick={() => setDrawer(false)} className="flex h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold text-cream-100 hover:bg-white/10">
                    <n.icon className="size-5 text-gold-300" /> {n.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/login" className="m-3 flex h-12 items-center gap-3 rounded-xl px-3 font-semibold text-cream-100 hover:bg-white/10">
              <LogOut className="size-5" /> Log out
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
