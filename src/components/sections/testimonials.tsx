"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

import { Container } from "@/components/common/container";
import { SectionBackgroundImage } from "@/components/common/section-background-image";
import { SectionHeading } from "@/components/common/section-heading";
import { cn } from "@/lib/utils";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const [selected, setSelected] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    function onSelect() {
      setSelected(emblaApi!.selectedScrollSnap());
    }
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="depoimentos" className="relative py-28 lg:py-36">
      <SectionBackgroundImage
        src="/images/depoimentos-bg.png"
        alt="Biblioteca jurídica da Baffi & Monteiro Advocacia"
        overlay="darker"
      />
      <Container className="relative z-10 flex flex-col gap-14">
        <SectionHeading
          eyebrow="Depoimentos"
          title="A confiança de quem já foi atendido."
          align="center"
        />

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-6 flex">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="min-w-0 shrink-0 grow-0 basis-full pl-6 sm:basis-1/2 lg:basis-1/2"
                >
                  <figure className="glass-panel flex h-full flex-col gap-6 p-8 sm:p-10">
                    <Quote className="h-8 w-8 text-gold/50" />
                    <div className="flex gap-1">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-gold text-gold"
                        />
                      ))}
                    </div>
                    <blockquote className="flex-1 text-base leading-relaxed text-cream/90">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <figcaption className="flex items-center gap-4 border-t border-cream/10 pt-6">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 font-display text-sm text-gold">
                        {testimonial.initials}
                      </span>
                      <span>
                        <p className="text-sm font-medium text-cream">
                          {testimonial.name}
                        </p>
                        <p className="text-xs text-mist">{testimonial.city}</p>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              aria-label="Depoimento anterior"
              onClick={scrollPrev}
              className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((testimonial, index) => (
                <button
                  key={testimonial.name}
                  aria-label={`Ir para depoimento ${index + 1}`}
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={cn(
                    "h-1.5 rounded-full bg-cream/20 transition-all duration-300",
                    selected === index ? "w-8 bg-gold" : "w-1.5"
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Próximo depoimento"
              onClick={scrollNext}
              className="flex h-11 w-11 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
