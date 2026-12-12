import logoUrl from "@/assets/gamma-logo.webp";
import { cn } from "@/lib/utils";

export function Logo({ className, ring = false }: { className?: string; ring?: boolean }) {
  return (
    <img
      src={logoUrl}
      alt="Gamma Chapter Alumni Association seal"
      className={cn("select-none object-contain", ring && "rounded-full drop-shadow-[0_8px_18px_rgba(59,13,5,.35)]", className)}
      draggable={false}
    />
  );
}

/** Serif stacked wordmark, used on brand panels */
export function Wordmark({ className, size = "md", tone = "light" }: { className?: string; size?: "sm" | "md" | "lg"; tone?: "light" | "dark" }) {
  return (
    <div className={cn("font-display leading-tight", tone === "light" ? "text-white" : "text-ink", className)}>
      <div className={cn("font-black", size === "lg" ? "text-3xl xl:text-[40px]" : size === "md" ? "text-2xl" : "text-[15px]")}>Alpha Phi Omega</div>
      <div className={cn("font-bold", size === "lg" && "mt-1.5", size === "lg" ? "text-2xl xl:text-[30px]" : size === "md" ? "text-xl" : "text-[13px]", tone === "light" ? "text-cream-100" : "text-ink-soft")}>
        Gamma Alumni Association
      </div>
    </div>
  );
}

/** "—— Membership Portal ——" label with gold hairlines, straight from the mockup */
export function RuleLabel({ children, className, tone = "light" }: { children: React.ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px w-8 bg-gold-300" />
      <span className={cn("text-[13px] font-semibold tracking-[0.18em] uppercase", tone === "light" ? "text-gold-200" : "text-gold-600")}>{children}</span>
      <span className="h-px w-8 bg-gold-300" />
    </div>
  );
}

/** Cream curve with gold + navy ribbons that closes every red header (the mockup's signature) */
export function HeaderCurve({ className, fill = "#FBF6EC" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={cn("pointer-events-none absolute inset-x-0 -bottom-px h-10 w-full sm:h-14", className)}>
      <path d="M0 70 C 360 130 1000 20 1440 58 L1440 120 L0 120 Z" fill={fill} />
      <path d="M0 70 C 360 130 1000 20 1440 58" fill="none" stroke="#E2AF3A" strokeWidth="5" />
      <path d="M760 66 C 1040 32 1260 40 1440 58" fill="none" stroke="#22406A" strokeWidth="5" opacity=".9" transform="translate(0 8)" />
    </svg>
  );
}

/** Gold + navy sweeping ribbons for corners of cream canvases */
export function CornerRibbons({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 400 220" aria-hidden className={cn("pointer-events-none absolute h-40 w-72", flip && "-scale-x-100", className)}>
      <path d="M0 220 C 120 160 260 150 400 40 L400 70 C 270 170 130 190 0 220 Z" fill="#E2AF3A" opacity=".9" />
      <path d="M60 220 C 170 180 300 160 400 90 L400 120 C 300 190 190 205 60 220 Z" fill="#22406A" />
      <path d="M140 220 C 230 200 320 180 400 140 L400 220 Z" fill="#C8360D" opacity=".95" />
    </svg>
  );
}

export function MotifPillars({ className }: { className?: string }) {
  // Abstracted colonnade from the seal, used as a faint watermark on red panels
  return (
    <svg viewBox="0 0 600 260" aria-hidden className={cn("pointer-events-none", className)} fill="currentColor">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <g key={i} transform={`translate(${20 + i * 74} 0)`}>
          <rect x="0" y="40" width="44" height="10" rx="2" />
          <rect x="6" y="50" width="32" height="180" />
          <rect x="-4" y="230" width="52" height="14" rx="2" />
        </g>
      ))}
      <path d="M0 40 L300 0 L600 40 Z" />
    </svg>
  );
}
