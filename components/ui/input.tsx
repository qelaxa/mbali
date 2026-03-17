import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "flex h-12 w-full rounded-2xl border border-brand-primary/15 bg-white px-4 text-sm text-brand-slate shadow-sm transition-colors placeholder:text-brand-muted/80 hover:border-brand-primary/25 focus-visible:border-brand-primary",
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input };
