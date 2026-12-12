import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  trailing?: React.ReactNode;
  invalid?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, icon, trailing, invalid, ...props }, ref) => (
  <div
    className={cn(
      "group flex h-12 w-full items-center gap-3 rounded-xl border-[1.5px] border-cream-300 bg-white px-3.5 transition-all duration-200",
      "focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 hover:border-cream-400",
      invalid && "border-red-400 focus-within:border-red-500 focus-within:ring-red-500/10",
      props.disabled && "opacity-60",
      className
    )}
  >
    {icon && <span className="text-ink-faint transition-colors group-focus-within:text-brand-600 [&_svg]:size-[18px]" aria-hidden>{icon}</span>}
    <input
      ref={ref}
      className="h-full w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-faint/80"
      aria-invalid={invalid || undefined}
      {...props}
    />
    {trailing}
  </div>
));
Input.displayName = "Input";
export { Input };
