"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { MessageCircle, PhoneCall, Send } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { Reveal } from "@/components/motion/reveal";
import { Particles } from "@/components/motion/particles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppLink, siteConfig } from "@/config/site.config";

export function CtaContact() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const lines = [
      `Olá! Meu nome é ${name || "-"}.`,
      phone ? `Meu telefone: ${phone}.` : null,
      area ? `Área de interesse: ${area}.` : null,
      message ? `Mensagem: ${message}` : null,
    ].filter(Boolean);
    window.open(buildWhatsAppLink(lines.join(" ")), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contato" className="relative overflow-hidden py-28 lg:py-36">
      <SectionBackgroundImage
        src="/images/cta-final.png"
        alt="Sede da Baffi & Monteiro Advocacia à noite"
        overlay="wine"
      />
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(214,179,106,0.14), transparent 55%)",
        }}
      />
      <Particles />

      <Container className="relative z-10 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Reveal direction="up">
            <span className="section-label">Fale Conosco</span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="mt-6 max-w-xl font-display text-4xl leading-[1.05] text-cream sm:text-5xl lg:text-[3.6rem]">
              Precisa de orientação jurídica?
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream/75">
              Fale agora com nossa equipe e entenda, sem compromisso, quais
              são os próximos passos para o seu caso.
            </p>
          </Reveal>
          <Reveal direction="up" delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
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
              <Button asChild variant="outline" size="lg">
                <a href={`tel:${siteConfig.contact.phoneHref}`}>
                  <PhoneCall className="h-5 w-5" />
                  {siteConfig.contact.phone}
                </a>
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal direction="right" delay={0.1}>
          <div className="relative overflow-hidden">
            <Image
              src="/images/contato-bg.png"
              alt="Sala de reuniões da Baffi & Monteiro Advocacia"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
            <form
              onSubmit={handleSubmit}
              className="glass-panel relative z-10 flex flex-col gap-5 p-8 sm:p-10"
            >
            <div>
              <h3 className="font-display text-2xl text-cream">
                Solicite um retorno
              </h3>
              <p className="mt-2 text-sm text-cream/80">
                Preencha os dados abaixo — sua mensagem é enviada diretamente
                ao nosso WhatsApp.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="name" className="text-cream">Nome</Label>
              <Input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Seu nome completo"
                className="placeholder:text-cream/55"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="phone" className="text-cream">Telefone</Label>
              <Input
                id="phone"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(11) 99999-9999"
                className="placeholder:text-cream/55"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="area" className="text-cream">Área de interesse</Label>
              <Input
                id="area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Trabalhista, Previdenciário, Cível ou Família"
                className="placeholder:text-cream/55"
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="message" className="text-cream">Mensagem</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Conte brevemente sobre o seu caso"
                className="placeholder:text-cream/55"
              />
            </div>

            <Button type="submit" className="mt-2">
              <Send className="h-4 w-4" />
              Enviar via WhatsApp
            </Button>
            </form>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
