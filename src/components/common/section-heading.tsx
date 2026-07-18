import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
  light = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal direction="up">
        <span className="section-label">{eyebrow}</span>
      </Reveal>
      <Reveal direction="up" delay={0.08}>
        <h2
          className={cn(
            "font-display text-4xl leading-[1.08] sm:text-5xl lg:text-[3.4rem]",
            light ? "text-cream" : "text-cream"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal direction="up" delay={0.16}>
          <p
            className={cn(
              "max-w-xl text-base leading-relaxed text-mist",
              align === "center" && "mx-auto"
            )}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
