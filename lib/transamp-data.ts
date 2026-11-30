export interface HeroScene {
  id: string;
  label: string;
  subline: string;
  image: string;
  alt: string;
}

export interface CompanyFigure {
  value: string;
  label: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  scope: string[];
}

export interface GuaranteeItem {
  title: string;
  description: string;
}

export interface CorridorItem {
  country: string;
  route: string;
  summary: string;
}

export interface PortfolioItem {
  id: string;
  category: "Marítimo" | "Florestal & Agro" | "Aduaneiro & Gestão" | "Rodoviário";
  title: string;
  route: string;
  summary: string;
  image: string;
  alt: string;
}

export interface LeadershipProfile {
  name: string;
  role: string;
  quote: string;
  bio: string;
  image: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface ClientLogo {
  name: string;
  logo: string;
}

export const COMPANY_INFO = {
  brandName: "Trans-AMP Angola, Lda",
  legalName: "TRANS-AMP ANGOLA, LDA",
  slogan: "Criamos Soluções Inovadoras",
  tagline: "Transitário, Importação & Exportação",
  nif: "5000701890",
  registration:
    "2ª Secção da Conservatória do Registo Comercial de Luanda — Guiché Único de Empresa",
  headquarters:
    "Vila Residencial do Estoril, Bloco 20, 2º andar, Apt nº 4 — Município do Kilamba Kiaxi, Província de Luanda, Angola",
  canadaOffice: "1690 Rue Valade 6, Longueuil, Quebec — Canadá",
  canadaPhone: "+1 438 722 8297",
  phones: ["+244 923 292 785", "+244 958 140 727"],
  whatsappNumber: "244923292785",
  email: "info@transampangola.net",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: "maritimo",
    label: "Marítimo",
    subline:
      "Transitário, importação, exportação e desembaraço aduaneiro de ponta a ponta em Angola.",
    image: "/images/hero-maritime.png",
    alt: "Navio porta-contentores a atracar no terminal portuário de Luanda ao pôr do sol",
  },
  {
    id: "aereo",
    label: "Aéreo",
    subline:
      "Tramitação documental aeroportuária célere e negociação aduaneira sem burocracia.",
    image: "/images/hero-air.png",
    alt: "Aeronave de carga internacional a carregar contentores aéreos ao entardecer",
  },
  {
    id: "rodoviario",
    label: "Rodoviário",
    subline:
      "Mais de 10 milhões de quilómetros anuais escoltados e monitorizados por GPS em todo o território.",
    image: "/images/hero-road.png",
    alt: "Comboio rodoviário de camiões porta-contentores na autoestrada costeira de Angola",
  },
];

export const COMPANY_FIGURES: CompanyFigure[] = [
  {
    value: "+10M km",
    label: "Escolta interprovincial anual monitorizada por GPS",
  },
  {
    value: "0",
    label: "Histórico de acidentes ou transtornos na entrega",
  },
  {
    value: "4 Países",
    label: "Operações entre Angola, Brasil, Portugal e Canadá",
  },
  {
    value: "5000701890",
    label: "NIF registado na Conservatória Comercial de Luanda",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    slug: "maritimo",
    title: "Frete Marítimo & Carga Contentorizada",
    description:
      "Contratação de frete internacional e nacional junto às agências marítimas, assumindo reserva de praça no navio, desembarque, armazéns aduaneiros e entrega final — com opções em regime de grupagem para cargas fracionadas.",
    scope: [
      "Contentores completos (FCL) e grupagem (LCL)",
      "Reserva de praça no navio e desembarque",
      "Carga em trânsito e armazéns aduaneiros",
    ],
  },
  {
    slug: "aereo",
    title: "Frete Aéreo & Tramitação Aeroportuária",
    description:
      "Gestão integral da tramitação documental aeroportuária e negociação de custos alfandegários, garantindo agilidade na libertação de mercadorias urgentes e bagagens.",
    scope: [
      "Despacho prioritário de cargas aéreas",
      "Tramitação documental e bagagens",
      "Negociação de custos alfandegários",
    ],
  },
  {
    slug: "rodoviario",
    title: "Transporte Rodoviário & Escolta GPS",
    description:
      "Movimentação e escolta de mercadorias em quase todo o território nacional com monitorização contínua por GPS, desde a partida do camião até à entrega confirmada ao cliente.",
    scope: [
      "Monitorização GPS em tempo real",
      "Motoristas pautados por rigor e responsabilidade",
      "Mais de 10 milhões de km/ano sem incidentes",
    ],
  },
  {
    slug: "aduaneiro",
    title: "Despacho Aduaneiro & Isenções Fiscais",
    description:
      "Assessoria e consultoria aduaneira credenciada na importação e exportação, incluindo importação de veículos, licenças, certificados e pedidos de isenção ou redução de impostos.",
    scope: [
      "Declarações de importação, exportação e inserção",
      "Isenções para diplomatas, mineiros, bolseiros e projetos",
      "Redução de imposições aduaneiras e técnicas pautais",
    ],
  },
  {
    slug: "contabilidade",
    title: "Contabilidade de Comércio Exterior",
    description:
      "Atendimento contabilístico especializado nas necessidades burocráticas e operacionais de empresas importadoras e exportadoras, assegurando notas de contabilização, câmbio e seguros.",
    scope: [
      "Notas de contabilização e dossiês fiscais",
      "Procedimentos cambiais e de seguro",
      "Honorários adequados e abertos a negociação",
    ],
  },
  {
    slug: "florestal",
    title: "Logística Florestal & Agronegócio",
    description:
      "Execução completa de operações florestais e agrícolas: desde a colheita e carregamento de madeira até à emissão de certificados fitossanitários, transporte e legalização da mercadoria.",
    scope: [
      "Carregamento florestal e transporte dedicado",
      "Emissão de certificados fitossanitários",
      "Apoio administrativo e legalização até ao embarque",
    ],
  },
];

export const GUARANTEES: GuaranteeItem[] = [
  {
    title: "Conformidade Pautal & Zero Multas",
    description:
      "Enquadramento técnico rigoroso em conformidade com a legislação aduaneira vigente, eliminando penalidades evitáveis.",
  },
  {
    title: "Processamento Ágil & Prioritário",
    description:
      "Colaboração direta com direções portuárias, alfandegárias, instituições financeiras e fronteiras nacionais.",
  },
  {
    title: "Tributação Adequada & Isenções",
    description:
      "Estruturação de pedidos de isenção ou redução fiscal, certificados de vínculo e projetos de investimento.",
  },
  {
    title: "Câmbio & Seguros Integrados",
    description:
      "Acompanhamento completo de procedimentos cambiais e apólices de seguro para proteção integral da carga.",
  },
  {
    title: "Redução de Custos Operacionais",
    description:
      "Soluções menos onerosas para cargas fracionadas e tabela de honorários adaptada à realidade do cliente.",
  },
  {
    title: "Acompanhamento no Terreno",
    description:
      "Disponibilidade executiva para deslocações no interior e exterior do país sempre que o processo o exija.",
  },
];

export const CORRIDORS: CorridorItem[] = [
  {
    country: "Angola (Nacional)",
    route: "Luanda · Kilamba Kiaxi · Portos & Províncias",
    summary:
      "Sede em Luanda com atuação nos terminais portuários, aeroportuários, fronteiras e rotas interprovinciais com rastreio GPS.",
  },
  {
    country: "Brasil",
    route: "Brasil ↔ Angola",
    summary:
      "Ligação marítima e aérea consolidada para importação e exportação de mercadorias gerais, maquinaria e bens industriais.",
  },
  {
    country: "Portugal",
    route: "Portugal ↔ Angola",
    summary:
      "Corredor europeu para cargas contentorizadas, grupagem otimizada, veículos e equipamentos técnicos.",
  },
  {
    country: "Canadá",
    route: "Longueuil, Quebec ↔ Angola",
    summary:
      "Representação em 1690 Rue Valade 6, Longueuil (+1 438 722 8297) dedicada às operações de comércio internacional na América do Norte.",
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "op-maritimo",
    category: "Marítimo",
    title: "Operações Portuárias & Carga Contentorizada",
    route: "Porto de Luanda · Agências Marítimas",
    summary:
      "Contratação de frete marítimo, reserva de praça no navio, desembarque, desembaraço aduaneiro e entrega ao destino final.",
    image: "/images/hero-maritime.png",
    alt: "Navio porta-contentores no terminal portuário de Luanda",
  },
  {
    id: "op-florestal-1",
    category: "Florestal & Agro",
    title: "Carregamento Florestal & Certificação Fitossanitária",
    route: "Exploração Florestal · Exportação Legalizada",
    summary:
      "Adjudicação completa desde a colheita, carregamento de madeira, emissão de fitossanitários e legalização administrativa até à entrega.",
    image: "/images/op-florestal.jpg",
    alt: "Transporte pesado de madeira legalizada adjudicado pela Trans-AMP Angola",
  },
  {
    id: "op-executivos",
    category: "Aduaneiro & Gestão",
    title: "Missões Executivas & Desbloqueio Aduaneiro",
    route: "Interior & Exterior do País",
    summary:
      "Deslocação presencial da administração e equipa técnica para resolver qualquer embaraço ou burocracia nos processos dos clientes.",
    image: "/images/op-executivos.jpg",
    alt: "Equipa executiva da Trans-AMP Angola em deslocação operacional",
  },
  {
    id: "op-rodoviario",
    category: "Rodoviário",
    title: "Escolta Rodoviária Interprovincial com GPS",
    route: "Território Nacional · +10M km/ano",
    summary:
      "Transporte monitorizado por GPS desde a partida do camião até ao cliente, mantendo zero histórico de acidentes ou transtornos.",
    image: "/images/hero-road.png",
    alt: "Transporte rodoviário interprovincial monitorizado por GPS em Angola",
  },
  {
    id: "op-contabilidade",
    category: "Aduaneiro & Gestão",
    title: "Contabilidade de Importação, Exportação & Câmbio",
    route: "Consultoria Fiscal & Aduaneira",
    summary:
      "Gestão ágil de notas de contabilização, procedimentos cambiais, seguros e pedidos de isenção fiscal em portos e alfândegas.",
    image: "/images/op-accounting.png",
    alt: "Gestão contabilística de processos de importação e exportação",
  },
  {
    id: "op-florestal-2",
    category: "Florestal & Agro",
    title: "Escoamento Agrícola & Logística de Terreno",
    route: "Zonas Produtivas → Terminais de Carga",
    summary:
      "Coordenação de frotas pesadas em operações agroflorestais de grande escala com acompanhamento administrativo contínuo.",
    image: "/images/op-florestal-2.jpg",
    alt: "Comboio florestal de camiões em operação de escoamento em Angola",
  },
];

export const LEADERSHIP_PROFILES: LeadershipProfile[] = [
  {
    name: "Draª Svetlana Laukina",
    role: "PCA — Presidente do Conselho de Administração",
    quote:
      "A nossa equipa está motivada e capaz para satisfação dos objetivos dos nossos clientes e parceiros estratégicos.",
    bio: "Conduz a estratégia institucional da Trans-AMP Angola, assegurando soluções personalizadas para cada cliente e contribuindo de forma responsável para o crescimento das empresas e do país.",
    image: "/images/team/svetlana.jpg",
  },
  {
    name: "Adilson Pedro",
    role: "Administrador Executivo",
    quote:
      "Viajamos no interior e exterior do país para resolver qualquer problema relacionado ao embaraço da mercadoria ou burocracia no processo dos nossos clientes.",
    bio: "Lidera a execução operacional no terreno junto de terminais portuários, aeroportos, fronteiras e corredores internacionais, garantindo a entrega cabal de cada mercadoria.",
    image: "/images/team/adilson.jpg",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Maikel Edio Alonso",
    role: "Comércio Internacional / Canadá",
    image: "/images/team/maikel.jpg",
  },
  {
    name: "Erica Martins",
    role: "Secretaria Executiva",
    image: "/images/team/erica.jpg",
  },
  {
    name: "João Victor",
    role: "Comunicação e Marketing",
    image: "/images/team/joao.jpg",
  },
  {
    name: "Siló de Oliveira",
    role: "Consultor de Contabilidade",
    image: "/images/team/silo.jpg",
  },
  {
    name: "Cláudio Dilu",
    role: "Agente Transitário",
    image: "/images/team/claudio.jpg",
  },
  {
    name: "Salomão Bengui",
    role: "Relações Públicas",
    image: "/images/team/salomao.jpg",
  },
  {
    name: "Adérito Manuel",
    role: "Agente Transitário",
    image: "/images/team/aderito.jpg",
  },
  {
    name: "Mezaque Alexandre",
    role: "Agente Transitário",
    image: "/images/team/mezaque.jpg",
  },
  {
    name: "Gideão Gaspar",
    role: "Técnico Administrativo",
    image: "/images/team/gideao.jpg",
  },
];

export const CLIENTS: ClientLogo[] = [
  { name: "AdibilFarma", logo: "/images/clients/adibilfarma.png" },
  { name: "Maaj INFOR", logo: "/images/clients/maaj-infor.png" },
  { name: "Focola", logo: "/images/clients/focola.png" },
  { name: "Dilmavet, Lda", logo: "/images/clients/dilmavet.png" },
  { name: "Forget Home", logo: "/images/clients/forget-fome.png" },
  { name: "TuoloTunda", logo: "/images/clients/tuolotunda.png" },
  { name: "Cálculo Real", logo: "/images/clients/calculo-real.png" },
  { name: "CyberCampeão", logo: "/images/clients/cybercampeao.png" },
  { name: "LÁ27 Veterinária", logo: "/images/clients/la27.png" },
  { name: "Meza Hamburgueria", logo: "/images/clients/meza.png" },
  { name: "Credibil, Ltd", logo: "/images/clients/credibil.png" },
];
