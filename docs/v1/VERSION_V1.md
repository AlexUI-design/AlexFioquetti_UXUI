# Versión 1 (`v1`) — CV Web Editorial Minimalista

- **Rama Git:** `main`
- **Commit de referencia:** `05d2dd0` (`Create plantilla_maestra.md`)
- **URL en Producción:** `https://alex-fioquetti-uxui.vercel.app`
- **Estado:** Activa en producción

---

## 1. Arquitectura técnica real (`web/`)

- **Stack:** Next.js 15 (`App Router`, `output: "standalone"`), React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis (smooth scroll), `lucide-react` y `morphicons`.
- **Estructura One-Page (`web/src/app/page.tsx`):**
  1. `HeaderNavbar`: barra superior fija con reloj en vivo de Mendoza (`UTC-3`), anclas de navegación, badge de disponibilidad, selector de tema (`Claro`/`Oscuro`), selector de idioma (`ES`/`EN`) y descarga de CV.
  2. `HeroSection`: portada tipográfica editorial con marca de agua `AF`, titular en *Cormorant Garamond* (`SplitText`), bio, chips de especialidad, índice rápido de proyectos e ilustración animada `IllosCiPipeline`.
  3. `StickyProjectsSection`: 3 proyectos de Flock IT (**Advanta**, **Syngenta**, **Scalter**) con mecánica de *Sticky Card Stacking*, acordeón in-situ, tabs por producto, `GalleryRenderer` y `Lightbox`.
  4. `PortfolioSection`: caso destacado **Bodega Tierras Altas** en grilla asimétrica con vista ampliada y enlace a Behance.
  5. `ExperienceSection`: tabla editorial de trayectoria (**Flock IT**, **Consultoría Independiente**, **Casino Arena Maipú**).
  6. `EducationStackSection`: formación (**UNCuyo**, **Coderhouse**) y stack técnico en 4 categorías.
  7. `FooterSection`: cierre editorial, ilustración animada `IllosNoLiveVisitors` y enlaces de contacto (`Email`, `WhatsApp`, `LinkedIn`, `Behance`, `Linktree`).
- **Funcionalidades transversales:**
  - Preferencias persistidas en `localStorage` (`AppPreferencesProvider`: tema claro/oscuro + idioma `es`/`en`).
  - Generación dinámica de CV en PDF sin librerías externas en `GET /api/cv?lang=es|en` (`web/src/lib/generate-cv-pdf.ts` + `web/src/lib/pdf-writer.ts`).
  - Datos centralizados en `web/src/data/cv-data.ts`, `web/src/data/cv-data-en.ts` y `web/src/data/ui-copy.ts`.

---

## 2. Mapa de documentación canónica de v1

- **Especificación Maestra:** [PROJECT_OVERVIEW.md](../../PROJECT_OVERVIEW.md)
- **Secciones (`sections/`):**
  - [00_header_navbar.md](../../sections/00_header_navbar.md)
  - [01_hero.md](../../sections/01_hero.md)
  - [02_proyectos_sticky.md](../../sections/02_proyectos_sticky.md)
  - [03_portfolio.md](../../sections/03_portfolio.md)
  - [04_experiencia.md](../../sections/04_experiencia.md)
  - [05_educacion_stack.md](../../sections/05_educacion_stack.md)
  - [06_footer.md](../../sections/06_footer.md)
- **Tokens y Componentes (`elements/`):**
  - [01_tokens_colors.md](../../elements/01_tokens_colors.md)
  - [02_tokens_typography.md](../../elements/02_tokens_typography.md)
  - [03_tokens_spacing_grid.md](../../elements/03_tokens_spacing_grid.md)
  - [04_components_buttons_pills.md](../../elements/04_components_buttons_pills.md)
  - [05_components_cards.md](../../elements/05_components_cards.md)
  - [06_motion_rules.md](../../elements/06_motion_rules.md)
- **Manifiesto de Assets:** [ASSETS_MANIFEST.md](../../ASSETS_MANIFEST.md)
- **Skill del agente:** [skills/cv-builder-agent/SKILL.md](../../skills/cv-builder-agent/SKILL.md)

---

## 3. Fortalezas vs. hipótesis que motivan la v2

- **Fortalezas de v1:** rigor editorial, identidad visual sólida, documentación exhaustiva de proyectos y generación de CV en PDF integrada.
- **Hipótesis para probar en v2:** para un reclutador con poco tiempo, una estructura de **4 secciones** con **foto personal**, **storytelling directo** (*Sobre mí*) y casos de estudio narrados explícitamente como **Problema → Investigación → Decisiones → Resultados** puede comunicar el valor profesional más rápido que un CV largo de 7 secciones.

---

## 4. Deuda técnica conocida (solo registro)

- **Imágenes duplicadas fuera de `web/public/images/`:** conviven ~167 MB históricos (`imagenes/` 114 MB, `assets/` 33 MB, `public/assets/aistudio/` 20 MB) frente a ~30 MB en `web/public/images/`.
- **Lockfiles mezclados:** existe `bun.lock` en la raíz junto a `web/package-lock.json` y dependencias repetidas (`lucide`, `morphicons`) en el `package.json` raíz.
