import simonePhoto from '@/assets/partner-simone.jpg';
import lilianPhoto from '@/assets/partner-lilian.jpg';

export const firm = {
  name: 'Ferreira & Cabral',
  fullMark: 'Ferreira & Cabral',
  monogram: 'FC',
  tagline: 'Advocacia',
  positioning:
    'Aconselhamento jurídico para famílias e empresários cujo patrimônio exige discrição, precisão e visão de longo prazo.',
  established: '2014',
  address: {
    line1: 'Av. Nereu Ramos, 1070, sala 01 — Comercial Lusitano',
    line2: 'Centro, Sombrio · SC',
    phone: '(48) 3533-0220',
    whatsapp: '(48) 9 9601-1961',
    email: 'agendamento@ferreiracabral.adv.br',
    hours: 'Atendimento mediante hora marcada',
  },
};

export const about = {
  paragraphs: [
    'Há mais de uma década exercendo a advocacia, conduzimos cada caso com ética, excelência e espírito de constante aprimoramento. Nosso propósito é oferecer uma assessoria jurídica completa e sob medida, combinando atenção humana com o suporte de ferramentas tecnológicas modernas, sempre pautados pela transparência e por resultados concretos.',
    'Contamos com uma equipe qualificada e uma visão atual da profissão, buscando ir além da simples resolução de processos para gerar impacto real na vida de quem atendemos. Trabalhamos todos os dias para nos consolidar como referência no meio jurídico, praticando uma advocacia íntegra, eficiente e sustentável.',
  ],
  closing: 'Sua causa é, sempre, a nossa prioridade.',
};

export type Faq = {
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    question: 'Quais serviços o escritório oferece?',
    answer:
      'Atuamos em diversas áreas do Direito, conforme detalhado em nosso site. Oferecemos assessoria, consultoria, representação judicial e extrajudicial.',
  },
  {
    question: 'Como poderei tirar minhas dúvidas?',
    answer:
      'Fique à vontade para entrar em contato conosco por e-mail ou WhatsApp. Estamos disponíveis para esclarecer suas dúvidas e fornecer orientações.',
  },
  {
    question: 'Qual o valor dos serviços oferecidos?',
    answer:
      'Os honorários variam conforme o tipo de serviço e a complexidade do caso. Agendaremos uma consulta para discutir detalhes e apresentar um orçamento transparente.',
  },
  {
    question: 'Quem fará as ações e demais serviços oferecidos?',
    answer:
      'Nossa equipe de advogados cuidará do seu caso com profissionalismo e comprometimento.',
  },
];

export type Area = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export const areas: Area[] = [
  {
    id: 'previdenciario',
    number: '01',
    title: 'Previdenciário',
    description:
      'Revisão e planejamento de benefícios junto ao INSS e a regimes próprios, com atenção a aposentadorias de maior complexidade de cálculo.',
  },
  {
    id: 'civel',
    number: '02',
    title: 'Cível',
    description:
      'Consultoria e representação em obrigações, contratos e responsabilidade civil, com prioridade para soluções negociadas.',
  },
  {
    id: 'familia',
    number: '03',
    title: 'Família',
    description:
      'Acordos de convivência, partilha de bens e questões conjugais conduzidos com discrição e foco na preservação de relações familiares.',
  },
  {
    id: 'sucessoes',
    number: '04',
    title: 'Sucessões',
    description:
      'Inventários, testamentos e planejamento sucessório, da abertura do processo à transmissão efetiva do patrimônio aos herdeiros.',
  },
  {
    id: 'isencao-ir',
    number: '05',
    title: 'Isenção de IR',
    description:
      'Obtenção de isenção do imposto de renda em razão de moléstia grave, com acompanhamento do processo administrativo e eventual via judicial.',
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: '1',
    title: 'Consulta inicial',
    description:
      'Aqui você discute sua situação legal com o advogado responsável. Durante essa conversa você fornecerá informações sobre o seu caso e discutirá seus direitos, opções legais e possíveis estratégias a serem adotadas.',
  },
  {
    number: '2',
    title: 'Análise e investigação',
    description:
      'Realizamos uma análise mais aprofundada do seu caso. Isso pode envolver a revisão de documentos relevantes, coleta de evidências, pesquisa jurídica e a obtenção de informações adicionais necessárias para compreender totalmente a situação.',
  },
  {
    number: '3',
    title: 'Estratégia',
    description:
      'Com base na análise do caso, desenvolveremos uma estratégia legal personalizada para buscar a solução mais favorável. Isso pode incluir ações como negociações, mediação, conciliação ou a preparação para um processo judicial.',
  },
  {
    number: '4',
    title: 'Representação legal',
    description:
      'Se o caso exigir uma ação judicial, iremos representá-lo perante o tribunal. Isso envolve a preparação de documentos legais, apresentação de petições, contestações e outros requerimentos necessários, além da representação em audiências, julgamentos ou sessões de mediação.',
  },
  {
    number: '5',
    title: 'Resolução do caso',
    description:
      'O objetivo é alcançar uma resolução favorável para o seu caso. Isso pode ser por meio de um acordo extrajudicial, uma decisão judicial ou qualquer outro resultado que proteja seus direitos e interesses.',
  },
  {
    number: '6',
    title: 'Acompanhamento e orientação contínuos',
    description:
      'Nossos serviços podem se estender além da resolução do caso. Fornecemos orientação contínua em relação a quaisquer implicações legais futuras, esclarecemos dúvidas adicionais e ajudamos você a entender seus direitos e obrigações legais.',
  },
];

export type Partner = {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  biography: string;
  credentials: string[];
  focus: string[];
  photo?: string;
};

// TODO: revisar formação, OAB e demais credenciais com os dados reais.
export const partners: Partner[] = [
  {
    id: 'simone-ferreira-alexandre',
    name: 'Dra. Simone Ferreira Alexandre',
    role: 'Sócia Fundadora',
    subtitle: 'Especialista em Direito Previdenciário · 20+ anos de advocacia',
    biography:
      'Fundadora do escritório Ferreira & Cabral Advocacia, atua há mais de 20 anos na advocacia com especialização em Direito Previdenciário. Presta consultoria jurídica presencial e online para todo o Brasil.',
    credentials: [
      'Graduada em Direito — Universidade Luterana do Brasil (ULBRA), 2001',
      'Especialista em Direito Previdenciário',
      'Mais de 20 anos de atuação na advocacia',
    ],
    focus: ['Previdenciário'],
    photo: simonePhoto,
  },
  {
    id: 'lilian-alexandre-cabral',
    name: 'Dra. Lilian Alexandre Cabral',
    role: 'Sócia',
    subtitle: 'Direito Previdenciário · Mediação de Conflitos',
    biography:
      'Atua em Direito Previdenciário e é especialista em Mediação de Conflitos, com passagem por cargos de liderança na OAB — subseção de Sombrio, onde presidiu a Comissão de Direito Previdenciário e integrou a Diretoria e o Fundo de Pensão Multipatrocinado da categoria.',
    credentials: [
      'Graduada em Direito — Universidade do Sul de Santa Catarina (Unisul), 2011',
      'Pós-graduada em Direito Processual Moderno — Universidade Anhanguera (Uniderp), 2013',
      'Pós-graduada em Sistema de Justiça: Conciliação, Mediação e Justiça Restaurativa — Unisul',
      'Pós-graduanda em Direito Previdenciário — Unesc',
      'Presidente da Comissão de Direito Previdenciário da OAB — subseção de Sombrio (2022–2024)',
      'Delegada do Fundo de Pensão Multipatrocinado da OAB Prev-SC (2022–2024)',
      'Secretária-geral adjunta da Diretoria da OAB — subseção de Sombrio (2022–2024)',
    ],
    focus: ['Previdenciário', 'Mediação de Conflitos'],
    photo: lilianPhoto,
  },
];

export const navItems = [
  { id: 'home', label: 'Início' },
  { id: 'areas', label: 'Áreas de Atuação' },
  { id: 'socios', label: 'Sócios' },
  { id: 'contato', label: 'Contato' },
] as const;