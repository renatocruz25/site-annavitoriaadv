import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Fundo fotográfico full-bleed para uma <section>. A section não deve
 * definir bg-color própria (ou deve vir só como fallback antes do load) —
 * este bloco precisa ser o primeiro filho, e o restante do conteúdo da
 * section precisa de `relative z-10` para ficar por cima.
 */
export function SectionBackgroundImage({
  src,
  alt,
  overlay = "dark",
  priority = false,
}: {
  src: string;
  alt: string;
  overlay?: "dark" | "wine" | "darker";
  priority?: boolean;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="100vw"
        className="object-cover"
      />
      <div
        className={cn(
          "absolute inset-0",
          overlay === "wine" &&
            "bg-[linear-gradient(160deg,rgba(62,10,26,0.88)_0%,rgba(15,17,21,0.93)_75%)]",
          overlay === "dark" && "bg-ink/80",
          overlay === "darker" && "bg-ink/90"
        )}
      />
      <div className="noise-overlay" />
    </div>
  );
}
