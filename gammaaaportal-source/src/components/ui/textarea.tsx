import * as React from "react";
import { cn } from "@/lib/utils";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, ref) => (
  <textarea
    ref={ref}
    className={cn("min-h-[96px] w-full rounded-xl border-[1.5px] border-cream-300 bg-white px-3.5 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint/80 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10", className)}
    {...p}
  />
));
Textarea.displayName = "Textarea";
