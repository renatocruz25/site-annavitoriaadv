import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, MessageCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/common/container";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, siteConfig } from "@/config/site.config";
import { getPracticeAreaBySlug, practiceAreas } from "@/data/practice-areas";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return practiceAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);
  if (!area) return {};

  return {
    title: area.title,
    description: area.summary,
    openGraph: {
      title: `${area.title} | ${siteConfig.name}`,
      description: area.summary,
    },
  };
}

export default async function PracticeAreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getPracticeAreaBySlug(slug);

  if (!area) notFound();

  const Icon = area.icon;
  const whatsappMessage = `Olá! Gostaria de saber mais sobre ${area.title}.`;

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-20 pt-40 lg:pt-48">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(214,179,106,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(214,179,106,0.05) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-wine/25 blur-[140px]" />
        <div className="noise-overlay" />

        <Container className="relative grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <nav className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.2em] text-mist">
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <span>/</span>
              <Link href="/#areas-de-atuacao" className="hover:text-gold">
                Áreas de Atuação
              </Link>
              <span>/</span>
              <span className="text-gold">{area.shortTitle}</span>
            </nav>

            <Reveal direction="up">
              <span className="flex h-16 w-16 items-center justify-center border border-gold/30 text-gold">
                <Icon className="h-7 w-7" strokeWidth={1.25} />
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.08}>
              <h1 className="mt-8 max-w-2xl font-display text-4xl leading-[1.08] text-cream sm:text-5xl lg:text-6xl">
                {area.title}
              </h1>
            </Reveal>
            <Reveal direction="up" delay={0.16}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
                {area.intro}
              </p>
            </Reveal>
            <Reveal direction="up" delay={0.24}>
              <div className="mt-9">
                <Button asChild size="lg">
                  <a
                    href={buildWhatsAppLink(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Falar sobre meu caso
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" delay={0.1} className="relative hidden lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={area.image}
                alt={area.title}
                fill
                sizes="40vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-5 border border-gold/25" />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative border-t border-gold/10 bg-ink-soft py-24">
        <Container>
          <Reveal direction="up">
            <span className="section-label">Principais Serviços</span>
          </Reveal>
          <RevealGroup
            className="mt-10 grid gap-6 sm:grid-cols-2"
            stagger={0.08}
          >
            {area.services.map((service) => (
              <RevealItem
                key={service}
                className="flex items-start gap-4 border border-gold/10 bg-ink p-6"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                <p className="text-sm leading-relaxed text-cream/90 sm:text-base">
                  {service}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="relative bg-ink py-24">
        <Container className="max-w-3xl">
          <Reveal direction="up">
            <span className="section-label">Dúvidas Frequentes</span>
            <h2 className="mt-4 font-display text-3xl text-cream sm:text-4xl">
              Sobre {area.shortTitle.toLowerCase()}
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.12} className="mt-10">
            <Accordion type="single" collapsible>
              {area.faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`faq-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(160deg,#3e0a1a_0%,#0f1115_75%)] py-20">
        <div className="noise-overlay" />
        <Container className="relative flex flex-col items-center gap-6 text-center">
          <Reveal direction="up">
            <h2 className="max-w-xl font-display text-3xl text-cream sm:text-4xl">
              Vamos conversar sobre o seu caso de {area.shortTitle.toLowerCase()}?
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.1}>
            <Button asChild size="lg">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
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
