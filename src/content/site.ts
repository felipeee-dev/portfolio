// Todo o texto do site fica aqui, em quatro idiomas. Edite este arquivo para
// atualizar o conteúdo sem mexer nos componentes. O português (pt) é o
// idioma principal; os outros seguem a mesma estrutura.

export const locales = ["pt", "en", "es", "fr"] as const;
export type Locale = (typeof locales)[number];

export const localeMeta: Record<Locale, { label: string; name: string; htmlLang: string; og: string; path: string }> = {
  pt: { label: "PT", name: "Português", htmlLang: "pt-BR", og: "pt_BR", path: "/" },
  en: { label: "EN", name: "English", htmlLang: "en", og: "en_US", path: "/en/" },
  es: { label: "ES", name: "Español", htmlLang: "es", og: "es_ES", path: "/es/" },
  fr: { label: "FR", name: "Français", htmlLang: "fr", og: "fr_FR", path: "/fr/" },
};

export const profile = {
  name: "Felipe Silva",
  email: "felipeeedev@gmail.com",
  // Só dígitos, com DDI + DDD, para o link wa.me
  whatsapp: "5514998707468",
  whatsappLabel: "+55 (14) 99870-7468",
  linkedin: "https://www.linkedin.com/in/felipe-silva-522a86220",
  // Foto do hero: coloque o arquivo em public/ (ex.: public/felipe.jpg) e
  // troque null por "/felipe.jpg". Enquanto for null, aparece um espaço reservado.
  photo: "/felipe.webp" as string | null,
};

export type ServiceIconName = "system" | "landing" | "portfolio" | "automation" | "app" | "ai";
const serviceIcons: ServiceIconName[] = ["system", "app", "automation", "ai", "landing", "portfolio"];

// Ferramentas (nomes próprios, iguais em todos os idiomas). A categoria é
// traduzida pela chave em `toolCategories`.
export const tools = [
  { name: "Bubble.io", category: "apps" },
  { name: "Supabase", category: "database" },
  { name: "Xano", category: "backend" },
  { name: "N8N", category: "automation" },
  { name: "Framer", category: "sites" },
  { name: "Claude Code", category: "ai" },
  { name: "Codex", category: "ai" },
  { name: "Cursor", category: "ai" },
  { name: "Lovable", category: "ai" },
  { name: "Stripe", category: "payments" },
  { name: "Z-API", category: "whatsapp" },
  { name: "Meta Business (WhatsApp)", category: "whatsapp" },
  { name: "PostHog", category: "analytics" },
  { name: "Postman", category: "apis" },
  { name: "GitHub", category: "versioning" },
  { name: "Vercel", category: "deploy" },
] as const;
type ToolCategory = (typeof tools)[number]["category"];

// Stack de cada projeto (nomes técnicos, iguais em todos os idiomas).
// TODO(Felipe): complete com as ferramentas reais de cada projeto.
const projectLinks: (string | null)[] = ["https://parcelamais.com.br", null, null];
const projectStacks = [["Bubble.io", "Vibe Coding", "N8N", "API REST", "Vercel", "GitHub"], ["Bubble.io"], ["No-Code", "Low-Code"]];

type Dict = {
  meta: { title: string; description: string };
  nav: { services: string; projects: string; stack: string; process: string; cta: string };
  hero: { badge: string; title: [string, string]; subtitle: string; primaryCta: string; secondaryCta: string };
  flow: { file: string; status: string; nodes: [string, string, string, string]; logs: string[] };
  stats: { value: string; label: string }[];
  services: { eyebrow: string; title: string; subtitle: string; items: { title: string; description: string }[] };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visit: string;
    items: { tag: string; title: string; role?: string; description: string; highlights: string[] }[];
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    capabilities: { title: string; description: string }[];
    toolsLabel: string;
    toolCategories: Record<ToolCategory, string>;
  };
  process: { eyebrow: string; title: string; subtitle: string; steps: { title: string; description: string }[]; finale: { title: string; description: string } };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    languages: string;
    fields: { name: string; namePh: string; company: string; companyPh: string; service: string; budget: string; message: string; messagePh: string };
    serviceOptions: string[];
    budgetOptions: string[];
    submit: string;
    privacy: string;
    // Modelo da mensagem que chega no WhatsApp
    wa: { greeting: string; name: string; company: string; service: string; budget: string; about: string };
  };
  footer: { rights: string; top: string };
};

const pt: Dict = {
  meta: {
    title: "Felipe Silva · Desenvolvedor Full Stack No-Code e Low-Code",
    description:
      "Sistemas web, apps em Bubble.io, automações com N8N e soluções com IA. Fale com Felipe Silva e tire seu projeto do papel.",
  },
  nav: { services: "Serviços", projects: "Projetos", stack: "Stack", process: "Processo", cta: "Fale comigo" },
  hero: {
    badge: "Disponível para novos projetos",
    title: ["Sistemas, apps e automações", "do rascunho à produção."],
    subtitle:
      "Sou Felipe Silva, desenvolvedor Full Stack No-Code e Low-Code. Uso Bubble.io, Supabase, Xano, N8N e inteligência artificial para entregar produtos completos, rápidos e prontos para crescer.",
    primaryCta: "Começar um projeto",
    secondaryCta: "Ver projetos",
  },
  flow: {
    file: "novo-lead.workflow",
    status: "ativo",
    nodes: ["Formulário", "N8N", "Supabase", "WhatsApp"],
    logs: ["lead recebido via formulário", "dados validados e enriquecidos", "registro salvo no banco", "mensagem enviada ao cliente"],
  },
  stats: [
    { value: "4 anos", label: "construindo produtos digitais" },
    { value: "20 mil+", label: "pedidos processados por um app que desenvolvi" },
    { value: "2 anos", label: "de operação contínua em produção" },
    { value: "MTE", label: "sistema de ponto em homologação no Ministério do Trabalho" },
  ],
  services: {
    eyebrow: "Serviços",
    title: "O que eu construo para você",
    subtitle:
      "Produtos digitais completos, do banco de dados à interface, com a velocidade do No-Code e a flexibilidade do Low-Code.",
    items: [
      { title: "Sistemas web", description: "Painéis, ERPs enxutos, áreas de cliente e ferramentas internas com banco de dados, regras de negócio e controle de acesso." },
      { title: "Apps completos", description: "Do MVP ao produto em operação: front-end, back-end, pagamentos e integrações em um só lugar." },
      { title: "Automações com N8N", description: "Fluxos que conectam seus sistemas e eliminam tarefas manuais: CRM, planilhas, e-mail, WhatsApp e APIs." },
      { title: "Soluções com IA", description: "Agentes, assistentes e automações inteligentes integrados ao seu processo, com Claude Code e Codex no desenvolvimento." },
      { title: "Landing pages", description: "Páginas rápidas e focadas em conversão para lançar um produto, captar leads ou validar uma ideia." },
      { title: "Portfólios", description: "Sites pessoais e profissionais que apresentam seu trabalho com clareza e levam o visitante ao contato." },
    ],
  },
  projects: {
    eyebrow: "Projetos",
    title: "Produtos que estão (ou estiveram) no ar",
    subtitle: "Projetos reais, com usuários reais e resultados que dá para contar.",
    visit: "Visitar site",
    items: [
      {
        tag: "Atual · Parcela Mais",
        title: "Desenvolvimento na Parcela Mais",
        role: "Desenvolvedor Júnior II (Semi-pleno)",
        description: "Construo back-end e front-end em Bubble.io e com vibe coding, do cadastro comercial às campanhas financeiras da empresa.",
        highlights: [
          "Cadastro comercial e onboardings",
          "Campanhas de bonificação com transferências e comunicação financeira",
          "Estrutura de dados, tabelas, integrações, CRUD e API REST",
          "Segurança de dados, autenticação e 2FA",
          "Dashboards, gráficos e análise de dados",
          "Automações com IA e N8N",
        ],
      },
      {
        tag: "Restaurante Kuality Grill · App de pedidos",
        title: "App de pedidos do Kuality Grill",
        description: "Aplicativo de pedidos desenvolvido para o restaurante Kuality Grill, usado pelos clientes no dia a dia da operação.",
        highlights: ["Mais de 20 mil pedidos", "500 usuários já usaram o app", "2 anos ativo em produção", "Sempre estável, sem quedas na operação"],
      },
      {
        tag: "RH · Controle de jornada",
        title: "Sistema de ponto eletrônico",
        description: "Sistema de registro de ponto que, depois de desenvolvido, participou do processo de homologação junto ao Ministério do Trabalho.",
        highlights: ["Homologação no Ministério do Trabalho", "Regras de jornada e registros"],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Como eu entrego",
    subtitle:
      "Quatro anos construindo produtos me deram o que mais importa em um projeto: saber arquitetar, desenhar e colocar no ar.",
    capabilities: [
      { title: "Arquitetura de sistemas", description: "Modelagem de dados, regras de negócio e estrutura pensada para escalar." },
      { title: "UI/UX", description: "Interfaces claras, fluxos simples e telas que as pessoas entendem de primeira." },
      { title: "Integrações e APIs", description: "Conexão entre plataformas, webhooks, pagamentos e serviços de terceiros." },
      { title: "Automação de processos", description: "Tarefas repetitivas transformadas em fluxos automáticos e confiáveis." },
      { title: "Desenvolvimento com IA", description: "Uso de agentes de código e modelos de IA para construir mais rápido e melhor." },
      { title: "Banco de dados", description: "Estruturação, segurança e performance com Supabase e Xano." },
    ],
    toolsLabel: "Ferramentas do dia a dia",
    toolCategories: {
      apps: "Apps", database: "Banco de dados", backend: "Back-end", automation: "Automação", sites: "Sites",
      ai: "IA", payments: "Pagamentos", whatsapp: "WhatsApp", apis: "APIs", versioning: "Versionamento", deploy: "Deploy",
      analytics: "Análise de produto",
    },
  },
  process: {
    eyebrow: "Processo",
    title: "Do primeiro papo ao produto no ar",
    subtitle: "Uma linha do tempo do jeito que eu trabalho, da primeira conversa até o produto final.",
    steps: [
      { title: "Conversa inicial", description: "Entendo o seu objetivo, o público e o problema que o produto precisa resolver." },
      { title: "Escopo e proposta", description: "Defino o que entra na primeira versão, o prazo e o investimento, tudo em contrato." },
      { title: "Arquitetura", description: "Desenho a estrutura de dados, as integrações e o fluxo das telas." },
      { title: "Protótipo", description: "Você navega pelas telas e aprova o caminho antes da construção." },
      { title: "Construção", description: "Entregas curtas, com versões navegáveis para você acompanhar." },
      { title: "Testes e ajustes", description: "Valido regras, segurança e desempenho, e ajusto com o seu retorno." },
      { title: "Lançamento", description: "Publicação, domínio e configurações finais para o produto ir ao ar." },
      { title: "Suporte e evolução", description: "3 meses de suporte incluso e melhorias conforme o negócio cresce." },
    ],
    finale: { title: "Produto final", description: "No ar, estável e pronto para crescer." },
  },

  contact: {
    eyebrow: "Contato",
    title: "Vamos tirar sua ideia do papel?",
    subtitle: "Conte um pouco sobre o projeto. Ao enviar, o WhatsApp abre com a sua mensagem pronta para mim.",
    languages: "Atendo em português e, por mensagem, em inglês.",
    fields: {
      name: "Nome", namePh: "Seu nome", company: "Empresa", companyPh: "Opcional", service: "Serviço",
      budget: "Orçamento estimado", message: "Sobre o projeto", messagePh: "O que você precisa construir? Tem prazo?",
    },
    serviceOptions: ["Sistema web", "App em Bubble.io", "Automação com N8N", "Solução com IA", "Landing page", "Portfólio", "Outro"],
    budgetOptions: ["Ainda não sei", "R$ 1.000 a R$ 3.000", "R$ 3.000 a R$ 5.000", "Mensal (projeto contínuo)"],
    submit: "Enviar pelo WhatsApp",
    privacy: "Nenhum dado é armazenado. A conversa acontece direto no WhatsApp.",
    wa: { greeting: "Olá, Felipe! Vim pelo seu portfólio.", name: "Nome", company: "Empresa", service: "Serviço", budget: "Orçamento", about: "Sobre o projeto" },
  },
  footer: { rights: "Todos os direitos reservados.", top: "Voltar ao topo" },
};

const en: Dict = {
  meta: {
    title: "Felipe Silva · Full Stack No-Code & Low-Code Developer",
    description: "Web systems, Bubble.io apps, N8N automations and AI solutions. Talk to Felipe Silva and get your project off the ground.",
  },
  nav: { services: "Services", projects: "Projects", stack: "Stack", process: "Process", cta: "Get in touch" },
  hero: {
    badge: "Available for new projects",
    title: ["Systems, apps and automations", "from sketch to production."],
    subtitle:
      "I'm Felipe Silva, a Full Stack No-Code and Low-Code developer. I use Bubble.io, Supabase, Xano, N8N and artificial intelligence to ship complete products that are fast and ready to grow.",
    primaryCta: "Start a project",
    secondaryCta: "See projects",
  },
  flow: {
    file: "new-lead.workflow",
    status: "active",
    nodes: ["Form", "N8N", "Supabase", "WhatsApp"],
    logs: ["lead received from form", "data validated and enriched", "record saved to database", "message sent to client"],
  },
  stats: [
    { value: "4 years", label: "building digital products" },
    { value: "20k+", label: "orders processed by an app I built" },
    { value: "2 years", label: "of continuous operation in production" },
    { value: "MTE", label: "time-tracking system in certification with Brazil's Ministry of Labor" },
  ],
  services: {
    eyebrow: "Services",
    title: "What I build for you",
    subtitle: "Complete digital products, from database to interface, with the speed of No-Code and the flexibility of Low-Code.",
    items: [
      { title: "Web systems", description: "Dashboards, lean ERPs, client portals and internal tools with databases, business rules and access control." },
      { title: "Full apps", description: "From MVP to a product in operation: front end, back end, payments and integrations in one place." },
      { title: "N8N automations", description: "Workflows that connect your systems and remove manual work: CRM, spreadsheets, email, WhatsApp and APIs." },
      { title: "AI solutions", description: "Agents, assistants and smart automations built into your process, developed with Claude Code and Codex." },
      { title: "Landing pages", description: "Fast, conversion-focused pages to launch a product, capture leads or validate an idea." },
      { title: "Portfolios", description: "Personal and professional sites that present your work clearly and lead visitors to contact you." },
    ],
  },
  projects: {
    eyebrow: "Projects",
    title: "Products that are (or were) live",
    subtitle: "Real projects, with real users and results worth telling.",
    visit: "Visit website",
    items: [
      {
        tag: "Current · Parcela Mais",
        title: "Development at Parcela Mais",
        role: "Junior Developer II (Semi-senior)",
        description: "I build back end and front end in Bubble.io and with vibe coding, from sales onboarding to the company's financial campaigns.",
        highlights: [
          "Sales registration and onboarding flows",
          "Bonus campaigns with transfers and financial communication",
          "Data structure, tables, integrations, CRUD and REST APIs",
          "Data security, authentication and 2FA",
          "Dashboards, charts and data analysis",
          "AI automations and N8N",
        ],
      },
      {
        tag: "Kuality Grill restaurant · Ordering app",
        title: "Kuality Grill ordering app",
        description: "An ordering app built for the Kuality Grill restaurant, used by its customers in day-to-day operations.",
        highlights: ["More than 20,000 orders", "500 users have used the app", "2 years live in production", "Always stable in day-to-day operations"],
      },
      {
        tag: "HR · Time tracking",
        title: "Electronic time-clock system",
        description: "A time-tracking system that, once built, went through the certification process with Brazil's Ministry of Labor.",
        highlights: ["Ministry of Labor certification", "Work-hour rules and records"],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "How I deliver",
    subtitle: "Four years of building products taught me what matters most in a project: knowing how to architect, design and ship.",
    capabilities: [
      { title: "Systems architecture", description: "Data modeling, business rules and a structure designed to scale." },
      { title: "UI/UX", description: "Clear interfaces, simple flows and screens people understand at first glance." },
      { title: "Integrations and APIs", description: "Connecting platforms, webhooks, payments and third-party services." },
      { title: "Process automation", description: "Repetitive tasks turned into reliable automated workflows." },
      { title: "AI-assisted development", description: "Coding agents and AI models to build faster and better." },
      { title: "Databases", description: "Structure, security and performance with Supabase and Xano." },
    ],
    toolsLabel: "Everyday tools",
    toolCategories: {
      apps: "Apps", database: "Database", backend: "Back end", automation: "Automation", sites: "Sites",
      ai: "AI", payments: "Payments", whatsapp: "WhatsApp", apis: "APIs", versioning: "Version control", deploy: "Deploy",
      analytics: "Product analytics",
    },
  },
  process: {
    eyebrow: "Process",
    title: "From first chat to live product",
    subtitle: "A timeline of how I work, from the first conversation to the final product.",
    steps: [
      { title: "First conversation", description: "I understand your goal, your audience and the problem the product needs to solve." },
      { title: "Scope and proposal", description: "I define what goes into the first version, the timeline and the budget, all under contract." },
      { title: "Architecture", description: "I design the data structure, the integrations and the screen flow." },
      { title: "Prototype", description: "You click through the screens and approve the direction before the build." },
      { title: "Build", description: "Short deliveries, with working versions you can follow along." },
      { title: "Testing and tweaks", description: "I check rules, security and performance, and adjust based on your feedback." },
      { title: "Launch", description: "Publishing, domain and final settings to put the product live." },
      { title: "Support and growth", description: "3 months of support included, plus improvements as the business grows." },
    ],
    finale: { title: "Final product", description: "Live, stable and ready to grow." },
  },

  contact: {
    eyebrow: "Contact",
    title: "Let's get your idea off the ground",
    subtitle: "Tell me a bit about the project. When you submit, WhatsApp opens with your message ready to send.",
    languages: "I'm a native Portuguese speaker and reply in English by message.",
    fields: {
      name: "Name", namePh: "Your name", company: "Company", companyPh: "Optional", service: "Service",
      budget: "Estimated budget", message: "About the project", messagePh: "What do you need built? Any deadline?",
    },
    serviceOptions: ["Web system", "Bubble.io app", "N8N automation", "AI solution", "Landing page", "Portfolio", "Other"],
    budgetOptions: ["Not sure yet", "Up to US$ 750", "US$ 750 to 1,500", "Monthly (ongoing project)"],
    submit: "Send via WhatsApp",
    privacy: "No data is stored. The conversation happens directly on WhatsApp.",
    wa: { greeting: "Hi Felipe! I found you through your portfolio.", name: "Name", company: "Company", service: "Service", budget: "Budget", about: "About the project" },
  },
  footer: { rights: "All rights reserved.", top: "Back to top" },
};

const es: Dict = {
  meta: {
    title: "Felipe Silva · Desarrollador Full Stack No-Code y Low-Code",
    description: "Sistemas web, apps en Bubble.io, automatizaciones con N8N y soluciones con IA. Habla con Felipe Silva y haz realidad tu proyecto.",
  },
  nav: { services: "Servicios", projects: "Proyectos", stack: "Stack", process: "Proceso", cta: "Contáctame" },
  hero: {
    badge: "Disponible para nuevos proyectos",
    title: ["Sistemas, apps y automatizaciones", "del boceto a producción."],
    subtitle:
      "Soy Felipe Silva, desarrollador Full Stack No-Code y Low-Code. Uso Bubble.io, Supabase, Xano, N8N e inteligencia artificial para entregar productos completos, rápidos y listos para crecer.",
    primaryCta: "Iniciar un proyecto",
    secondaryCta: "Ver proyectos",
  },
  flow: {
    file: "nuevo-lead.workflow",
    status: "activo",
    nodes: ["Formulario", "N8N", "Supabase", "WhatsApp"],
    logs: ["lead recibido desde el formulario", "datos validados y enriquecidos", "registro guardado en la base", "mensaje enviado al cliente"],
  },
  stats: [
    { value: "4 años", label: "construyendo productos digitales" },
    { value: "20 mil+", label: "pedidos procesados por una app que desarrollé" },
    { value: "2 años", label: "de operación continua en producción" },
    { value: "MTE", label: "sistema de control horario en homologación con el Ministerio de Trabajo de Brasil" },
  ],
  services: {
    eyebrow: "Servicios",
    title: "Lo que construyo para ti",
    subtitle: "Productos digitales completos, de la base de datos a la interfaz, con la velocidad del No-Code y la flexibilidad del Low-Code.",
    items: [
      { title: "Sistemas web", description: "Paneles, ERPs ligeros, portales de clientes y herramientas internas con base de datos, reglas de negocio y control de acceso." },
      { title: "Apps completas", description: "Del MVP al producto en operación: front-end, back-end, pagos e integraciones en un solo lugar." },
      { title: "Automatizaciones con N8N", description: "Flujos que conectan tus sistemas y eliminan tareas manuales: CRM, hojas de cálculo, correo, WhatsApp y APIs." },
      { title: "Soluciones con IA", description: "Agentes, asistentes y automatizaciones inteligentes integrados a tu proceso, desarrollados con Claude Code y Codex." },
      { title: "Landing pages", description: "Páginas rápidas y enfocadas en conversión para lanzar un producto, captar leads o validar una idea." },
      { title: "Portafolios", description: "Sitios personales y profesionales que presentan tu trabajo con claridad y llevan al visitante al contacto." },
    ],
  },
  projects: {
    eyebrow: "Proyectos",
    title: "Productos que están (o estuvieron) en línea",
    subtitle: "Proyectos reales, con usuarios reales y resultados que se pueden contar.",
    visit: "Visitar sitio",
    items: [
      {
        tag: "Actual · Parcela Mais",
        title: "Desarrollo en Parcela Mais",
        role: "Desarrollador Junior II (Semi senior)",
        description: "Construyo back-end y front-end en Bubble.io y con vibe coding, desde el registro comercial hasta las campañas financieras de la empresa.",
        highlights: [
          "Registro comercial y onboardings",
          "Campañas de bonificación con transferencias y comunicación financiera",
          "Estructura de datos, tablas, integraciones, CRUD y API REST",
          "Seguridad de datos, autenticación y 2FA",
          "Dashboards, gráficos y análisis de datos",
          "Automatizaciones con IA y N8N",
        ],
      },
      {
        tag: "Restaurante Kuality Grill · App de pedidos",
        title: "App de pedidos de Kuality Grill",
        description: "Aplicación de pedidos desarrollada para el restaurante Kuality Grill, usada por sus clientes en el día a día.",
        highlights: ["Más de 20 mil pedidos", "500 usuarios ya usaron la app", "2 años activa en producción", "Siempre estable en la operación"],
      },
      {
        tag: "RR. HH. · Control horario",
        title: "Sistema de control horario",
        description: "Sistema de registro de jornada que, una vez desarrollado, participó del proceso de homologación con el Ministerio de Trabajo de Brasil.",
        highlights: ["Homologación con el Ministerio de Trabajo", "Reglas de jornada y registros"],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Cómo entrego",
    subtitle: "Cuatro años construyendo productos me dieron lo más importante en un proyecto: saber arquitectar, diseñar y lanzar.",
    capabilities: [
      { title: "Arquitectura de sistemas", description: "Modelado de datos, reglas de negocio y una estructura pensada para escalar." },
      { title: "UI/UX", description: "Interfaces claras, flujos simples y pantallas que se entienden a la primera." },
      { title: "Integraciones y APIs", description: "Conexión entre plataformas, webhooks, pagos y servicios de terceros." },
      { title: "Automatización de procesos", description: "Tareas repetitivas convertidas en flujos automáticos y confiables." },
      { title: "Desarrollo con IA", description: "Agentes de código y modelos de IA para construir más rápido y mejor." },
      { title: "Bases de datos", description: "Estructura, seguridad y rendimiento con Supabase y Xano." },
    ],
    toolsLabel: "Herramientas del día a día",
    toolCategories: {
      apps: "Apps", database: "Base de datos", backend: "Back-end", automation: "Automatización", sites: "Sitios",
      ai: "IA", payments: "Pagos", whatsapp: "WhatsApp", apis: "APIs", versioning: "Versionado", deploy: "Deploy",
      analytics: "Analítica de producto",
    },
  },
  process: {
    eyebrow: "Proceso",
    title: "De la primera charla al producto en línea",
    subtitle: "Una línea de tiempo de cómo trabajo, desde la primera conversación hasta el producto final.",
    steps: [
      { title: "Primera conversación", description: "Entiendo tu objetivo, tu público y el problema que el producto debe resolver." },
      { title: "Alcance y propuesta", description: "Defino qué entra en la primera versión, el plazo y la inversión, todo por contrato." },
      { title: "Arquitectura", description: "Diseño la estructura de datos, las integraciones y el flujo de pantallas." },
      { title: "Prototipo", description: "Navegas por las pantallas y apruebas el camino antes de construir." },
      { title: "Construcción", description: "Entregas cortas, con versiones navegables para que sigas el avance." },
      { title: "Pruebas y ajustes", description: "Valido reglas, seguridad y rendimiento, y ajusto con tu feedback." },
      { title: "Lanzamiento", description: "Publicación, dominio y configuraciones finales para poner el producto en línea." },
      { title: "Soporte y evolución", description: "3 meses de soporte incluidos y mejoras a medida que crece el negocio." },
    ],
    finale: { title: "Producto final", description: "En línea, estable y listo para crecer." },
  },

  contact: {
    eyebrow: "Contacto",
    title: "¿Hacemos realidad tu idea?",
    subtitle: "Cuéntame un poco sobre el proyecto. Al enviar, WhatsApp se abre con tu mensaje listo.",
    languages: "Mi idioma nativo es el portugués; por mensaje también respondo en inglés.",
    fields: {
      name: "Nombre", namePh: "Tu nombre", company: "Empresa", companyPh: "Opcional", service: "Servicio",
      budget: "Presupuesto estimado", message: "Sobre el proyecto", messagePh: "¿Qué necesitas construir? ¿Tienes plazo?",
    },
    serviceOptions: ["Sistema web", "App en Bubble.io", "Automatización con N8N", "Solución con IA", "Landing page", "Portafolio", "Otro"],
    budgetOptions: ["Aún no lo sé", "Hasta US$ 750", "US$ 750 a 1.500", "Mensual (proyecto continuo)"],
    submit: "Enviar por WhatsApp",
    privacy: "No se guarda ningún dato. La conversación ocurre directamente en WhatsApp.",
    wa: { greeting: "¡Hola, Felipe! Te encontré por tu portafolio.", name: "Nombre", company: "Empresa", service: "Servicio", budget: "Presupuesto", about: "Sobre el proyecto" },
  },
  footer: { rights: "Todos los derechos reservados.", top: "Volver arriba" },
};

const fr: Dict = {
  meta: {
    title: "Felipe Silva · Développeur Full Stack No-Code et Low-Code",
    description: "Systèmes web, apps Bubble.io, automatisations N8N et solutions d'IA. Contactez Felipe Silva pour concrétiser votre projet.",
  },
  nav: { services: "Services", projects: "Projets", stack: "Stack", process: "Méthode", cta: "Me contacter" },
  hero: {
    badge: "Disponible pour de nouveaux projets",
    title: ["Systèmes, apps et automatisations", "de l'esquisse à la production."],
    subtitle:
      "Je suis Felipe Silva, développeur Full Stack No-Code et Low-Code. J'utilise Bubble.io, Supabase, Xano, N8N et l'intelligence artificielle pour livrer des produits complets, rapides et prêts à grandir.",
    primaryCta: "Démarrer un projet",
    secondaryCta: "Voir les projets",
  },
  flow: {
    file: "nouveau-lead.workflow",
    status: "actif",
    nodes: ["Formulaire", "N8N", "Supabase", "WhatsApp"],
    logs: ["lead reçu via le formulaire", "données validées et enrichies", "enregistrement sauvegardé", "message envoyé au client"],
  },
  stats: [
    { value: "4 ans", label: "à créer des produits numériques" },
    { value: "20 000+", label: "commandes traitées par une app que j'ai développée" },
    { value: "2 ans", label: "de fonctionnement continu en production" },
    { value: "MTE", label: "système de pointage en homologation auprès du ministère du Travail brésilien" },
  ],
  services: {
    eyebrow: "Services",
    title: "Ce que je construis pour vous",
    subtitle: "Des produits numériques complets, de la base de données à l'interface, avec la rapidité du No-Code et la souplesse du Low-Code.",
    items: [
      { title: "Systèmes web", description: "Tableaux de bord, ERP légers, espaces clients et outils internes avec base de données, règles métier et contrôle d'accès." },
      { title: "Apps complètes", description: "Du MVP au produit en exploitation : front-end, back-end, paiements et intégrations au même endroit." },
      { title: "Automatisations N8N", description: "Des workflows qui relient vos systèmes et suppriment les tâches manuelles : CRM, tableurs, e-mail, WhatsApp et API." },
      { title: "Solutions d'IA", description: "Agents, assistants et automatisations intelligentes intégrés à vos processus, développés avec Claude Code et Codex." },
      { title: "Landing pages", description: "Des pages rapides et orientées conversion pour lancer un produit, capter des leads ou valider une idée." },
      { title: "Portfolios", description: "Des sites personnels et professionnels qui présentent votre travail clairement et mènent au contact." },
    ],
  },
  projects: {
    eyebrow: "Projets",
    title: "Des produits en ligne (ou qui l'ont été)",
    subtitle: "Des projets réels, avec de vrais utilisateurs et des résultats concrets.",
    visit: "Voir le site",
    items: [
      {
        tag: "Actuel · Parcela Mais",
        title: "Développement chez Parcela Mais",
        role: "Développeur Junior II (semi-confirmé)",
        description: "Je développe le back-end et le front-end sur Bubble.io et en vibe coding, de l'inscription commerciale aux campagnes financières de l'entreprise.",
        highlights: [
          "Inscription commerciale et onboardings",
          "Campagnes de bonus avec virements et communication financière",
          "Structure de données, tables, intégrations, CRUD et API REST",
          "Sécurité des données, authentification et 2FA",
          "Tableaux de bord, graphiques et analyse de données",
          "Automatisations IA et N8N",
        ],
      },
      {
        tag: "Restaurant Kuality Grill · App de commande",
        title: "App de commande du Kuality Grill",
        description: "Une application de commande développée pour le restaurant Kuality Grill, utilisée au quotidien par ses clients.",
        highlights: ["Plus de 20 000 commandes", "500 utilisateurs ont utilisé l'app", "2 ans en production", "Toujours stable au quotidien"],
      },
      {
        tag: "RH · Gestion du temps",
        title: "Système de pointage électronique",
        description: "Un système de pointage qui, une fois développé, a participé au processus d'homologation auprès du ministère du Travail brésilien.",
        highlights: ["Homologation par le ministère du Travail", "Règles horaires et enregistrements"],
      },
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Ma façon de livrer",
    subtitle: "Quatre ans à créer des produits m'ont appris l'essentiel d'un projet : savoir l'architecturer, le concevoir et le mettre en ligne.",
    capabilities: [
      { title: "Architecture de systèmes", description: "Modélisation des données, règles métier et structure pensée pour évoluer." },
      { title: "UI/UX", description: "Des interfaces claires, des parcours simples et des écrans compris du premier coup." },
      { title: "Intégrations et API", description: "Connexion entre plateformes, webhooks, paiements et services tiers." },
      { title: "Automatisation des processus", description: "Des tâches répétitives transformées en workflows automatiques et fiables." },
      { title: "Développement assisté par IA", description: "Agents de code et modèles d'IA pour construire plus vite et mieux." },
      { title: "Bases de données", description: "Structure, sécurité et performance avec Supabase et Xano." },
    ],
    toolsLabel: "Outils du quotidien",
    toolCategories: {
      apps: "Apps", database: "Base de données", backend: "Back-end", automation: "Automatisation", sites: "Sites",
      ai: "IA", payments: "Paiements", whatsapp: "WhatsApp", apis: "API", versioning: "Versionnage", deploy: "Déploiement",
      analytics: "Analyse produit",
    },
  },
  process: {
    eyebrow: "Méthode",
    title: "Du premier échange au produit en ligne",
    subtitle: "Une frise de ma façon de travailler, du premier échange jusqu'au produit final.",
    steps: [
      { title: "Premier échange", description: "Je comprends votre objectif, votre public et le problème que le produit doit résoudre." },
      { title: "Périmètre et proposition", description: "Je définis le contenu de la première version, le délai et le budget, le tout sous contrat." },
      { title: "Architecture", description: "Je conçois la structure des données, les intégrations et le parcours des écrans." },
      { title: "Prototype", description: "Vous parcourez les écrans et validez la direction avant le développement." },
      { title: "Développement", description: "Des livraisons courtes, avec des versions navigables pour suivre l'avancement." },
      { title: "Tests et ajustements", description: "Je vérifie les règles, la sécurité et la performance, et j'ajuste selon vos retours." },
      { title: "Mise en ligne", description: "Publication, domaine et réglages finaux pour mettre le produit en ligne." },
      { title: "Support et évolution", description: "3 mois de support inclus et des améliorations au fil de la croissance." },
    ],
    finale: { title: "Produit final", description: "En ligne, stable et prêt à grandir." },
  },

  contact: {
    eyebrow: "Contact",
    title: "Concrétisons votre idée",
    subtitle: "Parlez-moi un peu du projet. À l'envoi, WhatsApp s'ouvre avec votre message prêt.",
    languages: "Ma langue maternelle est le portugais ; je réponds aussi en anglais par message.",
    fields: {
      name: "Nom", namePh: "Votre nom", company: "Entreprise", companyPh: "Facultatif", service: "Service",
      budget: "Budget estimé", message: "À propos du projet", messagePh: "Que souhaitez-vous construire ? Une échéance ?",
    },
    serviceOptions: ["Système web", "App Bubble.io", "Automatisation N8N", "Solution d'IA", "Landing page", "Portfolio", "Autre"],
    budgetOptions: ["Je ne sais pas encore", "Jusqu'à 750 €", "750 € à 1 500 €", "Mensuel (projet continu)"],
    submit: "Envoyer via WhatsApp",
    privacy: "Aucune donnée n'est stockée. La conversation se fait directement sur WhatsApp.",
    wa: { greeting: "Bonjour Felipe ! Je vous ai trouvé via votre portfolio.", name: "Nom", company: "Entreprise", service: "Service", budget: "Budget", about: "À propos du projet" },
  },
  footer: { rights: "Tous droits réservés.", top: "Retour en haut" },
};

// Seção "Sobre mim" e habilidades interpessoais
const about: Record<Locale, { eyebrow: string; title: string; text: string; skills: { title: string; description: string }[] }> = {
  pt: {
    eyebrow: "Habilidades",
    title: "Técnica para construir, comunicação para entregar",
    text: "Há quatro anos transformo ideias em produtos digitais. Além de arquitetar e construir, gosto de estar perto das pessoas do projeto: explico decisões com clareza, apresento resultados e trabalho bem em equipe.",
    skills: [
      { title: "Apresentações", description: "Demonstro entregas e resultados de forma clara para clientes e times." },
      { title: "Comunicação", description: "Sou comunicativo e mantenho todos alinhados durante o projeto." },
      { title: "Oratória e escrita", description: "Explico ideias técnicas com simplicidade, falando ou por escrito." },
      { title: "Trabalho em equipe", description: "Gosto de construir junto, trocando ideias com quem está no projeto." },
    ],
  },
  en: {
    eyebrow: "Skills",
    title: "Technical skills to build, communication to deliver",
    text: "For four years I've been turning ideas into digital products. Beyond architecting and building, I like staying close to the people on the project: I explain decisions clearly, present results and work well in a team.",
    skills: [
      { title: "Presentations", description: "I demo deliverables and results clearly to clients and teams." },
      { title: "Communication", description: "I'm outgoing and keep everyone aligned throughout the project." },
      { title: "Speaking and writing", description: "I explain technical ideas simply, out loud or in writing." },
      { title: "Teamwork", description: "I enjoy building together and trading ideas with everyone involved." },
    ],
  },
  es: {
    eyebrow: "Habilidades",
    title: "Técnica para construir, comunicación para entregar",
    text: "Desde hace cuatro años transformo ideas en productos digitales. Además de diseñar la arquitectura y construir, me gusta estar cerca de las personas del proyecto: explico las decisiones con claridad, presento resultados y trabajo bien en equipo.",
    skills: [
      { title: "Presentaciones", description: "Muestro entregas y resultados con claridad a clientes y equipos." },
      { title: "Comunicación", description: "Soy comunicativo y mantengo a todos alineados durante el proyecto." },
      { title: "Oratoria y escritura", description: "Explico ideas técnicas con sencillez, de forma oral o escrita." },
      { title: "Trabajo en equipo", description: "Me gusta construir en conjunto e intercambiar ideas con todos." },
    ],
  },
  fr: {
    eyebrow: "Compétences",
    title: "La technique pour construire, la communication pour livrer",
    text: "Depuis quatre ans, je transforme des idées en produits numériques. Au-delà de l'architecture et du développement, j'aime rester proche des personnes du projet : j'explique mes choix clairement, je présente les résultats et j'aime travailler en équipe.",
    skills: [
      { title: "Présentations", description: "Je présente livrables et résultats clairement aux clients et aux équipes." },
      { title: "Communication", description: "Je suis communicatif et je garde tout le monde aligné pendant le projet." },
      { title: "Expression orale et écrite", description: "J'explique simplement des idées techniques, à l'oral comme à l'écrit." },
      { title: "Travail d'équipe", description: "J'aime construire à plusieurs et échanger avec toutes les parties." },
    ],
  },
};


// Hub de stacks do hero: nós ligados à foto por circuitos animados.
// `side` e `slot` definem a posição (3 de cada lado). `color` é a cor do nó.
export const hubNodes = [
  { id: "bubble", name: "Bubble.io", logo: "/logos/bubble.svg", color: "var(--fg)", side: "left", slot: 0 },
  { id: "n8n", name: "N8N", logo: "/logos/n8n.svg", color: "var(--fg)", side: "left", slot: 1 },
  { id: "supabase", name: "Supabase", logo: "/logos/supabase.svg", color: "var(--fg)", side: "left", slot: 2 },
  { id: "xano", name: "Xano", logo: "/logos/xano.svg", color: "var(--fg)", side: "right", slot: 0 },
  { id: "claude", name: "Claude Code", logo: "/logos/claude-code.svg", color: "var(--fg)", side: "right", slot: 1 },
  { id: "cursor", name: "Cursor", logo: "/logos/cursor.svg", color: "var(--fg)", side: "right", slot: 2 },
] as const;
export type HubNodeId = (typeof hubNodes)[number]["id"];

const hub: Record<Locale, { label: string; hint: string; nodes: Record<HubNodeId, { role: string; description: string }> }> = {
  pt: {
    label: "Stack principal",
    hint: "Passe o mouse ou toque em uma ferramenta",
    nodes: {
      bubble: { role: "Apps", description: "Front-end, back-end e banco de dados de apps completos, do MVP à produção." },
      n8n: { role: "Automação", description: "Fluxos que conectam sistemas, APIs, WhatsApp e IA sem trabalho manual." },
      supabase: { role: "Banco de dados", description: "Postgres, autenticação e regras de segurança para dados críticos." },
      xano: { role: "Back-end", description: "APIs REST escaláveis e lógica de negócio fora do front-end." },
      claude: { role: "IA", description: "Agente de código que acelera a construção e a revisão de cada entrega." },
      cursor: { role: "IA", description: "Editor com IA para vibe coding e ajustes finos no código." },
    },
  },
  en: {
    label: "Core stack",
    hint: "Hover or tap a tool",
    nodes: {
      bubble: { role: "Apps", description: "Front end, back end and database for full apps, from MVP to production." },
      n8n: { role: "Automation", description: "Workflows connecting systems, APIs, WhatsApp and AI with no manual work." },
      supabase: { role: "Database", description: "Postgres, authentication and security rules for critical data." },
      xano: { role: "Back end", description: "Scalable REST APIs and business logic outside the front end." },
      claude: { role: "AI", description: "Coding agent that speeds up building and reviewing every delivery." },
      cursor: { role: "AI", description: "AI editor for vibe coding and fine-tuning the code." },
    },
  },
  es: {
    label: "Stack principal",
    hint: "Pasa el mouse o toca una herramienta",
    nodes: {
      bubble: { role: "Apps", description: "Front-end, back-end y base de datos de apps completas, del MVP a producción." },
      n8n: { role: "Automatización", description: "Flujos que conectan sistemas, APIs, WhatsApp e IA sin trabajo manual." },
      supabase: { role: "Base de datos", description: "Postgres, autenticación y reglas de seguridad para datos críticos." },
      xano: { role: "Back-end", description: "APIs REST escalables y lógica de negocio fuera del front-end." },
      claude: { role: "IA", description: "Agente de código que acelera la construcción y revisión de cada entrega." },
      cursor: { role: "IA", description: "Editor con IA para vibe coding y ajustes finos en el código." },
    },
  },
  fr: {
    label: "Stack principale",
    hint: "Survolez ou touchez un outil",
    nodes: {
      bubble: { role: "Apps", description: "Front-end, back-end et base de données d'apps complètes, du MVP à la production." },
      n8n: { role: "Automatisation", description: "Des workflows qui relient systèmes, API, WhatsApp et IA, sans tâche manuelle." },
      supabase: { role: "Base de données", description: "Postgres, authentification et règles de sécurité pour les données critiques." },
      xano: { role: "Back-end", description: "API REST évolutives et logique métier hors du front-end." },
      claude: { role: "IA", description: "Agent de code qui accélère la construction et la revue de chaque livraison." },
      cursor: { role: "IA", description: "Éditeur IA pour le vibe coding et les ajustements fins du code." },
    },
  },
};


// Frase de impacto que acende palavra por palavra durante a rolagem.
const statement: Record<Locale, { eyebrow: string; text: string }> = {
  pt: {
    eyebrow: "Manifesto",
    text: "Eu não entrego telas. Entrego sistemas que funcionam, automatizam o trabalho repetitivo e fazem o seu negócio rodar sozinho, todos os dias.",
  },
  en: {
    eyebrow: "Manifesto",
    text: "I don't deliver screens. I deliver systems that work, automate repetitive tasks and keep your business running on its own, every single day.",
  },
  es: {
    eyebrow: "Manifiesto",
    text: "No entrego pantallas. Entrego sistemas que funcionan, automatizan el trabajo repetitivo y hacen que tu negocio funcione solo, todos los días.",
  },
  fr: {
    eyebrow: "Manifeste",
    text: "Je ne livre pas des écrans. Je livre des systèmes qui fonctionnent, automatisent les tâches répétitives et font tourner votre activité tout seuls, chaque jour.",
  },
};

// Modelo de contratação (PJ): contrato formal e nota fiscal.
const hiring: Record<Locale, { eyebrow: string; title: string; subtitle: string; badge: string; items: { title: string; description: string }[] }> = {
  pt: {
    eyebrow: "Contratação",
    title: "Trabalho como PJ, com tudo formalizado",
    subtitle: "Atendo como pessoa jurídica: cada projeto tem contrato assinado e nota fiscal emitida, do jeito que a sua empresa precisa.",
    badge: "Pessoa jurídica",
    items: [
      { title: "Contrato de prestação de serviços", description: "Escopo, prazos, valores e responsabilidades definidos por escrito antes de começar." },
      { title: "Emissão de nota fiscal", description: "Nota fiscal emitida para cada pagamento, pronta para a contabilidade da sua empresa." },
      { title: "Por projeto ou mensal", description: "Um projeto fechado ou um acompanhamento contínuo, sempre com o mesmo formato formal." },
    ],
  },
  en: {
    eyebrow: "Hiring",
    title: "I work as a contractor, fully formalized",
    subtitle: "I work as a registered business (PJ in Brazil): every project comes with a signed contract and an official invoice.",
    badge: "Registered business",
    items: [
      { title: "Service contract", description: "Scope, deadlines, pricing and responsibilities agreed in writing before we start." },
      { title: "Official invoices", description: "An official invoice for every payment, ready for your accounting team." },
      { title: "Per project or monthly", description: "A fixed-scope project or ongoing work, always with the same formal setup." },
    ],
  },
  es: {
    eyebrow: "Contratación",
    title: "Trabajo como empresa (PJ), todo formalizado",
    subtitle: "Trabajo como persona jurídica: cada proyecto tiene contrato firmado y factura emitida.",
    badge: "Persona jurídica",
    items: [
      { title: "Contrato de servicios", description: "Alcance, plazos, valores y responsabilidades definidos por escrito antes de empezar." },
      { title: "Emisión de factura", description: "Factura emitida en cada pago, lista para la contabilidad de tu empresa." },
      { title: "Por proyecto o mensual", description: "Un proyecto cerrado o un trabajo continuo, siempre con el mismo formato formal." },
    ],
  },
  fr: {
    eyebrow: "Collaboration",
    title: "Je travaille en indépendant, tout est formalisé",
    subtitle: "Je travaille en tant qu'entreprise (PJ au Brésil) : chaque projet a un contrat signé et une facture officielle.",
    badge: "Entreprise",
    items: [
      { title: "Contrat de prestation", description: "Périmètre, délais, tarifs et responsabilités définis par écrit avant de commencer." },
      { title: "Facture officielle", description: "Une facture émise pour chaque paiement, prête pour votre comptabilité." },
      { title: "Au projet ou au mois", description: "Un projet au forfait ou un suivi continu, toujours avec le même cadre formel." },
    ],
  },
};

// Intro: frase exibida na animação de entrada.
type Quote = { quote: string; author: string };
// Frases da intro: a cada carregamento uma é sorteada (sem repetir a última).
export const introQuotes: Record<Locale, Quote[]> = {
  pt: [
    { quote: "Eu quero colocar uma marca no universo", author: "Steve Jobs" },
    { quote: "A melhor maneira de prever o futuro é inventá-lo", author: "Alan Kay" },
    { quote: "Uma mudança de perspectiva vale 80 pontos de QI", author: "Alan Kay" },
    { quote: "Construa algo que as pessoas queiram", author: "Paul Graham" },
    { quote: "Pense!", author: "Thomas J. Watson Sr." },
    { quote: "Pense diferente", author: "Apple" },
    { quote: "Se você pode sonhar, pode fazer", author: "Walt Disney" },
  ],
  en: [
    { quote: "I want to put a ding in the universe", author: "Steve Jobs" },
    { quote: "The best way to predict the future is to invent it", author: "Alan Kay" },
    { quote: "Point of view is worth 80 IQ points", author: "Alan Kay" },
    { quote: "Make something people want", author: "Paul Graham" },
    { quote: "Think!", author: "Thomas J. Watson Sr." },
    { quote: "Think different", author: "Apple" },
    { quote: "If you can dream it, you can do it", author: "Walt Disney" },
  ],
  es: [
    { quote: "Quiero dejar una marca en el universo", author: "Steve Jobs" },
    { quote: "La mejor manera de predecir el futuro es inventarlo", author: "Alan Kay" },
    { quote: "Un cambio de perspectiva vale 80 puntos de CI", author: "Alan Kay" },
    { quote: "Construye algo que la gente quiera", author: "Paul Graham" },
    { quote: "¡Piensa!", author: "Thomas J. Watson Sr." },
    { quote: "Piensa diferente", author: "Apple" },
    { quote: "Si puedes soñarlo, puedes hacerlo", author: "Walt Disney" },
  ],
  fr: [
    { quote: "Je veux laisser une marque dans l'univers", author: "Steve Jobs" },
    { quote: "La meilleure façon de prédire l'avenir, c'est de l'inventer", author: "Alan Kay" },
    { quote: "Un changement de perspective vaut 80 points de QI", author: "Alan Kay" },
    { quote: "Construisez quelque chose que les gens veulent", author: "Paul Graham" },
    { quote: "Pensez !", author: "Thomas J. Watson Sr." },
    { quote: "Pensez différent", author: "Apple" },
    { quote: "Si vous pouvez le rêver, vous pouvez le faire", author: "Walt Disney" },
  ],
};
const intro: Record<Locale, { quotes: Quote[]; skip: string }> = {
  pt: { quotes: introQuotes.pt, skip: "Pular" },
  en: { quotes: introQuotes.en, skip: "Skip" },
  es: { quotes: introQuotes.es, skip: "Saltar" },
  fr: { quotes: introQuotes.fr, skip: "Passer" },
};

// Sobre mim: história, propósito e como quero ser lembrado.
type Story = {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  timeline: { when: string; title: string; description: string }[];
  remember: { label: string; text: string };
};
const story: Record<Locale, Story> = {
  pt: {
    eyebrow: "Sobre mim",
    title: "Prazer, Felipe. 20 anos e fascinado por tecnologia",
    paragraphs: [
      "Aprendo programação desde os 13 anos. Comecei com o Bubble.io, onde desenvolvi lógica, criei diversas landing pages para exercitar a criatividade e, hoje, desenvolvo sistemas complexos.",
      "Meu objetivo é impactar positivamente pessoas e empresas com o meu esforço e com o que sei fazer: entregar soluções que resolvem dores, aceleram processos e ajustam a maneira de pensar e agir, colocando mais dinheiro no bolso.",
    ],
    timeline: [
      { when: "13 anos", title: "Primeiro contato", description: "Comecei no Bubble.io e desenvolvi a lógica de programação." },
      { when: "Depois", title: "Landing pages", description: "Diversas páginas criadas para desenvolver a criatividade." },
      { when: "Hoje · 20 anos", title: "Sistemas complexos", description: "Back-end, front-end, dados, automações e IA em produção." },
    ],
    remember: {
      label: "Como quero ser lembrado",
      text: "Como alguém criativo, sempre disposto a ajudar e que recebe uma crítica construtiva com o mesmo amor e humildade de um elogio.",
    },
  },
  en: {
    eyebrow: "About me",
    title: "Hi, I'm Felipe. 20 years old and fascinated by technology",
    paragraphs: [
      "I've been learning to code since I was 13. I started with Bubble.io, where I built my logic, created many landing pages to grow my creativity, and today I build complex systems.",
      "My goal is to make a positive impact on people and companies through my effort and what I know how to do: solutions that solve pain points, speed up processes and change the way people think and act, putting more money in their pocket.",
    ],
    timeline: [
      { when: "Age 13", title: "First steps", description: "Started with Bubble.io and built my programming logic." },
      { when: "Next", title: "Landing pages", description: "Many pages built to sharpen my creativity." },
      { when: "Today · 20", title: "Complex systems", description: "Back end, front end, data, automation and AI in production." },
    ],
    remember: {
      label: "How I want to be remembered",
      text: "As someone creative, always willing to help, who takes constructive criticism with the same love and humility as a compliment.",
    },
  },
  es: {
    eyebrow: "Sobre mí",
    title: "Hola, soy Felipe. 20 años y fascinado por la tecnología",
    paragraphs: [
      "Aprendo programación desde los 13 años. Empecé con Bubble.io, donde desarrollé lógica, creé muchas landing pages para ejercitar la creatividad y hoy desarrollo sistemas complejos.",
      "Mi objetivo es impactar positivamente a personas y empresas con mi esfuerzo y lo que sé hacer: soluciones que resuelven problemas, aceleran procesos y cambian la forma de pensar y actuar, poniendo más dinero en el bolsillo.",
    ],
    timeline: [
      { when: "13 años", title: "Primer contacto", description: "Empecé con Bubble.io y desarrollé la lógica de programación." },
      { when: "Después", title: "Landing pages", description: "Muchas páginas creadas para desarrollar la creatividad." },
      { when: "Hoy · 20 años", title: "Sistemas complejos", description: "Back-end, front-end, datos, automatizaciones e IA en producción." },
    ],
    remember: {
      label: "Cómo quiero ser recordado",
      text: "Como alguien creativo, siempre dispuesto a ayudar y que recibe una crítica constructiva con el mismo amor y humildad que un elogio.",
    },
  },
  fr: {
    eyebrow: "Qui suis-je",
    title: "Enchanté, Felipe. 20 ans et passionné de technologie",
    paragraphs: [
      "J'apprends la programmation depuis mes 13 ans. J'ai commencé avec Bubble.io, où j'ai développé ma logique, créé de nombreuses landing pages pour exercer ma créativité, et aujourd'hui je développe des systèmes complexes.",
      "Mon objectif est d'avoir un impact positif sur les personnes et les entreprises grâce à mon effort et à mon savoir-faire : des solutions qui résolvent des problèmes, accélèrent les processus et changent la façon de penser et d'agir, pour gagner plus d'argent.",
    ],
    timeline: [
      { when: "13 ans", title: "Premiers pas", description: "J'ai commencé avec Bubble.io et développé ma logique de programmation." },
      { when: "Ensuite", title: "Landing pages", description: "De nombreuses pages créées pour développer ma créativité." },
      { when: "Aujourd'hui · 20 ans", title: "Systèmes complexes", description: "Back-end, front-end, données, automatisations et IA en production." },
    ],
    remember: {
      label: "Comment je veux qu'on se souvienne de moi",
      text: "Comme quelqu'un de créatif, toujours prêt à aider, qui reçoit une critique constructive avec le même amour et la même humilité qu'un compliment.",
    },
  },
};

// Premiações na Parcela Mais.
type Awards = { eyebrow: string; title: string; subtitle: string; name: string; company: string; count: string; values: string[]; badge: string };
const awards: Record<Locale, Awards> = {
  pt: {
    eyebrow: "Reconhecimento",
    title: "Duas vezes premiado como Ponta Firme",
    subtitle: "Na Parcela Mais, o prêmio Ponta Firme reconhece quem cumpre o que promete e entrega no prazo. Recebi esse reconhecimento duas vezes.",
    name: "Prêmio Ponta Firme",
    company: "Parcela Mais",
    count: "2×",
    values: ["Cumpre o que promete", "Entrega no prazo"],
    badge: "Premiação",
  },
  en: {
    eyebrow: "Recognition",
    title: "Twice awarded “Ponta Firme”",
    subtitle: "At Parcela Mais, the “Ponta Firme” award (Brazilian for “someone you can count on”) recognizes people who keep their promises and deliver on time. I received it twice.",
    name: "“Ponta Firme” award",
    company: "Parcela Mais",
    count: "2×",
    values: ["Keeps promises", "Delivers on time"],
    badge: "Award",
  },
  es: {
    eyebrow: "Reconocimiento",
    title: "Dos veces premiado como “Ponta Firme”",
    subtitle: "En Parcela Mais, el premio “Ponta Firme” (alguien con quien se puede contar) reconoce a quien cumple lo que promete y entrega a tiempo. Lo recibí dos veces.",
    name: "Premio “Ponta Firme”",
    company: "Parcela Mais",
    count: "2×",
    values: ["Cumple lo que promete", "Entrega a tiempo"],
    badge: "Premio",
  },
  fr: {
    eyebrow: "Reconnaissance",
    title: "Deux fois récompensé « Ponta Firme »",
    subtitle: "Chez Parcela Mais, le prix « Ponta Firme » (quelqu'un sur qui on peut compter) récompense ceux qui tiennent leurs promesses et livrent dans les délais. Je l'ai reçu deux fois.",
    name: "Prix « Ponta Firme »",
    company: "Parcela Mais",
    count: "2×",
    values: ["Tient ses promesses", "Livre dans les délais"],
    badge: "Prix",
  },
};

// Terminal do hero: comandos que "rodam" em loop.
const terminal: Record<Locale, string[]> = {
  pt: ["conectar bubble.io --api rest", "n8n workflow ativar --whatsapp", "supabase auth --2fa ✓", "deploy --producao ✓"],
  en: ["connect bubble.io --rest-api", "n8n workflow enable --whatsapp", "supabase auth --2fa ✓", "deploy --production ✓"],
  es: ["conectar bubble.io --api rest", "n8n workflow activar --whatsapp", "supabase auth --2fa ✓", "deploy --produccion ✓"],
  fr: ["connecter bubble.io --api rest", "n8n workflow activer --whatsapp", "supabase auth --2fa ✓", "deploy --production ✓"],
};

// Seção de prazo x qualidade (gráficos ilustrativos, sem números).
type Delivery = {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: string[];
  time: { title: string; badge: string; high: string; low: string; text: string; details: string[] };
  quality: { title: string; badge: string; high: string; low: string; text: string; details: string[] };
  note: string;
};
const delivery: Record<Locale, Delivery> = {
  pt: {
    eyebrow: "Prazo e qualidade",
    title: "Menos tempo para lançar. Mais qualidade no resultado.",
    subtitle: "Com no-code, low-code e IA, um app que levava meses hoje pode ficar pronto em semanas, dependendo da complexidade, com acabamento de produto profissional.",
    steps: ["Tradicional", "No-code", "Low-code", "Com IA"],
    time: {
      title: "Tempo de entrega",
      badge: "Cai",
      high: "Mais tempo",
      low: "Menos tempo",
      text: "Blocos prontos, automações e IA cortam semanas de trabalho repetitivo.",
      details: ["Meses de desenvolvimento do zero", "Semanas para o primeiro MVP", "Flexibilidade sem perder ritmo", "Ciclos ainda mais curtos"],
    },
    quality: {
      title: "Qualidade",
      badge: "Sobe",
      high: "Mais qualidade",
      low: "Menos qualidade",
      text: "O tempo economizado vai para dados, segurança, testes e experiência de uso.",
      details: ["Depende do tamanho do time", "Interface e dados consistentes", "Integrações e regras sob medida", "Revisão e testes acelerados"],
    },
    note: "Gráficos ilustrativos. O prazo real depende da complexidade de cada projeto.",
  },
  en: {
    eyebrow: "Time and quality",
    title: "Less time to launch. More quality in the result.",
    subtitle: "With no-code, low-code and AI, an app that used to take months can now be ready in weeks, depending on complexity, with a professional finish.",
    steps: ["Traditional", "No-code", "Low-code", "With AI"],
    time: {
      title: "Delivery time",
      badge: "Down",
      high: "More time",
      low: "Less time",
      text: "Ready-made blocks, automation and AI cut weeks of repetitive work.",
      details: ["Months of building from scratch", "Weeks to the first MVP", "Flexibility without losing pace", "Even shorter cycles"],
    },
    quality: {
      title: "Quality",
      badge: "Up",
      high: "Higher quality",
      low: "Lower quality",
      text: "The time saved goes into data, security, testing and user experience.",
      details: ["Depends on team size", "Consistent interface and data", "Tailored integrations and rules", "Faster reviews and testing"],
    },
    note: "Illustrative charts. Actual timelines depend on each project's complexity.",
  },
  es: {
    eyebrow: "Plazo y calidad",
    title: "Menos tiempo para lanzar. Más calidad en el resultado.",
    subtitle: "Con no-code, low-code e IA, una app que tardaba meses hoy puede estar lista en semanas, según la complejidad, con acabado profesional.",
    steps: ["Tradicional", "No-code", "Low-code", "Con IA"],
    time: {
      title: "Tiempo de entrega",
      badge: "Baja",
      high: "Más tiempo",
      low: "Menos tiempo",
      text: "Bloques listos, automatizaciones e IA ahorran semanas de trabajo repetitivo.",
      details: ["Meses de desarrollo desde cero", "Semanas para el primer MVP", "Flexibilidad sin perder ritmo", "Ciclos aún más cortos"],
    },
    quality: {
      title: "Calidad",
      badge: "Sube",
      high: "Más calidad",
      low: "Menos calidad",
      text: "El tiempo ahorrado se invierte en datos, seguridad, pruebas y experiencia de uso.",
      details: ["Depende del tamaño del equipo", "Interfaz y datos consistentes", "Integraciones y reglas a medida", "Revisión y pruebas más rápidas"],
    },
    note: "Gráficos ilustrativos. El plazo real depende de la complejidad de cada proyecto.",
  },
  fr: {
    eyebrow: "Délais et qualité",
    title: "Moins de temps pour lancer. Plus de qualité au final.",
    subtitle: "Avec le no-code, le low-code et l'IA, une app qui prenait des mois peut être prête en quelques semaines, selon sa complexité, avec une finition professionnelle.",
    steps: ["Classique", "No-code", "Low-code", "Avec l'IA"],
    time: {
      title: "Délai de livraison",
      badge: "Baisse",
      high: "Plus de temps",
      low: "Moins de temps",
      text: "Briques prêtes, automatisations et IA font gagner des semaines de tâches répétitives.",
      details: ["Des mois de développement", "Quelques semaines pour le MVP", "De la souplesse sans perdre le rythme", "Des cycles encore plus courts"],
    },
    quality: {
      title: "Qualité",
      badge: "Hausse",
      high: "Plus de qualité",
      low: "Moins de qualité",
      text: "Le temps gagné va aux données, à la sécurité, aux tests et à l'expérience.",
      details: ["Dépend de la taille de l'équipe", "Interface et données cohérentes", "Intégrations et règles sur mesure", "Revue et tests accélérés"],
    },
    note: "Graphiques illustratifs. Le délai réel dépend de la complexité de chaque projet.",
  },
};

const themeLabels: Record<Locale, { light: string; dark: string }> = {
  pt: { light: "Ativar tema claro", dark: "Ativar tema escuro" },
  en: { light: "Switch to light theme", dark: "Switch to dark theme" },
  es: { light: "Activar tema claro", dark: "Activar tema oscuro" },
  fr: { light: "Activer le thème clair", dark: "Activer le thème sombre" },
};
// Stack (ferramentas) separada de "Como eu entrego".
const stackSplit: Record<Locale, { tools: { eyebrow: string; title: string; subtitle: string }; deliveryEyebrow: string }> = {
  pt: { tools: { eyebrow: "Stack", title: "Ferramentas do dia a dia", subtitle: "As plataformas que eu uso para construir, integrar e colocar produtos no ar." }, deliveryEyebrow: "Entrega" },
  en: { tools: { eyebrow: "Stack", title: "Everyday tools", subtitle: "The platforms I use to build, integrate and ship products." }, deliveryEyebrow: "Delivery" },
  es: { tools: { eyebrow: "Stack", title: "Herramientas del día a día", subtitle: "Las plataformas que uso para construir, integrar y lanzar productos." }, deliveryEyebrow: "Entrega" },
  fr: { tools: { eyebrow: "Stack", title: "Outils du quotidien", subtitle: "Les plateformes que j'utilise pour construire, intégrer et mettre des produits en ligne." }, deliveryEyebrow: "Livraison" },
};

const processNav: Record<Locale, { prev: string; next: string }> = {
  pt: { prev: "Etapa anterior", next: "Próxima etapa" },
  en: { prev: "Previous step", next: "Next step" },
  es: { prev: "Etapa anterior", next: "Siguiente etapa" },
  fr: { prev: "Étape précédente", next: "Étape suivante" },
};

// Chamadas para o formulário (abaixo dele) e chamada final antes do rodapé.
type CtaStrip = { text: string; button: string };
const ctas: Record<Locale, { strips: [CtaStrip, CtaStrip, CtaStrip]; final: { eyebrow: string; title: string; text: string; button: string; alt: string } }> = {
  pt: {
    strips: [
      { text: "Já tem um prazo em mente? Me conte e eu monto o plano com você.", button: "Pedir orçamento" },
      { text: "Contrato, nota fiscal e 3 meses de suporte inclusos. Vamos conversar?", button: "Começar meu projeto" },
      { text: "Seu projeto pode ser o meu próximo passo.", button: "Falar sobre meu projeto" },
    ],
    final: {
      eyebrow: "Vamos construir",
      title: "Sua ideia merece sair do papel agora.",
      text: "Cada semana sem o sistema certo é tempo e dinheiro indo embora em processo manual. Me chame hoje: eu mesmo respondo, entendo o seu objetivo e mostro o caminho mais curto até o produto no ar.",
      button: "Entrar em Contato",
      alt: "ou chame direto no WhatsApp",
    },
  },
  en: {
    strips: [
      { text: "Already have a deadline in mind? Tell me and we'll plan it together.", button: "Request a quote" },
      { text: "Contract, invoice and 3 months of support included. Shall we talk?", button: "Start my project" },
      { text: "Your project could be my next step.", button: "Talk about my project" },
    ],
    final: {
      eyebrow: "Let's build",
      title: "Your idea deserves to ship now.",
      text: "Every week without the right system is time and money lost to manual work. Reach out today: I reply myself, understand your goal and show you the shortest path to a live product.",
      button: "Get in Touch",
      alt: "or message me on WhatsApp",
    },
  },
  es: {
    strips: [
      { text: "¿Ya tienes un plazo en mente? Cuéntame y armamos el plan juntos.", button: "Pedir presupuesto" },
      { text: "Contrato, factura y 3 meses de soporte incluidos. ¿Hablamos?", button: "Empezar mi proyecto" },
      { text: "Tu proyecto puede ser mi próximo paso.", button: "Hablar de mi proyecto" },
    ],
    final: {
      eyebrow: "Construyamos",
      title: "Tu idea merece salir del papel ahora.",
      text: "Cada semana sin el sistema adecuado es tiempo y dinero perdidos en procesos manuales. Escríbeme hoy: respondo yo mismo, entiendo tu objetivo y te muestro el camino más corto hasta el producto en línea.",
      button: "Contactar",
      alt: "o escríbeme por WhatsApp",
    },
  },
  fr: {
    strips: [
      { text: "Vous avez déjà un délai en tête ? Parlez-m'en et on construit le plan ensemble.", button: "Demander un devis" },
      { text: "Contrat, facture et 3 mois de support inclus. On en parle ?", button: "Lancer mon projet" },
      { text: "Votre projet peut être ma prochaine étape.", button: "Parler de mon projet" },
    ],
    final: {
      eyebrow: "Construisons",
      title: "Votre idée mérite de voir le jour maintenant.",
      text: "Chaque semaine sans le bon système, c'est du temps et de l'argent perdus en tâches manuelles. Écrivez-moi aujourd'hui : je réponds moi-même, je comprends votre objectif et je vous montre le chemin le plus court vers un produit en ligne.",
      button: "Me contacter",
      alt: "ou écrivez-moi sur WhatsApp",
    },
  },
};
const languageLabel: Record<Locale, string> = { pt: "Idioma", en: "Language", es: "Idioma", fr: "Langue" };

// Próximos passos (mapa 3D).
type Roadmap = {
  eyebrow: string;
  title: string;
  subtitle: string;
  here: string;
  steps: { tag: string; title: string; description: string; topics?: string[] }[];
};
const roadmap: Record<Locale, Roadmap> = {
  pt: {
    eyebrow: "Próximos passos",
    title: "Para onde estou indo",
    subtitle: "Meu objetivo é me tornar cada vez mais um programador autossuficiente, que domina o que é necessário para construir um produto forte e bem posicionado.",
    here: "Você está aqui",
    steps: [
      { tag: "Hoje", title: "Full Stack No-Code e Low-Code", description: "Sistemas, apps e automações em produção." },
      { tag: "Passo 01", title: "Engenharia de Software", description: "Formação como engenheiro de software." },
      { tag: "Passo 02", title: "Product Builder", description: "Especialização após a formação.", topics: ["Design Patterns", "Gestão de Produtos Digitais", "Product Discovery", "Product Strategy"] },
      { tag: "Objetivo", title: "Programador autossuficiente", description: "Do código à estratégia: produtos fortes e bem posicionados." },
    ],
  },
  en: {
    eyebrow: "Next steps",
    title: "Where I'm heading",
    subtitle: "My goal is to become an ever more self-sufficient developer, mastering everything it takes to build a strong, well-positioned product.",
    here: "You are here",
    steps: [
      { tag: "Today", title: "Full Stack No-Code & Low-Code", description: "Systems, apps and automations in production." },
      { tag: "Step 01", title: "Software Engineering", description: "Degree in software engineering." },
      { tag: "Step 02", title: "Product Builder", description: "Specialization after graduating.", topics: ["Design Patterns", "Digital Product Management", "Product Discovery", "Product Strategy"] },
      { tag: "Goal", title: "Self-sufficient developer", description: "From code to strategy: strong, well-positioned products." },
    ],
  },
  es: {
    eyebrow: "Próximos pasos",
    title: "Hacia dónde voy",
    subtitle: "Mi objetivo es ser un programador cada vez más autosuficiente, que domina lo necesario para construir un producto fuerte y bien posicionado.",
    here: "Estás aquí",
    steps: [
      { tag: "Hoy", title: "Full Stack No-Code y Low-Code", description: "Sistemas, apps y automatizaciones en producción." },
      { tag: "Paso 01", title: "Ingeniería de Software", description: "Formación como ingeniero de software." },
      { tag: "Paso 02", title: "Product Builder", description: "Especialización después de la formación.", topics: ["Design Patterns", "Gestión de Productos Digitales", "Product Discovery", "Product Strategy"] },
      { tag: "Objetivo", title: "Programador autosuficiente", description: "Del código a la estrategia: productos fuertes y bien posicionados." },
    ],
  },
  fr: {
    eyebrow: "Prochaines étapes",
    title: "Là où je vais",
    subtitle: "Mon objectif : devenir un développeur de plus en plus autonome, qui maîtrise tout ce qu'il faut pour construire un produit solide et bien positionné.",
    here: "Vous êtes ici",
    steps: [
      { tag: "Aujourd'hui", title: "Full Stack No-Code et Low-Code", description: "Systèmes, apps et automatisations en production." },
      { tag: "Étape 01", title: "Génie logiciel", description: "Diplôme d'ingénieur logiciel." },
      { tag: "Étape 02", title: "Product Builder", description: "Spécialisation après le diplôme.", topics: ["Design Patterns", "Gestion de produits numériques", "Product Discovery", "Product Strategy"] },
      { tag: "Objectif", title: "Développeur autonome", description: "Du code à la stratégie : des produits solides et bien positionnés." },
    ],
  },
};

// Abas de seção (carrossel abaixo do header), na ordem da página.

type FaqItem = { q: string; a: string; top?: boolean };
const faq: Record<Locale, { eyebrow: string; title: string; subtitle: string; top: string; ctaTitle: string; ctaText: string; ctaButton: string; groups: { name: string; items: FaqItem[] }[] }> = {
  pt: {
    eyebrow: "FAQ",
    title: "Perguntas frequentes",
    subtitle: "O que os clientes costumam perguntar antes de começar um projeto.",
    top: "Top",
    ctaTitle: "Não achou o que procurava?",
    ctaText: "Tem mais alguma dúvida? Me chama no WhatsApp e eu te respondo.",
    ctaButton: "Falar no WhatsApp",
    groups: [
      {
        name: "Atendimento e contato",
        items: [
          { q: "Atende clientes de qualquer lugar?", a: "Sim. Trabalho de forma remota e atendo clientes em todo o Brasil e também de outros países. Os alinhamentos acontecem por videochamada e o acompanhamento do dia a dia pelo WhatsApp." },
          { q: "Como solicito um orçamento?", a: "Pelo formulário desta página ou direto pelo WhatsApp. Conte um pouco sobre o projeto e eu retorno com os próximos passos.", top: true },
          { q: "Qual é o melhor canal de contato?", a: "O WhatsApp. É por onde eu respondo mais rápido." },
        ],
      },
      {
        name: "Contratação",
        items: [
          { q: "Trabalha apenas como PJ, com contrato fechado?", a: "Não. Além de contratos PJ com nota fiscal, também aceito projetos como freelancer. O formato é definido com você, de acordo com o projeto.", top: true },
          { q: "Preciso ter uma ideia definida para começar?", a: "Não. Se a ideia ainda está no começo, eu ajudo a organizar o problema, definir prioridades e desenhar a primeira versão do produto." },
          { q: "Posso contratar apenas uma etapa do desenvolvimento?", a: "Sim. Você pode contratar só uma etapa, como o protótipo, o banco de dados ou uma integração. No fim, entrego o código ou o acesso à conta do projeto para você seguir por conta própria." },
        ],
      },
      {
        name: "Prazos e suporte",
        items: [
          { q: "Quanto tempo leva para desenvolver um projeto?", a: "Depende da complexidade, da quantidade de demandas, da agilidade na comunicação e das rodadas de aprovação. Como referência, projetos pequenos ficam prontos em até 3 meses. Projetos maiores são divididos em etapas, com um cronograma combinado antes de começar.", top: true },
          { q: "Faz manutenção e melhorias em sistemas entregues?", a: "Sim. Faço correções, atualizações e novas funcionalidades para o sistema acompanhar o crescimento do negócio." },
          { q: "Oferece suporte após a entrega?", a: "Sim. Nos 3 primeiros meses após a entrega, o suporte está incluso. Depois desse período, ele continua sob demanda.", top: true },
        ],
      },
      {
        name: "Tecnologia",
        items: [
          { q: "Desenvolve sites institucionais e landing pages?", a: "Sim. Sites institucionais e landing pages rápidos, responsivos e pensados para converter visitantes em clientes." },
          { q: "Suas aplicações funcionam em todos os dispositivos?", a: "Sim. Tudo é feito de forma responsiva para celular, tablet e computador. Sob encomenda, também adapto para telas menos comuns, como TVs." },
          { q: "Integra APIs e serviços externos?", a: "Sim. Integro APIs REST, meios de pagamento, WhatsApp, automações com N8N e outros serviços que o projeto precisar." },
          { q: "Os projetos têm infraestrutura para escala e performance?", a: "Sim. A estrutura de dados, a hospedagem e as integrações são planejadas desde o início para o sistema crescer sem perder desempenho." },
        ],
      },
    ],
  },
  en: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    subtitle: "What clients usually ask before starting a project.",
    top: "Top",
    ctaTitle: "Didn't find what you were looking for?",
    ctaText: "Still have questions? Message me on WhatsApp and I'll get back to you.",
    ctaButton: "Chat on WhatsApp",
    groups: [
      {
        name: "Contact and availability",
        items: [
          { q: "Do you work with clients anywhere?", a: "Yes. I work remotely with clients all over Brazil and in other countries. We align over video calls and keep in touch day to day on WhatsApp." },
          { q: "How do I request a quote?", a: "Through the form on this page or directly on WhatsApp. Tell me a bit about the project and I'll get back to you with the next steps.", top: true },
          { q: "What's the best way to reach you?", a: "WhatsApp. It's where I reply the fastest." },
        ],
      },
      {
        name: "Hiring",
        items: [
          { q: "Do you only work as a contractor with a fixed contract?", a: "No. Besides contracts with invoices, I also take freelance projects. We define the format together, based on the project.", top: true },
          { q: "Do I need a fully defined idea to start?", a: "No. If the idea is still early, I help you frame the problem, set priorities and design the first version of the product." },
          { q: "Can I hire you for just one stage of development?", a: "Yes. You can hire just one stage, like the prototype, the database or an integration. At the end, I hand over the code or access to the project account so you can carry on yourself." },
        ],
      },
      {
        name: "Technology",
        items: [
          { q: "Do you build company websites and landing pages?", a: "Yes. Fast, responsive company websites and landing pages designed to turn visitors into clients." },
          { q: "Do your apps work on every device?", a: "Yes. Everything is responsive for phones, tablets and computers. On request, I also adapt to less common screens, such as TVs." },
          { q: "Do you integrate APIs and external services?", a: "Yes. I integrate REST APIs, payments, WhatsApp, N8N automations and whatever other services the project needs." },
          { q: "Are projects built to scale and perform?", a: "Yes. The data structure, hosting and integrations are planned from the start so the system can grow without losing performance." },
        ],
      },
      {
        name: "Timing and support",
        items: [
          { q: "How long does it take to build a project?", a: "It depends on complexity, the amount of work, how smooth communication is and the approval rounds. As a reference, small projects are ready within 3 months. Larger projects are split into stages, with a schedule agreed before we start.", top: true },
          { q: "Do you maintain and improve delivered systems?", a: "Yes. I handle fixes, updates and new features so the system keeps up as the business grows." },
          { q: "Do you offer support after delivery?", a: "Yes. Support is included for the first 3 months after delivery. After that, it continues on demand.", top: true },
        ],
      },
    ],
  },
  es: {
    eyebrow: "FAQ",
    title: "Preguntas frecuentes",
    subtitle: "Lo que los clientes suelen preguntar antes de empezar un proyecto.",
    top: "Top",
    ctaTitle: "¿No encontraste lo que buscabas?",
    ctaText: "¿Tienes más dudas? Escríbeme por WhatsApp y te respondo.",
    ctaButton: "Hablar por WhatsApp",
    groups: [
      {
        name: "Atención y contacto",
        items: [
          { q: "¿Atiendes clientes de cualquier lugar?", a: "Sí. Trabajo de forma remota con clientes de todo Brasil y de otros países. Las alineaciones son por videollamada y el seguimiento diario por WhatsApp." },
          { q: "¿Cómo pido un presupuesto?", a: "Por el formulario de esta página o directo por WhatsApp. Cuéntame un poco del proyecto y te respondo con los próximos pasos.", top: true },
          { q: "¿Cuál es el mejor canal de contacto?", a: "WhatsApp. Es donde respondo más rápido." },
        ],
      },
      {
        name: "Contratación",
        items: [
          { q: "¿Solo trabajas como contratista, con contrato cerrado?", a: "No. Además de contratos con factura, también acepto proyectos como freelancer. El formato lo definimos juntos, según el proyecto.", top: true },
          { q: "¿Necesito tener una idea definida para empezar?", a: "No. Si la idea todavía está al inicio, te ayudo a ordenar el problema, definir prioridades y diseñar la primera versión del producto." },
          { q: "¿Puedo contratar solo una etapa del desarrollo?", a: "Sí. Puedes contratar solo una etapa, como el prototipo, la base de datos o una integración. Al final, te entrego el código o el acceso a la cuenta del proyecto para que sigas por tu cuenta." },
        ],
      },
      {
        name: "Plazos y soporte",
        items: [
          { q: "¿Cuánto tarda en desarrollarse un proyecto?", a: "Depende de la complejidad, la cantidad de trabajo, la fluidez de la comunicación y las rondas de aprobación. Como referencia, los proyectos pequeños están listos en hasta 3 meses. Los más grandes se dividen en etapas, con un cronograma acordado antes de empezar.", top: true },
          { q: "¿Haces mantenimiento y mejoras en sistemas entregados?", a: "Sí. Hago correcciones, actualizaciones y nuevas funcionalidades para que el sistema acompañe el crecimiento del negocio." },
          { q: "¿Ofreces soporte después de la entrega?", a: "Sí. Durante los 3 primeros meses tras la entrega, el soporte está incluido. Después, continúa bajo demanda.", top: true },
        ],
      },
      {
        name: "Tecnología",
        items: [
          { q: "¿Desarrollas sitios institucionales y landing pages?", a: "Sí. Sitios institucionales y landing pages rápidos, responsivos y pensados para convertir visitantes en clientes." },
          { q: "¿Tus aplicaciones funcionan en todos los dispositivos?", a: "Sí. Todo es responsivo para móvil, tablet y computadora. Bajo pedido, también adapto a pantallas menos comunes, como TVs." },
          { q: "¿Integras APIs y servicios externos?", a: "Sí. Integro APIs REST, medios de pago, WhatsApp, automatizaciones con N8N y otros servicios que el proyecto necesite." },
          { q: "¿Los proyectos tienen infraestructura para escalar con buen rendimiento?", a: "Sí. La estructura de datos, el hosting y las integraciones se planifican desde el inicio para que el sistema crezca sin perder rendimiento." },
        ],
      },
    ],
  },
  fr: {
    eyebrow: "FAQ",
    title: "Questions fréquentes",
    subtitle: "Ce que les clients demandent souvent avant de lancer un projet.",
    top: "Top",
    ctaTitle: "Vous n'avez pas trouvé votre réponse ?",
    ctaText: "D'autres questions ? Écrivez-moi sur WhatsApp et je vous réponds.",
    ctaButton: "Écrire sur WhatsApp",
    groups: [
      {
        name: "Collaboration",
        items: [
          { q: "Travaillez-vous uniquement en indépendant avec un contrat fixe ?", a: "Non. En plus des contrats avec facture, j'accepte aussi des missions en freelance. Le format se définit ensemble, selon le projet.", top: true },
          { q: "Faut-il une idée bien définie pour commencer ?", a: "Non. Si l'idée est encore au début, je vous aide à cadrer le problème, définir les priorités et concevoir la première version du produit." },
          { q: "Puis-je vous confier une seule étape du développement ?", a: "Oui. Vous pouvez me confier une seule étape, comme le prototype, la base de données ou une intégration. À la fin, je vous remets le code ou l'accès au compte du projet pour continuer de votre côté." },
        ],
      },
      {
        name: "Contact et disponibilité",
        items: [
          { q: "Travaillez-vous avec des clients partout ?", a: "Oui. Je travaille à distance avec des clients dans tout le Brésil et dans d'autres pays. Les points se font en visioconférence et le suivi au quotidien sur WhatsApp." },
          { q: "Comment demander un devis ?", a: "Via le formulaire de cette page ou directement sur WhatsApp. Parlez-moi un peu du projet et je reviens vers vous avec les prochaines étapes.", top: true },
          { q: "Quel est le meilleur moyen de vous contacter ?", a: "WhatsApp. C'est là que je réponds le plus vite." },
        ],
      },
      {
        name: "Délais et support",
        items: [
          { q: "Combien de temps faut-il pour développer un projet ?", a: "Cela dépend de la complexité, du volume de travail, de la fluidité de la communication et des cycles de validation. À titre indicatif, les petits projets sont prêts en 3 mois maximum. Les plus grands sont découpés en étapes, avec un planning défini avant de commencer.", top: true },
          { q: "Assurez-vous la maintenance et l'évolution des systèmes livrés ?", a: "Oui. Je m'occupe des corrections, des mises à jour et des nouvelles fonctionnalités pour que le système suive la croissance de l'activité." },
          { q: "Proposez-vous un support après la livraison ?", a: "Oui. Le support est inclus pendant les 3 premiers mois après la livraison. Ensuite, il continue à la demande.", top: true },
        ],
      },
      {
        name: "Technologie",
        items: [
          { q: "Créez-vous des sites vitrines et des landing pages ?", a: "Oui. Des sites vitrines et des landing pages rapides, responsives et pensés pour transformer les visiteurs en clients." },
          { q: "Vos applications fonctionnent-elles sur tous les appareils ?", a: "Oui. Tout est responsive pour mobile, tablette et ordinateur. Sur demande, j'adapte aussi à des écrans moins courants, comme les TV." },
          { q: "Intégrez-vous des API et des services externes ?", a: "Oui. J'intègre des API REST, des paiements, WhatsApp, des automatisations N8N et tous les services dont le projet a besoin." },
          { q: "Les projets sont-ils conçus pour évoluer et rester performants ?", a: "Oui. La structure des données, l'hébergement et les intégrations sont pensés dès le départ pour que le système grandisse sans perdre en performance." },
        ],
      },
    ],
  },
};

// Ordem das seções na página (a barra de abas segue esta ordem).
export const sectionIds = ["inicio", "sobre-mim", "proximos-passos", "sobre", "servicos", "projetos", "contato", "processo", "stack", "prazo", "exemplos", "como-entrego", "contratacao", "manifesto", "faq", "premios"] as const;
type SectionId = (typeof sectionIds)[number];
const sectionLabels: Record<Locale, Record<SectionId, string>> = {
  pt: { inicio: "Início", servicos: "Serviços", projetos: "Projetos", exemplos: "Exemplo", premios: "Reconhecimento", contato: "Orçamento", processo: "Processo", prazo: "Prazo e qualidade", stack: "Stack", "como-entrego": "Como eu entrego", contratacao: "Contratação", "sobre-mim": "Sobre mim", sobre: "Habilidades", manifesto: "Manifesto", "proximos-passos": "Para onde estou indo", faq: "FAQ" },
  en: { inicio: "Home", servicos: "Services", projetos: "Projects", exemplos: "Example", premios: "Recognition", contato: "Quote", processo: "Process", prazo: "Time and quality", stack: "Stack", "como-entrego": "How I deliver", contratacao: "Hiring", "sobre-mim": "About me", sobre: "Skills", manifesto: "Manifesto", "proximos-passos": "Where I'm heading", faq: "FAQ" },
  es: { inicio: "Inicio", servicos: "Servicios", projetos: "Proyectos", exemplos: "Ejemplo", premios: "Reconocimiento", contato: "Presupuesto", processo: "Proceso", prazo: "Plazo y calidad", stack: "Stack", "como-entrego": "Cómo entrego", contratacao: "Contratación", "sobre-mim": "Sobre mí", sobre: "Habilidades", manifesto: "Manifiesto", "proximos-passos": "Hacia dónde voy", faq: "FAQ" },
  fr: { inicio: "Accueil", servicos: "Services", projetos: "Projets", exemplos: "Exemple", premios: "Reconnaissance", contato: "Devis", processo: "Méthode", prazo: "Délais et qualité", stack: "Stack", "como-entrego": "Ma façon de livrer", contratacao: "Collaboration", "sobre-mim": "Qui suis-je", sobre: "Compétences", manifesto: "Manifeste", "proximos-passos": "Où je vais", faq: "FAQ" },
};
const sectionTabs = (locale: Locale) => sectionIds.map((id) => sectionLabels[locale][id]);

type ExampleStep = { title: string; description: string; log: string };
const examples: Record<Locale, { eyebrow: string; title: string; subtitle: string; demo: string; file: string; live: string; play: string; pause: string; form: { name: string; company: string; email: string; phone: string; submit: string }; message: string; steps: ExampleStep[] }> = {
  pt: {
    eyebrow: "Exemplos",
    title: "Um lead, do formulário ao WhatsApp",
    subtitle: "Um exemplo do tipo de automação que eu construo. Acompanhe cada etapa acontecendo ou clique para navegar.",
    demo: "dados fictícios",
    file: "novo-lead.workflow",
    live: "ao vivo",
    play: "Reproduzir",
    pause: "Pausar",
    form: { name: "Nome", company: "Empresa", email: "E-mail", phone: "WhatsApp", submit: "Enviar" },
    message: "Olá, Ana! Recebi seu pedido de orçamento para a Café Aurora. Amanhã às 10h te chamo para entender o projeto. 👋",
    steps: [
      { title: "Lead recebido", description: "O cliente preenche o formulário do site e o fluxo começa na hora.", log: "lead recebido via formulário" },
      { title: "Validado e enriquecido", description: "E-mail e telefone conferidos, e os dados da empresa completados automaticamente.", log: "dados validados e enriquecidos" },
      { title: "Registrado no banco", description: "O lead entra no banco de dados, pronto para o CRM, os relatórios e o time.", log: "registro salvo no banco" },
      { title: "Mensagem enviada", description: "Em segundos, o cliente recebe uma mensagem personalizada no WhatsApp.", log: "mensagem enviada ao cliente" },
    ],
  },
  en: {
    eyebrow: "Examples",
    title: "One lead, from form to WhatsApp",
    subtitle: "An example of the kind of automation I build. Watch each step happen, or click to explore.",
    demo: "sample data",
    file: "new-lead.workflow",
    live: "live",
    play: "Play",
    pause: "Pause",
    form: { name: "Name", company: "Company", email: "Email", phone: "WhatsApp", submit: "Send" },
    message: "Hi Ana! I got your quote request for Café Aurora. I'll call you tomorrow at 10am to understand the project. 👋",
    steps: [
      { title: "Lead received", description: "The client fills in the website form and the flow starts right away.", log: "lead received from form" },
      { title: "Validated and enriched", description: "Email and phone checked, and company data filled in automatically.", log: "data validated and enriched" },
      { title: "Saved to the database", description: "The lead lands in the database, ready for the CRM, reports and the team.", log: "record saved to database" },
      { title: "Message sent", description: "Within seconds, the client gets a personalized WhatsApp message.", log: "message sent to client" },
    ],
  },
  es: {
    eyebrow: "Ejemplos",
    title: "Un lead, del formulario a WhatsApp",
    subtitle: "Un ejemplo del tipo de automatización que construyo. Mira cada etapa en acción o haz clic para navegar.",
    demo: "datos ficticios",
    file: "nuevo-lead.workflow",
    live: "en vivo",
    play: "Reproducir",
    pause: "Pausar",
    form: { name: "Nombre", company: "Empresa", email: "Correo", phone: "WhatsApp", submit: "Enviar" },
    message: "¡Hola, Ana! Recibí tu solicitud de presupuesto para Café Aurora. Mañana a las 10h te llamo para entender el proyecto. 👋",
    steps: [
      { title: "Lead recibido", description: "El cliente completa el formulario del sitio y el flujo empieza al instante.", log: "lead recibido por formulario" },
      { title: "Validado y enriquecido", description: "Correo y teléfono verificados, y los datos de la empresa completados automáticamente.", log: "datos validados y enriquecidos" },
      { title: "Guardado en la base", description: "El lead entra en la base de datos, listo para el CRM, los reportes y el equipo.", log: "registro guardado en la base" },
      { title: "Mensaje enviado", description: "En segundos, el cliente recibe un mensaje personalizado por WhatsApp.", log: "mensaje enviado al cliente" },
    ],
  },
  fr: {
    eyebrow: "Exemples",
    title: "Un prospect, du formulaire à WhatsApp",
    subtitle: "Un exemple du type d'automatisation que je construis. Suivez chaque étape ou cliquez pour naviguer.",
    demo: "données fictives",
    file: "nouveau-lead.workflow",
    live: "en direct",
    play: "Lire",
    pause: "Pause",
    form: { name: "Nom", company: "Entreprise", email: "E-mail", phone: "WhatsApp", submit: "Envoyer" },
    message: "Bonjour Ana ! J'ai bien reçu votre demande de devis pour Café Aurora. Je vous appelle demain à 10h pour parler du projet. 👋",
    steps: [
      { title: "Prospect reçu", description: "Le client remplit le formulaire du site et le flux démarre aussitôt.", log: "prospect reçu via le formulaire" },
      { title: "Validé et enrichi", description: "E-mail et téléphone vérifiés, données de l'entreprise complétées automatiquement.", log: "données validées et enrichies" },
      { title: "Enregistré en base", description: "Le prospect arrive dans la base de données, prêt pour le CRM, les rapports et l'équipe.", log: "enregistrement sauvegardé" },
      { title: "Message envoyé", description: "En quelques secondes, le client reçoit un message WhatsApp personnalisé.", log: "message envoyé au client" },
    ],
  },
};

const navAbout: Record<Locale, string> = { pt: "Sobre", en: "About", es: "Sobre mí", fr: "À propos" };

const dictionaries: Record<Locale, Dict> = { pt, en, es, fr };

export function getContent(locale: Locale) {
  const t = dictionaries[locale];
  return {
    ...t,
    nav: { ...t.nav, about: navAbout[locale] },
    about: about[locale],
    hub: hub[locale],
    statement: statement[locale],
    hiring: hiring[locale],
    intro: intro[locale],
    sectionTabs: sectionTabs(locale),
    examples: examples[locale],
    faq: faq[locale],
    roadmap: roadmap[locale],
    delivery: delivery[locale],
    languageLabel: languageLabel[locale],
    themeLabels: themeLabels[locale],
    ctas: ctas[locale],
    process: { ...t.process, nav: processNav[locale] },
    stackSplit: stackSplit[locale],
    terminal: terminal[locale],
    story: story[locale],
    awards: awards[locale],
    services: { ...t.services, items: t.services.items.map((s, i) => ({ ...s, icon: serviceIcons[i] })) },
    projects: { ...t.projects, items: t.projects.items.map((p, i) => ({ ...p, stack: projectStacks[i], link: projectLinks[i] })) },
  };
}

export type Content = ReturnType<typeof getContent>;
