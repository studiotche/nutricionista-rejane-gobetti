export const site = {
  name: "Rejane Gobetti Cardoso",
  shortName: "Dra. Rejane",
  role: "Nutricionista e Iridologista",
  fullRole: "Nutricionista e Iridologista",
  city: "Canoas",
  state: "RS",
  region: "Canoas · Centro",
  // TODO: confirmar o número do CRN com a profissional antes da publicação definitiva.
  crn: "",
  credentials: "Nutricionista · Iridologia Terapêutica · Mais de 40 anos de atuação",
  phoneDisplay: "(51) 99964-6332",
  phoneLink: "5551999646332",
  telLink: "tel:+5551999646332",
  email: "rgobetticardoso@gmail.com",
  instagram: "https://www.instagram.com/drarejanegobetti/",
  facebook: "https://www.facebook.com/profile.php?id=100063580780013",
  facebookReviews:
    "https://www.facebook.com/profile.php?id=100063580780013&sk=reviews",
  hours: [
    {
      days: "Atendimento particular",
      time: "Presencial em Canoas · Agendamento via WhatsApp",
    },
  ],
  googleProfile:
    "https://www.google.com/maps/place/Nutricionista+Rejane+Gobetti+Cardoso/@-29.9181021,-51.1813753,17z/data=!3m1!4b1!4m6!3m5!1s0x95197bdca7e82617:0xb3dd73baa5b8dca4!8m2!3d-29.9181021!4d-51.1813753!16s%2Fg%2F11x0jqpr9b",
  googleRating: {
    score: "4,9",
  },
  facebookRating: {
    percent: "100%",
    reviews: 28,
  },
  geo: {
    latitude: -29.9181021,
    longitude: -51.1813753,
  },
  postalCode: "92010-250",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.9181021,-51.1813753&z=17&hl=pt-BR&output=embed",
  mapsUrl:
    "https://www.google.com/maps/place/Nutricionista+Rejane+Gobetti+Cardoso/@-29.9181021,-51.1813753,17z",
  seo: {
    title: "Nutricionista em Canoas | Dra. Rejane Gobetti Cardoso · Iridologia",
    description:
      "Nutricionista em Canoas/RS. Dra. Rejane Gobetti Cardoso: há mais de 40 anos ajudando a melhorar sua qualidade de vida através da iridologia e da nutrição.",
    url: "https://studiotche.github.io/nutricionista-rejane-gobetti/",
    ogImage: "/assets/images/hero-rejane-gobetti.webp",
  },
  hero: {
    eyebrow: "Nutrição & Iridologia · Centro de Canoas",
    title: "Nutricionista em Canoas, Dra. ",
    titleHighlight: "Rejane Gobetti Cardoso",
    tagline: "Há mais de 40 anos cuidando da sua qualidade de vida.",
    description:
      "Há mais de 40 anos ajudando a melhorar sua qualidade de vida através da iridologia e da nutrição, em um acompanhamento individualizado no Centro de Canoas.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Dra. Rejane!",
    title: "Mais de 40 anos cuidando da sua qualidade de vida",
    titleHighlight: "da sua qualidade de vida",
    paragraphs: [
      "Há mais de 40 anos ajudo pessoas a melhorarem sua qualidade de vida através da iridologia e da nutrição.",
      "Minha atuação integra Nutrição Terapêutica Integrada, Nutrição Esportiva, Iridologia Terapêutica, Fitoterapia e Ortomolecular. Na nutrição, considero sinais clínicos, história, composição corporal e exames laboratoriais para orientar cada acompanhamento.",
      "Você não precisa ter exames alterados para começar a fazer boas escolhas. O atendimento acontece no meu consultório, no Centro de Canoas, com horário agendado pelo WhatsApp.",
    ],
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-rejane-gobetti.webp",
    hero: "/assets/images/hero-rejane-gobetti.webp",
    heroMobile: "/assets/images/hero-mobile-rejane-gobetti.webp",
    about: "/assets/images/sobre-rejane-gobetti.webp",
    processBg: "/assets/images/nutricionista-fundo-sessao-agende.webp",
    favicon: "/assets/images/favicon-rejane-gobetti.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Nutrição Terapêutica Integrada",
    text: "Nutrição clínica integrada à fitoterapia e à ortomolecular, considerando sinais clínicos, história, composição corporal e exames laboratoriais.",
  },
  {
    number: "02",
    icon: "/assets/images/olho.svg",
    title: "Iridologia Terapêutica",
    text: "A iridologia como ferramenta de observação e de consciência sobre a saúde, integrada ao acompanhamento nutricional.",
  },
  {
    number: "03",
    icon: "/assets/images/corrida.svg",
    title: "Nutrição Esportiva",
    text: "Orientação alimentar para quem treina, com atenção à alimentação pré e pós-treino e aos seus objetivos.",
  },
] as const;

export const pillars = [
  {
    title: "Avaliação completa",
    text: "Sinais clínicos, história de saúde, composição corporal e exames laboratoriais analisados em conjunto.",
    icon: "/assets/images/pagina.svg",
  },
  {
    title: "Nutrição e iridologia",
    text: "Duas ferramentas lado a lado para observar o seu organismo e ampliar a consciência sobre a sua saúde.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Boas escolhas no dia a dia",
    text: "Você não precisa ter exames alterados para começar: o plano é construído para a sua rotina.",
    icon: "/assets/images/pessoas.svg",
  },
] as const;

// Recomendações reais publicadas na página do Facebook da nutricionista
// (Recomendado por 100% · 28 avaliações). Textos das pacientes, só com ajustes de pontuação.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Mônica Dias",
    dateTime: "2017-08-16",
    text: "Excelente nutricionista! Atualizada e muito dedicada, obtive resultado rápido e sem sacrifício com a reeducação alimentar prescrita, pré e pós treino. Recomendo com toda a certeza!",
    profile: site.facebookReviews,
  },
  {
    name: "Vanessa Morais",
    dateTime: "2017-01-17",
    text: "Meu marido e eu temos uma alimentação gostosa e saudável. Dra Rejane é excepcional, aprendemos o melhor e nos sentimos muito bem além de comer delícias.",
    profile: site.facebookReviews,
  },
  {
    name: "Andreia Deluca",
    dateTime: "2017-02-09",
    text: "Fiquei muito satisfeita em levar minha filha e observar tanta atenção e competência no atendimento. Começamos hoje um acompanhamento e estou muito confiante!",
    profile: site.facebookReviews,
  },
  {
    name: "Liliane de Paula",
    dateTime: "2018-03-16",
    text: "Uma profissional nota 1000, amo como pessoa e amo os resultados.",
    profile: site.facebookReviews,
  },
  {
    name: "Amanda",
    dateTime: "2019-04-01",
    text: "Excelente profissional. Excelente método.",
    profile: site.facebookReviews,
  },
  {
    name: "Giane Fagundes Coelho",
    dateTime: "2019-02-19",
    text: "Recomendo, ela é uma excelente profissional.",
    profile: site.facebookReviews,
  },
];

export const locations = [
  {
    city: "Canoas",
    address: "Rua Muck, 298 · Sala 502",
    district: "Centro · Canoas/RS · CEP 92010-250",
    note: "Entrada e estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial · Particular",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório da Rua Muck, 298, sala 502, no Centro de Canoas/RS. O local tem entrada e estacionamento com acessibilidade para cadeira de rodas.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e agendar o seu horário. Se preferir, o contato também pode ser feito pelo e-mail ${site.email}.`,
  ],
  [
    "Como a iridologia entra no atendimento?",
    "A iridologia é usada como ferramenta de observação e de consciência sobre a saúde, integrada ao acompanhamento nutricional. Ela não substitui diagnósticos e tratamentos conduzidos por outros profissionais de saúde.",
  ],
  [
    "Preciso ter exames alterados para começar?",
    "Não. Você não precisa ter exames alterados para começar a fazer boas escolhas. Se tiver exames laboratoriais recentes, leve-os: eles fazem parte da avaliação nutricional.",
  ],
  [
    "O acompanhamento é personalizado?",
    "Sim. A avaliação considera sinais clínicos, sua história, composição corporal e exames laboratoriais, para que as orientações façam sentido para você.",
  ],
  [
    "Quem pratica esporte também pode ser atendido?",
    "Sim. A Nutrição Esportiva é uma das áreas de atuação, com orientação alimentar para quem treina, incluindo a alimentação pré e pós-treino.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Dra. Rejane! Gostaria de mais informações para agendar uma consulta.")}`;
