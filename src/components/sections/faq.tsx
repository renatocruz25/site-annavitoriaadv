import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { SectionHeading } from "@/components/common/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { generalFaq } from "@/data/faq";

export function Faq() {
  return (
    <section className="relative py-28 lg:py-36">
      <SectionBackgroundImage
        src="/images/faq-bg.png"
        alt="Escritório da Baffi & Monteiro ao entardecer"
        overlay="darker"
      />
      <Container className="relative z-10 grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="Dúvidas Frequentes"
          title="Perguntas que ouvimos com frequência."
          description="Não encontrou o que procurava? Fale diretamente com a nossa equipe pelo WhatsApp."
        />

        <Reveal direction="up">
          <Accordion type="single" collapsible className="w-full">
            {generalFaq.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </Container>
    </section>
  );
}
