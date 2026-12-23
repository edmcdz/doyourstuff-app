// ═══════════════════════════════════════════════
//  I18N
// ═══════════════════════════════════════════════
const LANGS = {
  es: {
    htmlLang: 'es',
    title: 'DoYourStuff — Organiza tu día, tarea a tarea',
    metaDesc: 'Rastreador de tareas diario con cronómetros integrados. Añade tareas, mide tu tiempo y termina el día con un reporte en PDF. Sin cuentas, sin complicaciones.',
    'lbl-new-task': '// nueva tarea',
    'lbl-add': 'Agregar',
    'task-placeholder': '¿Qué vas a hacer hoy?',
    'lbl-total': 'Total tareas',
    'lbl-running': 'En progreso',
    'lbl-done': 'Completadas',
    'lbl-time': 'Tiempo total',
    'lbl-today': 'hoy',
    'lbl-accumulated': '// tiempo acumulado hoy',
    'lbl-reports-btn': 'Reportes',
    'lbl-about-btn': 'Acerca de',
    'lbl-privacy-btn': 'Privacidad',
    'lbl-reports-title': 'Reportes',
    'lbl-reports-sub': 'Historial de días',
    'lbl-today-report': 'Hoy',
    'lbl-clear-history': 'Borrar historial',
    'lbl-reports-close': 'Cerrar',
    'lbl-clear-history-title': '¿Borrar historial?',
    'lbl-clear-history-sub': 'Se eliminarán todos los reportes guardados',
    'lbl-clear-history-yes': 'Sí, borrar todo',
    'lbl-clear-history-no': 'Cancelar',
    'lbl-day-report-download': 'Descargar PDF',
    'lbl-day-report-close': 'Cerrar',
    'lbl-confirm-title': '¿Eliminar tarea?',
    'lbl-confirm-sub': 'Esta acción no se puede deshacer',
    'lbl-confirm-yes': 'Sí, eliminar',
    'lbl-confirm-no': 'Cancelar',
    'lbl-newday-title': 'Nuevo día',
    'lbl-newday-body': 'Tienes tareas del día anterior. ¿Qué deseas hacer?',
    'lbl-newday-body2': '¿Deseas conservar los tiempos acumulados o empezar desde cero?',
    'lbl-fresh': 'Limpiar y empezar nuevo día',
    'lbl-carry': 'Pasar tareas al nuevo día',
    'lbl-keep-times': 'Conservar tiempos',
    'lbl-reset-times': 'Empezar tiempos desde cero',
    'lbl-about-title': 'Acerca de',
    'lbl-about-sub': 'DoYourStuff.com',
    'lbl-about-close': 'Cerrar',
    'lbl-privacy-title': 'Aviso de Privacidad',
    'lbl-privacy-sub': 'Última actualización: 23 de diciembre de 2026',
    'lbl-privacy-close': 'Cerrar',
    'lbl-group-title': 'Asignar grupo',
    'lbl-group-sub': 'Selecciona un grupo o crea uno nuevo',
    'lbl-group-placeholder': 'Nombre del grupo...',
    'lbl-group-create': 'Crear',
    'lbl-group-remove': 'Sin grupo',
    'lbl-group-cancel': 'Cancelar',
    'lbl-group-rename': 'Renombrar grupo',
    'lbl-no-group': 'Sin grupo',
    // Edit time
    'lbl-edit-time-title': 'Editar tiempo',
    'lbl-edit-time-sub': 'Ingresa el tiempo en formato HH:MM:SS',
    'lbl-edit-time-save': 'Guardar',
    'lbl-edit-time-cancel': 'Cancelar',
    'tooltip-edit-time': 'Editar tiempo registrado',
    // Clear day
    'lbl-edit-time-error': 'Formato inválido. Usa HH:MM:SS',
    'lbl-clear-day-btn': 'Borrar día',
    'lbl-clear-day-title': '¿Borrar todos los datos de hoy?',
    'lbl-clear-day-sub': 'Esta acción no se puede deshacer',
    'lbl-clear-day-yes': 'Sí, borrar todo',
    'lbl-clear-day-no': 'Cancelar',
    'lbl-clear-day-body': 'Si borras los datos de hoy, no quedará ningún registro en tu historial. No podrás recuperar las tareas ni los tiempos.\n\nSi prefieres no perder nada, cierra esto y regresa mañana — al abrir la app en un nuevo día podrás empezar desde cero o continuar con tus tareas actuales, y todo quedará guardado automáticamente.',
    statusLabel: { idle: 'ESPERANDO', running: 'EN PROGRESO', paused: 'PAUSADA', done: 'TERMINADA' },
    'empty-tasks': 'Sin tareas. Agrega una arriba.',
    'no-tasks': 'SIN TAREAS REGISTRADAS',
    'no-history': 'Sin días previos registrados.',
    'pdf-daily-label': 'REPORTE DIARIO',
    'pdf-task-detail': '// DETALLE DE TAREAS',
    'pdf-total-row': 'TIEMPO TOTAL DEL DÍA',
    'pdf-generated': 'Generado',
    'pdf-task-col': 'TAREA',
    'pdf-status-col': 'ESTADO',
    'pdf-time-col': 'TIEMPO',
    'pdf-stats': ['TOTAL TAREAS', 'COMPLETADAS', 'EN PROGRESO', 'TIEMPO TOTAL'],
    'pdf-no-tasks': 'SIN TAREAS REGISTRADAS',
    'title-base': 'DoYourStuff',
    'title-with-running': '▶ DoYourStuff',
    'title-with-paused': '⏸ DoYourStuff',
    'tooltip-group': 'Asignar a un grupo',
    'tooltip-up': 'Subir tarea',
    'tooltip-down': 'Bajar tarea',
    'tooltip-edit': 'Editar nombre',
    'tooltip-start': 'Iniciar cronómetro',
    'tooltip-pause': 'Pausar cronómetro',
    'tooltip-finish': 'Marcar como terminada',
    'tooltip-restore': 'Restaurar tarea',
    'tooltip-delete': 'Eliminar tarea',
    'tooltip-edit-save': 'Guardar (Enter)',
    'tooltip-edit-cancel': 'Cancelar (Esc)',
    'tooltip-theme': 'Modo oscuro',
    'tooltip-theme-dark': 'Modo claro',
    'tooltip-lang-es': 'Cambiar a Español',
    'tooltip-lang-en': 'Switch to English',
    'tooltip-reports': 'Ver reportes e historial',
    'tooltip-about': 'Acerca de DoYourStuff',
    'tooltip-privacy': 'Aviso de privacidad',
    'tooltip-add': 'Agregar tarea (Enter)',
    'tooltip-rename-group': 'Renombrar grupo',
    'tooltip-move-up': 'Mover grupo arriba',
    'tooltip-move-down': 'Mover grupo abajo',
    'beforeunload': 'Tienes un cronómetro activo. Si cierras se pausará el conteo. ¿Deseas salir?',
    'prev-day': 'Día anterior',
    'btn-view-report': 'Ver reporte',
    'btn-download-pdf': 'Descargar PDF',
    'report-total': 'Tiempo total',
    'report-tasks': 'tareas',
    aboutHtml: `
      <h3>¿Qué es DoYourStuff?</h3>
      <p>DoYourStuff es un rastreador de tareas minimalista con cronómetros integrados. Sin distracciones, sin cuentas, sin datos en la nube. Todo lo que registras se queda en tu dispositivo.</p>
      <h3>¿Cómo funciona?</h3>
      <p>Agrega una tarea y presiona {{play}} para iniciar el cronómetro, {{pause}} para pausarlo y {{check}} para marcarla como terminada. Al final del día —o cuando quieras— abre <strong>Reportes</strong> para ver el resumen, revisar días anteriores o descargar un PDF.</p>
      <h3>Grupos</h3>
      <p>Usa el ícono {{folder}} en cualquier tarea para asignarla a un grupo. Puedes crear grupos nuevos, elegir uno existente o quitarle el grupo a una tarea. Los grupos se muestran como secciones separadas en tu lista y puedes renombrarlos en cualquier momento tocando el ícono {{edit}} junto al nombre del grupo.</p>
      <h3>Ordenar tareas</h3>
      <p>Usa los botones {{up}} {{down}} para reordenar las tareas dentro de su grupo. Las tareas completadas se mueven automáticamente al fondo.</p>
      <h3>Reportes e historial</h3>
      <p>Cada día se guarda automáticamente en tu historial al detectar un cambio de fecha. En la sección de <strong>Reportes</strong> puedes ver el desglose de tiempo por tarea de cualquier día y descargar el reporte en PDF. El historial se conserva indefinidamente en tu navegador.</p>
      <h3>Nuevo día</h3>
      <p>Al abrir la app en un día nuevo verás un aviso. Puedes empezar con la lista limpia o pasar tus tareas al día nuevo —conservando o reseteando los tiempos acumulados.</p>
      <h3>Instalar como app</h3>
      <ul>
        <li><strong>iPhone / iPad (Safari):</strong> Botón compartir → "Añadir a pantalla de inicio".</li>
        <li><strong>Android (Chrome):</strong> Menú ⋮ → "Añadir a pantalla de inicio" o "Instalar app".</li>
        <li><strong>Escritorio (Chrome / Edge):</strong> Ícono ⊕ en la barra de dirección.</li>
      </ul>
      <p>Una vez instalada, la app abre en pantalla completa sin barra del navegador.</p>
      <h3>Privacidad</h3>
      <p>No recopilamos ningún dato personal. Todo se guarda localmente en tu navegador mediante <code>localStorage</code>. Consulta nuestro <a href="#" onclick="document.getElementById('aboutOverlay').classList.remove('open');document.getElementById('privacyOverlay').classList.add('open');return false;">Aviso de Privacidad</a> para más detalles.</p>
      <h3>Contacto</h3>
      <p>¿Tienes sugerencias, dudas o comentarios? Escríbenos a <a href="mailto:hola@doyourstuff.com">hola@doyourstuff.com</a> y te respondemos a la brevedad.</p>
    `,
    privacyHtml: `
      <h3>Responsable</h3>
      <p>DoYourStuff.com. Contacto: <a href="mailto:hola@doyourstuff.com">hola@doyourstuff.com</a></p>
      <h3>Datos que recopilamos</h3>
      <p><strong>Ninguno.</strong> DoYourStuff no recopila, almacena ni transmite ningún dato personal a servidores propios. No hay cuentas de usuario, solo se miden visitas de forma agregada con Cloudflare Web Analytics (ver abajo) y no se vende información a terceros.</p>
      <h3>Almacenamiento local</h3>
      <p>La aplicación utiliza <code>localStorage</code> del navegador para guardar tus datos exclusivamente en tu dispositivo:</p>
      <div class="cookie-row">
        <span class="cookie-tag">dys_today_v4</span>
        <span class="cookie-tag">dys_history_v4</span>
        <span class="cookie-tag">dys_default_group</span>
        <span class="cookie-tag">dys_lang</span>
        <span class="cookie-tag">dys_theme</span>
      </div>
      <ul>
        <li><strong>dys_today_v4:</strong> Tareas del día actual (título, estado, tiempo acumulado, grupos).</li>
        <li><strong>dys_history_v4:</strong> Historial de días anteriores. Se conserva indefinidamente hasta que el usuario lo borre desde Reportes.</li>
        <li><strong>dys_default_group:</strong> Identificador del grupo de tareas predeterminado.</li>
        <li><strong>dys_lang / dys_theme:</strong> Preferencias de idioma y tema visual.</li>
      </ul>
      <p>Ninguno de estos datos sale de tu dispositivo ni es accesible por terceros.</p>
      <h3>Cloudflare</h3>
      <p>Este sitio está distribuido a través de <strong>Cloudflare</strong> (CDN y seguridad). Cloudflare puede establecer sus propias cookies técnicas:</p>
      <div class="cookie-row">
        <span class="cookie-tag">__cf_bm</span>
        <span class="cookie-tag">cf_clearance</span>
        <span class="cookie-tag">_cfuvid</span>
      </div>
      <p>Estas cookies son gestionadas exclusivamente por Cloudflare con fines de seguridad y caché. DoYourStuff no tiene acceso a ellas. Ver <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">política de privacidad de Cloudflare</a>.</p>
      <p>También usamos <strong>Cloudflare Web Analytics</strong> para conocer las visitas y el rendimiento del sitio. No usa cookies ni <code>localStorage</code>, y no recibe tus tareas ni tu historial.</p>
      <h3>Recursos externos</h3>
      <p>Al abrir el sitio, tu navegador puede conectarse a estos servicios, que en ese caso reciben tu dirección IP y datos técnicos del navegador. Nunca reciben tus tareas ni tu historial:</p>
      <ul>
        <li><strong>Google Fonts</strong> (fonts.googleapis.com, fonts.gstatic.com): Tipografías del sitio. Normalmente Cloudflare las entrega desde nuestro propio dominio, pero el navegador puede conectarse a Google. Ver <a href="https://policies.google.com/privacy?hl=es" target="_blank" rel="noopener">política de privacidad de Google</a>.</li>
        <li><strong>cdnjs</strong> (cdnjs.cloudflare.com, operado por Cloudflare): Librería jsPDF para generar los reportes. El PDF se crea en tu dispositivo.</li>
      </ul>
      <h3>Cambios a este aviso</h3>
      <p>Cualquier actualización se reflejará en esta página con la fecha correspondiente.</p>
    `
  },
  en: {
    htmlLang: 'en',
    title: 'DoYourStuff — Track Your Day, One Task at a Time',
    metaDesc: 'Minimal daily task tracker with built-in timers. Add tasks, track how long each one takes, and wrap up your day with a clean PDF report. No account needed.',
    'lbl-new-task': '// new task',
    'lbl-add': 'Add',
    'task-placeholder': 'What are you working on today?',
    'lbl-total': 'Total tasks',
    'lbl-running': 'In progress',
    'lbl-done': 'Completed',
    'lbl-time': 'Total time',
    'lbl-today': 'today',
    'lbl-accumulated': '// time tracked today',
    'lbl-reports-btn': 'Reports',
    'lbl-about-btn': 'About',
    'lbl-privacy-btn': 'Privacy',
    'lbl-reports-title': 'Reports',
    'lbl-reports-sub': 'Daily history',
    'lbl-today-report': 'Today',
    'lbl-clear-history': 'Clear history',
    'lbl-reports-close': 'Close',
    'lbl-clear-history-title': 'Clear history?',
    'lbl-clear-history-sub': 'All saved reports will be deleted',
    'lbl-clear-history-yes': 'Yes, clear all',
    'lbl-clear-history-no': 'Cancel',
    'lbl-day-report-download': 'Download PDF',
    'lbl-day-report-close': 'Close',
    'lbl-confirm-title': 'Delete task?',
    'lbl-confirm-sub': 'This action cannot be undone',
    'lbl-confirm-yes': 'Yes, delete',
    'lbl-confirm-no': 'Cancel',
    'lbl-newday-title': 'New day',
    'lbl-newday-body': 'You have tasks from the previous day. What would you like to do?',
    'lbl-newday-body2': 'Do you want to keep the accumulated time or start the timers fresh?',
    'lbl-fresh': 'Clear and start new day',
    'lbl-carry': 'Carry tasks to new day',
    'lbl-keep-times': 'Keep accumulated time',
    'lbl-reset-times': 'Reset all timers to zero',
    'lbl-about-title': 'About',
    'lbl-about-sub': 'DoYourStuff.com',
    'lbl-about-close': 'Close',
    'lbl-privacy-title': 'Privacy Policy',
    'lbl-privacy-sub': 'Last updated: December 23, 2026',
    'lbl-privacy-close': 'Close',
    'lbl-group-title': 'Assign group',
    'lbl-group-sub': 'Select a group or create a new one',
    'lbl-group-placeholder': 'Group name...',
    'lbl-group-create': 'Create',
    'lbl-group-remove': 'No group',
    'lbl-group-cancel': 'Cancel',
    'lbl-group-rename': 'Rename group',
    'lbl-no-group': 'Ungrouped',
    // Edit time
    'lbl-edit-time-title': 'Edit time',
    'lbl-edit-time-sub': 'Enter time in HH:MM:SS format',
    'lbl-edit-time-save': 'Save',
    'lbl-edit-time-cancel': 'Cancel',
    'tooltip-edit-time': 'Edit recorded time',
    // Clear day
    'lbl-edit-time-error': 'Invalid format. Use HH:MM:SS',
    'lbl-clear-day-btn': 'Clear day',
    'lbl-clear-day-title': 'Clear all data for today?',
    'lbl-clear-day-sub': 'This action cannot be undone',
    'lbl-clear-day-yes': 'Yes, delete everything',
    'lbl-clear-day-no': 'Cancel',
    'lbl-clear-day-body': 'If you delete today\'s data, nothing will be saved to your report history. Your tasks and tracked times will be gone for good.\n\nIf you\'d rather keep your data, just close this — come back tomorrow and the app will ask what you want to do: start fresh or carry your tasks over. Everything gets saved automatically at the end of each day.',
    statusLabel: { idle: 'WAITING', running: 'IN PROGRESS', paused: 'PAUSED', done: 'DONE' },
    'empty-tasks': 'No tasks yet. Add one above.',
    'no-tasks': 'NO TASKS RECORDED',
    'no-history': 'No previous days recorded.',
    'pdf-daily-label': 'DAILY REPORT',
    'pdf-task-detail': '// TASK BREAKDOWN',
    'pdf-total-row': 'TOTAL TIME FOR THE DAY',
    'pdf-generated': 'Generated',
    'pdf-task-col': 'TASK',
    'pdf-status-col': 'STATUS',
    'pdf-time-col': 'TIME',
    'pdf-stats': ['TOTAL TASKS', 'COMPLETED', 'IN PROGRESS', 'TOTAL TIME'],
    'pdf-no-tasks': 'NO TASKS RECORDED',
    'title-base': 'DoYourStuff',
    'title-with-running': '▶ DoYourStuff',
    'title-with-paused': '⏸ DoYourStuff',
    'tooltip-group': 'Assign to a group',
    'tooltip-up': 'Move task up',
    'tooltip-down': 'Move task down',
    'tooltip-edit': 'Edit name',
    'tooltip-start': 'Start timer',
    'tooltip-pause': 'Pause timer',
    'tooltip-finish': 'Mark as done',
    'tooltip-restore': 'Restore task',
    'tooltip-delete': 'Delete task',
    'tooltip-edit-save': 'Save (Enter)',
    'tooltip-edit-cancel': 'Cancel (Esc)',
    'tooltip-theme': 'Dark mode',
    'tooltip-theme-dark': 'Light mode',
    'tooltip-lang-es': 'Cambiar a Español',
    'tooltip-lang-en': 'Switch to English',
    'tooltip-reports': 'View reports and history',
    'tooltip-about': 'About DoYourStuff',
    'tooltip-privacy': 'Privacy policy',
    'tooltip-add': 'Add task (Enter)',
    'tooltip-rename-group': 'Rename group',
    'tooltip-move-up': 'Move group up',
    'tooltip-move-down': 'Move group down',
    'beforeunload': 'You have an active timer. Closing will pause it. Leave anyway?',
    'prev-day': 'Previous day',
    'btn-view-report': 'View report',
    'btn-download-pdf': 'Download PDF',
    'report-total': 'Total time',
    'report-tasks': 'tasks',
    aboutHtml: `
      <h3>What is DoYourStuff?</h3>
      <p>DoYourStuff is a minimalist task tracker with built-in timers. No distractions, no accounts, no cloud data — everything you log stays on your device.</p>
      <h3>How it works</h3>
      <p>Add a task and press {{play}} to start the timer, {{pause}} to pause, and {{check}} to mark it done. Open <strong>Reports</strong> at any time to view your daily summary, browse past days, or download a PDF.</p>
      <h3>Groups</h3>
      <p>Use the {{folder}} icon on any task to assign it to a group. You can create new groups, pick an existing one, or remove a task from its group. Groups appear as labeled sections in your task list. Tap {{edit}} next to a group name to rename it at any time.</p>
      <h3>Reordering tasks</h3>
      <p>Use the {{up}} {{down}} buttons to move tasks up or down within their group. Completed tasks are automatically moved to the bottom.</p>
      <h3>Reports & history</h3>
      <p>Each day is automatically saved to your history when a new day is detected. In <strong>Reports</strong> you can view the time breakdown for any past day and download a PDF report. Your history is stored indefinitely in your browser.</p>
      <h3>New day</h3>
      <p>When you open the app on a new day, you'll see a prompt. You can start fresh or carry your tasks over — keeping or resetting accumulated times.</p>
      <h3>Install as an app</h3>
      <ul>
        <li><strong>iPhone / iPad (Safari):</strong> Share button → "Add to Home Screen".</li>
        <li><strong>Android (Chrome):</strong> Menu ⋮ → "Add to Home Screen" or "Install app".</li>
        <li><strong>Desktop (Chrome / Edge):</strong> Install icon (⊕) in the address bar.</li>
      </ul>
      <p>Once installed, the app opens full-screen without the browser bar, just like a native app.</p>
      <h3>Privacy</h3>
      <p>We collect no personal data. Everything is saved locally in your browser via <code>localStorage</code>. See our <a href="#" onclick="document.getElementById('aboutOverlay').classList.remove('open');document.getElementById('privacyOverlay').classList.add('open');return false;">Privacy Policy</a> for details.</p>
      <h3>Contact</h3>
      <p>Questions, suggestions, or feedback? Reach us at <a href="mailto:hello@doyourstuff.com">hello@doyourstuff.com</a> — we'd love to hear from you.</p>
    `,
    privacyHtml: `
      <h3>Data Controller</h3>
      <p>DoYourStuff.com. Contact: <a href="mailto:hello@doyourstuff.com">hello@doyourstuff.com</a></p>
      <h3>Data we collect</h3>
      <p><strong>None.</strong> DoYourStuff does not collect, store, or transmit any personal data to its own servers. There are no user accounts, visits are only measured in aggregate with Cloudflare Web Analytics (see below), and no data is sold to third parties.</p>
      <h3>Local storage</h3>
      <p>The application uses your browser's <code>localStorage</code> to store data exclusively on your device:</p>
      <div class="cookie-row">
        <span class="cookie-tag">dys_today_v4</span>
        <span class="cookie-tag">dys_history_v4</span>
        <span class="cookie-tag">dys_default_group</span>
        <span class="cookie-tag">dys_lang</span>
        <span class="cookie-tag">dys_theme</span>
      </div>
      <ul>
        <li><strong>dys_today_v4:</strong> Today's tasks (title, status, elapsed time, groups).</li>
        <li><strong>dys_history_v4:</strong> History of past days. Kept indefinitely until the user clears it from Reports.</li>
        <li><strong>dys_default_group:</strong> Identifier of the default task group.</li>
        <li><strong>dys_lang / dys_theme:</strong> Language and theme preferences.</li>
      </ul>
      <p>None of this data leaves your device or is accessible by third parties.</p>
      <h3>Cloudflare</h3>
      <p>This site is distributed through <strong>Cloudflare</strong> (CDN and security). Cloudflare may set its own technical cookies:</p>
      <div class="cookie-row">
        <span class="cookie-tag">__cf_bm</span>
        <span class="cookie-tag">cf_clearance</span>
        <span class="cookie-tag">_cfuvid</span>
      </div>
      <p>These cookies are managed exclusively by Cloudflare for security and caching purposes. DoYourStuff has no access to them. See <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">Cloudflare's Privacy Policy</a>.</p>
      <p>We also use <strong>Cloudflare Web Analytics</strong> to understand site visits and performance. It does not use cookies or <code>localStorage</code>, and it does not receive your tasks or history.</p>
      <h3>External resources</h3>
      <p>When you open the site, your browser may connect to these services, which in that case receive your IP address and technical browser data. They never receive your tasks or history:</p>
      <ul>
        <li><strong>Google Fonts</strong> (fonts.googleapis.com, fonts.gstatic.com): The site's typefaces. Cloudflare normally delivers them from our own domain, but your browser may connect to Google. See <a href="https://policies.google.com/privacy?hl=en" target="_blank" rel="noopener">Google's Privacy Policy</a>.</li>
        <li><strong>cdnjs</strong> (cdnjs.cloudflare.com, operated by Cloudflare): The jsPDF library used to generate reports. The PDF is created on your device.</li>
      </ul>
      <h3>Changes to this policy</h3>
      <p>Any updates will be reflected on this page with the corresponding date.</p>
    `
  }
};

// ═══════════════════════════════════════════════
//  ICONS (inline SVG, stroke-based)
// ═══════════════════════════════════════════════
const ICON_PATHS = {
  plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="M4.5 12.5l5 5L19.5 7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  alert: '<path d="M12 3L2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
  sunrise: '<path d="M17 18a5 5 0 0 0-10 0M12 2v7M4.2 10.2l1.4 1.4M1 18h2M21 18h2M18.4 11.6l1.4-1.4M23 22H1M8 6l4-4 4 4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13L22 12v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
function ic(name) {
  return `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;
}
function hydrateIcons(root) {
  (root || document).querySelectorAll('.ico[data-icon]').forEach(el => { if (!el.firstChild) el.innerHTML = ic(el.dataset.icon); });
}

let currentLang = localStorage.getItem('dys_lang') || 'en';
function t(k) { return LANGS[currentLang][k] ?? LANGS.es[k] ?? k; }
function tSt(s) { return LANGS[currentLang].statusLabel[s] || s; }
function setLang(lang) { currentLang = lang; localStorage.setItem('dys_lang', lang); applyLang(); render(); }

function applyLang() {
  const L = LANGS[currentLang];
  document.documentElement.lang = L.htmlLang;
  document.title = L.title;
  document.querySelector('meta[name="description"]').setAttribute('content', L.metaDesc);
  document.getElementById('langEs').classList.toggle('active', currentLang === 'es');
  document.getElementById('langEn').classList.toggle('active', currentLang === 'en');
  const ids = [
    'lbl-new-task', 'lbl-add', 'lbl-total', 'lbl-running', 'lbl-done', 'lbl-time', 'lbl-today',
    'lbl-accumulated', 'lbl-reports-btn', 'lbl-about-btn', 'lbl-privacy-btn',
    'lbl-reports-title', 'lbl-reports-sub', 'lbl-today-report', 'lbl-clear-history', 'lbl-reports-close',
    'lbl-clear-history-title', 'lbl-clear-history-sub', 'lbl-clear-history-yes', 'lbl-clear-history-no',
    'lbl-day-report-download', 'lbl-day-report-close',
    'lbl-confirm-title', 'lbl-confirm-sub', 'lbl-confirm-yes', 'lbl-confirm-no',
    'lbl-newday-title', 'lbl-fresh', 'lbl-carry', 'lbl-keep-times', 'lbl-reset-times',
    'lbl-about-title', 'lbl-about-sub', 'lbl-about-close',
    'lbl-privacy-title', 'lbl-privacy-sub', 'lbl-privacy-close',
    'lbl-group-title', 'lbl-group-sub', 'lbl-group-create', 'lbl-group-remove', 'lbl-group-cancel',
    'lbl-edit-time-title', 'lbl-edit-time-sub', 'lbl-edit-time-save', 'lbl-edit-time-cancel', 'lbl-edit-time-error',
    'lbl-clear-day-title', 'lbl-clear-day-sub', 'lbl-clear-day-yes', 'lbl-clear-day-no'
  ];
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = t(id); });
  const nb = document.getElementById('lbl-newday-body'); if (nb) nb.textContent = t('lbl-newday-body');
  const nb2 = document.getElementById('lbl-newday-body2'); if (nb2) nb2.textContent = t('lbl-newday-body2');
  const inp = document.getElementById('taskInput'); if (inp) inp.placeholder = t('task-placeholder');
  const gi = document.getElementById('groupNameInput'); if (gi) gi.placeholder = t('lbl-group-placeholder');
  // Clear day body (multiline)
  const cdb = document.getElementById('lbl-clear-day-body');
  if (cdb) cdb.innerHTML = t('lbl-clear-day-body').replace(/\n\n/g, '<br><br>');
  // Clear day button label
  const cdBtn = document.getElementById('reportTodayClearBtn');
  if (cdBtn) cdBtn.textContent = t('lbl-clear-day-btn');
  document.getElementById('headerDate').textContent = friendlyDate();
  document.getElementById('about-body').innerHTML = L.aboutHtml.replace(/\{\{(\w+)\}\}/g, (m, n) => `<span class="inline-ico">${ic(n)}</span>`);
  document.getElementById('privacy-body').innerHTML = L.privacyHtml;
  const tb = document.getElementById('themeToggleBtn');
  if (tb) tb.title = currentTheme === 'dark' ? t('tooltip-theme-dark') : t('tooltip-theme');
  document.getElementById('addBtn').title = t('tooltip-add');
  document.getElementById('reportsBtn').title = t('tooltip-reports');
  document.getElementById('aboutBtn').title = t('tooltip-about');
  document.getElementById('privacyBtn').title = t('tooltip-privacy');
  document.getElementById('langEs').title = t('tooltip-lang-es');
  document.getElementById('langEn').title = t('tooltip-lang-en');
  // Keep default group name in sync with current language
  const dg = groups.find(g => g.isDefault);
  if (dg) dg.name = t('lbl-no-group');
  updateTabTitle();
  const _sm = (a, v, c) => { const e = document.querySelector('meta[' + a + '="' + v + '"]'); if (e) e.setAttribute('content', c); };
  _sm('property', 'og:title', L.title); _sm('property', 'og:description', L.metaDesc);
  _sm('property', 'og:locale', currentLang === 'en' ? 'en_US' : 'es_MX');
  _sm('name', 'twitter:title', L.title); _sm('name', 'twitter:description', L.metaDesc);
}

// ── THEME ──
let currentTheme = localStorage.getItem('dys_theme') || 'light';
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  const btn = document.getElementById('themeToggleBtn');
  if (btn) { btn.innerHTML = ic(theme === 'dark' ? 'sun' : 'moon'); btn.title = theme === 'dark' ? t('tooltip-theme-dark') : t('tooltip-theme'); }
  localStorage.setItem('dys_theme', theme);
}
function toggleTheme() { applyTheme(currentTheme === 'dark' ? 'light' : 'dark'); }

// ── UTILS ──
const pad = n => String(n).padStart(2, '0');
function formatTime(ms) {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sc = s % 60;
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sc)}` : `${pad(m)}:${pad(sc)}`;
}
function formatTimeFull(ms) {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sc = s % 60;
  return `${pad(h)}:${pad(m)}:${pad(sc)}`;
}
function dateKey(d) { d = d || new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function monthKey(ds) { return ds ? ds.slice(0, 7) : ''; }
function friendlyDate(d) {
  const loc = currentLang === 'en' ? 'en-US' : 'es-MX';
  return (d || new Date()).toLocaleDateString(loc, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase();
}
function friendlyMonth(ym) {
  const [y, m] = ym.split('-');
  return new Date(+y, +m - 1, 1).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'es-MX', { month: 'long', year: 'numeric' }).toUpperCase();
}
function friendlyDateFromKey(dk) {
  const [y, m, d] = dk.split('-');
  return new Date(+y, +m - 1, +d).toLocaleDateString(currentLang === 'en' ? 'en-US' : 'es-MX', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }).toUpperCase();
}
function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

// Parse "HH:MM:SS" or "MM:SS" string into milliseconds
function parseTimeInput(str) {
  const parts = str.trim().split(':').map(p => parseInt(p, 10));
  if (parts.some(isNaN)) return null;
  if (parts.length === 3) {
    return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000;
  }
  if (parts.length === 2) {
    return (parts[0] * 60 + parts[1]) * 1000;
  }
  return null;
}

// ── STORAGE ──
const LS_TODAY = 'dys_today_v4';
const LS_HIST = 'dys_history_v4';
function saveToday(d) { try { localStorage.setItem(LS_TODAY, JSON.stringify(d)); } catch (e) { } }
function loadToday() { try { const v = localStorage.getItem(LS_TODAY); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
function saveHistory(a) { try { localStorage.setItem(LS_HIST, JSON.stringify(a)); } catch (e) { } }
function loadHistory() { try { const v = localStorage.getItem(LS_HIST); return v ? JSON.parse(v) : []; } catch (e) { return []; } }

// ── STATE ──
let tasks = [], groups = [], savedDate = dateKey(), pendingDeleteId = null, editingTaskId = null, groupingTaskId = null, editingGroupId = null, viewingDayKey = null;
let editingTimeTaskId = null; // NEW: for time editing

function getElapsed(tk) { return tk.status === 'running' && tk.startedAt ? tk.elapsed + (Date.now() - tk.startedAt) : tk.elapsed; }
function getTotalElapsed() { return tasks.reduce((s, tk) => s + getElapsed(tk), 0); }
function persistState() {
  const snap = tasks.map(tk => ({ ...tk, elapsed: getElapsed(tk), startedAt: tk.status === 'running' ? Date.now() : null }));
  saveToday({ date: savedDate, tasks: snap, groups });
}

// ── TASK OPS ──
const DEFAULT_GROUP_KEY = 'dys_default_group';
function getOrCreateDefaultGroup() {
  let dg = groups.find(g => g.isDefault);
  if (!dg) {
    const stored = localStorage.getItem(DEFAULT_GROUP_KEY);
    if (stored) dg = groups.find(g => g.id === +stored);
  }
  if (!dg) {
    dg = { id: Date.now(), name: t('lbl-no-group'), isDefault: true };
    groups.push(dg);
    localStorage.setItem(DEFAULT_GROUP_KEY, String(dg.id));
  }
  return dg;
}

function addTask(title) {
  const dg = getOrCreateDefaultGroup();
  tasks.unshift({ id: Date.now(), title, status: 'idle', elapsed: 0, startedAt: null, createdAt: Date.now(), finishedAt: null, group: dg.id });
  persistState(); render();
}
function startTask(id) { const tk = tasks.find(x => x.id === id); if (!tk || tk.status === 'running') return; tk.status = 'running'; tk.startedAt = Date.now(); persistState(); render(); }
function pauseTask(id) { const tk = tasks.find(x => x.id === id); if (!tk || tk.status !== 'running') return; tk.elapsed += Date.now() - tk.startedAt; tk.startedAt = null; tk.status = 'paused'; persistState(); render(); }
function finishTask(id) { const tk = tasks.find(x => x.id === id); if (!tk || tk.status === 'done') return; if (tk.status === 'running') { tk.elapsed += Date.now() - tk.startedAt; tk.startedAt = null; } tk.status = 'done'; tk.finishedAt = Date.now(); persistState(); render(); }
function restoreTask(id) { const tk = tasks.find(x => x.id === id); if (!tk || tk.status !== 'done') return; tk.status = 'paused'; tk.finishedAt = null; persistState(); render(); }
function pauseAllRunning() { tasks.forEach(tk => { if (tk.status === 'running') pauseTask(tk.id); }); }

function moveTask(id, dir) {
  const tk = tasks.find(x => x.id === id); if (!tk || tk.status === 'done') return;
  const bucket = tasks.filter(x => x.group === tk.group && x.status !== 'done');
  const idx = bucket.indexOf(tk); const ni = idx + dir;
  if (ni < 0 || ni >= bucket.length) return;
  const pa = tasks.indexOf(bucket[idx]), pb = tasks.indexOf(bucket[ni]);
  [tasks[pa], tasks[pb]] = [tasks[pb], tasks[pa]];
  persistState(); render();
}

function moveGroup(id, dir) {
  const usedGids = new Set(tasks.map(tk => tk.group).filter(Boolean));
  const visible = groups.filter(g => usedGids.has(g.id));
  const idx = visible.findIndex(g => g.id === id); const ni = idx + dir;
  if (idx < 0 || ni < 0 || ni >= visible.length) return;
  const pa = groups.indexOf(visible[idx]), pb = groups.indexOf(visible[ni]);
  [groups[pa], groups[pb]] = [groups[pb], groups[pa]];
  persistState(); render();
}

// ── EDIT TASK NAME ──
function startEditTask(id) { editingTaskId = id; render(); setTimeout(() => { const i = document.getElementById('edit-input-' + id); if (i) { i.focus(); i.select(); } }, 0); }
function saveEditTask(id) {
  const i = document.getElementById('edit-input-' + id); if (!i) return;
  const v = i.value.trim(); if (v) { const tk = tasks.find(x => x.id === id); if (tk) tk.title = v; persistState(); }
  editingTaskId = null; render();
}
function cancelEditTask() { editingTaskId = null; render(); }
function handleEditKeydown(e, id) { if (e.key === 'Enter') { e.preventDefault(); saveEditTask(id); } if (e.key === 'Escape') { e.preventDefault(); cancelEditTask(); } }

// ── EDIT TIME ── NEW
function openEditTimeModal(id) {
  const tk = tasks.find(x => x.id === id);
  if (!tk) return;
  editingTimeTaskId = id;
  // Pre-fill with current elapsed time
  const currentMs = getElapsed(tk);
  document.getElementById('editTimeInput').value = formatTimeFull(currentMs);
  document.getElementById('lbl-edit-time-error').style.display = 'none';
  openModal('editTimeOverlay');
  setTimeout(() => {
    const inp = document.getElementById('editTimeInput');
    if (inp) { inp.focus(); inp.select(); }
  }, 50);
}
function saveEditTime() {
  const inp = document.getElementById('editTimeInput');
  if (!inp) return;
  const ms = parseTimeInput(inp.value);
  if (ms === null || ms < 0) {
    document.getElementById('lbl-edit-time-error').style.display = 'block';
    inp.focus();
    return;
  }
  const tk = tasks.find(x => x.id === editingTimeTaskId);
  if (tk) {
    tk.elapsed = ms;
    if (tk.status === 'running') tk.startedAt = Date.now(); // reset running anchor
    persistState();
    render();
  }
  editingTimeTaskId = null;
  closeModal('editTimeOverlay');
}
function cancelEditTime() {
  editingTimeTaskId = null;
  closeModal('editTimeOverlay');
}
function handleEditTimeKeydown(e) {
  if (e.key === 'Enter') { e.preventDefault(); saveEditTime(); }
  if (e.key === 'Escape') { e.preventDefault(); cancelEditTime(); }
}

// ── DELETE ──
function requestDeleteTask(id) {
  const tk = tasks.find(x => x.id === id); if (!tk) return;
  pendingDeleteId = id;
  document.getElementById('confirmTaskName').textContent = '"' + tk.title + '"';
  openModal('confirmDeleteOverlay');
}
function confirmDeleteTask() {
  if (pendingDeleteId != null) { tasks = tasks.filter(x => x.id !== pendingDeleteId); pendingDeleteId = null; persistState(); render(); }
  closeModal('confirmDeleteOverlay');
}

// ── GROUPS ──
function getGroupName(gid) { if (!gid) return t('lbl-no-group'); const g = groups.find(x => x.id === gid); return g ? g.name : t('lbl-no-group'); }
function getAllGroups() { const used = new Set(tasks.map(tk => tk.group).filter(Boolean)); return groups.filter(g => used.has(g.id)); }

function openGroupModal(taskId) {
  groupingTaskId = taskId; renderGroupModal(); openModal('groupOverlay');
  setTimeout(() => { const i = document.getElementById('groupNameInput'); if (i) i.value = ''; }, 0);
}
function renderGroupModal() {
  const ex = getAllGroups(); const tk = tasks.find(x => x.id === groupingTaskId);
  document.getElementById('groupExistingList').innerHTML = ex.length
    ? ex.map(g => `<button class="group-pick-btn${tk && tk.group === g.id ? ' active' : ''}" onclick="assignGroup(${g.id})">${escHtml(g.name)}</button>`).join('')
    : `<div class="group-empty-hint">${t('lbl-group-sub')}</div>`;
}
function assignGroup(gid) { const tk = tasks.find(x => x.id === groupingTaskId); if (tk) { tk.group = gid; persistState(); render(); } closeModal('groupOverlay'); }
function createAndAssignGroup() {
  const i = document.getElementById('groupNameInput'); const name = i ? i.value.trim() : '';
  if (!name) return; const gid = Date.now(); groups.push({ id: gid, name }); assignGroup(gid);
}
function removeTaskGroup() { const tk = tasks.find(x => x.id === groupingTaskId); if (tk) { tk.group = null; persistState(); render(); } closeModal('groupOverlay'); }

function startRenameGroup(gid) { editingGroupId = gid; render(); setTimeout(() => { const i = document.getElementById('group-rename-input-' + gid); if (i) { i.focus(); i.select(); } }, 0); }
function saveRenameGroup(gid) {
  const i = document.getElementById('group-rename-input-' + gid); if (!i) return;
  const name = i.value.trim();
  if (name) {
    const g = groups.find(x => x.id === gid);
    if (g) {
      g.name = name;
      if (g.isDefault) {
        delete g.isDefault;
        localStorage.removeItem('dys_default_group');
      }
      persistState();
    }
  }
  editingGroupId = null; render();
}
function cancelRenameGroup() { editingGroupId = null; render(); }
function handleRenameKeydown(e, gid) { if (e.key === 'Enter') { e.preventDefault(); saveRenameGroup(gid); } if (e.key === 'Escape') { e.preventDefault(); cancelRenameGroup(); } }

// ── TAB TITLE ──
function updateTabTitle() {
  const r = tasks.some(tk => tk.status === 'running'), p = tasks.some(tk => tk.status === 'paused');
  document.title = r ? t('title-with-running') : p ? t('title-with-paused') : t('title-base');
}

// ── RENDER ──
function render() { updateStats(); renderList(); updateTabTitle(); }
function updateStats() {
  document.getElementById('statTotal').textContent = tasks.length;
  document.getElementById('statRunning').textContent = tasks.filter(tk => tk.status === 'running').length;
  document.getElementById('statDone').textContent = tasks.filter(tk => tk.status === 'done').length;
  document.body.classList.toggle('is-running', tasks.some(tk => tk.status === 'running'));
}

function renderGroupSection(gid, gName, isDefault, groupIdx, groupCount) {
  const isRenaming = editingGroupId === gid;
  const active = tasks.filter(tk => tk.group === gid && tk.status !== 'done');
  const done = tasks.filter(tk => tk.group === gid && tk.status === 'done')
    .sort((a, b) => (b.finishedAt || b.id) - (a.finishedAt || a.id));
  const all = [...active, ...done];
  if (!all.length) return '';

  const canMoveUp = groupIdx > 0, canMoveDown = groupIdx < groupCount - 1;
  const groupArrowsHtml = (groupCount > 1)
    ? `<div class="group-arrows"><button class="group-arrow-btn" onclick="moveGroup(${gid},-1)" ${canMoveUp ? '' : 'disabled'} title="${t('tooltip-move-up')}">${ic('up')}</button><button class="group-arrow-btn" onclick="moveGroup(${gid},1)" ${canMoveDown ? '' : 'disabled'} title="${t('tooltip-move-down')}">${ic('down')}</button></div>`
    : '';

  const headerHtml = isRenaming
    ? `<div class="group-header">${groupArrowsHtml}<input type="text" class="group-rename-input" id="group-rename-input-${gid}" value="${escHtml(gName)}" maxlength="40" onkeydown="handleRenameKeydown(event,${gid})" onclick="event.stopPropagation()"/><button class="group-rename-save" onclick="saveRenameGroup(${gid})" title="${t('tooltip-edit-save')}">${ic('check')}</button><button class="group-rename-cancel" onclick="cancelRenameGroup()" title="${t('tooltip-edit-cancel')}">${ic('x')}</button></div>`
    : `<div class="group-header${isDefault ? ' group-header--default' : ''}">${groupArrowsHtml}<span class="group-name">${escHtml(gName)}</span><span class="group-count">${all.length}</span><button class="group-rename-btn" onclick="startRenameGroup(${gid})" title="${t('tooltip-rename-group')}">${ic('edit')}</button></div>`;

  const tasksHtml = all.map((tk, i) => {
    const inActiveIdx = active.indexOf(tk);
    return renderTaskItem(tk, inActiveIdx, active.length);
  }).join('');

  return headerHtml + tasksHtml;
}

function renderList() {
  const list = document.getElementById('tasksList');
  if (!tasks.length) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">${ic('inbox')}</div><p>${t('empty-tasks')}</p></div>`;
    return;
  }

  const usedGids = new Set(tasks.map(tk => tk.group).filter(Boolean));
  const orderedGids = groups.filter(g => usedGids.has(g.id)).map(g => g.id);

  let html = '';

  for (let i = 0; i < orderedGids.length; i++) {
    const gid = orderedGids[i];
    const g = groups.find(x => x.id === gid); if (!g) continue;
    html += renderGroupSection(gid, g.name, !!g.isDefault, i, orderedGids.length);
  }

  // Truly ungrouped tasks (group===null)
  const ungrouped = tasks.filter(tk => !tk.group);
  if (ungrouped.length) {
    const uActive = ungrouped.filter(tk => tk.status !== 'done');
    const uDone = ungrouped.filter(tk => tk.status === 'done').sort((a, b) => (b.finishedAt || b.id) - (a.finishedAt || a.id));
    [...uActive, ...uDone].forEach((tk, i) => {
      const inActiveIdx = uActive.indexOf(tk);
      html += renderTaskItem(tk, inActiveIdx, uActive.length);
    });
  }

  list.innerHTML = html;
}

function renderTaskItem(task, idx, groupLen) {
  const elapsed = getElapsed(task), isDone = task.status === 'done', isRunning = task.status === 'running', isPaused = task.status === 'paused', isEditing = editingTaskId === task.id;
  const canUp = !isDone && idx > 0, canDown = !isDone && idx < groupLen - 1;

  // Show edit-time icon on done or paused tasks (not while name-editing)
  const canEditTime = (isDone || isPaused) && !isEditing;
  const timerHtml = task.status === 'idle'
    ? `<div class="task-timer">—</div>`
    : `<div class="task-timer-row">`
    + `<div class="task-timer${isRunning ? ' task-timer--running' : ''}">${formatTime(elapsed)}</div>`
    + (canEditTime ? `<button class="timer-edit-btn" onclick="openEditTimeModal(${task.id})" title="${t('tooltip-edit-time')}">${ic('edit')}</button>` : '')
    + `</div>`;

  const titleHtml = isEditing
    ? `<div class="task-edit-form"><input type="text" class="task-edit-input" id="edit-input-${task.id}" value="${escHtml(task.title)}" maxlength="80" onkeydown="handleEditKeydown(event,${task.id})" onclick="event.stopPropagation()"/><button class="task-edit-save" onclick="saveEditTask(${task.id})" title="${t('tooltip-edit-save')}">${ic('check')}</button><button class="task-edit-cancel" onclick="cancelEditTask()" title="${t('tooltip-edit-cancel')}">${ic('x')}</button></div>`
    : `<div class="task-title">${escHtml(task.title)}</div>`;

  let controls = '';
  if (isDone) {
    controls = `<button class="ctrl-btn edit" onclick="startEditTask(${task.id})" title="${t('tooltip-edit')}" ${isEditing ? 'disabled' : ''}>${ic('edit')}</button><button class="ctrl-btn restore" onclick="restoreTask(${task.id})" title="${t('tooltip-restore')}">${ic('undo')}</button><button class="ctrl-btn delete" onclick="requestDeleteTask(${task.id})" title="${t('tooltip-delete')}">${ic('trash')}</button>`;
  } else {
    controls = `<button class="ctrl-btn group-btn" onclick="openGroupModal(${task.id})" title="${t('tooltip-group')}" ${isEditing ? 'disabled' : ''}>${ic('folder')}</button><button class="ctrl-btn edit" onclick="startEditTask(${task.id})" title="${t('tooltip-edit')}" ${isEditing ? 'disabled' : ''}>${ic('edit')}</button>${isRunning ? `<button class="ctrl-btn pause" onclick="pauseTask(${task.id})" title="${t('tooltip-pause')}" ${isEditing ? 'disabled' : ''}>${ic('pause')}</button>` : `<button class="ctrl-btn start" onclick="startTask(${task.id})" title="${t('tooltip-start')}" ${isEditing ? 'disabled' : ''}>${ic('play')}</button>`}<button class="ctrl-btn finish" onclick="finishTask(${task.id})" title="${t('tooltip-finish')}" ${isEditing ? 'disabled' : ''}>${ic('check')}</button><button class="ctrl-btn delete" onclick="requestDeleteTask(${task.id})" title="${t('tooltip-delete')}">${ic('trash')}</button>`;
  }
  const arrowsHtml = (!isDone)
    ? `<div class="task-arrows"><button class="arrow-btn up" onclick="moveTask(${task.id},-1)" title="${t('tooltip-up')}" ${!canUp ? 'disabled' : ''}>${ic('up')}</button><button class="arrow-btn down" onclick="moveTask(${task.id},1)" title="${t('tooltip-down')}" ${!canDown ? 'disabled' : ''}>${ic('down')}</button></div>`
    : `<div class="task-arrows task-arrows--done"></div>`;

  return `<div class="task-item" data-status="${task.status}" data-id="${task.id}">${arrowsHtml}<div class="task-main">${titleHtml}<div class="task-meta"><div class="task-status-label"><span class="status-dot"></span>${tSt(task.status)}</div>${timerHtml}</div></div><div class="task-controls">${controls}</div></div>`;
}

// ── TICK ──
function tick() {
  const now = new Date();
  document.getElementById('headerClock').textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const total = getTotalElapsed();
  document.getElementById('statTime').textContent = formatTime(total);
  document.getElementById('endDayTotal').textContent = formatTimeFull(total);
  document.querySelectorAll('.task-item[data-status="running"]').forEach(el => {
    const tk = tasks.find(x => x.id === parseInt(el.dataset.id));
    if (tk) { const ti = el.querySelector('.task-timer'); if (ti) ti.textContent = formatTime(getElapsed(tk)); }
  });
  updateTabTitle();
}
setInterval(tick, 1000);
setInterval(() => { if (tasks.some(tk => tk.status === 'running')) persistState(); }, 10000);

// ── HISTORY ──
function saveDayToHistory(dateStr, taskSnap, groupSnap) {
  const hist = loadHistory();
  const ei = hist.findIndex(d => d.date === dateStr);
  const totalMs = taskSnap.reduce((s, tk) => s + (tk.elapsed || 0), 0);
  const entry = { date: dateStr, tasks: taskSnap, groups: groupSnap || [], totalMs };
  if (ei >= 0) hist[ei] = entry; else hist.push(entry);
  hist.sort((a, b) => b.date.localeCompare(a.date));
  saveHistory(hist);
}

// ── CLEAR TODAY ── NEW
function confirmClearToday() {
  // Wipe tasks without saving to history
  tasks = [];
  groups = [];
  saveToday({ date: savedDate, tasks: [], groups: [] });
  render();
  closeModal('confirmClearTodayOverlay');
  closeModal('reportsOverlay');
}

// ── PDF ──
function generatePDFForDay(dayTasks, dayDate, dayGroups) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210, M = 18; let y = 0;
  const C = { blue: [26, 95, 168], blueMid: [45, 125, 210], bluePale: [220, 235, 250], text: [26, 37, 53], muted: [107, 130, 160], white: [255, 255, 255], green: [26, 158, 92], border: [200, 212, 224], surface: [248, 251, 254] };
  const L = LANGS[currentLang];
  const dl = dayDate ? friendlyDateFromKey(dayDate) : friendlyDate();
  doc.setFillColor(...C.blue); doc.rect(0, 0, W, 24, 'F');
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(15); doc.text('DOYOURSTUFF', M, 14);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.text(L['pdf-daily-label'], W - M, 11, { align: 'right' });
  doc.setFontSize(7); doc.setTextColor(200, 220, 240); doc.text(dl, W - M, 18, { align: 'right' });
  doc.setFillColor(...C.blueMid); doc.rect(0, 24, W, 2, 'F'); y = 34;
  const total = dayTasks.reduce((s, tk) => s + (tk.elapsed || 0), 0);
  const sv = [String(dayTasks.length), String(dayTasks.filter(tk => tk.status === 'done').length), String(dayTasks.filter(tk => tk.status === 'running' || tk.status === 'paused').length), formatTimeFull(total)];
  const bw = (W - M * 2 - 9) / 4;
  sv.forEach((v, i) => { const x = M + i * (bw + 3); doc.setFillColor(...C.white); doc.setDrawColor(...C.border); doc.setLineWidth(0.3); doc.rect(x, y, bw, 22, 'FD'); doc.setFillColor(...C.bluePale); doc.rect(x, y, bw, 6, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.setTextColor(...C.blue); doc.text(v, x + bw / 2, y + 16, { align: 'center' }); doc.setFont('helvetica', 'normal'); doc.setFontSize(6); doc.setTextColor(...C.muted); doc.text(L['pdf-stats'][i], x + bw / 2, y + 20, { align: 'center' }); });
  y += 30;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(...C.muted); doc.text(L['pdf-task-detail'], M, y); y += 5;

  const pdfGroups = [];
  const usedGidsP = [...new Set(dayTasks.map(tk => tk.group).filter(Boolean))];
  const gRef = dayGroups || groups;
  const orderedGP = gRef.filter(g => usedGidsP.includes(g.id));
  for (const g of orderedGP) {
    const gt = dayTasks.filter(tk => tk.group === g.id);
    if (gt.length) pdfGroups.push({ name: g.name, tasks: gt });
  }
  const ungroupedP = dayTasks.filter(tk => !tk.group);
  if (ungroupedP.length) pdfGroups.push({ name: null, tasks: ungroupedP });
  if (!pdfGroups.length) pdfGroups.push({ name: null, tasks: dayTasks });

  let rowGlobal = 0;
  function drawPdfTaskRow(task) {
    if (y > 265) { doc.addPage(); y = 20; rowGlobal = 0; }
    const rh = 9;
    doc.setFillColor(...(rowGlobal % 2 === 0 ? C.white : C.surface)); doc.setDrawColor(...C.border); doc.setLineWidth(0.15); doc.rect(M, y, W - M * 2, rh, 'FD');
    const sc = { idle: C.muted, running: C.green, paused: C.blueMid, done: [180, 195, 210] }[task.status] || C.muted;
    doc.setFillColor(...sc); doc.rect(M, y, 3, rh, 'F');
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...C.text);
    doc.text(task.title.length > 58 ? task.title.slice(0, 55) + '...' : task.title, M + 7, y + rh / 2 + 1);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(6); doc.setTextColor(...sc); doc.text(L.statusLabel[task.status] || task.status, M + 115, y + rh / 2 + 1);
    doc.setFont('courier', 'normal'); doc.setFontSize(8); doc.setTextColor(...C.blue); doc.text(task.status === 'idle' ? '—' : formatTimeFull(task.elapsed || 0), W - M - 4, y + rh / 2 + 1, { align: 'right' });
    y += rh; rowGlobal++;
  }

  if (!dayTasks.length) {
    doc.setFillColor(...C.blue); doc.rect(M, y, W - M * 2, 8, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(255, 255, 255);
    doc.text(L['pdf-task-col'], M + 10, y + 5.5); doc.text(L['pdf-status-col'], M + 115, y + 5.5); doc.text(L['pdf-time-col'], W - M - 4, y + 5.5, { align: 'right' }); y += 8;
    doc.setFillColor(...C.surface); doc.rect(M, y, W - M * 2, 12, 'F'); doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...C.muted); doc.text(L['pdf-no-tasks'], M + (W - M * 2) / 2, y + 8, { align: 'center' }); y += 12;
  } else {
    for (const grp of pdfGroups) {
      if (grp.name) {
        if (y > 265) { doc.addPage(); y = 20; }
        doc.setFillColor(...C.bluePale); doc.setDrawColor(...C.border); doc.setLineWidth(0.15); doc.rect(M, y, W - M * 2, 7, 'FD');
        doc.setFillColor(...C.blueMid); doc.rect(M, y, 3, 7, 'F');
        doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(...C.blue);
        doc.text(grp.name.toUpperCase(), M + 7, y + 5); y += 7;
      } else {
        doc.setFillColor(...C.blue); doc.rect(M, y, W - M * 2, 8, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(7); doc.setTextColor(255, 255, 255);
        doc.text(L['pdf-task-col'], M + 10, y + 5.5); doc.text(L['pdf-status-col'], M + 115, y + 5.5); doc.text(L['pdf-time-col'], W - M - 4, y + 5.5, { align: 'right' }); y += 8;
      }
      if (grp.name) {
        doc.setFillColor(...C.blue); doc.rect(M, y, W - M * 2, 7, 'F'); doc.setFont('helvetica', 'bold'); doc.setFontSize(6); doc.setTextColor(255, 255, 255);
        doc.text(L['pdf-task-col'], M + 10, y + 4.5); doc.text(L['pdf-status-col'], M + 115, y + 4.5); doc.text(L['pdf-time-col'], W - M - 4, y + 4.5, { align: 'right' }); y += 7;
      }
      grp.tasks.forEach(task => drawPdfTaskRow(task));
      y += 2;
    }
  }
  y += 3; doc.setFillColor(...C.bluePale); doc.setDrawColor(...C.blueMid); doc.setLineWidth(0.5); doc.rect(M, y, W - M * 2, 11, 'FD');
  doc.setFont('helvetica', 'bold'); doc.setFontSize(8); doc.setTextColor(...C.blue); doc.text(L['pdf-total-row'], M + 7, y + 7.5);
  doc.setFont('courier', 'bold'); doc.setFontSize(11); doc.text(formatTimeFull(total), W - M - 4, y + 7.5, { align: 'right' });
  for (let p = 1; p <= doc.getNumberOfPages(); p++) { doc.setPage(p); doc.setFillColor(...C.blue); doc.rect(0, 287, W, 10, 'F'); doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'normal'); doc.setFontSize(6); doc.text('DOYOURSTUFF.COM', M, 293); doc.text(`${L['pdf-generated']}: ${dl}`, W - M, 293, { align: 'right' }); }
  doc.save(`dys-report-${dayDate || dateKey()}.pdf`);
}

// ── REPORTS MODAL ──
function openReports() {
  pauseAllRunning();
  document.getElementById('reportTodayDate').textContent = friendlyDate();
  document.getElementById('reportTodayTime').textContent = formatTimeFull(getTotalElapsed());
  const todaySnap = tasks.map(tk => ({ ...tk, elapsed: getElapsed(tk) }));
  document.getElementById('reportTodayTasks').innerHTML = renderReportTaskList(todaySnap);
  // Wire today PDF button
  const todayPdfBtn = document.getElementById('reportTodayPdfBtn');
  if (todayPdfBtn) { todayPdfBtn.onclick = () => generatePDFForDay(todaySnap, dateKey(), groups); }
  // Update clear-day button label (in case lang changed)
  const cdBtn = document.getElementById('reportTodayClearBtn');
  if (cdBtn) cdBtn.textContent = t('lbl-clear-day-btn');

  const hist = loadHistory();
  const histEl = document.getElementById('reportHistory');
  if (!hist.length) { histEl.innerHTML = `<div class="report-no-history">${t('no-history')}</div>`; }
  else {
    const byMonth = {};
    hist.forEach(d => { const mk = monthKey(d.date); if (!byMonth[mk]) byMonth[mk] = []; byMonth[mk].push(d); });
    let hhtml = '';
    Object.keys(byMonth).sort((a, b) => b.localeCompare(a)).forEach(mk => {
      hhtml += `<div class="report-month-divider">${friendlyMonth(mk)}</div>`;
      byMonth[mk].forEach(d => {
        hhtml += `<div class="report-day-row"><div class="report-day-info"><div class="report-day-date">${friendlyDateFromKey(d.date)}</div><div class="report-day-meta">${d.tasks.length} ${t('report-tasks')} &nbsp;·&nbsp; ${formatTimeFull(d.totalMs || 0)}</div></div><div class="report-day-actions"><button class="report-action-btn" onclick="openDayReport('${d.date}')">${ic('eye')}${t('btn-view-report')}</button><button class="report-action-btn primary" onclick="downloadHistoryPDF('${d.date}')">${ic('download')}PDF</button></div></div>`;
      });
    });
    histEl.innerHTML = hhtml;
  }
  openModal('reportsOverlay');
}

function renderReportTaskList(taskList) {
  if (!taskList.length) return `<div class="report-no-history">${t('no-tasks')}</div>`;
  return taskList.map(tk => `<div class="modal-summary-item"><div class="modal-task-name">${escHtml(tk.title)}</div><div class="modal-task-status" data-status="${tk.status}">${tSt(tk.status)}</div><div class="modal-task-time">${tk.status === 'idle' ? '—' : formatTimeFull(tk.elapsed || 0)}</div></div>`).join('');
}

function openDayReport(dateStr) {
  const hist = loadHistory(); const day = hist.find(d => d.date === dateStr); if (!day) return;
  viewingDayKey = dateStr;
  document.getElementById('dayReportTitle').textContent = friendlyDateFromKey(dateStr);
  document.getElementById('dayReportSubtitle').textContent = `${day.tasks.length} ${t('report-tasks')} · ${formatTimeFull(day.totalMs || 0)}`;
  document.getElementById('dayReportContent').innerHTML = renderReportTaskList(day.tasks);
  closeModal('reportsOverlay'); openModal('dayReportOverlay');
}
function downloadHistoryPDF(dateStr) { const hist = loadHistory(); const day = hist.find(d => d.date === dateStr); if (!day) return; generatePDFForDay(day.tasks, dateStr, day.groups || []); }

// ── MODAL HELPERS ──
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function backdropClose(oid) { document.getElementById(oid).addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(oid); }); }

// ── NEW DAY ──
function checkNewDay() {
  const stored = loadToday(); const today = dateKey();
  if (!stored || !stored.tasks || !stored.tasks.length) { savedDate = today; return; }
  if (stored.date === today) { tasks = stored.tasks.map(tk => ({ ...tk, startedAt: tk.status === 'running' ? Date.now() : null })); groups = stored.groups || []; savedDate = today; return; }
  savedDate = today;
  const prevSnap = stored.tasks.map(tk => ({ ...tk, startedAt: null }));
  saveDayToHistory(stored.date, prevSnap, stored.groups || []);
  window._prevTasks = stored.tasks; window._prevGroups = stored.groups || [];
  document.getElementById('newDaySubtitle').textContent = `${t('prev-day')}: ${stored.date}`;
  document.getElementById('newDayStep1').style.display = '';
  document.getElementById('newDayStep2').style.display = 'none';
  openModal('newDayOverlay');
}
function newDayFresh() { tasks = []; groups = []; saveToday({ date: savedDate, tasks: [], groups: [] }); render(); closeModal('newDayOverlay'); }
function newDayCarry() { document.getElementById('newDayStep1').style.display = 'none'; document.getElementById('newDayStep2').style.display = ''; }
function newDayKeepTimes() { tasks = (window._prevTasks || []).map(tk => ({ ...tk, status: tk.status === 'running' ? 'paused' : tk.status, startedAt: null })); groups = window._prevGroups || []; persistState(); render(); closeModal('newDayOverlay'); }
function newDayResetTimes() { tasks = (window._prevTasks || []).map(tk => ({ ...tk, status: (tk.status === 'done' || tk.status === 'running') ? 'idle' : tk.status, elapsed: 0, startedAt: null, finishedAt: null })); groups = window._prevGroups || []; persistState(); render(); closeModal('newDayOverlay'); }

// ── RECHECK DAY ON TAB FOCUS ──
function recheckDay() {
  const today = dateKey();
  if (today !== savedDate) {
    pauseAllRunning();
    persistState();
    const stored = loadToday();
    if (stored && stored.tasks && stored.tasks.length) {
      savedDate = today;
      const prevSnap = stored.tasks.map(tk => ({ ...tk, startedAt: null }));
      saveDayToHistory(stored.date, prevSnap, stored.groups || []);
      window._prevTasks = stored.tasks;
      window._prevGroups = stored.groups || [];
      document.getElementById('newDaySubtitle').textContent = `${t('prev-day')}: ${stored.date}`;
      document.getElementById('newDayStep1').style.display = '';
      document.getElementById('newDayStep2').style.display = 'none';
      openModal('newDayOverlay');
    } else {
      savedDate = today;
      saveToday({ date: today, tasks: [], groups: [] });
    }
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') recheckDay();
});
window.addEventListener('focus', recheckDay);

// ── BEFOREUNLOAD ──
window.addEventListener('beforeunload', e => {
  if (tasks.some(tk => tk.status === 'running')) {
    pauseAllRunning(); persistState();
    const msg = t('beforeunload'); e.preventDefault(); e.returnValue = msg; return msg;
  }
});

// ── EVENTS ──
document.getElementById('addBtn').addEventListener('click', () => { const i = document.getElementById('taskInput'), v = i.value.trim(); if (!v) return; addTask(v); i.value = ''; i.focus(); });
document.getElementById('taskInput').addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('addBtn').click(); });
document.getElementById('reportsBtn').addEventListener('click', openReports);
document.getElementById('aboutBtn').addEventListener('click', () => openModal('aboutOverlay'));
document.getElementById('privacyBtn').addEventListener('click', () => openModal('privacyOverlay'));
document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
document.getElementById('reportsCloseBtn').addEventListener('click', () => closeModal('reportsOverlay'));
document.getElementById('reportsClearHistoryBtn').addEventListener('click', () => openModal('confirmClearHistoryOverlay'));

// Clear today button
document.getElementById('reportTodayClearBtn').addEventListener('click', () => {
  // Populate body text (multiline with line breaks)
  const bodyEl = document.getElementById('lbl-clear-day-body');
  if (bodyEl) bodyEl.innerHTML = t('lbl-clear-day-body').replace(/\n\n/g, '<br><br>');
  closeModal('reportsOverlay');
  openModal('confirmClearTodayOverlay');
});
// Clear today confirm/cancel
document.getElementById('confirmClearTodayYes').addEventListener('click', confirmClearToday);
document.getElementById('confirmClearTodayNo').addEventListener('click', () => {
  closeModal('confirmClearTodayOverlay');
  openModal('reportsOverlay');
});
backdropClose('confirmClearTodayOverlay');

backdropClose('reportsOverlay');
document.getElementById('dayReportDownloadBtn').addEventListener('click', () => { if (viewingDayKey) downloadHistoryPDF(viewingDayKey); });
document.getElementById('dayReportCloseBtn').addEventListener('click', () => { closeModal('dayReportOverlay'); openModal('reportsOverlay'); });
backdropClose('dayReportOverlay');
document.getElementById('confirmClearHistoryYes').addEventListener('click', () => { saveHistory([]); closeModal('confirmClearHistoryOverlay'); openReports(); });
document.getElementById('confirmClearHistoryNo').addEventListener('click', () => closeModal('confirmClearHistoryOverlay'));
backdropClose('confirmClearHistoryOverlay');
document.getElementById('confirmDeleteYes').addEventListener('click', confirmDeleteTask);
document.getElementById('confirmDeleteNo').addEventListener('click', () => { pendingDeleteId = null; closeModal('confirmDeleteOverlay'); });
backdropClose('confirmDeleteOverlay');
document.getElementById('groupCreateBtn').addEventListener('click', createAndAssignGroup);
document.getElementById('groupNameInput').addEventListener('keydown', e => { if (e.key === 'Enter') createAndAssignGroup(); });
document.getElementById('groupRemoveBtn').addEventListener('click', removeTaskGroup);
document.getElementById('groupCancelBtn').addEventListener('click', () => closeModal('groupOverlay'));
backdropClose('groupOverlay');
document.getElementById('newDayFreshBtn').addEventListener('click', newDayFresh);
document.getElementById('newDayCarryBtn').addEventListener('click', newDayCarry);
document.getElementById('newDayKeepTimesBtn').addEventListener('click', newDayKeepTimes);
document.getElementById('newDayResetTimesBtn').addEventListener('click', newDayResetTimes);
document.getElementById('aboutCloseBtn').addEventListener('click', () => closeModal('aboutOverlay'));
document.getElementById('privacyCloseBtn').addEventListener('click', () => closeModal('privacyOverlay'));
backdropClose('aboutOverlay');
backdropClose('privacyOverlay');

// Edit time modal events
document.getElementById('editTimeSaveBtn').addEventListener('click', saveEditTime);
document.getElementById('editTimeCancelBtn').addEventListener('click', cancelEditTime);
document.getElementById('editTimeInput').addEventListener('keydown', handleEditTimeKeydown);
backdropClose('editTimeOverlay');

// ── MIGRATION: dys_v3 cookie → localStorage (dys_today_v4)
// TODO: remove this function once existing users have migrated (~3 months)
function migrateLegacyCookie() {
  const CK = 'dys_v3';
  const match = document.cookie.split('; ').find(r => r.startsWith(CK + '='));
  if (!match) return;
  try {
    const old = JSON.parse(decodeURIComponent(match.slice(CK.length + 1)));
    if (old && old.tasks && old.tasks.length && !loadToday()) {
      saveToday({ date: old.date || dateKey(), tasks: old.tasks, groups: [] });
    }
  } catch (e) { }
  document.cookie = `${CK}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

// ── INIT ──
(function () { const p = new URLSearchParams(window.location.search); const lp = p.get('lang'); if (lp === 'en' || lp === 'es') currentLang = lp; })();
hydrateIcons();
applyTheme(currentTheme);
applyLang();
migrateLegacyCookie();
checkNewDay();
render();
tick();
