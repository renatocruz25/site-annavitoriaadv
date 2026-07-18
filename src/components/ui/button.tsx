"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide uppercase transition-all duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        gold: "btn-gold text-ink shadow-[0_10px_30px_-10px_rgba(214,179,106,0.55)] hover:shadow-[0_14px_40px_-10px_rgba(214,179,106,0.7)]",
        outline:
          "border border-gold/40 text-cream hover:border-gold hover:bg-gold/5",
        ghost: "text-cream hover:text-gold",
        wine: "bg-wine text-cream hover:bg-wine-light shadow-[0_10px_30px_-12px_rgba(91,16,39,0.8)]",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-5 text-xs",
        lg: "h-14 px-9 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, onClick, children, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    function handleClick(event: React.MouseEvent<HTMLElement>) {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const diameter = Math.max(rect.width, rect.height);
      const circle = document.createElement("span");
      circle.className = "ripple";
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${event.clientX - rect.left - diameter / 2}px`;
      circle.style.top = `${event.clientY - rect.top - diameter / 2}px`;
      target.querySelector(".ripple")?.remove();
      target.appendChild(circle);
      window.setTimeout(() => circle.remove(), 700);
      onClick?.(event as React.MouseEvent<HTMLButtonElement>);
    }

    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size, className }),
          "ripple-surface"
        )}
        ref={ref}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
