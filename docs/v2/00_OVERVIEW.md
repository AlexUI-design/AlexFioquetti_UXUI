# Versión 2 (`v2`) — Portafolio UX/UI Storytelling

- **Rama Git:** `v2-portfolio-storytelling`
- **Estado:** En fase de documentación y definición (sin cambios de código aún)
- **Objetivo:** Probar una arquitectura centrada en el reclutador que comunique en segundos **quién sos, qué hacés, cómo pensás tus proyectos y cómo contactarte**.

---

## 1. Metodología aplicada (5 pasos)

1. **Plataforma:** resuelta con el stack actual (**Next.js 15 + Tailwind CSS v4 + Vercel**).
2. **Wireframe primero:** definir la estructura de 4 secciones y el orden de lectura antes de diseñar o codear ([01_WIREFRAME_AND_SECTIONS.md](./01_WIREFRAME_AND_SECTIONS.md)).
3. **1 a 3 Case Studies narrativos:** no mostrar solo pantallas bonitas; estructurar cada proyecto en **Problema → Investigación → Decisiones de diseño → Resultados** ([02_CASE_STUDIES_TEMPLATE.md](./02_CASE_STUDIES_TEMPLATE.md)).
4. **Home en 4 secciones:** Portada con foto, Mis mejores proyectos, Sobre mí (storytelling) y Contacto simple (`¿Hablamos?`).
5. **Testeo previo:** validar con 3–5 personas reales antes de enviar a reclutadores ([04_TESTING_CHECKLIST.md](./04_TESTING_CHECKLIST.md)).

---

## 2. Comparativa rápida: `v1` vs `v2`

| Aspecto | `v1` (`main`) | `v2` (`v2-portfolio-storytelling`) |
| :--- | :--- | :--- |
| **Enfoque** | CV Web Editorial completo en 7 secciones | Portafolio UX directo en 4 secciones |
| **Portada** | Tipográfica, sin foto personal | Con **foto**, titular humano y propuesta de valor en 1 frase |
| **Proyectos** | 3 Sticky Cards + 1 Portfolio separado con galerías por tabs | 3 Case Studies unificados: **Problema → Investigación → Decisiones → Resultados** |
| **Experiencia / Stack** | 2 secciones propias extensas (`Experience`, `EducationStack`) | Condensados en **Sobre mí** (storytelling) + detalle completo en **CV PDF (`/api/cv`)** |

---

## 3. Decisiones cerradas de diseño y contenido (`v2`)

- **Referencia visual base:** estilo *Oluwatosin* (minimalismo cálido y humano, `max-w-[1280px]`, mucho aire y bordes redondeados progresivos).
- **Tipografía aprobada:** **Sora** (display) + **Figtree** (cuerpo) + **IBM Plex Mono** (etiquetas/mono).
- **Acento de color y modo:** **solo modo claro cálido** con un único acento **Coral suave** (`#D37E76` gráfico / `#9E4A42` texto accesible / `#FBF0EE` superficie suave).
- **Motion:** **sutil y liviano** (`opacity + translateY` una sola vez al entrar en viewport + hover limpio en tarjetas y pills).
- **Titular en Portada:** `Product Designer | Discovery, UX/UI y Sistemas de Diseño` (manteniendo `Diseñador Industrial · Diseñador UX/UI` en bajada/Sobre mí).
- **Top 3 de proyectos en Home:** **Advanta**, **Nomadear** y **Bodega Tierras Altas**. *(Syngenta y Scalter siguen documentados en `docs/PERFIL_ALEX_FIOQUETTI.md` y en `v1`).*
- **Apertura de casos:** páginas dedicadas `/proyectos/advanta`, `/proyectos/nomadear` y `/proyectos/bodega-tierras-altas`.
- **Contacto principal:** botón grande a **Email directo** (`alexgabrielfioquetti@gmail.com`) + enlaces secundarios (`WhatsApp`, `LinkedIn`, `Behance`, `Linktree`).
- **Reglas de perfil:** ubicación oculta en web, sin notas numéricas académicas, Casino Arena Maipú como `2013 — 2024` en *Sobre mí*, idiomas `Español nativo · Inglés básico (A1/A2)` y placeholders limpios para fotos hasta tener las definitivas.
- **Cero datos inventados:** todo dato faltante se confirma con Alex antes de publicarlo o queda marcado explícitamente como `[CONFIRMAR]`.

---

## 4. Índice de documentos de `v2`

- [../PERFIL_ALEX_FIOQUETTI.md](../PERFIL_ALEX_FIOQUETTI.md) — Base consolidada del perfil profesional (fuente de verdad).
1. [01_WIREFRAME_AND_SECTIONS.md](./01_WIREFRAME_AND_SECTIONS.md) — Wireframe y especificación de las 4 secciones.
2. [02_CASE_STUDIES_TEMPLATE.md](./02_CASE_STUDIES_TEMPLATE.md) — Plantilla y base factual de los 3 Case Studies.
3. [03_DATA_AND_ASSETS_PLAN.md](./03_DATA_AND_ASSETS_PLAN.md) — Modelo de datos TypeScript e inventario de imágenes.
4. [04_TESTING_CHECKLIST.md](./04_TESTING_CHECKLIST.md) — Protocolo de testeo con usuarios y QA técnico.
