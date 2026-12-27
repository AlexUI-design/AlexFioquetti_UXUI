import { personalInfo, type GalleryImage } from "@/data/cv-data";

export type V2CaseStudySlug = "advanta" | "nomadear" | "bodega-tierras-altas";

export const V2_CASE_SLUGS: V2CaseStudySlug[] = [
  "advanta",
  "nomadear",
  "bodega-tierras-altas",
];

export interface V2HeroData {
  availabilityLabel: string;
  greeting: string;
  headline: string;
  bio: string;
  primaryCta: string;
  secondaryCta: string;
  portraitSrc: string | null;
  portraitAlt: string;
}

export interface V2ResearchCard {
  title: string;
  detail: string;
}

export interface V2DesignDecision {
  title: string;
  rationale: string;
}

export interface V2CaseStudy {
  slug: V2CaseStudySlug;
  tag: string;
  title: string;
  shortSubtitle: string;
  pills: string[];
  role: string;
  context: string;
  status: string;
  tools: string[];
  cover: GalleryImage;
  problem: string;
  researchIntro: string;
  researchPoints: V2ResearchCard[];
  decisions: V2DesignDecision[];
  results: string;
  keyScreens: GalleryImage[];
  externalUrl?: string;
}

export interface V2AboutMilestone {
  title: string;
  subtitle: string;
  period: string;
}

export interface V2AboutData {
  headline: string;
  paragraphs: [string, string];
  portraitSrc: string | null;
  portraitAlt: string;
  experience: V2AboutMilestone[];
  education: V2AboutMilestone[];
  skills: string[];
  languages: string;
}

export interface V2ContactData {
  headline: string;
  subtitle: string;
  email: string;
  whatsappUrl: string;
  linkedinUrl: string;
  behanceUrl: string;
  linktreeUrl: string;
}

export interface V2PortfolioData {
  hero: V2HeroData;
  caseStudies: V2CaseStudy[];
  about: V2AboutData;
  contact: V2ContactData;
  roleFooter: string;
  fullName: string;
}

export const portfolioV2Es: V2PortfolioData = {
  fullName: personalInfo.fullName,
  roleFooter: "Product Designer | Discovery, UX/UI y Sistemas de Diseño",
  hero: {
    availabilityLabel: "Disponible para nuevos proyectos",
    greeting: "Hola, soy Alex Fioquetti",
    headline: "Product Designer | Discovery, UX/UI y Sistemas de Diseño",
    bio: "Diseñador Industrial y UX/UI. Transformo procesos complejos en productos digitales B2B claros, escalables y pensados para el uso real.",
    primaryCta: "Ver proyectos",
    secondaryCta: "Hablemos",
    portraitSrc: null,
    portraitAlt: "Retrato de Alex Gabriel Fioquetti",
  },
  caseStudies: [
    {
      slug: "advanta",
      tag: "01 / ADVANTA · FLOCK IT",
      title: "Advanta",
      shortSubtitle: "De una web de fidelización a un ecosistema digital de 5 productos.",
      pills: ["Design System", "Ecosistema B2B", "Bot IA"],
      role: "Único Diseñador UX/UI",
      context: "Flock IT · Equipo acotado (UX/UI, FE, BE, QA + PM) · ~1 año",
      status: "En producción (Fase MVP 2)",
      tools: ["Figma", "Atomic Design", "IA & Plugins", "Jira", "Scrum"],
      cover: {
        id: "v2-advanta-cover",
        src: "/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png",
        alt: "Consola de Campañas WhatsApp de Advanta con KPIs y tabla de estados",
        title: "Campañas WhatsApp — Panel General",
        caption: "Consola backoffice para monitorear envíos, bajas y estados de campaña.",
        width: 2600,
        height: 1572,
        productLabel: "Advanta · BO del Bot",
      },
      problem:
        "Advanta comenzó necesitando una web de fidelización para que productores que compran semillas a distribuidores acumularan puntos y accedieran a categorías (Miembro, Socio, Silver, Black). Al validar ese primer producto, el cliente volvió a contratar para escalar la operación hacia un ecosistema integral —Backoffice, Biblioteca documental, Bot interactivo con IA y Backoffice del Bot— sin fragmentar la experiencia ni crear silos entre Productores, Distribuidores y Administradores.",
      researchIntro:
        "La forma de tomar decisiones evolucionó junto con la confianza del cliente a lo largo del proyecto.",
      researchPoints: [
        {
          title: "De pedidos aislados a visión de producto",
          detail:
            "En una primera etapa las definiciones dependían de múltiples reuniones con el cliente. Con la confianza consolidada, pasamos a proponer arquitectura y flujos completos.",
        },
        {
          title: "Evaluación crítica de interfaz y wording",
          detail:
            "Antes de cerrar cada módulo realizamos revisiones iterativas sobre componentes, microcopy y recorrido real de cada rol para evitar fricciones operativas.",
        },
      ],
      decisions: [
        {
          title: "Design System modular con identidad por producto",
          rationale:
            "Construí una misma base estructural de componentes en Figma bajo Atomic Design, variando la paleta cromática por producto para sostener coherencia de uso mientras Club Advanta, Biblioteca y Backoffice conservaban personalidad propia.",
        },
        {
          title: "Iteración ágil asistida por IA y plugins en Figma",
          rationale:
            "Trabajé a partir de pantallas base e iteré rápidamente mediante evaluaciones críticas de componentes, wording y flujo de usuario para llegar a soluciones sólidas con un equipo chico.",
        },
        {
          title: "Arquitectura clara de roles y permisos",
          rationale:
            "Definí visibilidad y acciones diferenciadas para Productores, Distribuidores y Administradores en los distintos productos del ecosistema.",
        },
      ],
      results:
        "Lanzamiento de la Fase MVP 2 tras ~1 año de evolución con un equipo reducido, dejando 5 soluciones interconectadas (web de fidelización, backoffice, biblioteca documental, bot interactivo con IA y backoffice del bot) operando con coherencia visual y funcional.",
      keyScreens: [
        {
          id: "v2-advanta-bobot",
          src: "/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png",
          alt: "Panel general de Campañas WhatsApp en BO del Bot",
          title: "BO del Bot — Campañas WhatsApp",
          caption: "KPIs de saldo, envíos, bajas y tabla con 7 estados de ciclo de vida.",
          width: 2600,
          height: 1572,
          productLabel: "Advanta · BO del Bot",
        },
        {
          id: "v2-advanta-club",
          src: "/images/proyecto-01-advanta/club-advanta/club-advanta-loyalty-desktop.png",
          alt: "Landing Loyalty de Club Advanta en versión Desktop",
          title: "Club Advanta — Landing Loyalty",
          caption: "Primer contacto de productores con categorías de membresía y registro.",
          width: 1282,
          height: 5098,
          isLong: true,
          productLabel: "Advanta · Club Advanta",
        },
        {
          id: "v2-advanta-biblio",
          src: "/images/proyecto-01-advanta/biblioteca/biblioteca-explorador.png",
          alt: "Explorador jerárquico de carpetas en Biblioteca Advanta",
          title: "Biblioteca Advanta — Explorador Documental",
          caption: "Estructura por campaña/cultivo con control de visibilidad Público o Privado.",
          width: 2600,
          height: 1612,
          productLabel: "Advanta · Biblioteca",
        },
      ],
    },
    {
      slug: "nomadear",
      tag: "02 / NOMADEAR · FLOCK IT",
      title: "Nomadear",
      shortSubtitle: "Plataforma automotriz multi-marca para flotas, eventos y exámenes.",
      pills: ["White-label", "Backoffice", "5 Marcas"],
      role: "Único Diseñador UX/UI",
      context: "Flock IT · Co-diseño directo con Frontend y diseñador gráfico del cliente",
      status: "En producción",
      tools: ["Figma", "Design System", "White-label UI", "Co-diseño FE"],
      cover: {
        id: "v2-nomadear-cover",
        src: "/images/proyecto-nomadear/nomadear-renault-cover.webp",
        alt: "Portada de experiencia automotriz Nomadear para Renault Experience",
        title: "Nomadear — Landing Experiencial (Renault)",
        caption: "Experiencia white-label adaptable por marca para inscripción a eventos.",
        width: 1600,
        height: 1000,
        productLabel: "Nomadear · White-label",
      },
      problem:
        "El cliente contaba con una flota de vehículos y necesitaba una plataforma web para gestionar el ABM de flotas, estados y eventos. Lo que comenzó pensado para 1 sola marca escaló rápidamente para dar soporte a 5 marcas automotrices distintas, con disponibilidad muy acotada del cliente para aportar definiciones y recursos gráficos.",
      researchIntro:
        "La falta de tiempo del cliente obligó a diseñar un proceso autónomo y ágil de validación.",
      researchPoints: [
        {
          title: "Autonomía en arquitectura y recursos",
          detail:
            "Relevé cada requerimiento y propuse directamente la organización de secciones y la selección de imágenes, validando en ciclos cortos con el diseñador gráfico del cliente y por correo.",
        },
        {
          title: "Co-diseño en sincronía con Frontend",
          detail:
            "Apenas el cliente expresaba una solicitud, nos juntábamos UX/UI y el desarrollador frontend para idear la solución y bajar las tareas de forma viable sin frenar el avance.",
        },
      ],
      decisions: [
        {
          title: "Sistema white-label adaptable de 1 a 5 marcas",
          rationale:
            "Estructuré una consola administrativa en modo oscuro multi-marca (Eventos privados/públicos, Flota por estados, Exámenes con puntaje acumulativo 100/100, Asesores, Templates y Usuarios) junto a landings experienciales adaptables por marca.",
        },
        {
          title: "Validación rápida sobre propuestas concretas",
          rationale:
            "En lugar de esperar insumos cerrados del cliente, presentaba pantallas armadas para acelerar decisiones y mantener el ritmo del proyecto.",
        },
      ],
      results:
        "Evolución exitosa de un producto pensado para una sola marca hacia una plataforma en producción escalable para 5 marcas automotrices, sosteniendo un flujo ágil entre diseño, cliente e ingeniería.",
      keyScreens: [
        {
          id: "v2-nomadear-eventos",
          src: "/images/proyecto-nomadear/nomadear-panel-eventos.webp",
          alt: "Panel central de Eventos en consola administrativa Nomadear",
          title: "Consola Admin — Calendario de Eventos",
          caption: "Gestión mensual con estados Completo, Activo y Suspendido.",
          width: 1600,
          height: 1134,
          productLabel: "Nomadear · Backoffice",
        },
        {
          id: "v2-nomadear-flota",
          src: "/images/proyecto-nomadear/nomadear-panel-flota.webp",
          alt: "Panel central de Flota agrupado por estados operativos",
          title: "Consola Admin — Gestión de Flota",
          caption: "Control de vehículos por estado: Disponible, En reparación, Servicio técnico, Cesión y Eliminado.",
          width: 1600,
          height: 1443,
          productLabel: "Nomadear · Backoffice",
        },
        {
          id: "v2-nomadear-examenes",
          src: "/images/proyecto-nomadear/nomadear-examenes.webp",
          alt: "Constructor de exámenes con validación de puntaje acumulativo 100/100",
          title: "Constructor de Exámenes",
          caption: "Validación en vivo de puntaje acumulado sobre 100 y fecha límite.",
          width: 1600,
          height: 3103,
          isLong: true,
          productLabel: "Nomadear · Backoffice",
        },
        {
          id: "v2-nomadear-renault-full",
          src: "/images/proyecto-nomadear/nomadear-renault-fullpage.webp",
          alt: "Landing completa de Renault Experience en Nomadear",
          title: "Landing Experiencial — Renault",
          caption: "Inscripción a eventos, galería Photo Opportunity, reseñas y especialistas.",
          width: 1440,
          height: 4325,
          isLong: true,
          productLabel: "Nomadear · White-label",
        },
      ],
    },
    {
      slug: "bodega-tierras-altas",
      tag: "03 / BODEGA TIERRAS ALTAS · CASO DE ESTUDIO",
      title: "Bodega Tierras Altas",
      shortSubtitle: "Rediseño editorial para destacar la experiencia gastronómica y los vinos.",
      pills: ["Caso de Estudio", "Auditoría UX", "UI Editorial"],
      role: "Diseño UX/UI & Dirección de Arte (Proyecto Personal)",
      context: "Caso de estudio personal sobre la landing real de Bodega Tierras Altas",
      status: "Caso de estudio publicado en Behance",
      tools: ["Figma", "Auditoría UX", "Arquitectura de Información", "UI Editorial"],
      cover: {
        id: "v2-bodega-cover",
        src: "/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg",
        alt: "Portada del rediseño web de Bodega Tierras Altas",
        title: "Bodega Tierras Altas — Portada",
        caption: "Hero editorial enfocado en enoturismo y reserva directa.",
        width: 1600,
        height: 1000,
        productLabel: "Bodega Tierras Altas",
      },
      problem:
        "La landing original de la bodega no reflejaba lo que sus visitantes más valoraban en internet (la comida, la experiencia gastronómica y las degustaciones), y relegaba el catálogo de vinos a un carrusel infinito en movimiento constante donde no se entendían las líneas, la cantidad de productos ni la información clave de cada vino.",
      researchIntro:
        "Realicé una auditoría completa de la landing publicada y la contrasté con reseñas reales de usuarios en internet.",
      researchPoints: [
        {
          title: "Auditoría sección por sección",
          detail:
            "Analicé navegación, uso y disposición de componentes y si el recorrido visual guiaba correctamente la atención del usuario hacia la reserva.",
        },
        {
          title: "Contraste con reseñas públicas",
          detail:
            "Las opiniones en internet destacaban consistentemente la gastronomía (Restaurante Juana María) y las degustaciones, pero la web apenas lo mostraba.",
        },
        {
          title: "Diagnóstico del carrusel de vinos",
          detail:
            "El carrusel infinito impedía distinguir líneas de producto, volumen de oferta y datos relevantes al seleccionar una botella.",
        },
      ],
      decisions: [
        {
          title: "Conservar la identidad real de la marca",
          rationale:
            "Rediseñé por completo la arquitectura y los componentes manteniendo el color, la tipografía base y recursos fotográficos auténticos de la bodega para sostener coherencia.",
        },
        {
          title: "Protagonismo visual con aire",
          rationale:
            "Di mayor peso a imágenes de espacios, gastronomía y degustaciones sin saturar la pantalla, refrescando la distribución del texto para guiar la mirada del usuario.",
        },
        {
          title: "Catálogo de vinos claro y navegable",
          rationale:
            "Reemplacé el carrusel infinito por una estructura donde se entienden las líneas, los productos disponibles y el detalle de valor para entusiastas del vino (ej. Insignia 2018).",
        },
      ],
      results:
        "Caso de estudio integral publicado en Behance que resuelve los 3 dolores detectados en la auditoría: visibilidad de la experiencia gastronómica, jerarquía de lectura hacia reservas y claridad del catálogo de vinos.",
      keyScreens: [
        {
          id: "v2-bodega-screen-cover",
          src: "/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg",
          alt: "Hero principal del rediseño de Bodega Tierras Altas",
          title: "Hero — Experiencia en Bodega",
          caption: "Foco inmediato en enoturismo y reserva directa de visitas y almuerzos.",
          width: 1600,
          height: 1000,
          productLabel: "Bodega Tierras Altas",
        },
        {
          id: "v2-bodega-screen-full",
          src: "/images/portfolio-01-bodega/bodega-tierras-altas-fullpage.jpg",
          alt: "Landing completa rediseñada de Bodega Tierras Altas",
          title: "Landing Completa — Arquitectura y Catálogo",
          caption: "Recorrido completo: Experiencia, Legado, Restaurante Juana María, Vinos y Reseñas.",
          width: 1440,
          height: 5829,
          isLong: true,
          productLabel: "Bodega Tierras Altas",
        },
      ],
      externalUrl: "https://www.behance.net/gallery/258217419/Caso-Rediseno-Web-Experiencia-Digital",
    },
  ],
  about: {
    headline: "Pensar en sistemas, diseñar para personas.",
    paragraphs: [
      "Vengo del Diseño Industrial (UNCuyo), donde aprendí a entender cómo funcionan los sistemas, las restricciones reales y la ergonomía antes de dibujar una solución. Al mismo tiempo, durante años atendí cara a cara en entornos exigentes (Casino Arena Maipú, 2013–2024), lo que me dio una escucha directa y práctica para resolver fricciones sin rodeos.",
      "Hoy aplico esa combinación al diseño de producto digital en Flock IT: lidero diseño UX/UI en equipos chicos junto a ingeniería y producto, desde el discovery y la iteración con IA hasta sistemas de diseño escalables.",
    ],
    portraitSrc: null,
    portraitAlt: "Foto personal de Alex Gabriel Fioquetti",
    experience: [
      {
        title: "Flock IT",
        subtitle: "Diseñador UX/UI · UX Researcher · UX Writer",
        period: "2023 — Actualidad",
      },
      {
        title: "Consultoría Independiente",
        subtitle: "Diseñador Industrial & Comunicación Visual",
        period: "2016 — 2023",
      },
      {
        title: "Casino Arena Maipú",
        subtitle: "Operaciones de Salón · Manejo de Caja & VIP",
        period: "2013 — 2024",
      },
    ],
    education: [
      {
        title: "Universidad Nacional de Cuyo (UNCuyo)",
        subtitle: "Diseñador Industrial · Título de Grado",
        period: "2009 — 2018",
      },
      {
        title: "Coderhouse",
        subtitle: "Especialización UX/UI, Avanzado, Research & Writing",
        period: "2024 — 2025",
      },
    ],
    skills: [
      "Figma",
      "Atomic Design",
      "Design Systems",
      "Discovery",
      "UX Research",
      "UX Writing",
      "Scrum & Jira",
      "IA aplicada",
    ],
    languages: "Español nativo · Inglés básico (A1/A2)",
  },
  contact: {
    headline: "¿Hablamos?",
    subtitle:
      "Si buscás un Product Designer para ordenar un producto complejo o armar un sistema de diseño escalable, escribime.",
    email: personalInfo.email,
    whatsappUrl: personalInfo.whatsappUrl,
    linkedinUrl: personalInfo.linkedinUrl,
    behanceUrl: personalInfo.behanceUrl,
    linktreeUrl: personalInfo.linktreeUrl,
  },
};
