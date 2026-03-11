export const SITE_CONFIG = {
  name: "Mestre das Caipirinhas",
  author: "Talles Souza",
  ctaUrl: "#pricing",
  ctaText: "QUERO APRENDER AGORA",
} as const;

export const DRINKS = [
  {
    name: "Caipirinha de morango",
    description:
      "O classico brasileiro com cachaca artesanal e frutas frescas.",
    time: "5 min",
    image: "/images/caipirinha_de_morango.jpeg",
  },
  {
    name: "Caipirinha de kiwi com morango",
    description: "Drink tropical refrescante com vodka e curacao azul.",
    time: "4 min",
    image: "/images/images02.jpeg",
  },
  {
    name: "Mojito Cubano",
    description: "Refrescante cocktail cubano com hortela fresca e rum.",
    time: "6 min",
    image: "/images/images03.jpeg",
  },
  {
    name: "Margarita Premium",
    description:
      "Tequila premium com triple sec e limao fresco na borda salgada.",
    time: "3 min",
    image: "/images/images04.jpeg",
  },
  {
    name: "Pina Colada",
    description: "Sabor tropical que transporta voce direto para o Caribe.",
    time: "7 min",
    image: "/images/images.jpeg",
  },
  {
    name: "Negroni",
    description: "Amargo na medida certa, elegante e irresistivel.",
    time: "8 min",
    image: "/images/negroni.jpg",
  },
] as const;

export const BENEFITS = [
  {
    title: "+200 Drinks testados e aprovados",
    description:
      "Receitas selecionadas e testadas por bartenders profissionais.",
  },
  {
    title: "Passo a passo com fotos",
    description:
      "Instrucoes detalhadas com fotos de alta qualidade para cada etapa.",
  },
  {
    title: "Do casual ao premium",
    description:
      "Drinks para festas, encontros romanticos, eventos ou relaxar em casa.",
  },
  {
    title: "Com e sem alcool",
    description:
      "Opcoes para todos os gostos, incluindo versoes fit e sem alcool.",
  },
  {
    title: "Tecnicas exclusivas",
    description:
      "Aprenda tecnicas de bartender profissional no conforto de casa.",
  },
  {
    title: "Acesso imediato",
    description:
      "Acesse online no celular, tablet ou computador. Pode imprimir tambem.",
  },
] as const;

export const TARGET_AUDIENCE = [
  "Amantes de drinks e coqueteis",
  "Bartenders iniciantes",
  "Donos de bares e restaurantes",
  "Organizadores de eventos",
  "Quem gosta de impressionar os amigos",
  "Curiosos por mixologia",
] as const;

export const TESTIMONIALS = [
  {
    name: "Mariana S.",
    text: "Fiz a caipirinha de maracuja na festa e todo mundo amou! Ja pediram a receita.",
    rating: 5,
  },
  {
    name: "Lucas R.",
    text: "Comecei sem saber nada e hoje meus amigos me chamam de bartender. Vale cada centavo!",
    rating: 5,
  },
  {
    name: "Patricia M.",
    text: "As fotos facilitam demais. Nunca pensei que conseguiria fazer drinks tao bonitos.",
    rating: 5,
  },
] as const;

export const BONUSES = [
  {
    title: "Manual dos Drinks Bifasicos e Trifasicos",
    description:
      "Aprenda a criar drinks de 2 ou mais cores em camadas perfeitas.",
    originalPrice: "R$47",
  },
  {
    title: "Guia de Decoracao para Drinks",
    description: "Tecnicas para criar drinks instagramaveis e impressionantes.",
    originalPrice: "R$47",
  },
  {
    title: "Lista Completa de Ingredientes",
    description: "Guia completo com ingredientes de melhor custo-beneficio.",
    originalPrice: "R$47",
  },
] as const;

export const PRICING_PLANS = [
  {
    id: "basic",
    name: "Oferta Basica",
    features: [
      "+200 Receitas de Drinks",
      "Acesso Vitalicio",
      "Suporte por e-mail",
      "Entrega imediata",
    ],
    price: "R$ 19",
    originalPrice: "R$ 97",
    highlight: false,
  },
  {
    id: "complete",
    name: "Super Oferta",
    features: [
      "+200 Receitas de Drinks",
      "+50 Receitas de Batidas",
      "Acesso Vitalicio + Atualizacoes",
      "Suporte Exclusivo",
      "Entrega imediata",
      "Manual dos Drinks Bifasicos",
      "Guia de Decoracao",
      "Lista de Ingredientes",
    ],
    price: "R$ 29",
    originalPrice: "R$ 197",
    highlight: true,
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: "Posso imprimir as receitas?",
    answer:
      "Sim! Voce recebe acesso digital e pode imprimir todas as receitas para ter sempre a mao.",
  },
  {
    question: "Nunca fiz nenhum drink, e pra mim?",
    answer:
      "Com certeza! As receitas sao detalhadas com passo a passo e fotos, perfeitas para iniciantes.",
  },
  {
    question: "Sou profissional, serve pra mim?",
    answer:
      "Sim! Alem dos classicos, temos receitas autorais e tecnicas avancadas que vao enriquecer seu repertorio.",
  },
  {
    question: "Como vou receber?",
    answer:
      "Apos a confirmacao do pagamento, voce recebe o acesso imediatamente por e-mail.",
  },
  {
    question: "Por quanto tempo tenho acesso?",
    answer:
      "O acesso e vitalicio! Uma vez adquirido, voce pode acessar sempre que quiser.",
  },
  {
    question: "Tem garantia?",
    answer:
      "Sim! Oferecemos garantia incondicional de 30 dias. Se nao gostar, devolvemos 100% do valor.",
  },
] as const;
