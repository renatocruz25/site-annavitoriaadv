import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { SectionHeading } from "@/components/common/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { whyUs } from "@/data/why-us";

export function WhyUs() {
  return (
    <section className="relative py-28 lg:py-36">
      <SectionBackgroundImage
        src="/images/diferenciais.png"
        alt="Recepção da Baffi & Monteiro Advocacia"
        overlay="darker"
      />
      <Container className="relative z-10 flex flex-col gap-16">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Por que escolher a Baffi & Monteiro?"
          align="center"
        />

        <RevealGroup
          className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {whyUs.map((item) => {
            const Icon = item.icon;
            return (
              <RevealItem key={item.title} className="group flex gap-5">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/25 text-gold transition-all duration-500 group-hover:border-gold group-hover:shadow-[0_0_30px_-8px_rgba(214,179,106,0.7)]">
                  <Icon className="h-6 w-6" strokeWidth={1.25} />
                </span>
                <div>
                  <h3 className="font-display text-lg text-cream sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    {item.description}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
