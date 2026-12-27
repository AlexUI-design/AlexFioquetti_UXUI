# Plan de Datos y Assets (`v2`)

---

## 1. Dependencia crítica a respetar (Generador de PDF)

`web/src/lib/generate-cv-pdf.ts` importa `getLocalizedCvData` desde `web/src/data/cv-data-en.ts`, que a su vez reexporta y localiza `web/src/data/cv-data.ts`.

**Regla:** En `v2`, **no eliminar ni alterar los exports** que consume el PDF (`personalInfo`, `stickyProjects`, `portfolioCases`, `experienceList`, `educationData`, `stackCategories`). El endpoint `GET /api/cv?lang=es|en` debe seguir funcionando sin cambios.

---

## 2. Modelo de datos recomendado para `v2`

Crear archivos dedicados para la nueva vista sin romper `v1`:
- `web/src/data/portfolio-v2.ts` (español)
- `web/src/data/portfolio-v2-en.ts` (inglés) + helper `getLocalizedV2Data(locale)`

Reutilizar `personalInfo`, `experienceList`, `educationData` y `stackCategories` de `cv-data.ts`, y tipar la narrativa nueva con interfaces estrictas:
- `V2HeroData`: titular (`Product Designer | Discovery, UX/UI y Sistemas de Diseño`), bajada, ruta de foto (o `null` para placeholder), disponibilidad y CTAs.
- `V2CaseStudy`: `slug` (`advanta` | `nomadear` | `bodega-tierras-altas`), `client`, `title`, `shortSubtitle`, `coverImage`, `problem`, `research`, `decisions`, `results`, `keyScreens` (3–4 capturas).
- `V2AboutData`: ruta de foto (o `null` para placeholder), storytelling, síntesis sin notas numéricas, idiomas y CTA al PDF.
- `V2ContactData`: titular (`¿Hablamos?`), CTA principal (`Email`) y enlaces secundarios.

---

## 3. Fotos personales (placeholders hasta entrega)

- **Estado actual:** implementar con **placeholders limpios** en código.
- **Destino futuro:** cuando estén listas, guardar únicamente en `web/public/images/profile/` en **WebP/AVIF** (`< 150 KB` cada una):
  - `web/public/images/profile/hero-portrait.webp` (Portada)
  - `web/public/images/profile/about-portrait.webp` (Sobre mí)

---

## 4. Assets de proyectos para `v2`

- **Advanta (ya en `web/public/images/`):**
  - `/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png`
  - `/images/proyecto-01-advanta/club-advanta/club-advanta-loyalty-desktop.png`
  - `/images/proyecto-01-advanta/biblioteca/biblioteca-explorador.png`
- **Bodega Tierras Altas (ya en `web/public/images/`):**
  - `/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg`
  - `/images/portfolio-01-bodega/bodega-tierras-altas-fullpage.jpg`
- **Nomadear (WebP curadas en `web/public/images/proyecto-nomadear/`):**
  - `/images/proyecto-nomadear/nomadear-renault-cover.webp`
  - `/images/proyecto-nomadear/nomadear-renault-fullpage.webp`
  - `/images/proyecto-nomadear/nomadear-panel-eventos.webp`
  - `/images/proyecto-nomadear/nomadear-panel-flota.webp`
  - `/images/proyecto-nomadear/nomadear-examenes.webp`
