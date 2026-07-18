// Dados institucionais centralizados. Troque os valores marcados como
// placeholder pelos dados reais do escritório antes de publicar o site.

export const siteConfig = {
  name: "Baffi & Monteiro Advocacia",
  shortName: "Baffi & Monteiro",
  tagline: "Defendemos seus direitos com excelência, estratégia e confiança.",
  description:
    "Escritório de advocacia especializado em Direito Trabalhista, Previdenciário, Cível e de Família. Atendimento humanizado, estratégico e transparente, online e presencial.",
  // placeholder — troque pelo domínio real antes de publicar
  url: "https://www.baffimonteiro.adv.br",
  locale: "pt_BR",

  contact: {
    // placeholder — número de WhatsApp real no formato 55DDXXXXXXXXX
    whatsappNumber: "5511999999999",
    whatsappDisplay: "(11) 99999-9999",
    whatsappDefaultMessage:
      "Olá! Gostaria de falar com um advogado da Baffi & Monteiro Advocacia.",
    // placeholder — telefone fixo real
    phone: "+55 (11) 4000-0000",
    phoneHref: "+551140000000",
    // placeholder — e-mail real
    email: "contato@baffimonteiro.adv.br",
    // placeholder — endereço real
    address: {
      line1: "Av. Paulista, 1000 – Conjunto 1010",
      line2: "Bela Vista, São Paulo – SP, 01310-100",
      mapsUrl: "https://maps.google.com/?q=Avenida+Paulista+1000+São+Paulo",
    },
    hours: "Segunda a sexta, 9h às 19h · Atendimento online e presencial",
  },

  social: {
    // placeholders — troque pelos perfis reais
    instagram: "https://instagram.com/baffimonteiro.adv",
    linkedin: "https://linkedin.com/company/baffi-monteiro-advocacia",
  },

  firm: {
    // placeholders — números de registro reais
    oabFirm: "OAB/SP 00.000",
    cnpj: "00.000.000/0001-00",
  },

  nav: [
    { label: "Home", href: "/#home" },
    { label: "Quem Somos", href: "/#quem-somos" },
    { label: "Áreas de Atuação", href: "/#areas-de-atuacao" },
    { label: "Equipe", href: "/#equipe" },
    { label: "Depoimentos", href: "/#depoimentos" },
    { label: "Contato", href: "/#contato" },
  ],

  footerNav: {
    areas: [
      { label: "Direito Trabalhista", href: "/areas-de-atuacao/trabalhista" },
      { label: "Direito Previdenciário", href: "/areas-de-atuacao/previdenciario" },
      { label: "Direito Cível", href: "/areas-de-atuacao/civel" },
      { label: "Direito de Família", href: "/areas-de-atuacao/familia" },
    ],
    company: [
      { label: "Quem Somos", href: "/#quem-somos" },
      { label: "Equipe", href: "/#equipe" },
      { label: "Resultados", href: "/resultados" },
      { label: "Blog Jurídico", href: "/blog" },
    ],
  },

  analytics: {
    // deixe vazio ("") para manter os scripts desativados
    googleAnalyticsId: "", // ex: "G-XXXXXXXXXX"
    metaPixelId: "", // ex: "000000000000000"
    googleTagManagerId: "", // ex: "GTM-XXXXXXX"
  },
} as const;

export type SiteConfig = typeof siteConfig;

export function buildWhatsAppLink(message?: string) {
  const text = encodeURIComponent(
    message ?? siteConfig.contact.whatsappDefaultMessage
  );
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
