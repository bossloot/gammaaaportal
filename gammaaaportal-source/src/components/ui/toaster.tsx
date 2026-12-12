import * as React from "react";
import { CheckCircle2, Info, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type Toast = { id: number; title: string; description?: string; tone?: "success" | "info" | "warning" };
const ToastCtx = React.createContext<(t: Omit<Toast, "id">) => void>(() => {});
export const useToast = () => React.useContext(ToastCtx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<Toast[]>([]);
  const push = React.useCallback((t: Omit<Toast, "id">) => {
    const id = Date.now() + Math.random();
    setToasts((s) => [...s.slice(-2), { ...t, id }]);
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), 4200);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-[100] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:items-end sm:pr-6">
        {toasts.map((t) => {
          const Icon = t.tone === "warning" ? AlertTriangle : t.tone === "info" ? Info : CheckCircle2;
          return (
            <div key={t.id} className="pointer-events-auto flex w-full max-w-sm animate-toast-in items-start gap-3 rounded-2xl border border-cream-300 bg-white p-4 shadow-lift">
              <span className={cn("mt-0.5 grid size-8 shrink-0 place-items-center rounded-full", t.tone === "warning" ? "bg-amber-50 text-amber-700" : t.tone === "info" ? "bg-navy-50 text-navy-600" : "bg-emerald-50 text-emerald-700")}>
                <Icon className="size-[18px]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{t.title}</p>
                {t.description && <p className="mt-0.5 text-[13px] text-ink-soft">{t.description}</p>}
              </div>
              <button onClick={() => setToasts((s) => s.filter((x) => x.id !== t.id))} className="rounded-md p-1 text-ink-faint hover:bg-cream-200" aria-label="Dismiss">
                <X className="size-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}
