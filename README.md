# DoYourStuff

DoYourStuff es una **single-page app (SPA)** minimalista para registrar tareas diarias con cronómetros por tarea, agrupación, reordenamiento, historial permanente y exportación a PDF. Sin cuentas, sin backend, sin datos en la nube.

**[Ver en vivo → doyourstuff.com](https://doyourstuff.com)** · Licencia [MIT](LICENSE)

> *A minimalist, bilingual (ES/EN) daily task tracker with per-task timers, groups, history and PDF reports. Vanilla HTML, CSS and JavaScript: no accounts, no backend, all data stays in your browser.*

![Pantalla principal de DoYourStuff con tareas agrupadas y cronómetros](docs/screenshot.png)

---

## ¿Qué hace el sitio?

- Crear tareas del día y asignarlas a grupos.
- Iniciar, pausar, terminar y restaurar tareas.
- Reordenar tareas dentro de su grupo con botones ↑ ↓.
- Medir tiempo acumulado por tarea y total del día.
- Guardar cada día automáticamente en el historial al detectar un cambio de fecha.
- Ver en **Reportes**: resumen del día actual + historial de días anteriores agrupados por mes.
- Descargar reporte PDF de cualquier día (actual o histórico).
- Al iniciar un nuevo día: opción de limpiar tareas, pasarlas conservando tiempos, o pasarlas reseteando tiempos.
- Cambiar entre español e inglés.
- Cambiar entre tema claro y oscuro.

---

## Stack y estructura

Proyecto estático (sin backend):

- `index.html` — estructura de la app, SEO/meta tags, modales y puntos de montaje de UI.
- `styles.css` — diseño visual, layout responsivo, componentes y temas.
- `app.js` — toda la lógica de negocio e interfaz (estado, timers, grupos, i18n, persistencia, PDF, eventos).
- `images/` — íconos y miniatura para favicon/share.
- `_redirects` — reglas para servir la SPA correctamente (Cloudflare Pages / Netlify).
- `sitemap.xml` — sitemap bilingüe para SEO.

---

## Flujo funcional completo

### 1) Inicio de la app

Al cargar:

1. Lee tema guardado (`dys_theme`) y lo aplica.
2. Lee idioma desde `?lang=` (si viene) o desde `localStorage` (`dys_lang`).
3. Ejecuta migración desde cookie `dys_v3` (formato legacy) si existe.
4. Traduce textos UI y metadatos SEO dinámicos.
5. Revisa `localStorage` (`dys_today_v4`) para recuperar tareas del día.
6. Si detecta un nuevo día, guarda el día anterior en el historial y abre el modal de nuevo día.
7. Renderiza estadísticas, lista y reloj en vivo.

### 2) Gestión de tareas

Cada tarea maneja estos campos internos:

```
id          — timestamp único
title       — nombre de la tarea
status      — idle | running | paused | done
elapsed     — ms acumulados
startedAt   — timestamp cuando está corriendo
createdAt   — timestamp de creación
finishedAt  — timestamp cuando se terminó
group       — id del grupo asignado (o null)
```

Operaciones:

- **Agregar** — crea tarea en estado `idle`, se inserta al inicio de la lista.
- **Iniciar** — cambia a `running`, guarda `startedAt`.
- **Pausar** — suma tiempo transcurrido a `elapsed`, limpia `startedAt`, pasa a `paused`.
- **Terminar** — congela tiempo (si corría), pasa a `done`, guarda `finishedAt`. La tarea se mueve al fondo automáticamente.
- **Restaurar** — regresa de `done` a `paused`, limpia `finishedAt`.
- **Eliminar** — pide confirmación en modal antes de borrar.
- **Editar nombre** — edición inline con teclado (Enter / Esc).
- **Reordenar** — botones ↑ ↓ mueven la tarea dentro de su grupo (o entre las sin grupo). Las tareas terminadas no se pueden reordenar.

### 3) Grupos

Cada tarea puede pertenecer a un grupo o estar sin grupo.

- El botón de carpeta abre el modal de asignación de grupo.
- En el modal se pueden seleccionar grupos existentes, crear uno nuevo o quitar el grupo a la tarea.
- Los grupos se renderizan como secciones separadas con cabecera.
- El nombre del grupo se puede editar inline con el botón ✎ junto a la cabecera del grupo.
- Un grupo desaparece de la vista cuando ninguna tarea activa lo tiene asignado.

### 4) Estadísticas

Se recalculan en cada cambio:

- total de tareas,
- tareas en progreso,
- tareas terminadas,
- tiempo total acumulado.

No hay filtros de estado: la vista siempre muestra todas las tareas. Las terminadas se agrupan automáticamente al fondo.

### 5) Reportes e historial

El botón **Reportes** en la barra inferior abre la modal de reportes, que muestra:

1. **Hoy** — resumen de las tareas del día actual con sus tiempos.
2. **Historial** — días anteriores agrupados por mes (más reciente primero). Cada día tiene:
   - Fecha y métricas rápidas (número de tareas · tiempo total).
   - Botón **Ver reporte** — abre el desglose completo del día en un sub-modal.
   - Botón **⬇ PDF** — descarga el reporte PDF directamente.
3. Botón **Borrar historial** al fondo (con confirmación).

### 6) Nuevo día

Al detectar que la fecha cambió respecto a la sesión guardada:

1. El día anterior se guarda automáticamente en el historial.
2. Se muestra el modal de nuevo día con dos pasos:

**Paso 1:**
- *Limpiar y empezar nuevo día* — borra todas las tareas.
- *Pasar tareas al nuevo día* — avanza al paso 2.

**Paso 2:**
- *Conservar tiempos* — las tareas se traen con sus tiempos acumulados (las que estaban corriendo pasan a `paused`).
- *Empezar tiempos desde cero* — las tareas se traen pero con `elapsed = 0` y estado `idle`.

### 7) Persistencia

Todo se guarda en `localStorage` (sin backend):

| Clave           | Contenido                                                  |
|-----------------|-------------------------------------------------------------|
| `dys_today_v4`  | Estado del día actual: `{ date, tasks[], groups[] }`       |
| `dys_history_v4`| Array de días anteriores: `[{ date, tasks[], groups[], totalMs }]` |
| `dys_lang`      | Idioma activo (`es` / `en`)                                |
| `dys_theme`     | Tema activo (`light` / `dark`)                             |

Antes de cerrar la pestaña (`beforeunload`), si hay cronómetros activos se pausan y se persiste el estado.

### 8) Migración legacy

La versión anterior guardaba el estado en la cookie `dys_v3`. Al cargar, la app detecta esta cookie, mueve su contenido a `dys_today_v4` y la elimina. La función de migración (`migrateLegacyCookie`) se marcará para eliminar una vez que la base de usuarios haya migrado (~3 meses).

### 9) PDF

El PDF se genera en el cliente con `jsPDF` e incluye:

- cabecera con fecha,
- métricas globales (total tareas, completadas, en progreso, tiempo total),
- tabla de tareas con estado y tiempo,
- fila de total del día,
- pie con marca y fecha de generación.

Funciona tanto para el día actual como para cualquier día del historial.

---

## Internacionalización (i18n)

Centralizada en el objeto `LANGS` de `app.js` para `es` y `en`. Incluye:

- etiquetas UI y estados,
- mensajes vacíos y de error,
- textos de todos los modales,
- contenido completo de "Acerca de" y "Privacidad",
- etiquetas del PDF,
- título y descripción SEO dinámicos.

Al cambiar idioma se actualizan: `document.lang`, `document.title`, `meta description`, etiquetas OG/Twitter y `hreflang`.

---

## Tema claro / oscuro

- Alterna con el botón 🌙/☀️ del header.
- Persiste en `localStorage` (`dys_theme`).
- Se aplica mediante atributo `data-theme="dark"` en `<html>` y variables CSS.

---

## SEO y PWA / instalable

`index.html` incluye:

- meta tags SEO base,
- Open Graph y Twitter Card,
- canonical + `hreflang` ES/EN,
- íconos de app (`apple-touch-icon`, `favicon`),
- `mobile-web-app-capable` / `apple-mobile-web-app-capable`.

---

## Deploy y routing

`_redirects` configura el comportamiento SPA:

```
/sitemap.xml   /sitemap.xml   200
/images/*      /images/:splat 200
/*             /index.html    200
```

---

## Desarrollo local

```bash
python3 -m http.server 8080
```

Luego abrir `http://localhost:8080`.

> Abrir `index.html` con `file://` puede funcionar parcialmente, pero se recomienda servidor HTTP para comportamiento consistente (especialmente `localStorage`).

---

## Privacidad (resumen)

- No hay cuentas ni base de datos propia.
- No se envía ningún dato a servidores propios.
- Toda la información se mantiene en el navegador del usuario (`localStorage`).
- El usuario puede borrar su historial en cualquier momento desde la sección de Reportes.

---

## Licencia

Código publicado bajo la [licencia MIT](LICENSE) © Edgar M. ([@edmcdz](https://github.com/edmcdz)).

Puedes usarlo, modificarlo y redistribuirlo, incluso con fines comerciales, siempre que **conserves el aviso de copyright y la licencia** en las copias o partes sustanciales del código.

Si lo usas en un proyecto, se agradece también un crédito visible, por ejemplo:

> Basado en [DoYourStuff](https://github.com/edmcdz/doyourstuff-app) de Edgar M.
