"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-primary px-6 py-3 text-white shadow-soft hover:bg-[#256829]",
        secondary:
          "border border-brand-primary/20 bg-white px-6 py-3 text-brand-primary hover:border-brand-primary/40 hover:bg-brand-leaf",
        accent:
          "bg-brand-accent px-6 py-3 text-brand-slate hover:bg-[#dd8b05]",
        ghost:
          "px-4 py-2 text-brand-slate hover:bg-white/70",
        link: "px-0 py-0 text-brand-primary hover:text-[#256829]"
      },
      size: {
        default: "text-sm sm:text-base",
        sm: "px-4 py-2 text-sm",
        lg: "px-7 py-3.5 text-base"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
