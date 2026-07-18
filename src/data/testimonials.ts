export type Testimonial = {
  name: string;
  city: string;
  quote: string;
  rating: number;
  initials: string;
};

// Depoimentos ilustrativos — substitua por depoimentos reais e autorizados
// pelos clientes antes de publicar.
export const testimonials: Testimonial[] = [
  {
    name: "Marina Costa",
    city: "São Paulo, SP",
    quote:
      "Fui muito bem orientada em todo o processo trabalhista. Transparência do início ao fim, com uma equipe que realmente se importa.",
    rating: 5,
    initials: "MC",
  },
  {
    name: "Roberto Almeida",
    city: "Campinas, SP",
    quote:
      "Processo de aposentadoria que parecia impossível de resolver. A equipe simplificou tudo e me manteve informado a cada etapa.",
    rating: 5,
    initials: "RA",
  },
  {
    name: "Fernanda Lima",
    city: "São Paulo, SP",
    quote:
      "Atendimento humanizado em um momento delicado da minha vida familiar. Me senti acolhida e segura durante todo o divórcio.",
    rating: 5,
    initials: "FL",
  },
  {
    name: "Carlos Eduardo Souza",
    city: "Santo André, SP",
    quote:
      "Resolveram uma disputa contratual complexa com muita competência técnica. Recomendo para qualquer questão cível.",
    rating: 5,
    initials: "CS",
  },
];
