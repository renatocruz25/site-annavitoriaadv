import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { SectionHeading } from "@/components/common/section-heading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { practiceAreas } from "@/data/practice-areas";

export function PracticeAreas() {
  return (
    <section id="areas-de-atuacao" className="relative py-28 lg:py-36">
      <SectionBackgroundImage
        src="/images/areas-de-atuacao.jpeg"
        alt="Equipe da Baffi & Monteiro trabalhando no escritório"
        overlay="darker"
      />
      <Container className="relative z-10 flex flex-col gap-16">
        <SectionHeading
          eyebrow="Áreas de Atuação"
          title="Especialização que cobre os momentos decisivos da sua vida."
          description="Cada área é conduzida com profundidade técnica e atenção às particularidades do seu caso."
        />

        <RevealGroup
          className="grid gap-px overflow-hidden border border-gold/10 bg-gold/10 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {practiceAreas.map((area) => {
            const Icon = area.icon;
            return (
              <RevealItem key={area.slug}>
                <Link
                  href={`/areas-de-atuacao/${area.slug}`}
                  className="card-lift group relative flex h-full flex-col justify-between gap-10 bg-ink p-8 sm:p-9"
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 20% 0%, rgba(214,179,106,0.12), transparent 60%)",
                    }}
                  />
                  <div className="relative flex flex-col gap-6">
                    <Icon
                      className="h-9 w-9 text-gold transition-transform duration-500 group-hover:-translate-y-1"
                      strokeWidth={1.25}
                    />
                    <div>
                      <h3 className="font-display text-xl text-cream sm:text-2xl">
                        {area.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mist">
                        {area.summary}
                      </p>
                    </div>
                  </div>

                  <div className="relative flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-gold">
                      Saiba mais
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </div>

                  <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold via-gold-soft to-transparent transition-transform duration-500 group-hover:scale-x-100" />
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </Container>
    </section>
  );
}
