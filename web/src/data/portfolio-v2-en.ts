import type { Locale } from "@/components/providers/AppPreferencesProvider";
import {
  portfolioV2Es,
  type V2CaseStudy,
  type V2PortfolioData,
} from "@/data/portfolio-v2";

const portfolioV2En: V2PortfolioData = {
  fullName: portfolioV2Es.fullName,
  roleFooter: "Product Designer | Discovery, UX/UI & Design Systems",
  hero: {
    availabilityLabel: "Available for new projects",
    greeting: "Hi, I'm Alex Fioquetti",
    headline: "Product Designer | Discovery, UX/UI & Design Systems",
    bio: "Industrial & UX/UI Designer. I turn complex workflows into clear, scalable B2B digital products built for real-world use.",
    primaryCta: "View projects",
    secondaryCta: "Let's talk",
    portraitSrc: null,
    portraitAlt: "Portrait of Alex Gabriel Fioquetti",
  },
  caseStudies: [
    {
      slug: "advanta",
      tag: "01 / ADVANTA · FLOCK IT",
      title: "Advanta",
      shortSubtitle: "From a loyalty website to a 5-product digital ecosystem.",
      pills: ["Design System", "B2B Ecosystem", "AI Bot"],
      role: "Sole UX/UI Designer",
      context: "Flock IT · Lean team (UX/UI, FE, BE, QA + PM) · ~1 year",
      status: "In production (MVP Phase 2)",
      tools: ["Figma", "Atomic Design", "AI & Plugins", "Jira", "Scrum"],
      cover: {
        ...portfolioV2Es.caseStudies[0].cover,
        alt: "Advanta WhatsApp Campaigns console with KPIs and status table",
        title: "WhatsApp Campaigns — Overview",
        caption: "Backoffice console to monitor deliveries, opt-outs, and campaign states.",
      },
      problem:
        "Advanta started needing a loyalty website where growers buying seeds from distributors could earn points and unlock tiers (Member, Partner, Silver, Black). After validating the first release, the client re-engaged us to scale the operation into a full ecosystem—Backoffice, Document Library, AI Chatbot, and Bot Backoffice—without fragmenting the experience across Growers, Distributors, and Admins.",
      researchIntro:
        "Decision-making evolved alongside client trust throughout the engagement.",
      researchPoints: [
        {
          title: "From isolated requests to product architecture",
          detail:
            "Early decisions relied on frequent client meetings. Once trust was established, we shifted to proposing end-to-end product architecture and user flows.",
        },
        {
          title: "Critical UI and wording reviews",
          detail:
            "Before closing each module, we ran iterative reviews on components, microcopy, and role-specific journeys to remove operational friction.",
        },
      ],
      decisions: [
        {
          title: "Modular Design System with per-product identity",
          rationale:
            "Built a shared Atomic Design component foundation in Figma while varying color palettes per product so Club Advanta, Library, and Backoffice stayed consistent yet distinct.",
        },
        {
          title: "AI- and plugin-assisted iteration in Figma",
          rationale:
            "Created base screens and iterated rapidly through critical evaluations of components, wording, and user flows to deliver solid results with a lean team.",
        },
        {
          title: "Clear role and permission architecture",
          rationale:
            "Defined visibility and actions tailored to Growers, Distributors, and Administrators across all connected products.",
        },
      ],
      results:
        "Launched MVP Phase 2 after ~1 year with a lean team, leaving 5 interconnected solutions (loyalty web, backoffice, document library, AI chatbot, and bot backoffice) operating with visual and functional consistency.",
      keyScreens: [
        {
          ...portfolioV2Es.caseStudies[0].keyScreens[0],
          title: "Bot Backoffice — WhatsApp Campaigns",
          caption: "Balance KPIs, deliveries, opt-outs, and a 7-status lifecycle table.",
        },
        {
          ...portfolioV2Es.caseStudies[0].keyScreens[1],
          title: "Club Advanta — Loyalty Landing",
          caption: "First touchpoint for growers with membership tiers and onboarding.",
        },
        {
          ...portfolioV2Es.caseStudies[0].keyScreens[2],
          title: "Advanta Library — Document Explorer",
          caption: "Folder hierarchy by campaign/crop with Public or Private visibility.",
        },
      ],
    },
    {
      slug: "nomadear",
      tag: "02 / NOMADEAR · FLOCK IT",
      title: "Nomadear",
      shortSubtitle: "Multi-brand automotive platform for fleets, events, and exams.",
      pills: ["White-label", "Backoffice", "5 Brands"],
      role: "Sole UX/UI Designer",
      context: "Flock IT · Direct co-design with Frontend & client graphic designer",
      status: "In production",
      tools: ["Figma", "Design System", "White-label UI", "FE Co-design"],
      cover: {
        ...portfolioV2Es.caseStudies[1].cover,
        alt: "Nomadear automotive experience cover for Renault Experience",
        title: "Nomadear — Experiential Landing (Renault)",
        caption: "Brand-adaptable white-label experience for event registration.",
      },
      problem:
        "The client needed a web platform to manage their vehicle fleet, statuses, and events. Originally scoped for 1 brand, it quickly expanded to support 5 automotive brands while the client had very limited availability to provide definitions or graphic assets.",
      researchIntro:
        "Limited client availability required an autonomous, fast validation workflow.",
      researchPoints: [
        {
          title: "Autonomous structure and asset curation",
          detail:
            "Gathered requirements, proposed page architecture and imagery directly, and validated in short cycles with the client's graphic designer and via email.",
        },
        {
          title: "In-sync co-design with Frontend",
          detail:
            "As soon as a client request arrived, UX/UI and Frontend met to shape the solution and break down feasible tasks without slowing delivery.",
        },
      ],
      decisions: [
        {
          title: "White-label system scaling from 1 to 5 brands",
          rationale:
            "Structured a dark-mode multi-brand admin console (Private/Public Events, Fleet by status, 100-point Exams, Advisors, Email Templates, Users) paired with brand-adaptable experiential landings.",
        },
        {
          title: "Fast validation on concrete proposals",
          rationale:
            "Instead of waiting for finalized client inputs, I presented complete screen proposals to speed up sign-off and keep momentum.",
        },
      ],
      results:
        "Successfully scaled a single-brand concept into a production platform supporting 5 automotive brands with a smooth design-to-engineering workflow.",
      keyScreens: [
        {
          ...portfolioV2Es.caseStudies[1].keyScreens[0],
          title: "Admin Console — Events Calendar",
          caption: "Monthly schedule with Completed, Active, and Suspended states.",
        },
        {
          ...portfolioV2Es.caseStudies[1].keyScreens[1],
          title: "Admin Console — Fleet Management",
          caption: "Vehicle tracking by status: Available, In Repair, Service, Loaned, Deleted.",
        },
        {
          ...portfolioV2Es.caseStudies[1].keyScreens[2],
          title: "Exam Builder",
          caption: "Live 100-point cumulative score validation and deadline controls.",
        },
        {
          ...portfolioV2Es.caseStudies[1].keyScreens[3],
          title: "Experiential Landing — Renault",
          caption: "Event registration, Photo Opportunity gallery, reviews, and specialists.",
        },
      ],
    },
    {
      slug: "bodega-tierras-altas",
      tag: "03 / BODEGA TIERRAS ALTAS · CASE STUDY",
      title: "Bodega Tierras Altas",
      shortSubtitle: "Editorial redesign highlighting dining experiences and wine lines.",
      pills: ["Case Study", "UX Audit", "Editorial UI"],
      role: "UX/UI & Art Direction (Personal Project)",
      context: "Personal case study based on Bodega Tierras Altas' live landing page",
      status: "Case study published on Behance",
      tools: ["Figma", "UX Audit", "Information Architecture", "Editorial UI"],
      cover: {
        ...portfolioV2Es.caseStudies[2].cover,
        alt: "Bodega Tierras Altas web redesign cover",
        title: "Bodega Tierras Altas — Cover",
        caption: "Editorial hero focused on wine tourism and direct bookings.",
      },
      problem:
        "The winery's live landing page failed to reflect what visitors praised most online—food, dining, and tastings—and buried its wine catalog inside an endless moving carousel where product lines, catalog size, and bottle details were unclear.",
      researchIntro:
        "I conducted a full UX audit of the live landing page and cross-checked it with public visitor reviews.",
      researchPoints: [
        {
          title: "Section-by-section audit",
          detail:
            "Evaluated navigation, component placement, and whether visual hierarchy guided users toward booking.",
        },
        {
          title: "Cross-check with public reviews",
          detail:
            "Online reviews consistently highlighted dining (Juana María Restaurant) and tastings, yet the website barely showcased them.",
        },
        {
          title: "Wine carousel diagnosis",
          detail:
            "The continuous carousel hid line structure, total product count, and meaningful details when selecting a wine.",
        },
      ],
      decisions: [
        {
          title: "Preserve authentic brand identity",
          rationale:
            "Redesigned architecture and components from scratch while keeping brand colors, base typography, and real winery photography.",
        },
        {
          title: "Visual storytelling with breathing room",
          rationale:
            "Elevated imagery of spaces, food, and tastings without crowding the layout, refreshing text hierarchy to guide the user's eye.",
        },
        {
          title: "Clear, browsable wine catalog",
          rationale:
            "Replaced the infinite carousel with a structured catalog showing wine lines and relevant details for wine lovers (e.g., Insignia 2018).",
        },
      ],
      results:
        "Comprehensive case study published on Behance resolving the 3 audit findings: dining visibility, booking-oriented hierarchy, and wine catalog clarity.",
      keyScreens: [
        {
          ...portfolioV2Es.caseStudies[2].keyScreens[0],
          title: "Hero — Winery Experience",
          caption: "Immediate focus on wine tourism and direct visit/lunch bookings.",
        },
        {
          ...portfolioV2Es.caseStudies[2].keyScreens[1],
          title: "Full Landing — Architecture & Catalog",
          caption: "Complete flow: Experience, Legacy, Juana María Restaurant, Wines, and Reviews.",
        },
      ],
      externalUrl: portfolioV2Es.caseStudies[2].externalUrl,
    },
  ],
  about: {
    headline: "Thinking in systems, designing for people.",
    paragraphs: [
      "I come from Industrial Design (UNCuyo), where I learned to understand systems, real-world constraints, and ergonomics before drawing a solution. At the same time, years of face-to-face service in demanding environments (Casino Arena Maipú, 2013–2024) trained me to listen directly and resolve friction without fluff.",
      "Today I bring that mix to digital product design at Flock IT: leading UX/UI in lean teams alongside engineering and product, from discovery and AI-assisted iteration to scalable design systems.",
    ],
    portraitSrc: null,
    portraitAlt: "Personal photo of Alex Gabriel Fioquetti",
    experience: [
      {
        title: "Flock IT",
        subtitle: "UX/UI Designer · UX Researcher · UX Writer",
        period: "2023 — Present",
      },
      {
        title: "Independent Consultancy",
        subtitle: "Industrial Designer & Visual Communication",
        period: "2016 — 2023",
      },
      {
        title: "Casino Arena Maipú",
        subtitle: "Floor Operations · Cage Management & VIP",
        period: "2013 — 2024",
      },
    ],
    education: [
      {
        title: "Universidad Nacional de Cuyo (UNCuyo)",
        subtitle: "Industrial Designer · Bachelor's Degree",
        period: "2009 — 2018",
      },
      {
        title: "Coderhouse",
        subtitle: "UX/UI Specialization, Advanced, Research & Writing",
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
      "Applied AI",
    ],
    languages: "Spanish (Native) · English (Basic A1/A2)",
  },
  contact: {
    headline: "Let's talk?",
    subtitle:
      "If you're looking for a Product Designer to untangle a complex product or build a scalable design system, drop me a line.",
    email: portfolioV2Es.contact.email,
    whatsappUrl: portfolioV2Es.contact.whatsappUrl,
    linkedinUrl: portfolioV2Es.contact.linkedinUrl,
    behanceUrl: portfolioV2Es.contact.behanceUrl,
    linktreeUrl: portfolioV2Es.contact.linktreeUrl,
  },
};

export function getLocalizedV2Data(locale: Locale): V2PortfolioData {
  return locale === "en" ? portfolioV2En : portfolioV2Es;
}

export function getV2CaseBySlug(slug: string, locale: Locale): V2CaseStudy | null {
  const data = getLocalizedV2Data(locale);
  return data.caseStudies.find((item) => item.slug === slug) ?? null;
}
