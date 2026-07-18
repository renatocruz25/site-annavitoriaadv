export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  oab: string;
  bio: string;
  specialties: string[];
  linkedin: string;
  whatsappMessage: string;
  initials: string;
  image: string;
  video?: string;
};

export const team: TeamMember[] = [
  {
    slug: "lucas-baffi",
    name: "Dr. Lucas Baffi",
    role: "Sócio-fundador",
    // placeholder — número de registro real
    oab: "OAB/SP 000.000",
    bio: "Mais de uma década de atuação em Direito Trabalhista e Cível, com histórico consolidado na condução de casos estratégicos para pessoas físicas e empresas.",
    specialties: ["Direito Trabalhista", "Direito Cível", "Contratos"],
    // placeholder — perfil real
    linkedin: "https://linkedin.com/in/lucas-baffi",
    whatsappMessage: "Olá! Gostaria de falar com o Dr. Lucas Baffi.",
    initials: "LB",
    image: "/images/equipe-lucas.png",
    video: "/videos/equipe-lucas.mp4",
  },
  {
    slug: "anna-vitoria-monteiro",
    name: "Dra. Anna Vitória Monteiro",
    role: "Sócia-fundadora",
    // placeholder — número de registro real
    oab: "OAB/SP 000.001",
    bio: "Especialista em Direito Previdenciário e de Família, reconhecida pela condução cuidadosa e estratégica de casos sensíveis e complexos.",
    specialties: ["Direito Previdenciário", "Direito de Família", "Sucessões"],
    // placeholder — perfil real
    linkedin: "https://linkedin.com/in/anna-vitoria-monteiro",
    whatsappMessage: "Olá! Gostaria de falar com a Dra. Anna Vitória Monteiro.",
    initials: "AM",
    image: "/images/equipe-anna.png",
    video: "/videos/equipe-anna.mp4",
  },
];
