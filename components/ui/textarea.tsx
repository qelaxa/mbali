import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps =
  React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "min-h-[144px] w-full rounded-3xl border border-brand-primary/15 bg-white px-4 py-3 text-sm text-brand-slate shadow-sm transition-colors placeholder:text-brand-muted/80 hover:border-brand-primary/25 focus-visible:border-brand-primary",
          className
        )}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";

export { Textarea };
