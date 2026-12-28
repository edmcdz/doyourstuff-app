# DoYourStuff

[English](README.md) · **Español**

**Hazlo. Mídelo. Listo.** Rastreador de tareas diarias minimalista, con cronómetro en cada tarea, grupos, historial permanente y reportes en PDF. Sin cuentas, sin backend, sin datos en la nube. En desarrollo desde 2025.

**[Ver en vivo → doyourstuff.com](https://doyourstuff.com/?lang=es)** · [Licencia MIT](LICENSE)

![Pantalla principal de DoYourStuff con tareas agrupadas y sus cronómetros](docs/screenshot.es.png)

---

## Funciones

- Agrega las tareas del día y organízalas en grupos.
- Inicia, pausa, termina y restaura tareas.
- Mide el tiempo por tarea y de todo el día, y corrige a mano el tiempo de una tarea.
- Reordena los grupos y las tareas dentro de cada grupo.
- Guarda cada día en el historial automáticamente cuando cambia la fecha.
- Consulta el día actual y los anteriores, agrupados por mes, en **Reportes**.
- Consulta el tiempo por grupo de la semana, el mes o todo el historial, y expórtalo a CSV.
- Descarga un reporte en PDF de cualquier día.
- Guarda un respaldo de tus datos y restáuralo en otro dispositivo.
- Deshaz la eliminación de una tarea.
- Instálala como app y úsala sin conexión.
- Empieza el nuevo día desde cero, o pasa las tareas con o sin sus tiempos.
- Cambia entre español e inglés, y entre tema claro y oscuro.

---

## Tecnología

Una single-page app estática en HTML, CSS y JavaScript puros, sin framework ni proceso de compilación. [jsPDF](https://github.com/parallax/jsPDF) y la tipografía [Archivo](https://github.com/Omnibus-Type/Archivo) se sirven desde el propio sitio, así que nada se carga de terceros salvo Cloudflare Web Analytics.

| Archivo | Propósito |
|---|---|
| `index.html` | Estructura de la app, meta tags SEO y modales |
| `styles.css` | Diseño visual, layout responsivo y temas |
| `app.js` | Estado, cronómetros, grupos, i18n, almacenamiento, exportación a PDF y eventos |
| `images/` | Ícono de la app y miniatura para redes sociales |
| `fonts/`, `vendor/` | Archivo (OFL) y jsPDF (MIT) |
| `sw.js`, `manifest.webmanifest` | Uso sin conexión e instalación |
| `tests/` | Pruebas automáticas |
| `_redirects` | Reglas de rutas para la SPA (Cloudflare Pages) |
| `sitemap.xml` | Sitemap bilingüe |

---

## Desarrollo local

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080/?lang=es`. La app abre en el idioma (español o inglés) y tema del navegador; usa el selector ES/EN o el parámetro `lang` para cambiar el idioma.

Usa un servidor HTTP en lugar de abrir `index.html` directamente, para que `localStorage` se comporte de forma consistente.

### Pruebas

```bash
cd tests && npm install && npx playwright install chromium && npm test
```

---

## Cómo funciona

### Tareas

Cada tarea guarda estos campos:

```
id          timestamp único
title       nombre de la tarea
status      idle | running | paused | done
elapsed     milisegundos acumulados
carried     parte de elapsed que corresponde a días anteriores
startedAt   timestamp del inicio actual, o null
createdAt   timestamp de creación
finishedAt  timestamp de finalización, o null
group       id del grupo asignado, o null
```

Al iniciar una tarea se registra `startedAt`. Al pausarla o terminarla, el tiempo transcurrido se suma a `elapsed`. Las tareas terminadas pasan al final de su grupo y se pueden restaurar como pausadas.

### Grupos

Las tareas nuevas van a un grupo predeterminado. El botón de carpeta mueve la tarea a otro grupo, crea uno nuevo o la quita de su grupo. Los grupos se pueden renombrar ahí mismo y se ocultan cuando no tienen tareas.

### Nuevo día

Cuando cambia la fecha, el día anterior se guarda en el historial y la app ofrece:

1. **Empezar de cero**, borrando todas las tareas.
2. **Pasar las tareas**, conservando sus tiempos acumulados o reiniciándolos. Las terminadas no pasan, a menos que lo pidas.

Si un cronómetro sigue activo a medianoche, su tiempo se reparte entre los dos días y continúa. El tiempo conservado de días anteriores no se suma al total del nuevo día.

### Reportes

Reportes muestra el resumen de hoy y los días anteriores. Cada día se puede abrir en detalle o descargar como PDF, que se genera en el navegador. Las tareas de hoy se pueden borrar sin guardarlas en el historial, y también se puede borrar todo el historial.

### Almacenamiento

Todo se guarda en el `localStorage` del navegador:

| Clave | Contenido |
|---|---|
| `dys_today_v4` | Día actual: `{ date, tasks[], groups[], pendingDay? }` |
| `dys_history_v4` | Días anteriores: `[{ date, tasks[], groups[], totalMs }]` |
| `dys_last_seen` | Última hora en que la app estuvo abierta con un cronómetro activo |
| `dys_default_group` | Id del grupo predeterminado |
| `dys_lang` | Idioma (`es` / `en`) |
| `dys_theme` | Tema (`light` / `dark`) |

Si hay un cronómetro activo al cerrar la app, al volver pregunta si ese tiempo cuenta. Las pestañas abiertas se mantienen sincronizadas.

Los respaldos son archivos JSON. Restaurar uno agrega los días y tareas que falten y nunca reemplaza los existentes.

### Internacionalización

Todos los textos de la interfaz están en el objeto `LANGS` de `app.js`, incluidos los modales, las etiquetas del PDF y el título y la descripción SEO.

### Diseño

El logo es un reloj cuyas manecillas forman un ✓. El amarillo (`#FFD000`) es el color de la marca y, dentro de la app, significa una sola cosa: esto está corriendo ahora.

---

## Privacidad

Tus tareas y tu historial nunca salen de tu navegador. No hay cuentas ni base de datos, y puedes borrar tu historial en cualquier momento desde Reportes.

---

## Contribuir

Las dudas, errores e ideas van en [Issues](https://github.com/edmcdz/doyourstuff-app/issues). Los forks y pull requests son bienvenidos.

---

## Licencia

Publicado bajo la [licencia MIT](LICENSE) © Edgar M. ([@edmcdz](https://github.com/edmcdz)).

Puedes usar, modificar y redistribuir este código, incluso con fines comerciales, siempre que **conserves el aviso de copyright y la licencia** en todas las copias o partes sustanciales.

Si lo usas en un proyecto, también se agradece un crédito visible:

> Basado en [DoYourStuff](https://github.com/edmcdz/doyourstuff-app) de Edgar M.
