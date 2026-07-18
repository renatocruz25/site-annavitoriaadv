"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, MessageCircle, PhoneCall } from "lucide-react";

import { Container } from "@/components/common/container";
import { PortraitMedia } from "@/components/common/portrait-media";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink } from "@/config/site.config";
import { team } from "@/data/team";

const heading = "Defendemos seus direitos com excelência, estratégia e confiança.".split(
  " "
);

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-28"
    >
      {/* Background composition */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-congresso.png"
          alt="Sócios da Baffi & Monteiro Advocacia"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/88 to-ink/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/55" />
        <div className="absolute -left-40 top-1/3 h-[36rem] w-[36rem] rounded-full bg-wine/25 blur-[140px]" />
        <div className="absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-[140px]" />
        <div className="pointer-events-none absolute inset-y-0 right-[8%] hidden w-px bg-gradient-to-b from-transparent via-gold/20 to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-y-0 right-[14%] hidden w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent lg:block" />
        <div className="noise-overlay" />
      </div>

      <Container className="relative z-10 grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="section-label"
          >
            Baffi &amp; Monteiro Advocacia
          </motion.span>

          <h1 className="mt-6 max-w-2xl font-display text-[2.6rem] leading-[1.08] text-cream sm:text-6xl lg:text-[4.2rem]">
            {heading.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.8,
                  delay: 0.25 + index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={
                  "mr-[0.28em] inline-block " +
                  (word === "excelência," || word === "estratégia" || word === "confiança."
                    ? "text-gradient-gold"
                    : "")
                }
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-lg text-base leading-relaxed text-mist sm:text-lg"
          >
            Atendimento jurídico especializado nas áreas Trabalhista,
            Previdenciária, Cível e Família.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Button asChild size="lg">
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-5 w-5" />
                Falar no WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/#contato">
                <PhoneCall className="h-5 w-5" />
                Agendar Consulta
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 60, filter: "blur(10px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="glass-panel relative p-3 sm:p-4">
            <div className="grid grid-cols-2 gap-3">
              {team.map((member) => (
                <div key={member.slug} className="flex flex-col gap-3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <PortraitMedia
                      image={member.image}
                      video={member.video}
                      alt={member.name}
                      sizes="(min-width: 1024px) 20vw, 45vw"
                    />
                  </div>
                  <div className="px-1 pb-2">
                    <p className="font-display text-sm text-cream sm:text-base">
                      {member.name}
                    </p>
                    <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.15em] text-gold">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -top-6 -left-6 hidden border border-gold/25 bg-ink/80 px-6 py-4 backdrop-blur-md sm:block">
            <p className="font-display text-2xl text-gold">15+</p>
            <p className="text-[0.65rem] uppercase tracking-[0.2em] text-mist">
              Anos de atuação
            </p>
          </div>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="absolute inset-x-0 bottom-8 flex justify-center"
      >
        <a
          href="#numeros"
          aria-label="Rolar para baixo"
          className="flex flex-col items-center gap-2 text-mist transition-colors hover:text-gold"
        >
          <span className="text-[0.6rem] uppercase tracking-[0.3em]">
            Deslize
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-5 w-5" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
