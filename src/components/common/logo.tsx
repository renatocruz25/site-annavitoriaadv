import Link from "next/link";
import { Scale } from "lucide-react";

import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center gap-3 font-display text-cream",
        className
      )}
    >
      <span className="flex h-9 w-9 items-center justify-center border border-gold/50 text-gold transition-colors duration-300 group-hover:border-gold">
        <Scale className="h-4 w-4" strokeWidth={1.5} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-base tracking-wide sm:text-lg">
          Baffi <span className="text-gold">&amp;</span> Monteiro
        </span>
        <span className="mt-1 text-[0.6rem] font-sans font-medium uppercase tracking-[0.35em] text-mist">
          Advocacia
        </span>
      </span>
    </Link>
  );
}
