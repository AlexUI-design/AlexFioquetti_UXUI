# Case Studies (`v2`) — Contenido Consolidado

Cada proyecto del Top 3 (`/proyectos/advanta`, `/proyectos/nomadear`, `/proyectos/bodega-tierras-altas`) sigue la narrativa fija en **4 bloques** (*"no solo pantallas bonitas; la investigación inicial es la más importante"*):

1. **El problema inicial** — Qué estaba roto, qué fricción existía y para quién.
2. **La investigación** — Cómo se investigó, qué hallazgos surgieron y cómo evolucionó el criterio.
3. **Decisiones de diseño** — Qué decidiste hacer y por qué.
4. **Los resultados** — Impacto real, alcance o entregables verificables (sin inventar métricas).

---

## Caso 01 — Advanta (`/proyectos/advanta`)

- **Subtítulo corto para tarjeta (Home):** `De una web de fidelización a un ecosistema digital de 5 productos.`
- **Contexto:** Flock IT · Empresa de semillas · Fase MVP 2 (~1 año) · Equipo acotado: 1 UX/UI (Alex), 1 Frontend, 1 Backend y 1 QA *(+ PM en Core Pod)*.

### 1. El problema inicial
Advanta comenzó necesitando una web de fidelización para que los productores que compran semillas a distribuidores pudieran acumular puntos y acceder a categorías de membresía (`Miembro`, `Socio`, `Silver`, `Black`). Al validar ese primer producto, el cliente volvió a contratar para escalar la operación hacia un ecosistema completo (Backoffice, Biblioteca documental para centralizar información, Bot interactivo con IA y Backoffice del Bot) sin fragmentar la experiencia ni crear silos entre Productores, Distribuidores y Administradores.

### 2. La investigación y evolución
En una primera etapa las decisiones dependían de múltiples reuniones con el cliente. A medida que el equipo consolidó su confianza, pasaron de ejecutar pedidos aislados a proponer arquitectura de producto y flujos completos, realizando evaluaciones críticas iterativas sobre la interfaz (componentes, wording y recorrido del usuario) antes de cerrar cada módulo.

### 3. Decisiones de diseño
- **Design System modular con identidad por producto:** construir una misma base estructural de componentes en Figma bajo *Atomic Design*, variando la paleta cromática por producto para sostener coherencia de uso mientras Club Advanta, Biblioteca y Backoffice mantenían identidad propia.
- **Iteración ágil asistida por IA y plugins en Figma:** trabajar a partir de pantallas base e iterar rápidamente mediante evaluaciones críticas de componentes, microcopy/wording y flujo de usuario.
- **Arquitectura de roles y permisos:** definir visibilidad y acciones claras para Productores, Distribuidores y Administradores en los distintos productos del ecosistema.

### 4. Los resultados
Lanzamiento de la Fase MVP 2 tras ~1 año con un equipo reducido, consolidando **5 soluciones interconectadas** (web de fidelización, backoffice, biblioteca documental, bot interactivo con IA y backoffice del bot) operando bajo coherencia visual y funcional. *(Sin métricas numéricas de negocio inventadas).*

### Capturas clave sugeridas (verificadas en `web/public/images/`)
- `/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png`
- `/images/proyecto-01-advanta/club-advanta/club-advanta-loyalty-desktop.png`
- `/images/proyecto-01-advanta/biblioteca/biblioteca-explorador.png`

---

## Caso 02 — Nomadear (`/proyectos/nomadear`)

- **Subtítulo corto para tarjeta (Home):** `Plataforma automotriz multi-marca para flotas, eventos y exámenes.`
- **Contexto:** Flock IT · Producción · Plataforma automotriz multi-marca (`NOMADEAR | wemakeit`) · Único responsable de diseño UX/UI.

### 1. El problema inicial
El cliente necesitaba una plataforma web para gestionar su flota de vehículos (ABM de flotas con distintos tipos de vehículos, estados y eventos) que originalmente se planteó para **1 sola marca** y pronto escaló para dar soporte a **5 marcas automotrices diferentes**, con disponibilidad muy acotada del cliente para aportar definiciones y recursos gráficos.

### 2. La investigación y dinámica de trabajo
Ante la agenda limitada del cliente, Alex relevó cada requerimiento, propuso la organización de las secciones y la selección de recursos visuales de forma autónoma, y estableció ciclos cortos de validación directa junto al diseñador gráfico del cliente y por correo para evitar cuellos de botella.

### 3. Decisiones de diseño
- **Sistema adaptable de 1 a 5 marcas (*white-label*):** estructurar una consola administrativa en modo oscuro multi-marca (Eventos privados/públicos, Flota por estados, Exámenes con puntaje acumulativo `100/100`, Asesores, Templates de correos y Usuarios) junto a landings experienciales adaptables por marca (**Audi**, **FIAT**, **Renault** y el resto de marcas).
- **Co-diseño en sincronía con Frontend:** apenas el cliente expresaba una solicitud, se realizaban sesiones conjuntas entre UX/UI y el desarrollador frontend para idear la solución y bajar las tareas de forma ágil y viable.
- **Autonomía en curaduría y arquitectura:** proponer la estructura de secciones y recursos visuales listos para validar en lugar de esperar insumos cerrados del cliente.

### 4. Los resultados
Evolución de un producto pensado para una sola marca hacia una plataforma en **producción** escalable para **5 marcas**, manteniendo un flujo de validación ágil sin frenar el ritmo del proyecto.

### Capturas clave (WebP curadas en `web/public/images/proyecto-nomadear/`)
- `/images/proyecto-nomadear/nomadear-renault-cover.webp`
- `/images/proyecto-nomadear/nomadear-renault-fullpage.webp`
- `/images/proyecto-nomadear/nomadear-panel-eventos.webp`
- `/images/proyecto-nomadear/nomadear-panel-flota.webp`
- `/images/proyecto-nomadear/nomadear-examenes.webp`

---

## Caso 03 — Bodega Tierras Altas (`/proyectos/bodega-tierras-altas`)

- **Subtítulo corto para tarjeta (Home):** `Rediseño editorial para destacar la experiencia gastronómica y los vinos.`
- **Contexto:** Proyecto de desarrollo personal / caso de estudio UX/UI sobre la landing real de Bodega Tierras Altas · Behance: `https://www.behance.net/gallery/258217419/Caso-Rediseno-Web-Experiencia-Digital`.

### 1. El problema inicial
La landing original de la bodega no reflejaba el principal diferencial que sus visitantes destacaban en internet (la comida, la experiencia gastronómica y las degustaciones), y relegaba el catálogo de vinos a un carrusel infinito en movimiento constante donde no se entendían las líneas, la cantidad de productos ni los detalles clave de cada vino.

### 2. La investigación (auditoría UX + voz del usuario)
- **Auditoría completa de la landing actual:** análisis sección por sección del recorrido visual, uso y disposición de componentes y si la atención del usuario se guiaba correctamente.
- **Contraste con reseñas reales en internet:** relevamiento de opiniones públicas donde sobresalían consistentemente la gastronomía (*Restaurante Juana María*) y las degustaciones de vinos, evidencia poco visible en el sitio original.
- **Diagnóstico del catálogo de vinos:** el carrusel infinito impedía comprender la división de líneas, el tamaño del portfolio y no aportaba información de valor al seleccionar un producto.

### 3. Decisiones de diseño
- **Respetar la identidad de marca existente:** rediseñar completamente la arquitectura y los componentes conservando color, tipografía base y algunas imágenes reales de la bodega para sostener coherencia de marca.
- **Protagonismo visual con aire:** dar mayor peso a imágenes de espacios, comida y degustaciones sin saturar la pantalla, refrescando la distribución del texto para guiar la mirada del usuario hacia la reserva.
- **Catálogo de vinos claro y navegable:** reemplazar el carrusel infinito por una estructura donde se distinguen las líneas, la oferta real y la información relevante para amantes del vino (ej. *Insignia 2018*).

### 4. Los resultados
Caso de estudio integral publicado en Behance que resuelve los 3 dolores hallados en la auditoría (visibilidad de la experiencia gastronómica, jerarquía de lectura hacia reservas y claridad del catálogo de vinos). *(Al ser un proyecto personal conceptual, no se atribuyen métricas comerciales).*

### Capturas clave (verificadas en `web/public/images/`)
- `/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg`
- `/images/portfolio-01-bodega/bodega-tierras-altas-fullpage.jpg`

---

> *Nota:* **Syngenta** y **Scalter** siguen documentados en [docs/PERFIL_ALEX_FIOQUETTI.md](../PERFIL_ALEX_FIOQUETTI.md) y activos en `v1` (`main`).
