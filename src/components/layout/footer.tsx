import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/common/container";
import { Logo } from "@/components/common/logo";
import { InstagramIcon, LinkedinIcon } from "@/components/icons/social-icons";
import { buildWhatsAppLink, siteConfig } from "@/config/site.config";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gold/10 bg-ink-soft">
      <Container className="grid gap-14 py-20 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div className="flex flex-col gap-6">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-mist">
            {siteConfig.description}
          </p>
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center border border-gold/25 text-gold transition-colors hover:border-gold hover:bg-gold/10"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="section-label">Menu</span>
          <ul className="flex flex-col gap-3 text-sm text-mist">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="gold-underline hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <span className="section-label">Áreas</span>
          <ul className="flex flex-col gap-3 text-sm text-mist">
            {siteConfig.footerNav.areas.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="gold-underline hover:text-cream">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <span className="section-label">Contato</span>
          <ul className="flex flex-col gap-3 text-sm text-mist">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a href={`tel:${siteConfig.contact.phoneHref}`} className="hover:text-cream">
                {siteConfig.contact.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-cream"
              >
                {siteConfig.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={siteConfig.contact.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cream"
              >
                {siteConfig.contact.address.line1}
                <br />
                {siteConfig.contact.address.line2}
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-cream/5">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-mist sm:flex-row">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="text-mist/70">
            {siteConfig.firm.oabFirm} · CNPJ {siteConfig.firm.cnpj}
          </p>
        </Container>
      </div>
    </footer>
  );
}
