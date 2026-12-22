export const site = {
  name: "ARN Soluções Energéticas",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "5562996934200",
  email: "contato@arnenergia.com",
  address: "Rua 103, nº 105 – Setor Sul, Goiânia – GO",
  cnpj: "33.748.150/0001-37",
  instagram: "https://www.instagram.com/arnenergiasolar/",
  linkedin:
    "https://www.linkedin.com/company/arn-solu%C3%A7%C3%B5es-energ%C3%A9ticas/",
};

/** (62) 99693-4200 a partir do número internacional */
export const whatsappLabel = site.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

export const whatsappUrl = (msg = "Olá, tudo bem? Gostaria de um orçamento.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Sobre nós", href: "#sobre" },
  {
    label: "Serviços",
    href: "#servicos",
    children: [
      { label: "Projetos fotovoltaicos", href: "#servicos-solar" },
      { label: "Redes aéreas e subterrâneas", href: "#servico-redes" },
      { label: "Subestações", href: "#servico-subestacoes" },
      { label: "Engenharia do proprietário", href: "#municipios" },
      { label: "Eficiência energética", href: "#servico-eficiencia" },
    ],
  },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

export const aboutPillars = [
  {
    title: "Atendimento consultivo",
    desc: "Entendemos seu consumo, seu imóvel e seus objetivos antes de propor qualquer sistema.",
    icon: "Handshake",
  },
  {
    title: "Qualidade de projeto",
    desc: "Projetos seguindo as normas técnicas, como NT 44, NBR 5410 e NBR 17193, sempre visando as boas práticas e a atenção a cada detalhe da infraestrutura, buscando robustez e confiança em nossos projetos.",
    icon: "ShieldCheck",
  },
  {
    title: "Os melhores equipamentos",
    desc: "Buscamos sempre empregar os principais fabricantes do mundo em nossos projetos, visando robustez, confiança e durabilidade.",
    icon: "Award",
  },
] as const;

export type ServiceIcon =
  | "Zap" | "BatteryCharging" | "Wheat" | "Wrench"
  | "UtilityPole" | "Factory" | "ClipboardCheck" | "Gauge";

export type Service = { id: string; title: string; desc: string; tag: string; icon: ServiceIcon; featured?: boolean };

export const serviceGroups: { id: string; title: string; items: Service[] }[] = [
  {
    id: "servicos-solar",
    title: "Energia solar",
    items: [
      {
        id: "servico-ongrid",
        title: "Sistema On-grid",
        desc: "Conectado à rede elétrica. Reduza a sua conta de luz através da compensação de energia.",
        tag: "Residencial, comercial e industrial",
        icon: "Zap",
      },
      {
        id: "servico-hibrido",
        title: "Sistema Híbrido",
        desc: "Geração solar com baterias. Além de garantir energia quando a rede cai, as baterias aproveitam melhor a sua geração e reduzem a exposição a novos encargos e cobranças.",
        tag: "A melhor solução atualmente",
        icon: "BatteryCharging",
        featured: true,
      },
      {
        id: "servico-rural",
        title: "Rural e Agronegócio",
        desc: "Projetos para fazendas, irrigação, granjas, silos e galpões. Soluções de BESS (armazenamento de energia).",
        tag: "Agronegócio",
        icon: "Wheat",
      },
      {
        id: "servico-om",
        title: "Operação e Manutenção",
        desc: "Monitoramento remoto, limpeza e manutenção preventiva e corretiva de sistemas e usinas.",
        tag: "Pós-instalação",
        icon: "Wrench",
      },
    ],
  },
  {
    id: "servicos-engenharia",
    title: "Engenharia elétrica",
    items: [
      {
        id: "servico-redes",
        title: "Redes aéreas e subterrâneas",
        desc: "Projeto, aprovação junto à Equatorial e execução de redes de distribuição para loteamentos, condomínios e empreendimentos.",
        tag: "Projeto e execução",
        icon: "UtilityPole",
      },
      {
        id: "servico-subestacoes",
        title: "Subestações",
        desc: "Projeto e montagem de subestações e entradas em média tensão para indústrias, agronegócio e usinas solares.",
        tag: "Média tensão",
        icon: "Factory",
      },
      {
        id: "servico-proprietario",
        title: "Engenharia do Proprietário",
        desc: "Especificações técnicas, termos de referência e fiscalização de obras para prefeituras, empresas e investidores.",
        tag: "Consultoria técnica",
        icon: "ClipboardCheck",
      },
      {
        id: "servico-eficiencia",
        title: "Eficiência Energética",
        desc: "Estudos de consumo, enquadramento tarifário e projetos que reduzem custos operacionais.",
        tag: "Empresas e órgãos públicos",
        icon: "Gauge",
      },
    ],
  },
];

// TODO (ARN): o documento trouxe só os títulos das etapas; revisar as descrições.
export const municipalSteps = [
  { title: "Diagnóstico", desc: "Levantamento das contas de energia e dos prédios públicos para identificar onde está o maior potencial de economia." },
  { title: "Projeto e termo de referência", desc: "Projeto técnico e especificações completas para que a licitação descreva exatamente o que o município precisa." },
  { title: "Apoio à contratação", desc: "Suporte técnico na análise das propostas e na escolha da empresa executora." },
  { title: "Fiscalização da obra", desc: "Acompanhamento em campo para garantir que materiais e execução sigam o projeto e as normas." },
  { title: "Homologação e recebimento", desc: "Conexão junto à Equatorial e conferência final antes de o município receber a obra." },
  { title: "Acompanhamento da geração", desc: "Monitoramento dos resultados para confirmar que o sistema entrega a economia prevista." },
];

export const municipalPlaces = [
  "Escolas municipais e estaduais",
  "Unidades Básicas de Saúde (UBS)",
  "Câmaras municipais e prefeituras",
  "Centros esportivos e culturais",
  "Iluminação pública",
  "Sistemas de abastecimento d'água",
];

export type ProjectCategory = "Comercial" | "Residencial" | "Rural";

/**
 * Valores numéricos para permitir ordenação.
 * kwp em kWp · generation em kWh/mês · savings em R$/mês · panelW = potência de cada painel (W).
 * Sem panelW, o card calcula a potência do painel a partir de kWp ÷ painéis.
 */
export type Project = {
  title: string;
  category: ProjectCategory;
  image: string;
  city?: string;
  kwp: number;
  panels: number;
  panelW?: number;
  generation: number;
  savings: number;
};

export const projects: Project[] = [
  // Cases antigos: economia original era anual, por isso a divisão por 12
  {
    title: "Prédio comercial",
    category: "Comercial",
    city: "Goiânia - GO",
    kwp: 23.98,
    panels: 44,
    generation: 3190,
    savings: 35900 / 12,
    image: "/images/cases/case-1.webp",
  },
  {
    title: "Jardins Atenas",
    category: "Residencial",
    city: "Goiânia - GO",
    kwp: 12.21,
    panels: 22,
    generation: 1567,
    savings: 17944 / 12,
    image: "/images/cases/case-2.webp",
  },
  {
    title: "Fazenda Barreirinha",
    category: "Rural",
    city: "Anápolis - GO",
    kwp: 10.26,
    panels: 19,
    generation: 1314,
    savings: 8306 / 12,
    image: "/images/cases/case-3.webp",
  },
  {
    title: "Escola Caminho para o Futuro",
    category: "Comercial",
    city: "Goiânia - GO",
    kwp: 16.2,
    panels: 30,
    generation: 2135,
    savings: 20437 / 12,
    image: "/images/cases/case-4.webp",
  },
  {
    title: "Condomínio Meridian",
    category: "Residencial",
    city: "Goianésia - GO",
    kwp: 8.33,
    panels: 15,
    generation: 1089,
    savings: 10450 / 12,
    image: "/images/cases/case-5.webp",
  },
  {
    title: "Cliente residencial",
    category: "Residencial",
    city: "Abadia de Goiás - GO",
    kwp: 7.63,
    panels: 14,
    generation: 1013,
    savings: 10000 / 12,
    image: "/images/cases/case-6.webp",
  },
  {
    title: "Bel Fiore Garden Center",
    category: "Comercial",
    city: "Goiânia - GO",
    kwp: 17.44,
    panels: 32,
    generation: 2176,
    savings: 20795 / 12,
    image: "/images/cases/case-7.webp",
  },
  {
    title: "Usina Caicó 1",
    category: "Residencial",
    city: "Goiânia - GO",
    kwp: 31.86,
    panels: 59,
    generation: 4000,
    savings: 30000 / 12,
    image: "/images/cases/case-8.webp",
  },
  // Projetos novos (fotos associadas na ordem; revisar se necessário)
  {
    title: "Usina Araguapaz",
    category: "Rural",
    city: "Araguapaz - GO",
    kwp: 52.92,
    panels: 98,
    panelW: 540,
    generation: 6700,
    savings: 7000,
    image: "/images/cases/dji-0915.webp",
  },
  {
    title: "Fábrica Forneria Original",
    category: "Comercial",
    city: "Aparecida de Goiânia - GO",
    kwp: 46.36,
    panels: 76,
    panelW: 610,
    generation: 5300,
    savings: 5600,
    image: "/images/cases/whatsapp-2026-11-06.webp",
  },
  {
    title: "Jardins Madri",
    category: "Residencial",
    kwp: 23.56,
    panels: 38,
    panelW: 620,
    generation: 2789,
    savings: 2761.11,
    image: "/images/cases/dji-0024.webp",
  },
  {
    title: "Fazenda Buenos Aires",
    category: "Rural",
    kwp: 25.42,
    panels: 41,
    panelW: 620,
    generation: 3200,
    savings: 3070,
    image: "/images/cases/dji-0480.webp",
  },
  {
    title: "iGUi Piscinas Anápolis",
    category: "Comercial",
    city: "Anápolis - GO",
    kwp: 59.8,
    panels: 104,
    panelW: 575,
    generation: 7500,
    savings: 6650,
    image: "/images/cases/dji-fly-2024-01-10.webp",
  },
  {
    title: "Jardins Atenas",
    category: "Residencial",
    kwp: 16.1,
    panels: 26,
    panelW: 600,
    generation: 1966,
    savings: 2000,
    image: "/images/cases/dji-0964.webp",
  },
  {
    title: "Jardins Mônaco",
    category: "Residencial",
    kwp: 13.2,
    panels: 24,
    panelW: 550,
    generation: 1650,
    savings: 1633.5,
    image: "/images/cases/dji-0860.webp",
  },
  {
    title: "Aldeia do Vale",
    category: "Residencial",
    kwp: 29.4,
    panels: 42,
    panelW: 700,
    generation: 3500,
    savings: 3465,
    image: "/images/cases/dji-0002.webp",
  },
];

export const segments = [
  {
    title: "Residências",
    desc: "Casas, condomínios e prédios",
    image: "/images/segments/residencial.webp",
    alt: "Telhado residencial com painéis solares visto de cima",
  },
  {
    title: "Empresas",
    desc: "Comércios e serviços em geral",
    image: "/images/segments/empresas.webp",
    alt: "Galpão comercial com painéis solares no telhado",
  },
  {
    title: "Agronegócio",
    desc: "Fazendas, irrigação, pecuária e agricultura",
    image: "/images/segments/agronegocio.webp",
    alt: "Estrutura de painéis solares em área rural",
  },
  {
    title: "Indústrias",
    desc: "Galpões, fábricas e alto consumo",
    image: "/images/segments/industrias.webp",
    alt: "Painéis solares instalados em estrutura industrial",
  },
];

/** Detalhes (segment, city, kwp, since, quote) são opcionais: o modal só mostra o que existir. */
export type Client = {
  name: string;
  logo: string;
  segment?: string;
  city?: string;
  kwp?: string;
  since?: string;
  quote?: string;
};

export const clients: Client[] = [
  { name: "Bel Fiore", logo: "/images/clients/bel-fiore.webp" },
  { name: "Caicó", logo: "/images/clients/caico.webp" },
  { name: "Empório Caseiro", logo: "/images/clients/emporio-caseiro.webp" },
  { name: "Forneria Original", logo: "/images/clients/forneria-original.webp" },
  { name: "iGUi", logo: "/images/clients/igui.webp" },
  { name: "Kron Engenharia", logo: "/images/clients/kron-engenharia.webp" },
];

/**
 * Avaliações do Google (texto copiado do perfil da ARN no Google Maps).
 * Nomes abreviados para preservar os clientes. Atualize rating e count quando houver novas avaliações.
 */
export const googleReviews = {
  url: "https://maps.app.goo.gl/VTPJBN8dGirvhaon9",
  rating: 5,
  count: 5, // TODO (ARN): confirmar o total de avaliações no perfil do Google
  items: [
    { name: "Ana Maria T.", text: "Melhor atendimento e prestação de serviço. Muito atencioso e profissional. Nota 1000." },
    { name: "Fernanda O.", text: "Recomendo! Equipe muito atenciosa. Tiraram todas as minhas dúvidas e me entregaram um sistema com projeto e instalação impecável." },
    { name: "Rafael M.", text: "Excelente empresa. Recomendo!" },
  ],
};
