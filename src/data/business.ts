export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  badge?: string;
  timeAgo: string;
  rating: number;
  serviceTag: string;
  quote: string;
  ownerReply?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  legalName: "Litoservice Ar condicionado e Elétrica",
  shortName: "Litoservice",
  ownerName: "Ataíde",
  tagline: "Climatização & Elétrica no Litoral Norte",
  phoneDisplay: "(12) 98810-1488",
  phoneHref: "tel:+5512988101488",
  whatsappHref:
    "https://wa.me/5512988101488?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento%20com%20a%20Litoservice.",
  bookingHref:
    "https://www.simplesagenda.com.br/agendamento_m.php?id=eb061e1b51370c6de4b4968e26b4f286",
  googleMapsHref:
    "https://www.google.com/maps/search/?api=1&query=Litoservice+Ar+condicionado+S%C3%A3o+Sebasti%C3%A3o&query_place_id=ChIJeRECxLDnlS8RSZ5ylDQ3-94",
  rating: "5,0",
  reviewCount: 12,
  hoursSummary: "Atendimento 24 horas · Seg a Dom",
  serviceMode: "Atendimento no local · Sem loja física fixa",
  cities: ["São Sebastião", "Ilhabela", "Caraguatatuba", "Ubatuba"],
  highlightsTags: [
    { label: "Preço justo", count: 3 },
    { label: "Rapidez", count: 2 },
    { label: "Atendimento educado", count: 2 },
  ],
  brandsNote: "Credenciado multimarcas (LG, Midea e principais fabricantes)",
  yearsNote: "Mais de 10 anos de atendimento no Litoral Norte",
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "instalacao-split",
    code: "01",
    title: "Instalação Split Multimarcas",
    subtitle: "Credenciado em todas as marcas",
    description:
      "Instalação residencial e comercial com nivelamento preciso, tubulação isolada e acabamento limpo pensado para preservar a garantia de fábrica.",
    highlights: [
      "Credenciamento multimarcas (LG, Midea e demais fabricantes)",
      "Acompanhamento consultivo na escolha do aparelho ideal",
      "Acabamento organizado sem improvisos na fachada",
    ],
    image: "/images/hero-coastal-ac.jpg",
    imageAlt:
      "Sala contemporânea no Litoral Norte com ar-condicionado split inverter instalado com acabamento discreto",
  },
  {
    id: "manutencao-preventiva",
    code: "02",
    title: "Manutenção & Recarga Técnica",
    subtitle: "Desempenho contra calor e maresia",
    description:
      "Diagnóstico completo com manômetros, verificação de pressão, higienização e correção de falhas para manter o equipamento silencioso e econômico.",
    highlights: [
      "Atendimento emergencial e agendado 24 horas",
      "Inspeção de condensadora exposta à maresia costeira",
      "Preservação de eficiência energética e vida útil",
    ],
    image: "/images/outdoor-condenser-tech.jpg",
    imageAlt:
      "Unidade condensadora externa com tubulação isolada e manômetros conectados durante manutenção técnica",
  },
  {
    id: "eletrica-residencial",
    code: "03",
    title: "Serviços Elétricos Integrados",
    subtitle: "Infraestrutura segura no mesmo chamado",
    description:
      "Instalação de tomadas dedicadas, pontos de energia para ar-condicionado e adequações elétricas com organização e respeito às normas de segurança.",
    highlights: [
      "Instalação de tomadas e circuitos dedicados",
      "Solução única para climatização e elétrica no imóvel",
      "Pontualidade, limpeza e preço transparente",
    ],
    image: "/images/electrical-precision.jpg",
    imageAlt:
      "Detalhe de instalação elétrica residencial organizada com tomadas alinhadas e multímetro sobre bancada",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Orientação antes da compra",
    description:
      "Dúvida sobre a capacidade ou modelo? Auxiliamos na escolha do equipamento certo para a área e incidência solar do seu imóvel.",
    detail: "Consultoria prática",
  },
  {
    number: "02",
    title: "Ponto elétrico & estrutura",
    description:
      "Preparamos tomadas dedicadas e conferimos a infraestrutura elétrica junto com o ponto de dreno e passagem da tubulação.",
    detail: "Elétrica + Climatização",
  },
  {
    number: "03",
    title: "Instalação credenciada",
    description:
      "Execução organizada e limpa por profissional credenciado nas principais marcas do mercado, protegendo estética e garantia.",
    detail: "Credenciado multimarcas",
  },
  {
    number: "04",
    title: "Cuidado contínuo 24h",
    description:
      "Manutenção preventiva e suporte rápido no Litoral Norte para residências fixas, casas de veraneio e comércios.",
    detail: "+10 anos na região",
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: "thiago-drusiani",
    author: "Thiago Drusiani",
    badge: "Local Guide · 16 avaliações",
    timeAgo: "8 meses atrás",
    rating: 5,
    serviceTag: "Instalação + Escolha do aparelho",
    quote:
      "Profissional super atencioso e entendido do assunto. Além do trabalho de instalação bem feito me ajudou a escolher a melhor opção pra minha casa e cobrou um preço justo... É o segundo serviço que faço e indico!",
    ownerReply:
      "Valeu DJ Thiago, obrigado pela confiança e pelo prestígio. Tamo junto!",
  },
  {
    id: "danielle-oliveira",
    author: "Danielle Oliveira",
    badge: "Local Guide · 8 avaliações",
    timeAgo: "9 meses atrás",
    rating: 5,
    serviceTag: "Atendimento com Ataíde",
    quote:
      "Ataíde é um excelente profissional, extremamente atencioso e prestativo. Fui atendida com rapidez e eficiência, e o serviço foi executado com muita organização e qualidade. Além de educado e dedicado, oferece um preço justo. Fiquei tão satisfeita que já o contratei novamente para outro serviço!",
    ownerReply: "Foi um imenso prazer atendê-la, Sra Danielle.",
  },
  {
    id: "guido-pavan",
    author: "Guido Pavan Filho",
    badge: "2 avaliações · 4 fotos",
    timeAgo: "8 meses atrás",
    rating: 5,
    serviceTag: "+10 anos de confiança",
    quote:
      "Presta serviços para mim à mais de dez anos, competente, confiável e correto.",
    ownerReply:
      "Muito obrigado Sr Guido pelo apoio e confiança de sempre! Aprendi e cresci muito como pessoa durante essa trajetória.",
  },
  {
    id: "weslley-nunes",
    author: "Weslley Nunes",
    badge: "3 avaliações",
    timeAgo: "8 meses atrás",
    rating: 5,
    serviceTag: "5 tomadas + Instalação de AC",
    quote:
      "Excelente profissional. Instalou 5 tomadas e fez a instalação do meu ar-condicionado com muito capricho. Serviço rápido, organizado e preço justo. Recomendo!",
    ownerReply:
      "Obrigado pela confiança Wesley, conte sempre com a Litoservice!",
  },
  {
    id: "victor-hugo",
    author: "Victor Hugo Santos Souza",
    badge: "3 avaliações",
    timeAgo: "1 mês atrás",
    rating: 5,
    serviceTag: "Credenciado multimarcas",
    quote:
      "Profissional de ótima qualidade, sem contar que é credenciado em todas as marcas de ar-condicionado profissional completo.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "cidades-atendidas",
    question: "Quais cidades do Litoral Norte a Litoservice atende?",
    answer:
      "Atendemos diretamente no local em todo o eixo do Litoral Norte de São Paulo: São Sebastião, Ilhabela, Caraguatatuba e Ubatuba — tanto imóveis residenciais e casas de temporada quanto espaços comerciais.",
  },
  {
    id: "horario-24h",
    question: "Como funciona o atendimento 24 horas?",
    answer:
      "Nossa agenda opera 24 horas por dia, de segunda a domingo. Você pode reservar um horário diretamente pelo SimplesAgenda online ou ligar para (12) 98810-1488 para atendimento imediato e emergências.",
  },
  {
    id: "marcas-credenciadas",
    question: "Vocês atendem quais marcas de ar-condicionado?",
    answer:
      "Trabalhamos com credenciamento multimarcas (incluindo LG, Midea e demais fabricantes líderes de mercado), garantindo instalação dentro dos padrões técnicos exigidos e preservação da garantia.",
  },
  {
    id: "eletrica-junto",
    question: "Preciso contratar um eletricista separado para as tomadas?",
    answer:
      "Não. A Litoservice realiza tanto a parte de climatização quanto os serviços elétricos no imóvel — como instalação de tomadas dedicadas e adequação do ponto — no mesmo atendimento, com organização e segurança.",
  },
];
