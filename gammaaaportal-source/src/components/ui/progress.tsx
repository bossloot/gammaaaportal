import * as ProgressPrimitive from "@radix-ui/react-progress";
import { cn } from "@/lib/utils";

export function Progress({ value = 0, className, barClassName, label }: { value?: number; className?: string; barClassName?: string; label?: string }) {
  return (
    <ProgressPrimitive.Root value={value} aria-label={label} className={cn("relative h-2 w-full overflow-hidden rounded-full bg-cream-200", className)}>
      <ProgressPrimitive.Indicator
        className={cn("h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-600 transition-[width] duration-700 ease-out", barClassName)}
        style={{ width: `${value}%` }}
      />
    </ProgressPrimitive.Root>
  );
}
