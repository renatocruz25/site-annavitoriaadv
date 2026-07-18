export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  author: string;
};

export const blogCategories = [
  "Trabalhista",
  "Previdenciário",
  "Cível",
  "Família",
] as const;

// Slugs em ASCII (mesmos das áreas de atuação) para URLs limpas —
// evita acentos codificados como %C3%AD nas rotas de categoria.
const categorySlugMap: Record<(typeof blogCategories)[number], string> = {
  Trabalhista: "trabalhista",
  Previdenciário: "previdenciario",
  Cível: "civel",
  Família: "familia",
};

export function categoryToSlug(category: string) {
  return (
    categorySlugMap[category as (typeof blogCategories)[number]] ??
    category.toLowerCase()
  );
}

export function slugToCategory(slug: string) {
  return blogCategories.find(
    (category) => categoryToSlug(category) === slug.toLowerCase()
  );
}

// Conteúdo ilustrativo para popular o blog — substitua pelos artigos reais
// do escritório antes de publicar.
export const blogPosts: BlogPost[] = [
  {
    slug: "direitos-na-demissao-sem-justa-causa",
    title: "Quais são meus direitos em uma demissão sem justa causa?",
    excerpt:
      "Entenda quais verbas rescisórias são devidas e como conferir se todos os seus direitos trabalhistas foram respeitados.",
    content: [
      "A demissão sem justa causa é uma das formas mais comuns de encerramento do contrato de trabalho no Brasil, e garante ao trabalhador um conjunto específico de direitos.",
      "Entre as verbas devidas estão o saldo de salário, aviso prévio (trabalhado ou indenizado), férias vencidas e proporcionais acrescidas de um terço, décimo terceiro salário proporcional e a liberação do FGTS com multa de 40%.",
      "Também é importante verificar a guia para saque-desemprego, quando o trabalhador preenche os requisitos legais para o benefício.",
      "Antes de assinar qualquer termo de rescisão, vale a pena revisar cuidadosamente os cálculos apresentados pela empresa — pequenas diferenças em horas extras, adicionais e médias salariais podem representar valores relevantes.",
    ],
    category: "Trabalhista",
    date: "2026-03-12",
    readTime: "5 min de leitura",
    author: "Dr. Lucas Baffi",
  },
  {
    slug: "como-funciona-a-aposentadoria-por-idade",
    title: "Como funciona a aposentadoria por idade após a reforma da previdência?",
    excerpt:
      "Um guia direto sobre requisitos, regras de transição e o que considerar antes de dar entrada no pedido junto ao INSS.",
    content: [
      "A reforma da previdência alterou significativamente os requisitos para aposentadoria, criando regras de transição para quem já contribuía antes da mudança e regras permanentes para novos segurados.",
      "De forma geral, a aposentadoria por idade exige uma combinação de idade mínima e tempo de contribuição, que varia conforme o sexo e a regra aplicável ao seu histórico contributivo.",
      "Antes de solicitar o benefício, é recomendável revisar seu CNIS (Cadastro Nacional de Informações Sociais) para identificar eventuais períodos não computados que possam reduzir seu tempo de contribuição reconhecido.",
      "Um planejamento previdenciário bem feito pode significar a diferença entre se aposentar pela regra mais vantajosa ou perder valor na renda mensal do benefício.",
    ],
    category: "Previdenciário",
    date: "2026-02-24",
    readTime: "6 min de leitura",
    author: "Dra. Anna Vitória Monteiro",
  },
  {
    slug: "o-que-fazer-diante-de-cobranca-indevida",
    title: "O que fazer diante de uma cobrança indevida?",
    excerpt:
      "Saiba como contestar cobranças abusivas e quando é possível pedir indenização por danos morais.",
    content: [
      "Cobranças indevidas são mais comuns do que parece e podem ocorrer por erro de sistema, fraude ou má-fé de credores. O primeiro passo é sempre reunir provas: contratos, comprovantes de pagamento e o histórico da cobrança.",
      "Caso a cobrança resulte em negativação indevida do seu nome, é possível pleitear reparação por danos morais, além da correção imediata do registro.",
      "A tentativa de resolução extrajudicial costuma ser mais rápida, mas quando não há resposta satisfatória, a via judicial garante meios mais efetivos de proteção, incluindo pedidos de urgência para retirada do nome dos órgãos de proteção ao crédito.",
    ],
    category: "Cível",
    date: "2026-01-30",
    readTime: "4 min de leitura",
    author: "Dr. Lucas Baffi",
  },
  {
    slug: "divorcio-consensual-passo-a-passo",
    title: "Divórcio consensual: como funciona o passo a passo",
    excerpt:
      "Quando é possível fazer o divórcio em cartório, quais documentos são necessários e o que considerar sobre partilha de bens.",
    content: [
      "Quando o casal está de acordo sobre todos os termos da separação — incluindo partilha de bens, pensão e guarda de filhos, se houver — o divórcio pode ser feito de forma extrajudicial, diretamente em cartório.",
      "Esse caminho costuma ser mais rápido e discreto, mas exige que não haja filhos menores ou incapazes envolvidos, caso em que o processo precisa passar pela via judicial com participação do Ministério Público.",
      "Reunir previamente a documentação — certidão de casamento, documentos pessoais e informações sobre os bens do casal — agiliza consideravelmente o processo.",
      "Mesmo em divórcios consensuais, contar com orientação jurídica ajuda a garantir que o acordo seja justo e que nenhum direito seja deixado de lado.",
    ],
    category: "Família",
    date: "2026-01-08",
    readTime: "5 min de leitura",
    author: "Dra. Anna Vitória Monteiro",
  },
  {
    slug: "assedio-moral-no-trabalho-como-identificar",
    title: "Assédio moral no trabalho: como identificar e o que fazer",
    excerpt:
      "Reconheça os sinais de assédio moral e entenda como reunir provas para uma eventual ação trabalhista.",
    content: [
      "O assédio moral se caracteriza por condutas abusivas repetidas que expõem o trabalhador a situações humilhantes ou constrangedoras, capazes de afetar sua dignidade e saúde psicológica.",
      "Pode se manifestar por meio de cobranças excessivas e públicas, isolamento proposital, piadas ofensivas recorrentes ou ameaças veladas de demissão.",
      "Documentar as ocorrências — prints de mensagens, e-mails, testemunhas e relatórios médicos, quando houver — é essencial para fundamentar uma eventual reclamação trabalhista.",
      "Além da reparação por danos morais, dependendo da gravidade, o caso pode justificar a rescisão indireta do contrato de trabalho.",
    ],
    category: "Trabalhista",
    date: "2025-12-15",
    readTime: "5 min de leitura",
    author: "Dr. Lucas Baffi",
  },
  {
    slug: "pensao-por-morte-quem-tem-direito",
    title: "Pensão por morte: quem tem direito e como solicitar",
    excerpt:
      "Entenda os requisitos para receber a pensão por morte do INSS e os documentos necessários para o pedido.",
    content: [
      "A pensão por morte é um benefício previdenciário destinado aos dependentes do segurado falecido, com o objetivo de garantir sustento à família.",
      "Têm direito prioritário cônjuges, companheiros e filhos menores de 21 anos ou inválidos, sendo que a ausência desses dependentes abre a possibilidade de habilitação de outros dependentes, como pais.",
      "O prazo para solicitar o benefício sem perda de valores retroativos é de até 180 dias após o óbito, no caso de dependentes menores, e 90 dias para os demais.",
      "Reunir rapidamente a documentação, como certidão de óbito, comprovante de dependência e histórico contributivo, evita atrasos no recebimento do benefício.",
    ],
    category: "Previdenciário",
    date: "2025-11-20",
    readTime: "4 min de leitura",
    author: "Dra. Anna Vitória Monteiro",
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: string) {
  return blogPosts.filter(
    (post) => post.category.toLowerCase() === category.toLowerCase()
  );
}
