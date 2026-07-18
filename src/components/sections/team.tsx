import { MessageCircle } from "lucide-react";

import { Container } from "@/components/common/container";
import { PortraitMedia } from "@/components/common/portrait-media";
import { SectionHeading } from "@/components/common/section-heading";
import { LinkedinIcon } from "@/components/icons/social-icons";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { buildWhatsAppLink } from "@/config/site.config";
import { team } from "@/data/team";

export function Team() {
  return (
    <section id="equipe" className="relative bg-ink py-28 lg:py-36">
      <Container className="flex flex-col gap-16">
        <SectionHeading
          eyebrow="Equipe"
          title="Os sócios por trás de cada estratégia."
          align="center"
        />

        <RevealGroup
          className="mx-auto grid max-w-4xl gap-10 sm:grid-cols-2"
          stagger={0.15}
        >
          {team.map((member) => (
            <RevealItem key={member.slug} direction="up">
              <article className="card-lift group glass-panel flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <PortraitMedia
                    image={member.image}
                    video={member.video}
                    alt={member.name}
                    sizes="(min-width: 640px) 25vw, 90vw"
                    className="object-top transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-5 p-7 sm:p-8">
                  <div>
                    <h3 className="font-display text-2xl text-cream">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">
                      {member.role} <span className="whitespace-nowrap">· {member.oab}</span>
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-mist">
                    {member.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="border border-gold/25 px-3 py-1 text-[0.65rem] uppercase tracking-[0.12em] text-gold-soft"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-3 pt-4">
                    <a
                      href={buildWhatsAppLink(member.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Falar no WhatsApp com ${member.name}`}
                      className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn de ${member.name}`}
                      className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
                    >
                      <LinkedinIcon className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
