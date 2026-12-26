# Wireframe y Especificación de Secciones (`v2`)

---

## 1. Navegación superior minimalista

- **Izquierda:** `Alex Fioquetti` (ancla a `#inicio`).
- **Centro / Derecha:** `Proyectos` (`#proyectos`) · `Sobre mí` (`#sobre-mi`) · `Contacto` (`#contacto`).
- **Utilidades compactas:** selector `ES / EN`, toggle `Claro / Oscuro` y botón `CV PDF` (`/api/cv?lang=es|en`).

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
|  | 01 · Advanta    |  | 02 · Syngenta   |  | 03 · Scalter    |    |
|  | 1 línea resumen |  | 1 línea resumen |  | 1 línea resumen |    |
|  | Ver caso ->     |  | Ver caso ->     |  | Ver caso ->     |    |
|  +-----------------+  +-----------------+  +-----------------+    |
|  (Mención discreta a Bodega Tierras Altas -> Behance)             |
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
- **Elementos:**
  - Badge discreto de estado (`Disponible` / `Available`).
  - Titular humano + rol exacto: **Alex Gabriel Fioquetti — Diseñador Industrial · Diseñador UX/UI**.
  - Propuesta de valor en 1 frase (producto digital B2B, sistemas de diseño y experiencias web/móviles/conversacionales).
  - Foto personal: `/images/profile/hero-portrait.webp` (`[COMPLETAR POR ALEX]`).
  - CTAs: `Ver proyectos` (scroll a `#proyectos`) y `Hablemos` (scroll a `#contacto`).

### Sección 2 — Mis mejores proyectos (`#proyectos`)
- **Objetivo:** mostrar 3 casos reales en producción (**Advanta**, **Syngenta**, **Scalter**) con acceso directo a su Case Study completo.
- **Cada tarjeta incluye:** portada limpia, etiqueta de cliente/contexto, título claro, 1 frase de resultado o foco y acción `Ver caso`.
- **Caso complementario (*Bodega Tierras Altas*):** enlace discreto al caso en Behance para vacantes de diseño web/UI o marca, sin diluir los 3 casos principales de producto B2B.
- **Decisión pendiente antes de codear:**
  - *Opción A (Recomendada):* ruta dedicada `/proyectos/[slug]` para cada Case Study (permite compartir URL directa de un caso y lectura cómoda sin recargar la Home).
  - *Opción B:* panel/drawer editorial in-situ manteniendo estrictamente una sola página.

### Sección 3 — Sobre mí (`#sobre-mi`)
- **Objetivo:** conectar tu historia personal con tu forma de diseñar (*storytelling* real, sin relleno).
- **Hilo narrativo:**
  1. **Base proyectual:** Diseño Industrial en la **UNCuyo (2009–2018)** — pensar en sistemas, ergonomía, uso real y restricciones constructivas.
  2. **Empatía bajo presión:** **Casino Arena Maipú (2013–2024)** — más de una década resolviendo conflictos cara a cara con miles de personas.
  3. **Producto digital B2B:** **Flock IT (2023–Actualidad)** + especialización en **Coderhouse (2024–2025)** — diseñar plataformas B2B, design systems y flujos conversacionales junto a PM y desarrollo.
- **Elementos:** foto cercana (`/images/profile/about-portrait.webp`, `[COMPLETAR POR ALEX]`), relato breve, resumen escaneable de competencias clave y botón `Descargar CV completo (PDF)` (`/api/cv`).

### Sección 4 — Contacto (`#contacto`)
- **Objetivo:** cierre sin fricción con un llamado a la acción evidente (`¿Hablamos?`).
- **Canales verificados:**
  - Email: `alexgabrielfioquetti@gmail.com`
  - WhatsApp: `https://wa.me/5492612535082`
  - LinkedIn: `https://www.linkedin.com/in/alex-fioquetti-ux-ui/`
  - Behance: `https://www.behance.net/AlexFioquetti`
  - Linktree: `https://linktr.ee/Alekei`
