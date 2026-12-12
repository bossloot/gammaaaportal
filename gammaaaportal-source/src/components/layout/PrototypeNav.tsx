import * as React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LayoutGrid, X } from "lucide-react";
import { cn } from "@/lib/utils";

const GROUPS = [
  { name: "Onboarding", items: [["1", "Login", "/login"], ["2", "Member Registration", "/register"], ["3", "Forgot Password", "/forgot-password"], ["4", "Pending Approval", "/pending"]] },
  { name: "Member", items: [["5", "Member Dashboard", "/member"], ["6", "General Member Profile", "/profile"], ["7", "MIGS Member Dashboard", "/migs"], ["8", "Digital Membership ID", "/digital-id"], ["+", "Member Dues", "/dues"]] },
  { name: "Admin", items: [["9", "Admin Dashboard", "/admin"], ["10", "Membership Approval", "/admin/approvals"], ["11", "Dues Management", "/admin/dues"]] },
] as const;

/** Floating screen index for design review. Not part of the product UI. */
export function PrototypeNav() {
  const [open, setOpen] = React.useState(false);
  const loc = useLocation();
  const navigate = useNavigate();
  React.useEffect(() => { setOpen(false); }, [loc.pathname]);
  const isMemberMobile = ["/member", "/migs", "/dashboard", "/profile", "/digital-id", "/dues"].includes(loc.pathname);
  return (
    <div className={cn("proto-nav fixed right-4 z-[60] print:hidden", isMemberMobile ? "bottom-[88px] lg:bottom-5" : "bottom-5")}>
      {open && (
        <div className="absolute bottom-14 right-0 w-72 animate-fade-up rounded-2xl border border-cream-300 bg-white p-2 shadow-lift">
          <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-gold-700">Design review · screens</p>
          {GROUPS.map((g) => (
            <div key={g.name} className="py-1">
              <p className="px-3 py-1 text-[11px] font-semibold text-ink-faint">{g.name}</p>
              {g.items.map(([n, label, to]) => (
                <button
                  key={to}
                  onClick={() => navigate(to)}
                  className={cn("flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-ink hover:bg-brand-50", loc.pathname === to && "bg-brand-50 font-semibold text-brand-700")}
                >
                  <span className="grid size-6 place-items-center rounded-md bg-cream-100 text-[11px] font-bold text-ink-soft">{n}</span>
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Design review screens"
        className="flex h-11 items-center gap-2 rounded-full bg-navy-800 px-3.5 sm:pl-3.5 sm:pr-4 text-sm font-semibold text-white shadow-lift ring-2 ring-gold-300/70 transition hover:bg-navy-700"
        aria-expanded={open}
      >
        {open ? <X className="size-4" /> : <LayoutGrid className="size-4" />} <span className="hidden sm:inline">Screens</span>
      </button>
    </div>
  );
}
