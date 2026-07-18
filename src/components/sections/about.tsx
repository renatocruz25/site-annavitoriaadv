import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function About() {
  return (
    <section id="quem-somos" className="relative bg-ink py-28 lg:py-36">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <Reveal direction="left" className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/images/quem-somos.png"
              alt="Sócios da Baffi & Monteiro Advocacia em seu escritório"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-6 border border-gold/20" />
          </div>
          <div className="absolute -bottom-8 -right-6 max-w-[13rem] border border-gold/25 bg-ink-elevated/90 p-5 backdrop-blur-md sm:-right-10">
            <p className="font-display text-lg text-cream">
              Estrutura pensada para receber você com excelência.
            </p>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="Quem Somos"
            title="Tradição jurídica com visão contemporânea."
          />
          <Reveal direction="up" delay={0.1} className="flex flex-col gap-5">
            <p className="text-base leading-relaxed text-mist">
              A Baffi &amp; Monteiro Advocacia nasceu da união entre dois
              advogados dedicados a transformar a experiência jurídica de
              seus clientes. Combinamos rigor técnico, estratégia e um
              atendimento verdadeiramente próximo em cada caso que assumimos.
            </p>
            <p className="text-base leading-relaxed text-mist">
              Atuamos nas áreas Trabalhista, Previdenciária, Cível e de
              Família, sempre com transparência sobre prazos, riscos e
              honorários — para que você tome decisões com segurança em cada
              etapa do processo.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.2}>
            <Button asChild variant="outline">
              <Link href="/#equipe">
                Conheça nossa equipe
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
