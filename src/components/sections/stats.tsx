import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Container } from "@/components/common/container";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";
import { stats } from "@/data/stats";

export function Stats() {
  return (
    <section
      id="numeros"
      className="relative border-y border-gold/10 bg-ink-soft py-20"
    >
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 0%, rgba(91,16,39,0.35), transparent 60%)",
        }}
      />
      <Container className="relative">
        <RevealGroup
          className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-8"
          stagger={0.12}
        >
          {stats.map((stat) => (
            <RevealItem
              key={stat.label}
              className={cn(
                "text-center lg:text-left",
                stat.type === "text" && "col-span-2 lg:col-span-1"
              )}
            >
              <p
                className={cn(
                  "font-display text-gold",
                  stat.type === "text"
                    ? "text-3xl sm:text-4xl lg:text-5xl"
                    : "text-4xl sm:text-5xl lg:text-6xl"
                )}
              >
                {stat.type === "number" ? (
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals ?? 0}
                  />
                ) : (
                  stat.value
                )}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-mist sm:text-sm">
                {stat.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
