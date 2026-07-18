import type { Metadata } from "next";
import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";

import { Container } from "@/components/common/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/config/site.config";
import { differentiators, experienceCases } from "@/data/results";

export const metadata: Metadata = {
  title: "Resultados e Experiência",
  description:
    "Conheça a experiência e os diferenciais da Baffi & Monteiro Advocacia em Direito Trabalhista, Previdenciário, Cível e de Família.",
};

export default function ResultadosPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-16 pt-40 lg:pt-48">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(214,179,106,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(214,179,106,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute -left-40 top-0 h-[26rem] w-[26rem] rounded-full bg-wine/25 blur-[140px]" />
        <div className="noise-overlay" />
        <Container className="relative">
          <Reveal direction="up">
            <span className="section-label">Resultados &amp; Experiência</span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h1 className="mt-6 max-w-2xl font-display text-4xl leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
              Experiência que sustenta cada estratégia.
            </h1>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Apresentamos aqui a atuação e os diferenciais do nosso
              escritório nas quatro áreas em que atuamos.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.24}>
            <div className="mt-8 flex items-start gap-3 border border-gold/15 bg-ink-soft p-5 sm:max-w-xl">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p className="text-xs leading-relaxed text-mist">
                Em conformidade com o Código de Ética da OAB, esta página não
                promete resultados nem menciona casos específicos de
                clientes. As informações abaixo descrevem apenas a área de
                atuação e a experiência do escritório.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative border-t border-gold/10 bg-ink-soft py-24">
        <Container>
          <Reveal direction="up">
            <span className="section-label">Áreas de Experiência</span>
          </Reveal>
          <RevealGroup
            className="mt-10 grid gap-6 sm:grid-cols-2"
            stagger={0.1}
          >
            {experienceCases.map((item) => (
              <RevealItem
                key={item.title}
                className="card-lift border border-gold/10 bg-ink p-8"
              >
                <span className="text-[0.65rem] uppercase tracking-[0.2em] text-gold">
                  {item.area}
                </span>
                <h3 className="mt-3 font-display text-xl text-cream sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {item.description}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="relative bg-ink py-24">
        <Container>
          <Reveal direction="up">
            <span className="section-label">Diferenciais</span>
          </Reveal>
          <RevealGroup className="mt-10 flex flex-col gap-4" stagger={0.08}>
            {differentiators.map((item) => (
              <RevealItem
                key={item}
                className="flex items-start gap-4 border-b border-cream/10 pb-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p className="text-sm leading-relaxed text-cream/90 sm:text-base">
                  {item}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(160deg,#3e0a1a_0%,#0f1115_75%)] py-20">
        <div className="noise-overlay" />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <Reveal direction="up">
            <h2 className="max-w-xl font-display text-3xl text-cream sm:text-4xl">
              Fale com a nossa equipe sobre o seu caso.
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.1}>
            <Button asChild size="lg">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Falar agora no WhatsApp
              </a>
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
