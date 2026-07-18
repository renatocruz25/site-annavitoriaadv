export type ExperienceCase = {
  area: string;
  title: string;
  description: string;
};

// Conforme o Código de Ética da OAB (art. 40), a publicidade de advogados não
// pode prometer resultados nem captar clientela de forma mercantilista.
// Os itens abaixo descrevem experiências e áreas de atuação do escritório,
// sem qualquer promessa de resultado ou vinculação a casos identificáveis.
export const experienceCases: ExperienceCase[] = [
  {
    area: "Trabalhista",
    title: "Rescisões e verbas trabalhistas",
    description:
      "Ampla experiência na condução de disputas envolvendo verbas rescisórias, horas extras e rescisão indireta, com foco em soluções negociadas sempre que possível.",
  },
  {
    area: "Previdenciário",
    title: "Concessão e revisão de benefícios",
    description:
      "Atuação recorrente em pedidos de aposentadoria, benefícios por incapacidade e revisões junto ao INSS, acompanhando o segurado da análise do CNIS até a decisão final.",
  },
  {
    area: "Cível",
    title: "Disputas contratuais e indenizatórias",
    description:
      "Experiência consolidada em conflitos contratuais, cobranças indevidas e ações de reparação civil, com abordagem estratégica adaptada a cada caso.",
  },
  {
    area: "Família",
    title: "Divórcios e questões de guarda",
    description:
      "Condução discreta e cuidadosa de divórcios, partilha de bens e definição de guarda, priorizando sempre o diálogo e o bem-estar da família.",
  },
];

export const differentiators = [
  "Equipe com atuação multidisciplinar em quatro áreas do direito",
  "Atendimento próximo, com resposta ágil ao cliente",
  "Transparência sobre prazos, riscos e honorários desde a primeira conversa",
  "Estrutura para atendimento online em todo o Brasil",
];
