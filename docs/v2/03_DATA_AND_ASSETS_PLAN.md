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
- `V2HeroData`: saludo, rol, propuesta de valor en 1 frase, ruta de foto, disponibilidad y CTAs.
- `V2CaseStudy`: `slug`, `client`, `title`, `summary`, `coverImage`, `problem`, `research` (insights), `decisions` (decisión + por qué), `results` (impacto), `keyScreens` (2–4 capturas).
- `V2AboutData`: foto, párrafos de storytelling, hitos resumidos y CTA al PDF.
- `V2ContactData`: titular (`¿Hablamos?`), subtítulo y canales verificados.

---

## 3. Assets nuevos pendientes (`[COMPLETAR POR ALEX]`)

Guardar únicamente dentro de `web/public/images/profile/` en formato **WebP** o **AVIF** (< 150 KB cada una):

| Archivo esperado | Uso | Especificación sugerida |
| :--- | :--- | :--- |
| `web/public/images/profile/hero-portrait.webp` | Sección 1 (Portada) | Retrato limpio y cercano, proporción 1:1 o 4:5, >= 800 px de ancho |
| `web/public/images/profile/about-portrait.webp` | Sección 3 (Sobre mí) | Foto más espontánea/humana, proporción 4:5 o 3:4, >= 800 px de ancho |

---

## 4. Assets existentes reutilizables (`web/public/images/`)

- **Advanta:**
  - `/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png`
  - `/images/proyecto-01-advanta/club-advanta/club-advanta-loyalty-desktop.png`
  - `/images/proyecto-01-advanta/biblioteca/biblioteca-explorador.png`
- **Syngenta:**
  - `/images/proyecto-02-syngenta/web/syngenta-web-informe-malezas.png`
  - `/images/proyecto-02-syngenta/mobile/syngenta-mobile-mapa-lote.png`
- **Scalter:**
  - `/images/proyecto-03-scalter/web/scalter-web-panel-pedidos.png`
  - `/images/proyecto-03-scalter/mobile-bot/scalter-bot-menu-cuit.png`
- **Bodega Tierras Altas (complementario):**
  - `/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg`
