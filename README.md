# CV Web & Portafolio — Alex Gabriel Fioquetti

**Diseñador Industrial · Diseñador UX/UI**  
Repositorio oficial de la web personal y portafolio interactivo en Next.js + Vercel.

---

## Versiones del proyecto

| Versión | Rama Git | Estado / URL | Enfoque | Documentación principal |
| :--- | :--- | :--- | :--- | :--- |
| **v1** | `main` | Producción (`https://alex-fioquetti-uxui.vercel.app`) | CV Web Editorial Minimalista en 7 secciones (Hero, Sticky Projects, Portfolio, Experiencia, Educación/Stack, Footer) | [docs/v1/VERSION_V1.md](./docs/v1/VERSION_V1.md) · [PROJECT_OVERVIEW.md](./PROJECT_OVERVIEW.md) |
| **v2** | `v2-portfolio-storytelling` | Experimental (Preview automático en Vercel al hacer `push`) | Portafolio UX Storytelling en 4 secciones (Portada con foto, Proyectos, Sobre mí, Contacto) + Case Studies narrativos | [docs/v2/00_OVERVIEW.md](./docs/v2/00_OVERVIEW.md) |

---

## Flujo de trabajo y documentación clave

- **Base consolidada del perfil profesional:** [docs/PERFIL_ALEX_FIOQUETTI.md](./docs/PERFIL_ALEX_FIOQUETTI.md)
- **Guía de versionado, ramas, commits y Vercel:** [docs/VERSIONING_WORKFLOW.md](./docs/VERSIONING_WORKFLOW.md)
- **Plantilla maestra de CV en texto (base adaptable por vacante):** [plantilla_maestra.md](./plantilla_maestra.md)
- **Protocolo de desarrollo para agente IA (v1):** [skills/cv-builder-agent/SKILL.md](./skills/cv-builder-agent/SKILL.md)

---

## Estructura del repositorio

- `web/`: Aplicación Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion y Lenis.
  - `web/public/images/`: **Única carpeta de imágenes servida por Next.js** en producción y previews.
- `docs/`: Documentación unificada por versión (`docs/v1/`, `docs/v2/`) y flujo de trabajo (`docs/VERSIONING_WORKFLOW.md`).
- `sections/` y `elements/`: Especificaciones de layout y tokens de diseño canónicos de la **v1**.
- `skills/`: Manual operativo (`cv-builder-agent`).
- `imagenes/`, `assets/`, `public/`: Carpetas históricas de capturas originales y curadas fuera de `web/` (no servidas por Next.js).
