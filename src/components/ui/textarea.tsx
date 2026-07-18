import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "min-h-32 w-full resize-none border border-cream/15 bg-cream/[0.03] px-4 py-3 text-sm text-cream placeholder:text-mist/70 outline-none transition-colors focus:border-gold/60 focus:bg-cream/[0.05]",
        className
      )}
      {...props}
    />
  );
});
Textarea.displayName = "Textarea";

export { Textarea };
