import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "h-12 w-full border border-cream/15 bg-cream/[0.03] px-4 text-sm text-cream placeholder:text-mist/70 outline-none transition-colors focus:border-gold/60 focus:bg-cream/[0.05]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
