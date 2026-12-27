# Wireframe y Especificación de Secciones (`v2`)

---

## 1. Navegación superior minimalista

- **Izquierda:** `Alex Fioquetti` (ancla a `#inicio`).
- **Centro / Derecha:** `Proyectos` (`#proyectos`) · `Sobre mí` (`#sobre-mi`) · `Contacto` (`#contacto`).
- **Utilidades compactas:** selector `ES / EN` y botón `CV PDF` (`/api/cv?lang=es|en`). *(Solo modo claro cálido, sin toggle de tema oscuro ni ubicación visible).*

---

## 2. Wireframe estructural (4 secciones)

```text
+-------------------------------------------------------------------+
|  Alex Fioquetti          Proyectos   Sobre mí   Contacto   [CV]   |
+-------------------------------------------------------------------+
| 1. PORTADA (#inicio)                                              |
|  [Disponibilidad]                                                 |
|  Hola, soy Alex Fioquetti.                     +---------------+  |
|  Diseñador Industrial · Diseñador UX/UI.       |  Foto perfil  |  |
|  [1 frase de propuesta de valor B2B]           |  (hero)       |  |
|  [ Ver proyectos ]  [ Hablemos ]               +---------------+  |
+-------------------------------------------------------------------+
| 2. MIS MEJORES PROYECTOS (#proyectos)                             |
|  +-----------------+  +-----------------+  +-----------------+    |
|  | [Cover]         |  | [Cover]         |  | [Cover]         |    |
|  | 01 · Advanta    |  | 02 · Nomadear   |  | 03 · Bodega T.A.|    |
|  | 1 línea resumen |  | 1 línea resumen |  | 1 línea resumen |    |
|  | Ver caso ->     |  | Ver caso ->     |  | Ver caso ->     |    |
|  +-----------------+  +-----------------+  +-----------------+    |
+-------------------------------------------------------------------+
| 3. SOBRE MÍ (#sobre-mi)                                           |
|  +---------------+  Storytelling:                                 |
|  |  Foto         |  Diseño Industrial (UNCuyo) -> Operaciones     |
|  |  cercana      |  (Casino Arena) -> Producto Digital B2B        |
|  |  (about)      |  (Flock IT).                                   |
|  +---------------+  Síntesis de experiencia, formación y [CV PDF] |
+-------------------------------------------------------------------+
| 4. CONTACTO (#contacto)                                           |
|  ¿Hablamos?                                                       |
|  [ CTA principal: Escribir por Email / WhatsApp ]                 |
|  LinkedIn · Behance · Linktree · Email                            |
+-------------------------------------------------------------------+
```

En **Mobile**, cada bloque apila en 1 columna manteniendo el orden: texto principal → imagen/tarjeta → acción.

---

## 3. Especificación por sección

### Sección 1 — Portada (`#inicio`)
- **Objetivo:** que en 3 segundos cualquier persona entienda quién sos y qué hacés.
- **Estilo:** estética cálida y cercana (más aire, bordes redondeados y color de acento suave).
- **Elementos:**
  - Badge discreto de estado (`Disponible` / `Available`).
  - Titular elegido: **Product Designer | Discovery, UX/UI y Sistemas de Diseño**.
  - Bajada humana (1 frase) integrando tu base en **Diseño Industrial** y **producto digital B2B** *(sin mostrar ubicación)*.
  - Foto personal: placeholder limpio preparado para reemplazar por `/images/profile/hero-portrait.webp`.
  - CTAs: `Ver proyectos` (scroll a `#proyectos`) y `Hablemos` (scroll a `#contacto`).

### Sección 2 — Mis mejores proyectos (`#proyectos`)
- **Objetivo:** mostrar el Top 3 seleccionado (**Advanta**, **Nomadear**, **Bodega Tierras Altas**) con acceso directo a su Case Study completo.
- **Cada tarjeta incluye:** portada limpia, etiqueta de contexto, título claro, 1 frase de qué resuelve y acción `Ver caso →`.
- **Navegación cerrada:** rutas dedicadas `/proyectos/advanta`, `/proyectos/nomadear` y `/proyectos/bodega-tierras-altas`.

### Sección 3 — Sobre mí (`#sobre-mi`)
- **Objetivo:** conectar tu historia personal con tu forma de diseñar (*storytelling* real, sin relleno).
- **Hilo narrativo:**
  1. **Base proyectual:** Diseño Industrial en la **UNCuyo (2009–2018)** — pensar en sistemas, ergonomía, uso real y restricciones constructivas.
  2. **Empatía bajo presión:** **Casino Arena Maipú (2013–2024)** *(sin duración numérica)* — atención cara a cara y resolución de conflictos en vivo.
  3. **Producto digital B2B:** **Flock IT (2023–Actualidad)** + especialización en **Coderhouse (2024–2025)** — diseñar plataformas B2B, design systems y flujos conversacionales junto a PM y desarrollo.
- **Elementos:** placeholder limpio para segunda foto (`/images/profile/about-portrait.webp`), relato breve, síntesis sin notas numéricas, idiomas (`Español nativo · Inglés básico A1/A2`) y botón `Descargar CV completo (PDF)` (`/api/cv`).

### Sección 4 — Contacto (`#contacto`)
- **Objetivo:** cierre sin fricción con un llamado a la acción evidente (`¿Hablamos?`).
- **CTA principal único:** botón grande a **Email directo** (`mailto:alexgabrielfioquetti@gmail.com`).
- **Enlaces secundarios:**
  - WhatsApp: `https://wa.me/5492612535082`
  - LinkedIn: `https://www.linkedin.com/in/alex-fioquetti-ux-ui/`
  - Behance: `https://www.behance.net/AlexFioquetti`
  - Linktree: `https://linktr.ee/Alekei`
