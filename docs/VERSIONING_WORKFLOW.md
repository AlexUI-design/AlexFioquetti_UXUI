# Flujo de Versionado, Git y Vercel (`v1` vs `v2`)

Este documento define cómo conviven la versión en producción (**v1**) y la nueva versión experimental (**v2**) dentro del mismo repositorio (`AlexUI-design/AlexFioquetti_UXUI`) sin pisarse ni duplicar código innecesariamente.

---

## 1. Mapa de versiones y ramas

| Versión | Rama | Commit base | Despliegue en Vercel |
| :--- | :--- | :--- | :--- |
| **v1 (Producción)** | `main` | `05d2dd0` (`Create plantilla_maestra.md`) | `https://alex-fioquetti-uxui.vercel.app` |
| **v2 (Storytelling)** | `v2-portfolio-storytelling` | Ramificada desde `main` (`05d2dd0`) | Preview Deployment automático por rama al hacer `push` |

---

## 2. Reglas de convivencia (Qué tocar y qué no romper)

1. **No modificar la documentación canónica de v1 en la rama v2:**
   - Mantener intactos `PROJECT_OVERVIEW.md`, `sections/*`, `elements/*` y `ASSETS_MANIFEST.md`.
2. **Proteger el generador de CV en PDF (`GET /api/cv?lang=es|en`):**
   - `web/src/lib/generate-cv-pdf.ts` depende de `getLocalizedCvData` en `web/src/data/cv-data-en.ts` (y este de `web/src/data/cv-data.ts`).
   - En `v2`, **no eliminar ni romper los exports** que consume el PDF. Los datos propios de la v2 deben vivir en archivos separados (`web/src/data/portfolio-v2.ts` y `web/src/data/portfolio-v2-en.ts`).
3. **Imágenes nuevas solo en `web/public/images/`:**
   - Guardar fotos y capturas nuevas únicamente en `web/public/images/` en formato **WebP** o **AVIF** y peso optimizado.
   - **No duplicar** archivos en `imagenes/`, `assets/` ni `public/` (en la raíz ya existen ~167 MB históricos que Next.js no sirve).

---

## 3. Convención de commits por etapa (rama `v2-portfolio-storytelling`)

Avanzar en commits chicos, claros y verificables:

1. `docs(v2): document v1/v2 architecture, wireframe and case study templates`
2. `feat(v2): add storytelling data model and profile assets`
3. `feat(v2): implement 4-section portfolio layout`
4. `feat(v2): add structured case study views`
5. `polish(v2): responsive, dark mode, i18n and accessibility`

---

## 4. Checklist técnico antes de cada `push`

Ejecutar dentro de `web/`:

```bash
npm run lint    # Ejecuta tsc --noEmit
npm run build   # Verifica compilación de Next.js y rutas API
```

---

## 5. Sincronización con Git y Preview en Vercel

### Primer `push` de la rama
```bash
git push -u origin v2-portfolio-storytelling
```

### Siguientes actualizaciones
```bash
git push
```

### Cómo ver y compartir el Preview en Vercel
- Al hacer `push` de `v2-portfolio-storytelling`, Vercel construye automáticamente un **Preview Deployment** para el proyecto `alex-fioquetti-uxui` sin tocar `alex-fioquetti-uxui.vercel.app`.
- **Importante sobre `ssoProtection`:** el proyecto tiene activada la protección SSO para previews (`all_except_custom_domains`).
  - **Vos** podés abrir la Preview URL directamente estando logueado en Vercel.
  - Para **compartirla con otras personas** en el testeo de usuarios (paso 5 de v2), usá el botón **Share** en el dashboard de Vercel para generar un *Shareable Link* temporal que no les pida login.

---

## 6. Criterios de cierre del experimento

- **Si `v2` valida mejor con usuarios y reclutadores:** abrir un Pull Request de `v2-portfolio-storytelling` hacia `main` y hacer merge para promoverla a producción.
- **Si se prefiere mantener `v1`:** no hacer merge; `main` permanece intacta y `v2-portfolio-storytelling` queda archivada o se elimina.
