# Checklist de Testeo y QA (`v2`)

---

## 1. Testeo con personas reales (Paso 5 — antes de enviar a reclutadores)

Compartir la Preview URL de Vercel (usando **Share** en el dashboard para evitar bloqueo de `ssoProtection`) con **3 a 5 personas** y pedirles que naveguen el sitio sin explicarles nada antes.

### Las 3 preguntas obligatorias
1. **¿Entienden qué hago?** (¿Pueden decir en 5 segundos tu rol y especialidad?)
2. **¿Entienden mis proyectos?** (¿Comprenden el problema, tu investigación, tus decisiones y el resultado?)
3. **¿Saben cómo contactarme?** (¿Encuentran sin dudar el botón o canal para escribirte?)

### Registro de sesiones
| Persona / Perfil | ¿Entendió qué hago? | ¿Entendió los proyectos? | ¿Supo cómo contactarme? | Fricción o ajuste detectado |
| :--- | :--- | :--- | :--- | :--- |
| Tester 1 | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] No` | |
| Tester 2 | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] No` | |
| Tester 3 | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] Parcial` | `[ ] Sí / [ ] No` | |

---

## 2. Checklist técnico previo a `push` / promoción a `main`

- `[ ]` `npm run lint` (`tsc --noEmit`) sin errores en `web/`.
- `[ ]` `npm run build` exitoso en `web/`.
- `[ ]` Idioma **ES** y **EN** completos sin textos sin traducir.
- `[ ]` Modo **Claro** y **Oscuro** legibles y con buen contraste.
- `[ ]` Responsive verificado en **Mobile** (375 px) y **Desktop** (1280+ px).
- `[ ]` Descarga de CV PDF operativa en `GET /api/cv?lang=es` y `GET /api/cv?lang=en`.
- `[ ]` Todos los enlaces externos verificados (`Email`, `WhatsApp`, `LinkedIn`, `Behance`, `Linktree`).
