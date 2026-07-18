import { Scale } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Retrato provisório em degradê com iniciais/monograma, usado onde uma foto
 * real ainda não foi fornecida. Basta trocar por <Image src="/images/..." />
 * quando as fotos definitivas estiverem disponíveis.
 */
export function PlaceholderPortrait({
  initials,
  className,
  variant = "wine",
}: {
  initials?: string;
  className?: string;
  variant?: "wine" | "ink";
}) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden",
        variant === "wine"
          ? "bg-[linear-gradient(155deg,#3e0a1a_0%,#0f1115_75%)]"
          : "bg-[linear-gradient(155deg,#1a1d24_0%,#0f1115_80%)]",
        className
      )}
    >
      <div className="noise-overlay" />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(214,179,106,0.25), transparent 55%)",
        }}
      />
      <div className="pointer-events-none absolute inset-4 border border-gold/25" />
      {initials ? (
        <span className="font-display text-6xl text-gold-soft/90 sm:text-7xl">
          {initials}
        </span>
      ) : (
        <Scale className="h-14 w-14 text-gold-soft/70" strokeWidth={1.25} />
      )}
    </div>
  );
}
