import type { Locale } from "@/components/providers/AppPreferencesProvider";
import { getLocalizedCvData } from "@/data/cv-data-en";
import {
  SinglePagePdfWriter,
  measureTextWidth,
  sanitizeWinAnsi,
  type PdfColor,
  type PdfFontKey,
} from "@/lib/pdf-writer";

const A4_WIDTH = 595.28;
const A4_HEIGHT = 841.89;
const MARGIN_X = 30;
const CONTENT_WIDTH = A4_WIDTH - MARGIN_X * 2;

// Exact monochrome editorial palette matching the web portfolio
const COLOR_WHITE: PdfColor = { r: 1, g: 1, b: 1 };
const COLOR_PAPER: PdfColor = { r: 0.961, g: 0.957, b: 0.933 }; // #F5F4EE
const COLOR_INK: PdfColor = { r: 0.09, g: 0.09, b: 0.082 }; // #171715
const COLOR_BODY: PdfColor = { r: 0.18, g: 0.184, b: 0.169 }; // #2E2F2B
const COLOR_MUTED: PdfColor = { r: 0.345, g: 0.349, b: 0.322 }; // #585952
const COLOR_HAIRLINE: PdfColor = { r: 0.831, g: 0.835, b: 0.8 }; // #D4D5CC
const COLOR_ACCENT_BAR: PdfColor = { r: 0.22, g: 0.224, b: 0.204 }; // #383934

interface StructuredProjectCopy {
  title: string;
  meta: string;
  bullets: [string, string];
  stack: string;
}

interface StructuredExperienceCopy {
  bullets: [string, string];
  tags: string;
}

interface PdfLabels {
  docTitle: string;
  docSubject: string;
  docKeywords: string[];
  headerOverline: string;
  portfolioWebLabel: string;
  sidebarContact: string;
  sidebarProfile: string;
  sidebarEducation: string;
  sidebarStack: string;
  mainProjectsIndex: string;
  mainProjectsTitle: string;
  mainExperienceIndex: string;
  mainExperienceTitle: string;
  profileBio: string;
  profileFocuses: string[];
  portfolioCalloutTitle: string;
  portfolioCalloutDesc: string;
  viewBehance: string;
  stackPrefix: string;
  footerNote: string;
  projects: Record<string, StructuredProjectCopy>;
  experience: Record<string, StructuredExperienceCopy>;
  uncuyoFocus: string;
  coderhouseShortItems: string[];
}

const PDF_LABELS: Record<Locale, PdfLabels> = {
  es: {
    docTitle: "Alex Gabriel Fioquetti — CV Diseñador UX/UI & Diseñador Industrial",
    docSubject: "Currículum Vitae de Alex Gabriel Fioquetti (UX/UI Designer & Industrial Designer)",
    docKeywords: [
      "UX/UI Designer",
      "Diseñador Industrial",
      "Design Systems",
      "Figma",
      "Atomic Design",
      "UX Research",
      "UX Writing",
      "Scrum",
      "Product Design",
    ],
    headerOverline: "CURRICULUM VITAE · UX/UI & PRODUCTO DIGITAL",
    portfolioWebLabel: "Portfolio Web",
    sidebarContact: "01 / CONTACTO",
    sidebarProfile: "02 / PERFIL",
    sidebarEducation: "03 / FORMACIÓN",
    sidebarStack: "04 / STACK & IA",
    mainProjectsIndex: "01",
    mainProjectsTitle: "Proyectos Clave en Producción",
    mainExperienceIndex: "02",
    mainExperienceTitle: "Experiencia Profesional",
    profileBio:
      "Diseñador UX/UI graduado en Diseño Industrial (UNCuyo). Lidero el diseño de producto end-to-end en squads ágiles: desde discovery e investigación hasta sistemas de diseño escalables.",
    profileFocuses: [
      "Atomic Design & Design Systems en Figma",
      "Ecosistemas multiproducto y consolas ABM",
      "UX Research & UX Writing conversacional",
      "Metodologías ágiles Scrum en Core Pods",
    ],
    portfolioCalloutTitle: "Bodega Tierras Altas",
    portfolioCalloutDesc: "Rediseño web editorial, narrativa de marca y flujo de reservas.",
    viewBehance: "Ver en Behance",
    stackPrefix: "STACK:",
    footerNote: "Portfolio interactivo completo y galerías:",
    projects: {
      advanta: {
        title: "Advanta — Ecosistema Digital Multiproducto",
        meta: "FLOCK IT · MVP 2 (1 AÑO) · CORE POD",
        bullets: [
          "Lideré el diseño UX/UI como único diseñador en un Core Pod de 5 personas bajo Scrum, cubriendo 5 productos conectados.",
          "Goberné el Design System Atomic Design en Figma para Club de Fidelización, Backoffice ABM, Biblioteca por roles y Chatbot.",
        ],
        stack: "Figma · Atomic Design · Design Systems · ABM · Chatbot",
      },
      syngenta: {
        title: "Syngenta — Informes Zonificados & App en Campo",
        meta: "FLOCK IT · WEB & MOBILE NATIVO",
        bullets: [
          "Conduje entrevistas con técnicos y discovery junto a PM para ordenar KPIs críticos de siembra y malezas.",
          "Estructuré paneles analíticos con mapa satelital por zonas y app móvil nativa para fotos y audios georreferenciados.",
        ],
        stack: "Figma · UX Research · Data Viz · Mobile Nativo",
      },
      scalter: {
        title: "Scalter — Portal B2B & Bot de WhatsApp",
        meta: "FLOCK IT · WEB RESPONSIVE & BOT",
        bullets: [
          "Diseñé el portal comercial B2B con validación por CUIT, tabla técnica responsive y alertas preventivas de stock.",
          "Creé el flujo conversacional en WhatsApp que deriva pedidos de +3 ítems al Asistente Web sin fricción.",
        ],
        stack: "Figma · UX Writing · B2B Portal · WhatsApp Bot",
      },
    },
    experience: {
      "flock-it": {
        bullets: [
          "Lidero el diseño end-to-end en Core Pods multidisciplinarios (FE, BE, QA y PM) para plataformas corporativas en producción.",
          "Co-creo junto a Product Management en discovery directo con clientes, estimaciones en Jira y Design Systems en Figma.",
        ],
        tags: "Scrum · Jira · Discovery · Design Systems · Core Pods",
      },
      freelance: {
        bullets: [
          "Desarrollé productos físicos, mobiliario a medida y modelado CAD 3D paramétrico listo para fabricación.",
          "Construí sistemas de identidad visual, logotipos y piezas digitales e impresas para marcas e instituciones.",
        ],
        tags: "Diseño Industrial · CAD 3D · Branding · Prototipado",
      },
      "casino-arena": {
        bullets: [
          "Durante 10 años atendí cara a cara en entornos de alta exigencia, resolviendo conflictos en vivo y fidelizando clientes VIP.",
          "Lideré turnos operativos y gestioné arqueos de valores con cero margen de error bajo presión constante.",
        ],
        tags: "Liderazgo Operativo · Empatía · Gestión bajo Presión",
      },
    },
    uncuyoFocus: "Metodología proyectual, ergonomía y diseño centrado en personas.",
    coderhouseShortItems: [
      "UX/UI Avanzado — Design Systems y Handoff",
      "UX/UI — Ciclo de producto, Flows y Figma",
      "UX Writing — Microcopy, Voz y Bots",
      "UX Research — Entrevistas y Discovery",
    ],
  },
  en: {
    docTitle: "Alex Gabriel Fioquetti — UX/UI & Industrial Designer Resume",
    docSubject: "Resume of Alex Gabriel Fioquetti (UX/UI Designer & Industrial Designer)",
    docKeywords: [
      "UX/UI Designer",
      "Industrial Designer",
      "Design Systems",
      "Figma",
      "Atomic Design",
      "UX Research",
      "UX Writing",
      "Scrum",
      "Product Design",
    ],
    headerOverline: "RESUME · UX/UI & DIGITAL PRODUCT DESIGN",
    portfolioWebLabel: "Web Portfolio",
    sidebarContact: "01 / CONTACT",
    sidebarProfile: "02 / PROFILE",
    sidebarEducation: "03 / EDUCATION",
    sidebarStack: "04 / STACK & AI",
    mainProjectsIndex: "01",
    mainProjectsTitle: "Key Production Projects",
    mainExperienceIndex: "02",
    mainExperienceTitle: "Professional Experience",
    profileBio:
      "UX/UI Designer holding a degree in Industrial Design (UNCuyo). I lead end-to-end product design in agile squads—from client discovery and user research to scalable design systems.",
    profileFocuses: [
      "Atomic Design & Design Systems in Figma",
      "Multi-product ecosystems & CRUD consoles",
      "UX Research & Conversational UX Writing",
      "Agile Scrum workflows in Core Pods",
    ],
    portfolioCalloutTitle: "Bodega Tierras Altas",
    portfolioCalloutDesc: "Editorial web redesign, brand storytelling, and tasting booking flow.",
    viewBehance: "View on Behance",
    stackPrefix: "STACK:",
    footerNote: "Full interactive portfolio & case galleries:",
    projects: {
      advanta: {
        title: "Advanta — Multi-Product Digital Ecosystem",
        meta: "FLOCK IT · MVP 2 (1 YR) · CORE POD",
        bullets: [
          "Led UX/UI design as the sole designer in a 5-person Scrum Core Pod across 5 connected digital products.",
          "Governed the Atomic Design System in Figma for Loyalty Club, Admin CRUD Backoffice, role-based Library, and Chatbot.",
        ],
        stack: "Figma · Atomic Design · Design Systems · CRUD · Chatbot",
      },
      syngenta: {
        title: "Syngenta — Zoned Reports & Field Scouting App",
        meta: "FLOCK IT · WEB & NATIVE MOBILE",
        bullets: [
          "Conducted field technician interviews and PM-paired discovery to prioritize planting and weed KPIs.",
          "Architected zoned satellite analytics dashboards and a tabbed native mobile app for geotagged photos and voice notes.",
        ],
        stack: "Figma · UX Research · Data Viz · Native Mobile",
      },
      scalter: {
        title: "Scalter — B2B Ordering Portal & WhatsApp Bot",
        meta: "FLOCK IT · RESPONSIVE WEB & BOT",
        bullets: [
          "Designed a self-service B2B portal with verified Tax ID access, responsive ordering table, and preventive stock alerts.",
          "Crafted the WhatsApp conversational flow routing 3+ item orders smoothly into the Web Assistant.",
        ],
        stack: "Figma · UX Writing · B2B Portal · WhatsApp Bot",
      },
    },
    experience: {
      "flock-it": {
        bullets: [
          "Lead end-to-end product design in multidisciplinary Core Pods (FE, BE, QA, PM) for production enterprise platforms.",
          "Partner with Product Management on client discovery, Jira estimations, Scrum rituals, and Figma Design Systems.",
        ],
        tags: "Scrum · Jira · Discovery · Design Systems · Core Pods",
      },
      freelance: {
        bullets: [
          "Developed physical products, bespoke furniture, and parametric 3D CAD models engineered for fabrication.",
          "Built visual identity systems, logos, and digital/print collateral for private clients and institutions.",
        ],
        tags: "Industrial Design · 3D CAD · Branding · Prototyping",
      },
      "casino-arena": {
        bullets: [
          "Delivered face-to-face service for 10 years in high-pressure venues, resolving live conflicts and driving VIP retention.",
          "Led shift operations and managed zero-error cash reconciliation under strict time constraints.",
        ],
        tags: "Shift Leadership · Empathy · High-Pressure Ops",
      },
    },
    uncuyoFocus: "Design methodology, ergonomics, and human-centered problem solving.",
    coderhouseShortItems: [
      "Advanced UX/UI — Design Systems & Handoff",
      "UX/UI Design — Product Cycle, Flows & Figma",
      "UX Writing — Microcopy, Voice & Bots",
      "UX Research — Interviews & Discovery",
    ],
  },
};

function wrapText(
  text: string,
  font: PdfFontKey,
  fontSize: number,
  maxWidth: number,
  maxLines?: number
): string[] {
  const clean = sanitizeWinAnsi(text);
  if (!clean) return [];

  // Slight 3% safety margin prevents edge-touching across minor PDF viewer font substitutions
  const safeMaxWidth = maxWidth * 0.97;
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureTextWidth(candidate, font, fontSize) <= safeMaxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
      }
      current = word;
    }
  }

  if (current) {
    lines.push(current);
  }

  if (maxLines && lines.length > maxLines) {
    const clipped = lines.slice(0, maxLines);
    let lastLine = clipped[maxLines - 1];
    while (
      lastLine.length > 4 &&
      measureTextWidth(`${lastLine}...`, font, fontSize) > safeMaxWidth
    ) {
      lastLine = lastLine.slice(0, -1).trimEnd();
    }
    clipped[maxLines - 1] = `${lastLine}...`;
    return clipped;
  }

  return lines;
}

export async function generateCvPdf(locale: Locale): Promise<Uint8Array> {
  const {
    personalInfo,
    stickyProjects,
    portfolioCases,
    experienceList,
    educationData,
    stackCategories,
  } = getLocalizedCvData(locale);
  const labels = PDF_LABELS[locale];

  const pdf = new SinglePagePdfWriter(A4_WIDTH, A4_HEIGHT);

  // Clean pure white A4 canvas for printing & ATS parsing
  pdf.drawRect(0, 0, A4_WIDTH, A4_HEIGHT, COLOR_WHITE);

  // =========================================================================
  // TOP EDITORIAL HEADER BAND (Warm Paper Surface + Crisp Top Ink Rule)
  // =========================================================================
  const headerTop = A4_HEIGHT - 28; // 813.89
  const headerH = 78;
  const headerBottom = headerTop - headerH; // 735.89

  pdf.drawBorderedRect(MARGIN_X, headerBottom, CONTENT_WIDTH, headerH, COLOR_PAPER, COLOR_HAIRLINE, 0.55);
  pdf.drawRect(MARGIN_X, headerTop - 2.4, CONTENT_WIDTH, 2.4, COLOR_INK);

  const headerPadX = 15;
  const headerLeftX = MARGIN_X + headerPadX;
  const headerRightX = MARGIN_X + CONTENT_WIDTH - headerPadX;

  // Left identity block
  pdf.drawText(labels.headerOverline, headerLeftX, headerTop - 17, "mono", 6.8, COLOR_MUTED);
  pdf.drawText(personalInfo.fullName, headerLeftX, headerTop - 44, "serif", 23.5, COLOR_INK);
  pdf.drawText(personalInfo.roleTitle, headerLeftX, headerTop - 62, "sansBold", 9.4, COLOR_BODY);

  // Right location, availability & primary clickable Web Portfolio CTA
  const pdfLocation = personalInfo.locationLabel.replace(/\s*\([^)]*UTC[^)]*\)/gi, "").trim();
  const locText = sanitizeWinAnsi(pdfLocation.toUpperCase());
  const locW = measureTextWidth(locText, "mono", 6.9);
  pdf.drawText(locText, headerRightX - locW, headerTop - 17, "mono", 6.9, COLOR_MUTED);

  const availText = sanitizeWinAnsi(personalInfo.availability.toUpperCase());
  const availW = measureTextWidth(availText, "monoBold", 6.8);
  const availBoxW = availW + 12;
  const availBoxH = 14;
  const availBoxX = headerRightX - availBoxW;
  const availBoxY = headerTop - 39.5;
  pdf.drawBorderedRect(availBoxX, availBoxY, availBoxW, availBoxH, COLOR_WHITE, COLOR_HAIRLINE, 0.5);
  pdf.drawText(availText, availBoxX + 6, availBoxY + 4.5, "monoBold", 6.8, COLOR_INK);

  const ctaLabel = sanitizeWinAnsi(labels.portfolioWebLabel.toUpperCase());
  const ctaW = measureTextWidth(ctaLabel, "monoBold", 7.2);
  const ctaBoxW = ctaW + 16;
  const ctaBoxH = 17.5;
  const ctaBoxX = headerRightX - ctaBoxW;
  const ctaBoxY = headerBottom + 11;
  pdf.drawRect(ctaBoxX, ctaBoxY, ctaBoxW, ctaBoxH, COLOR_INK);
  pdf.drawText(ctaLabel, ctaBoxX + 8, ctaBoxY + 5.9, "monoBold", 7.2, COLOR_WHITE);
  pdf.addBoxUriLink(ctaBoxX, ctaBoxY, ctaBoxW, ctaBoxH, personalInfo.portfolioUrl);

  // =========================================================================
  // ASYMMETRIC 2-COLUMN BODY GRID (33.5% Warm-Paper Sidebar / 66.5% White Main)
  // =========================================================================
  const bodyTop = headerBottom - 12; // 723.89
  const bodyBottom = 40;
  const bodyH = bodyTop - bodyBottom; // 683.89

  const sidebarW = 180;
  const colGap = 16;
  const mainX = MARGIN_X + sidebarW + colGap;
  const mainW = CONTENT_WIDTH - sidebarW - colGap; // 339.28

  // Sidebar continuous warm paper panel
  pdf.drawBorderedRect(MARGIN_X, bodyBottom, sidebarW, bodyH, COLOR_PAPER, COLOR_HAIRLINE, 0.5);

  const sidePadX = 12;
  const sideX = MARGIN_X + sidePadX;
  const sideInnerW = sidebarW - sidePadX * 2; // 156

  const drawSidebarHeader = (title: string, yPos: number): number => {
    const cleanTitle = sanitizeWinAnsi(title);
    pdf.drawText(cleanTitle, sideX, yPos, "monoBold", 7.3, COLOR_INK);
    pdf.drawLine(sideX, yPos - 4.5, sideX + sideInnerW, yPos - 4.5, 0.55, COLOR_HAIRLINE);
    return yPos - 16.5;
  };

  let sideY = bodyTop - 17;

  // -------------------------------------------------------------------------
  // SIDEBAR 01 / CONTACT
  // -------------------------------------------------------------------------
  sideY = drawSidebarHeader(labels.sidebarContact, sideY);

  const emailText = sanitizeWinAnsi(personalInfo.email);
  const emailW = measureTextWidth(emailText, "sans", 7.8);
  pdf.drawText(emailText, sideX, sideY, "sans", 7.8, COLOR_INK);
  pdf.addUriLink(sideX, sideY, emailW, 7.8, `mailto:${personalInfo.email}`, COLOR_HAIRLINE);
  sideY -= 13.5;

  const webText = sanitizeWinAnsi(labels.portfolioWebLabel);
  const webW = measureTextWidth(webText, "sansBold", 8.0);
  pdf.drawText(webText, sideX, sideY, "sansBold", 8.0, COLOR_INK);
  pdf.addUriLink(sideX, sideY, webW, 8.0, personalInfo.portfolioUrl, COLOR_ACCENT_BAR);
  sideY -= 13.5;

  const drawPairedLinks = (
    first: { label: string; url: string },
    second: { label: string; url: string },
    yPos: number
  ) => {
    const linkSize = 7.9;
    const firstLabel = sanitizeWinAnsi(first.label);
    const secondLabel = sanitizeWinAnsi(second.label);
    const firstW = measureTextWidth(firstLabel, "sans", linkSize);
    const dotChar = "·";
    const dotW = measureTextWidth(dotChar, "sansBold", linkSize);
    const pad = 5;
    const secondW = measureTextWidth(secondLabel, "sans", linkSize);

    pdf.drawText(firstLabel, sideX, yPos, "sans", linkSize, COLOR_INK);
    pdf.addUriLink(sideX, yPos, firstW, linkSize, first.url, COLOR_HAIRLINE);

    pdf.drawText(dotChar, sideX + firstW + pad, yPos, "sansBold", linkSize, COLOR_MUTED);

    const secondX = sideX + firstW + pad * 2 + dotW;
    pdf.drawText(secondLabel, secondX, yPos, "sans", linkSize, COLOR_INK);
    pdf.addUriLink(secondX, yPos, secondW, linkSize, second.url, COLOR_HAIRLINE);
  };

  drawPairedLinks(
    { label: "LinkedIn", url: personalInfo.linkedinUrl },
    { label: "Behance", url: personalInfo.behanceUrl },
    sideY
  );
  sideY -= 13.2;

  drawPairedLinks(
    { label: "WhatsApp", url: personalInfo.whatsappUrl },
    { label: "linktr.ee/Alekei", url: personalInfo.linktreeUrl },
    sideY
  );
  sideY -= 21;

  // -------------------------------------------------------------------------
  // SIDEBAR 02 / PROFILE
  // -------------------------------------------------------------------------
  sideY = drawSidebarHeader(labels.sidebarProfile, sideY);

  const bioLines = wrapText(labels.profileBio, "sans", 7.9, sideInnerW, 7);
  for (const line of bioLines) {
    pdf.drawText(line, sideX, sideY, "sans", 7.9, COLOR_BODY);
    sideY -= 11.4;
  }

  sideY -= 5;
  for (const focus of labels.profileFocuses) {
    const bulletIndent = 7.5;
    const fLines = wrapText(focus, "sans", 7.45, sideInnerW - bulletIndent, 2);
    fLines.forEach((line, idx) => {
      if (idx === 0) {
        pdf.drawText("•", sideX, sideY, "sansBold", 7.45, COLOR_MUTED);
      }
      pdf.drawText(line, sideX + bulletIndent, sideY, "sans", 7.45, COLOR_MUTED);
      sideY -= 10.6;
    });
  }

  sideY -= 14;

  // -------------------------------------------------------------------------
  // SIDEBAR 03 / EDUCATION
  // -------------------------------------------------------------------------
  sideY = drawSidebarHeader(labels.sidebarEducation, sideY);

  for (const edu of educationData) {
    const periodText = sanitizeWinAnsi(edu.period.toUpperCase());
    pdf.drawText(periodText, sideX, sideY, "mono", 6.7, COLOR_MUTED);
    sideY -= 10.2;

    const instLines = wrapText(edu.institution, "sansBold", 8.2, sideInnerW, 2);
    for (const instLine of instLines) {
      pdf.drawText(instLine, sideX, sideY, "sansBold", 8.2, COLOR_INK);
      sideY -= 10.8;
    }

    const degLines = wrapText(edu.degree, "sans", 7.6, sideInnerW, 2);
    for (const line of degLines) {
      pdf.drawText(line, sideX, sideY, "sans", 7.6, COLOR_BODY);
      sideY -= 10.4;
    }

    if (edu.highlight.trim()) {
      pdf.drawText(edu.highlight, sideX, sideY, "sansBold", 7.3, COLOR_MUTED);
      sideY -= 11;
    }

    if (edu.id === "coderhouse") {
      sideY -= 1.5;
      for (const course of labels.coderhouseShortItems) {
        const cLines = wrapText(course, "sans", 7.25, sideInnerW - 7.5, 2);
        cLines.forEach((cLine, idx) => {
          if (idx === 0) {
            pdf.drawText("•", sideX, sideY, "sansBold", 7.25, COLOR_MUTED);
          }
          pdf.drawText(cLine, sideX + 7.5, sideY, "sans", 7.25, COLOR_BODY);
          sideY -= 10.2;
        });
      }
    } else {
      const focusLines = wrapText(labels.uncuyoFocus, "sans", 7.35, sideInnerW, 3);
      for (const line of focusLines) {
        pdf.drawText(line, sideX, sideY, "sans", 7.35, COLOR_BODY);
        sideY -= 10.3;
      }
    }

    sideY -= 11;
  }

  sideY -= 4;

  // -------------------------------------------------------------------------
  // SIDEBAR 04 / STACK & AI
  // -------------------------------------------------------------------------
  sideY = drawSidebarHeader(labels.sidebarStack, sideY);

  for (const category of stackCategories) {
    pdf.drawText(category.title, sideX, sideY, "sansBold", 7.9, COLOR_INK);
    sideY -= 10.8;

    const itemsText = category.items.join(" · ");
    const itemLines = wrapText(itemsText, "sans", 7.35, sideInnerW, 4);
    for (const line of itemLines) {
      pdf.drawText(line, sideX, sideY, "sans", 7.35, COLOR_BODY);
      sideY -= 10.3;
    }

    sideY -= 8.5;
  }

  // =========================================================================
  // RIGHT MAIN COLUMN (Editorial Serif Sections + 2-Bullet Impact Entries)
  // =========================================================================
  const drawMainSectionHeader = (indexNum: string, title: string, yPos: number): number => {
    const cleanIdx = sanitizeWinAnsi(indexNum);
    const idxW = measureTextWidth(cleanIdx, "monoBold", 8.4);
    pdf.drawText(cleanIdx, mainX, yPos + 1.0, "monoBold", 8.4, COLOR_MUTED);
    pdf.drawText(sanitizeWinAnsi(title), mainX + idxW + 7, yPos, "serif", 13.5, COLOR_INK);
    pdf.drawLine(mainX, yPos - 6, mainX + mainW, yPos - 6, 0.85, COLOR_INK);
    return yPos - 21;
  };

  let mainY = bodyTop - 15;

  // -------------------------------------------------------------------------
  // MAIN 01 / KEY PRODUCTION PROJECTS
  // -------------------------------------------------------------------------
  mainY = drawMainSectionHeader(labels.mainProjectsIndex, labels.mainProjectsTitle, mainY);

  const bulletOffset = 8.5;

  for (const project of stickyProjects) {
    const item = labels.projects[project.id];
    if (!item) continue;

    const entryTopY = mainY + 6.5;
    const textX = mainX + 9;
    const textW = mainW - 9;

    // Micro mono metadata overline eliminates any title/meta collision
    pdf.drawText(sanitizeWinAnsi(item.meta), textX, mainY, "mono", 6.7, COLOR_MUTED);
    mainY -= 11.4;

    const titleLine = wrapText(item.title, "sansBold", 9.4, textW, 1)[0] ?? item.title;
    pdf.drawText(titleLine, textX, mainY, "sansBold", 9.4, COLOR_INK);
    mainY -= 13.2;

    for (const bullet of item.bullets) {
      const bLines = wrapText(bullet, "sans", 8.25, textW - bulletOffset, 3);
      bLines.forEach((line, idx) => {
        if (idx === 0) {
          pdf.drawText("•", textX, mainY, "sansBold", 8.25, COLOR_INK);
        }
        pdf.drawText(line, textX + bulletOffset, mainY, "sans", 8.25, COLOR_BODY);
        mainY -= 11.7;
      });
      mainY -= 1.8;
    }

    const stackLine = sanitizeWinAnsi(`${labels.stackPrefix} ${item.stack}`);
    const stackLines = wrapText(stackLine, "mono", 6.8, textW, 2);
    for (const sLine of stackLines) {
      pdf.drawText(sLine, textX, mainY, "mono", 6.8, COLOR_MUTED);
      mainY -= 9.5;
    }

    // Subtle vertical editorial marker framing each project entry
    const entryBottomY = mainY + 8;
    pdf.drawRect(mainX, entryBottomY, 1.8, entryTopY - entryBottomY, COLOR_ACCENT_BAR);

    mainY -= 11;
  }

  // Featured Portfolio Callout Card (Bodega Tierras Altas)
  const featuredCase = portfolioCases[0];
  if (featuredCase) {
    const cardH = 34;
    const cardBottomY = mainY - cardH + 9;
    pdf.drawBorderedRect(mainX, cardBottomY, mainW, cardH, COLOR_PAPER, COLOR_HAIRLINE, 0.5);

    const cardPadX = 11;
    const cardTextX = mainX + cardPadX;
    const linkLabel = sanitizeWinAnsi(labels.viewBehance);
    const linkW = measureTextWidth(linkLabel, "sansBold", 7.8);
    const linkX = mainX + mainW - cardPadX - linkW;

    pdf.drawText(labels.portfolioCalloutTitle, cardTextX, cardBottomY + 20.8, "sansBold", 8.6, COLOR_INK);
    pdf.drawText(linkLabel, linkX, cardBottomY + 20.8, "sansBold", 7.8, COLOR_INK);
    pdf.addUriLink(linkX, cardBottomY + 20.8, linkW, 7.8, featuredCase.behanceUrl, COLOR_ACCENT_BAR);

    const descMaxW = mainW - cardPadX * 2;
    const descLine = wrapText(labels.portfolioCalloutDesc, "sans", 7.9, descMaxW, 1)[0] ?? "";
    pdf.drawText(descLine, cardTextX, cardBottomY + 8.5, "sans", 7.9, COLOR_BODY);

    mainY = cardBottomY - 24;
  }

  // -------------------------------------------------------------------------
  // MAIN 02 / PROFESSIONAL EXPERIENCE
  // -------------------------------------------------------------------------
  mainY = drawMainSectionHeader(labels.mainExperienceIndex, labels.mainExperienceTitle, mainY);

  experienceList.forEach((exp, expIdx) => {
    const expCopy = labels.experience[exp.id];
    const companyText = sanitizeWinAnsi(exp.company);
    const periodText = sanitizeWinAnsi(exp.period.toUpperCase());
    const periodW = measureTextWidth(periodText, "monoBold", 6.9);

    // Line 1: Company bold left + Period mono right (generous room, zero collision)
    const companyMaxW = mainW - periodW - 12;
    const companyLine = wrapText(companyText, "sansBold", 9.4, companyMaxW, 1)[0] ?? companyText;
    pdf.drawText(companyLine, mainX, mainY, "sansBold", 9.4, COLOR_INK);
    pdf.drawText(periodText, mainX + mainW - periodW, mainY + 0.9, "monoBold", 6.9, COLOR_MUTED);
    mainY -= 12.2;

    // Line 2: Role + Subtitle
    const roleSubtitle = sanitizeWinAnsi(`${exp.role} · ${exp.subtitle}`);
    const roleLines = wrapText(roleSubtitle, "sans", 7.8, mainW, 2);
    for (const rLine of roleLines) {
      pdf.drawText(rLine, mainX, mainY, "sans", 7.8, COLOR_MUTED);
      mainY -= 10.8;
    }
    mainY -= 2.2;

    // 2 concise impact bullets
    const bullets = expCopy?.bullets ?? [exp.description];
    for (const bullet of bullets) {
      const bLines = wrapText(bullet, "sans", 8.25, mainW - bulletOffset, 3);
      bLines.forEach((line, idx) => {
        if (idx === 0) {
          pdf.drawText("•", mainX, mainY, "sansBold", 8.25, COLOR_INK);
        }
        pdf.drawText(line, mainX + bulletOffset, mainY, "sans", 8.25, COLOR_BODY);
        mainY -= 11.7;
      });
      mainY -= 1.8;
    }

    // Compact mono tags line
    const tagsText = sanitizeWinAnsi(expCopy?.tags ?? exp.tags.join(" · "));
    pdf.drawText(tagsText, mainX, mainY, "mono", 6.8, COLOR_MUTED);

    if (expIdx < experienceList.length - 1) {
      pdf.drawLine(mainX, mainY - 8.5, mainX + mainW, mainY - 8.5, 0.45, COLOR_HAIRLINE);
      mainY -= 21;
    }
  });

  // =========================================================================
  // FOOTER (Portfolio Web Link + Page Indicator)
  // =========================================================================
  const footerRuleY = 30;
  pdf.drawLine(MARGIN_X, footerRuleY, A4_WIDTH - MARGIN_X, footerRuleY, 0.5, COLOR_HAIRLINE);

  const footerY = 17.5;
  const noteText = sanitizeWinAnsi(labels.footerNote);
  pdf.drawText(noteText, MARGIN_X, footerY, "sans", 7.5, COLOR_MUTED);
  const noteW = measureTextWidth(noteText, "sans", 7.5);

  const footerLinkLabel = sanitizeWinAnsi(labels.portfolioWebLabel);
  const footerLinkX = MARGIN_X + noteW + 7;
  const footerLinkW = measureTextWidth(footerLinkLabel, "sansBold", 7.5);
  pdf.drawText(footerLinkLabel, footerLinkX, footerY, "sansBold", 7.5, COLOR_INK);
  pdf.addUriLink(footerLinkX, footerY, footerLinkW, 7.5, personalInfo.portfolioUrl, COLOR_ACCENT_BAR);

  const pageNumText = "A4 · 1 / 1";
  const pageNumW = measureTextWidth(pageNumText, "mono", 7.0);
  pdf.drawText(pageNumText, A4_WIDTH - MARGIN_X - pageNumW, footerY, "mono", 7.0, COLOR_MUTED);

  return pdf.save({
    title: labels.docTitle,
    author: personalInfo.fullName,
    subject: labels.docSubject,
    keywords: labels.docKeywords,
    creator: `${personalInfo.shortName} Portfolio`,
  });
}
