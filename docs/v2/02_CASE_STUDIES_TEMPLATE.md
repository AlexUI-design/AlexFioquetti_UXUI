# Plantilla de Case Studies (`v2`)

Cada proyecto seleccionado sigue una narrativa fija en **4 bloques** (*"no solo pantallas bonitas; la investigación inicial es la más importante"*):

1. **El problema inicial** — Qué estaba roto, qué fricción existía y para quién.
2. **La investigación** — Qué se investigó (entrevistas, discovery, observación) y qué insights surgieron.
3. **Decisiones de diseño** — Qué decidiste hacer, qué descartaste y por qué.
4. **Los resultados** — Impacto concreto, entregables o métricas verificables.

---

## Caso 01 — Advanta (Flock IT)
**Contexto:** Fase MVP 2 (~1 año) · Único diseñador UX/UI en Core Pod de 5 personas (Scrum).

- **1. El problema inicial (base factual):**
  Unificar bajo una misma arquitectura de marca y permisos múltiples productos independientes (Club de Fidelización, Biblioteca Documental y Bot de WhatsApp con su Backoffice) para Productores, Distribuidores y Administradores, evitando silos de información y fricción en carga de facturas, canje de beneficios y consulta técnica.
- **2. La investigación (`[COMPLETAR POR ALEX]`):**
  - `[COMPLETAR POR ALEX]`: ¿Qué dolores concretos detectaron en productores, distribuidores o administradores antes/durante la Fase MVP 2?
- **3. Decisiones de diseño (base factual + `[COMPLETAR POR ALEX]`):**
  - Gobierno de Design System en Figma bajo Atomic Design, articulando el modo oscuro de Club Advanta con la alta densidad tabular de Biblioteca y Backoffice.
  - Definición de matrices jerárquicas de roles/permisos, flujos conversacionales y microcopy resolutivo en validaciones y modales.
  - `[COMPLETAR POR ALEX]`: ¿Qué alternativa o flujo se descartó y por qué?
- **4. Los resultados (base factual):**
  Lanzamiento de la Fase MVP 2 tras ~1 año de evolución, dejando cinco soluciones interconectadas operando con coherencia visual y funcional.
- **Capturas clave sugeridas (verificadas en `web/public/images/`):**
  - `/images/proyecto-01-advanta/bo-del-bot/bo-bot-campanas-listado.png` (Panel general de Campañas WhatsApp)
  - `/images/proyecto-01-advanta/club-advanta/club-advanta-loyalty-desktop.png` (Landing Loyalty Desktop)
  - `/images/proyecto-01-advanta/biblioteca/biblioteca-explorador.png` (Explorador jerárquico y privacidad)

---

## Caso 02 — Syngenta (Flock IT)
**Contexto:** Mobile Nativo (iOS/Android) · Web Responsive · Data Visualization.

- **1. El problema inicial (base factual):**
  Traducir grandes volúmenes de mediciones agronómicas de campo (densidad lograda, desuniformidad, malezas y plagas por ambiente) en informes visuales accionables que el técnico pueda armar con rapidez y el productor pueda leer desde el teléfono en pleno lote.
- **2. La investigación (base factual + `[COMPLETAR POR ALEX]`):**
  - Entrevistas con técnicos usuarios finales y sesiones de discovery en dupla directa con el Product Manager.
  - `[COMPLETAR POR ALEX]`: ¿Cuántas entrevistas o sesiones realizaron y cuál fue el hallazgo principal que cambió la estructura del informe?
- **3. Decisiones de diseño (base factual + `[COMPLETAR POR ALEX]`):**
  - Arquitectura web de alta densidad analítica integrando mapa satelital interactivo por zonas, puntos de muestreo, notas, fotos y audios.
  - Experiencia móvil organizada por pestañas para consultar fichas de siembra, tablas por ambiente, evidencia fotográfica y notas de voz por punto.
  - `[COMPLETAR POR ALEX]`: ¿Qué se simplificó o descartó respecto a la versión anterior o idea inicial?
- **4. Los resultados (base factual):**
  Reducción de la fricción cognitiva al interpretar desvíos de siembra y presión de malezas, agilizando el envío selectivo de visitas completas al productor.
- **Capturas clave sugeridas (verificadas en `web/public/images/`):**
  - `/images/proyecto-02-syngenta/web/syngenta-web-informe-malezas.png` (Mapa zonificado y analítica)
  - `/images/proyecto-02-syngenta/mobile/syngenta-mobile-mapa-lote.png` (Ficha móvil en campo)

---

## Caso 03 — Scalter (Flock IT)
**Contexto:** Web Responsive · Bot WhatsApp · Comercio B2B.

- **1. El problema inicial (base factual):**
  Reemplazar la toma manual de pedidos industriales con múltiples variables técnicas (tipo, código, color, gramaje, ancho y rollos) mediante un portal ágil habilitado por CUIT que prevenga errores de disponibilidad y conviva con WhatsApp.
- **2. La investigación (`[COMPLETAR POR ALEX]`):**
  - `[COMPLETAR POR ALEX]`: ¿Qué fricciones concretas tenían los clientes B2B o el equipo comercial al tomar pedidos por WhatsApp?
- **3. Decisiones de diseño (base factual + `[COMPLETAR POR ALEX]`):**
  - Ingreso seguro con validación de CUIT habilitado antes de operar sobre la tabla comercial.
  - Modales de carga rápida con cálculo dinámico del total y alertas preventivas cuando una variante no tiene stock.
  - Bot de WhatsApp para consultar stock y seguir pedidos en producción, con derivación automática al portal web cuando el pedido supera los 3 artículos.
  - `[COMPLETAR POR ALEX]`: ¿Por qué se definió el umbral de +3 artículos para derivar a la web?
- **4. Los resultados (base factual):**
  Estandarización de la carga de pedidos B2B entre canales, eliminando idas y vueltas por falta de stock antes de confirmar cada orden.
- **Capturas clave sugeridas (verificadas en `web/public/images/`):**
  - `/images/proyecto-03-scalter/web/scalter-web-panel-pedidos.png` (Tabla principal de pedidos B2B)
  - `/images/proyecto-03-scalter/mobile-bot/scalter-bot-menu-cuit.png` (Bot WhatsApp con validación de CUIT)

---

## Caso complementario — Bodega Tierras Altas
- **Uso recomendado:** mantenerlo como enlace externo a Behance (`https://www.behance.net/gallery/258217419/Caso-Rediseno-Web-Experiencia-Digital`) para vacantes de diseño web/UI o marca; portada verificada en `/images/portfolio-01-bodega/bodega-tierras-altas-cover.jpg`.
