import { Briefcase, HeartHandshake, Scale, ShieldCheck } from "lucide-react";

export type PracticeArea = {
  slug: string;
  icon: typeof Briefcase;
  image: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  services: string[];
  faqs: { question: string; answer: string }[];
};

export const practiceAreas: PracticeArea[] = [
  {
    slug: "trabalhista",
    icon: Briefcase,
    image: "/images/area-trabalhista.jpeg",
    title: "Direito Trabalhista",
    shortTitle: "Trabalhista",
    summary:
      "Defesa de trabalhadores e empresas em rescisões, verbas, assédio e ações trabalhistas.",
    intro:
      "Atuamos na defesa de direitos trabalhistas com uma abordagem estratégica e humanizada, acompanhando cada cliente desde a análise inicial do caso até a solução final — seja em acordo ou em juízo. Nosso objetivo é garantir que direitos sejam respeitados sem transformar o processo em um desgaste desnecessário.",
    services: [
      "Rescisão indireta e verbas rescisórias",
      "Horas extras e adicional noturno",
      "Assédio moral e discriminação no trabalho",
      "Equiparação salarial e acúmulo de função",
      "Doenças ocupacionais e acidentes de trabalho",
      "Defesa de empresas em reclamações trabalhistas",
    ],
    faqs: [
      {
        question: "Fui demitido sem justa causa. Quais direitos tenho?",
        answer:
          "Em regra, o trabalhador demitido sem justa causa tem direito a aviso prévio, saldo de salário, férias vencidas e proporcionais com um terço, décimo terceiro proporcional, FGTS com multa de 40% e seguro-desemprego, quando aplicável. Cada caso tem particularidades que avaliamos individualmente.",
      },
      {
        question: "Posso reclamar horas extras não pagas mesmo já tendo saído da empresa?",
        answer:
          "Sim. O trabalhador tem até dois anos após o fim do contrato para ajuizar a ação, podendo reclamar valores dos últimos cinco anos trabalhados, respeitado o prazo prescricional.",
      },
      {
        question: "Quanto tempo demora um processo trabalhista?",
        answer:
          "Varia conforme a complexidade e a região, podendo ir de poucos meses (em caso de acordo) a mais de um ano em casos que seguem até a fase recursal. Avaliamos o cenário mais provável já na primeira consulta.",
      },
    ],
  },
  {
    slug: "previdenciario",
    icon: ShieldCheck,
    image: "/images/area-previdenciario.jpeg",
    title: "Direito Previdenciário",
    shortTitle: "Previdenciário",
    summary:
      "Aposentadorias, benefícios por incapacidade, revisões e recursos junto ao INSS.",
    intro:
      "Orientamos segurados em todas as etapas da relação com o INSS: planejamento de aposentadoria, concessão de benefícios por incapacidade, revisões de valores e recursos administrativos ou judiciais. Traduzimos a burocracia previdenciária em um caminho claro e objetivo.",
    services: [
      "Aposentadoria por idade, tempo de contribuição e especial",
      "Auxílio por incapacidade temporária e permanente",
      "Benefício assistencial (BPC/LOAS)",
      "Pensão por morte e auxílio-reclusão",
      "Revisão de benefícios e cálculo de renda mensal",
      "Recursos administrativos e ações judiciais contra o INSS",
    ],
    faqs: [
      {
        question: "Tive o benefício negado pelo INSS. Ainda posso recorrer?",
        answer:
          "Sim. É possível recorrer administrativamente ou ajuizar uma ação judicial contra a negativa, reunindo documentos e laudos que comprovem o direito ao benefício.",
      },
      {
        question: "Como faço o planejamento da minha aposentadoria?",
        answer:
          "Analisamos seu histórico contributivo (CNIS) e simulamos as regras de transição e permanentes vigentes para identificar a estratégia mais vantajosa para o seu tempo de contribuição e idade.",
      },
      {
        question: "Atendem quem mora em outra cidade ou estado?",
        answer:
          "Sim. Processos previdenciários costumam tramitar de forma totalmente eletrônica, o que nos permite atender clientes de qualquer lugar do Brasil por atendimento online.",
      },
    ],
  },
  {
    slug: "civel",
    icon: Scale,
    image: "/images/area-civel.png",
    title: "Direito Cível",
    shortTitle: "Cível",
    summary:
      "Contratos, indenizações, cobranças e disputas patrimoniais com atuação estratégica.",
    intro:
      "Cuidamos de conflitos patrimoniais e contratuais com foco em soluções eficientes — priorizando negociação e mediação sempre que possível, e atuando com firmeza em juízo quando necessário. Cada estratégia é desenhada de acordo com o objetivo real do cliente.",
    services: [
      "Elaboração e revisão de contratos",
      "Ações de indenização por danos morais e materiais",
      "Cobranças e execução de dívidas",
      "Disputas condominiais e imobiliárias",
      "Responsabilidade civil e defesa do consumidor",
      "Inventários e questões sucessórias patrimoniais",
    ],
    faqs: [
      {
        question: "Fui cobrado indevidamente por uma dívida. O que posso fazer?",
        answer:
          "É possível contestar a cobrança administrativamente e, se necessário, buscar reparação por danos morais e materiais em caso de negativação indevida ou cobrança abusiva.",
      },
      {
        question: "Vale a pena tentar acordo antes de entrar com uma ação?",
        answer:
          "Na maioria dos casos, sim. A negociação costuma ser mais rápida e menos custosa. Avaliamos o cenário e só recomendamos o litígio quando é a via mais vantajosa para o cliente.",
      },
      {
        question: "Quanto tempo leva um processo cível?",
        answer:
          "Depende da complexidade e do volume de provas envolvidas, podendo variar de alguns meses até alguns anos em casos que chegam a instâncias superiores.",
      },
    ],
  },
  {
    slug: "familia",
    icon: HeartHandshake,
    image: "/images/area-familia.jpeg",
    title: "Direito de Família",
    shortTitle: "Família",
    summary:
      "Divórcios, guarda, pensão alimentícia e partilha de bens com acolhimento e discrição.",
    intro:
      "Conduzimos questões familiares com sensibilidade, discrição e agilidade, buscando sempre a via mais amigável possível — sem abrir mão da firmeza necessária para proteger os interesses do cliente e, especialmente, das crianças envolvidas.",
    services: [
      "Divórcio consensual e litigioso",
      "Guarda compartilhada e regulamentação de visitas",
      "Pensão alimentícia — fixação, revisão e execução",
      "Partilha de bens e união estável",
      "Reconhecimento e dissolução de união estável",
      "Adoção e questões de família multiparental",
    ],
    faqs: [
      {
        question: "Qual a diferença entre divórcio consensual e litigioso?",
        answer:
          "No divórcio consensual, o casal está de acordo com os termos da separação, o que costuma tornar o processo mais rápido e, em alguns casos, possível em cartório. No litigioso, há pontos de discordância que precisam ser decididos judicialmente.",
      },
      {
        question: "Como é definido o valor da pensão alimentícia?",
        answer:
          "O valor considera as necessidades de quem recebe e a capacidade financeira de quem paga, podendo ser revisado judicialmente sempre que houver mudança relevante nessas condições.",
      },
      {
        question: "É possível fazer divórcio sem passar por audiência?",
        answer:
          "Sim, quando há consenso entre as partes sobre todos os termos, o divórcio pode ser feito de forma extrajudicial (em cartório) ou por meio de acordo homologado judicialmente, sem necessidade de audiência.",
      },
    ],
  },
];

export function getPracticeAreaBySlug(slug: string) {
  return practiceAreas.find((area) => area.slug === slug);
}
