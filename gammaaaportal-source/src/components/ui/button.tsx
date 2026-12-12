import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-semibold transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100 disabled:pointer-events-none disabled:opacity-50 active:scale-[.98] [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gradient-to-b from-brand-500 to-brand-600 text-white shadow-button hover:from-brand-600 hover:to-brand-700",
        outline: "border-[1.5px] border-brand-600 bg-white/70 text-brand-700 hover:bg-brand-50",
        secondary: "bg-cream-200 text-ink hover:bg-cream-300",
        ghost: "text-ink-soft hover:bg-cream-200 hover:text-ink",
        gold: "bg-gradient-to-b from-gold-300 to-gold-400 text-brand-950 shadow-[0_6px_14px_-6px_rgba(164,115,23,.6)] hover:from-gold-400 hover:to-gold-500",
        navy: "bg-navy-600 text-white hover:bg-navy-700 shadow-[0_6px_14px_-6px_rgba(27,51,85,.6)]",
        success: "bg-emerald-600 text-white hover:bg-emerald-700",
        destructive: "bg-white border-[1.5px] border-red-200 text-red-700 hover:bg-red-50",
        link: "text-navy-600 underline-offset-4 hover:underline px-0 h-auto",
        onBrand: "bg-white/10 text-white border border-white/25 hover:bg-white/20 backdrop-blur",
      },
      size: {
        default: "h-11 px-5 text-[15px]",
        sm: "h-9 px-3.5 text-[13px] rounded-lg",
        xs: "h-8 px-3 text-xs rounded-lg",
        lg: "h-12 px-6 text-base",
        icon: "size-10 rounded-xl",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
});
Button.displayName = "Button";
export { Button, buttonVariants };
