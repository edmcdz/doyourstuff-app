// ═══════════════════════════════════════════════
//  I18N
// ═══════════════════════════════════════════════
const LANGS = {
  es: {
    htmlLang: 'es',
    title: 'DoYourStuff — Organiza tu día, tarea a tarea',
    metaDesc: 'Rastreador de tareas diario con cronómetros integrados. Añade tareas, mide tu tiempo y termina el día con un reporte en PDF. Sin cuentas, sin complicaciones.',
    'lbl-new-task': 'Nueva tarea',
    'lbl-add': 'Agregar',
    'task-placeholder': '¿Qué vas a hacer hoy?',
    'lbl-total': 'tareas',
    'lbl-running': 'en progreso',
    'lbl-done': 'terminadas',
    'lbl-accumulated': 'Tiempo registrado hoy',
    'lbl-reports-btn': 'Reportes',
    'lbl-about-btn': 'Acerca de',
    'lbl-privacy-btn': 'Privacidad',
    'lbl-reports-title': 'Reportes',
    'lbl-reports-sub': 'Tu día, tu semana, tu historial',
    'lbl-today-report': 'Hoy',
    'lbl-clear-history': 'Borrar historial',
    'lbl-reports-close': 'Cerrar',
    'lbl-clear-history-title': '¿Borrar historial?',
    'lbl-clear-history-sub': 'Se eliminarán todos los reportes guardados',
    'lbl-clear-history-yes': 'Sí, borrar todo',
    'lbl-clear-history-no': 'Cancelar',
    'lbl-day-report-download': 'Descargar PDF',
    'lbl-day-report-close': 'Cerrar',
    'lbl-newday-title': 'Nuevo día. ¿Qué sigue?',
    'lbl-newday-body': 'El día anterior ya está guardado en tu historial. ¿Qué hacemos con sus tareas?',
    'lbl-newday-body2': '¿Conservas el tiempo acumulado o empiezas desde cero? El tiempo de días anteriores no se suma al total de hoy.',
    'lbl-fresh': 'Limpiar y empezar nuevo día',
    'lbl-carry': 'Pasar tareas al nuevo día',
    'lbl-keep-times': 'Conservar tiempos',
    'lbl-reset-times': 'Empezar tiempos desde cero',
    'lbl-about-title': 'Acerca de',
    'lbl-about-sub': 'DoYourStuff.com',
    'lbl-about-close': 'Cerrar',
    'lbl-privacy-title': 'Aviso de Privacidad',
    'lbl-privacy-sub': 'Última actualización: 28 de diciembre de 2026',
    'lbl-privacy-close': 'Cerrar',
    'lbl-group-title': 'Asignar grupo',
    'lbl-group-sub': 'Selecciona un grupo o crea uno nuevo',
    'lbl-group-placeholder': 'Nombre del grupo...',
    'lbl-group-create': 'Crear',
    'lbl-group-remove': 'Sin grupo',
    'lbl-group-cancel': 'Cancelar',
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
    statusLabel: { idle: 'Por empezar', running: 'En progreso', paused: 'En pausa', done: 'Terminada' },
    'empty-tasks': 'Escribe la primera tarea del día, dale play y ponte a ello. El reloj corre por tu cuenta.',
    'no-tasks': 'Sin tareas registradas',
    'no-history': 'Sin días previos registrados.',
    'pdf-daily-label': 'Reporte diario',
    'pdf-total-row': 'Tiempo total del día',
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
    'prev-day': 'Día anterior',
    'btn-view-report': 'Ver reporte',
    'lbl-tagline': 'Hazlo. Mídelo. Listo.',
    'empty-title': '¿Por dónde empiezas?',
    'carried': '{time} de días anteriores',
    'undo': 'Deshacer',
    'toast-deleted': 'Tarea eliminada',
    'toast-storage-error': 'No se pudo guardar: el almacenamiento del navegador está lleno o bloqueado. Guarda un respaldo desde Reportes.',
    'toast-pdf-error': 'No se pudo crear el PDF. Revisa tu conexión e inténtalo de nuevo.',
    'toast-import-bad': 'Ese archivo no es un respaldo de DoYourStuff.',
    'toast-imported': 'Respaldo restaurado. Días agregados: {days}. Tareas de hoy: {tasks}.',
    'lbl-resume-title': '¿Seguías en eso?',
    'resume-body': 'El cronómetro quedó corriendo y la app estuvo cerrada {time}. ¿Contamos ese tiempo?',
    'resume-add': 'Sí, sumar {time}',
    'lbl-resume-stop': 'No, detenerlo cuando salí',
    'lbl-newday-live': 'El cronómetro activo sigue corriendo en el nuevo día.',
    'lbl-include-done': 'Traer también las terminadas, como pendientes',
    'lbl-summary-title': 'Tiempo por grupo',
    'lbl-period-week': 'Semana',
    'lbl-period-month': 'Mes',
    'lbl-period-all': 'Todo',
    'all-time': 'Todo el historial',
    'summary-empty': 'Sin tiempo registrado en este periodo.',
    'day': 'día',
    'days': 'días',
    'lbl-csv': 'Exportar CSV',
    'lbl-history-title': 'Días anteriores',
    'lbl-backup-title': 'Respaldo',
    'lbl-backup-sub': 'Tus datos solo viven en este navegador. Guarda una copia para no perderlos o pasarlos a otro dispositivo.',
    'lbl-backup-export': 'Guardar respaldo',
    'lbl-backup-import': 'Restaurar respaldo',
    'tooltip-prev': 'Periodo anterior',
    'tooltip-next': 'Periodo siguiente',
    'pdf-open': 'pendientes',
    'csv-head': ['Fecha', 'Grupo', 'Tarea', 'Estado', 'Tiempo', 'Segundos'],
    aboutHtml: `
      <h3>¿Qué es DoYourStuff?</h3>
      <p>DoYourStuff es un rastreador de tareas minimalista con cronómetros integrados. Sin distracciones, sin cuentas, sin datos en la nube. Todo lo que registras se queda en tu dispositivo.</p>
      <h3>¿Cómo funciona?</h3>
      <p>Agrega una tarea y presiona {{play}} para iniciar el cronómetro, {{pause}} para pausarlo y {{check}} para marcarla como terminada. Al final del día —o cuando quieras— abre <strong>Reportes</strong> para ver el resumen, revisar días anteriores o descargar un PDF.</p>
      <p>Si cierras la app con un cronómetro activo, al volver te preguntará si ese tiempo cuenta. Si pasa la medianoche, el tiempo se reparte entre los dos días.</p>
      <h3>Grupos</h3>
      <p>Usa el ícono {{folder}} en cualquier tarea para asignarla a un grupo. Puedes crear grupos nuevos, elegir uno existente o quitarle el grupo a una tarea. Los grupos se muestran como secciones separadas en tu lista y puedes renombrarlos en cualquier momento tocando el ícono {{edit}} junto al nombre del grupo.</p>
      <h3>Ordenar tareas</h3>
      <p>Usa los botones {{up}} {{down}} para reordenar las tareas dentro de su grupo. Las tareas completadas se mueven automáticamente al fondo.</p>
      <h3>Reportes e historial</h3>
      <p>Cada día se guarda automáticamente en tu historial al detectar un cambio de fecha. En la sección de <strong>Reportes</strong> puedes ver el desglose de tiempo por tarea de cualquier día y descargar el reporte en PDF. También puedes ver tu tiempo por grupo de la semana, el mes o todo el historial, y exportarlo a CSV.</p>
      <h3>Respaldo</h3>
      <p>El historial solo existe en tu navegador: si borras sus datos, se pierde. En <strong>Reportes</strong> puedes guardar un respaldo y restaurarlo en este u otro dispositivo. Restaurar agrega lo que falte y no reemplaza nada.</p>
      <h3>Nuevo día</h3>
      <p>Al abrir la app en un día nuevo verás un aviso. Puedes empezar con la lista limpia o pasar tus tareas al día nuevo —conservando o reseteando los tiempos acumulados.</p>
      <h3>Instalar como app</h3>
      <ul>
        <li><strong>iPhone / iPad (Safari):</strong> Botón compartir → "Añadir a pantalla de inicio".</li>
        <li><strong>Android (Chrome):</strong> Menú ⋮ → "Añadir a pantalla de inicio" o "Instalar app".</li>
        <li><strong>Escritorio (Chrome / Edge):</strong> Ícono ⊕ en la barra de dirección.</li>
      </ul>
      <p>Una vez instalada, la app abre en pantalla completa sin barra del navegador y funciona sin conexión.</p>
      <h3>Privacidad</h3>
      <p>No recopilamos ningún dato personal. Todo se guarda localmente en tu navegador mediante <code>localStorage</code>. Consulta nuestro <a href="#" onclick="closeModal('aboutOverlay');openModal('privacyOverlay');return false;">Aviso de Privacidad</a> para más detalles.</p>
      <h3>Contacto y código</h3>
      <p>DoYourStuff es de código abierto. Para dudas, sugerencias o errores, abre un issue en <a href="https://github.com/edmcdz/doyourstuff-app/issues" target="_blank" rel="noopener">GitHub</a>. También puedes hacer un fork o proponer cambios: <a href="https://github.com/edmcdz/doyourstuff-app" target="_blank" rel="noopener">github.com/edmcdz/doyourstuff-app</a>.</p>
    `,
    privacyHtml: `
      <h3>Responsable</h3>
      <p>DoYourStuff.com. Contacto: <a href="https://github.com/edmcdz/doyourstuff-app" target="_blank" rel="noopener">github.com/edmcdz/doyourstuff-app</a></p>
      <h3>Datos que recopilamos</h3>
      <p><strong>Ninguno.</strong> DoYourStuff no recopila, almacena ni transmite ningún dato personal a servidores propios. No hay cuentas de usuario, solo se miden visitas de forma agregada con Cloudflare Web Analytics (ver abajo) y no se vende información a terceros.</p>
      <h3>Almacenamiento local</h3>
      <p>La aplicación utiliza <code>localStorage</code> del navegador para guardar tus datos exclusivamente en tu dispositivo:</p>
      <div class="cookie-row">
        <span class="cookie-tag">dys_today_v4</span>
        <span class="cookie-tag">dys_history_v4</span>
        <span class="cookie-tag">dys_last_seen</span>
        <span class="cookie-tag">dys_default_group</span>
        <span class="cookie-tag">dys_lang</span>
        <span class="cookie-tag">dys_theme</span>
      </div>
      <ul>
        <li><strong>dys_today_v4:</strong> Tareas del día actual (título, estado, tiempo acumulado, grupos).</li>
        <li><strong>dys_history_v4:</strong> Historial de días anteriores. Se conserva indefinidamente hasta que el usuario lo borre desde Reportes.</li>
        <li><strong>dys_last_seen:</strong> Última hora en que la app estuvo abierta con un cronómetro activo.</li>
        <li><strong>dys_default_group:</strong> Identificador del grupo de tareas predeterminado.</li>
        <li><strong>dys_lang / dys_theme:</strong> Preferencias de idioma y tema visual.</li>
      </ul>
      <p>Si alguno de estos registros se daña, se guarda una copia con el sufijo <code>_corrupt</code>. El navegador también guarda una copia de los archivos de la app para que funcione sin conexión.</p>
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
      <p>Las tipografías y la librería que genera los PDF se sirven desde nuestro propio dominio. El PDF, el CSV y los respaldos se crean en tu dispositivo.</p>
      <h3>Cambios a este aviso</h3>
      <p>Cualquier actualización se reflejará en esta página con la fecha correspondiente.</p>
    `
  },
  en: {
    htmlLang: 'en',
    title: 'DoYourStuff — Track Your Day, One Task at a Time',
    metaDesc: 'Minimal daily task tracker with built-in timers. Add tasks, track how long each one takes, and wrap up your day with a clean PDF report. No account needed.',
    'lbl-new-task': 'New task',
    'lbl-add': 'Add',
    'task-placeholder': 'What are you working on today?',
    'lbl-total': 'tasks',
    'lbl-running': 'in progress',
    'lbl-done': 'done',
    'lbl-accumulated': 'Time tracked today',
    'lbl-reports-btn': 'Reports',
    'lbl-about-btn': 'About',
    'lbl-privacy-btn': 'Privacy',
    'lbl-reports-title': 'Reports',
    'lbl-reports-sub': 'Your day, your week, your history',
    'lbl-today-report': 'Today',
    'lbl-clear-history': 'Clear history',
    'lbl-reports-close': 'Close',
    'lbl-clear-history-title': 'Clear history?',
    'lbl-clear-history-sub': 'All saved reports will be deleted',
    'lbl-clear-history-yes': 'Yes, clear all',
    'lbl-clear-history-no': 'Cancel',
    'lbl-day-report-download': 'Download PDF',
    'lbl-day-report-close': 'Close',
    'lbl-newday-title': 'New day. What’s next?',
    'lbl-newday-body': 'Yesterday is saved in your history. What should we do with its tasks?',
    'lbl-newday-body2': 'Keep the time on each task or start from zero? Time from earlier days never counts toward today’s total.',
    'lbl-fresh': 'Clear and start new day',
    'lbl-carry': 'Carry tasks to new day',
    'lbl-keep-times': 'Keep accumulated time',
    'lbl-reset-times': 'Reset all timers to zero',
    'lbl-about-title': 'About',
    'lbl-about-sub': 'DoYourStuff.com',
    'lbl-about-close': 'Close',
    'lbl-privacy-title': 'Privacy Policy',
    'lbl-privacy-sub': 'Last updated: December 28, 2026',
    'lbl-privacy-close': 'Close',
    'lbl-group-title': 'Assign group',
    'lbl-group-sub': 'Select a group or create a new one',
    'lbl-group-placeholder': 'Group name...',
    'lbl-group-create': 'Create',
    'lbl-group-remove': 'No group',
    'lbl-group-cancel': 'Cancel',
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
    statusLabel: { idle: 'Not started', running: 'In progress', paused: 'Paused', done: 'Done' },
    'empty-tasks': 'Write down the first task of the day, press play and get going. We’ll watch the clock.',
    'no-tasks': 'No tasks recorded',
    'no-history': 'No previous days recorded.',
    'pdf-daily-label': 'Daily report',
    'pdf-total-row': 'Total time for the day',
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
    'prev-day': 'Previous day',
    'btn-view-report': 'View report',
    'lbl-tagline': 'Do it. Time it. Done.',
    'empty-title': 'What’s first?',
    'carried': '{time} from earlier days',
    'undo': 'Undo',
    'toast-deleted': 'Task deleted',
    'toast-storage-error': 'Couldn’t save: browser storage is full or blocked. Save a backup from Reports.',
    'toast-pdf-error': 'Couldn’t create the PDF. Check your connection and try again.',
    'toast-import-bad': 'That file isn’t a DoYourStuff backup.',
    'toast-imported': 'Backup restored. Days added: {days}. Tasks for today: {tasks}.',
    'lbl-resume-title': 'Were you still on it?',
    'resume-body': 'The timer was left running and the app was closed for {time}. Should that time count?',
    'resume-add': 'Yes, add {time}',
    'lbl-resume-stop': 'No, stop it when I left',
    'lbl-newday-live': 'Your running timer carries on into the new day.',
    'lbl-include-done': 'Also bring completed tasks back as pending',
    'lbl-summary-title': 'Time by group',
    'lbl-period-week': 'Week',
    'lbl-period-month': 'Month',
    'lbl-period-all': 'All',
    'all-time': 'All time',
    'summary-empty': 'No time tracked in this period.',
    'day': 'day',
    'days': 'days',
    'lbl-csv': 'Export CSV',
    'lbl-history-title': 'Previous days',
    'lbl-backup-title': 'Backup',
    'lbl-backup-sub': 'Your data only lives in this browser. Save a copy to keep it safe or move it to another device.',
    'lbl-backup-export': 'Save backup',
    'lbl-backup-import': 'Restore backup',
    'tooltip-prev': 'Previous period',
    'tooltip-next': 'Next period',
    'pdf-open': 'open',
    'csv-head': ['Date', 'Group', 'Task', 'Status', 'Time', 'Seconds'],
    aboutHtml: `
      <h3>What is DoYourStuff?</h3>
      <p>DoYourStuff is a minimalist task tracker with built-in timers. No distractions, no accounts, no cloud data — everything you log stays on your device.</p>
      <h3>How it works</h3>
      <p>Add a task and press {{play}} to start the timer, {{pause}} to pause, and {{check}} to mark it done. Open <strong>Reports</strong> at any time to view your daily summary, browse past days, or download a PDF.</p>
      <p>If you close the app with a timer running, it asks whether that time counts when you come back. If a timer runs past midnight, its time is split between the two days.</p>
      <h3>Groups</h3>
      <p>Use the {{folder}} icon on any task to assign it to a group. You can create new groups, pick an existing one, or remove a task from its group. Groups appear as labeled sections in your task list. Tap {{edit}} next to a group name to rename it at any time.</p>
      <h3>Reordering tasks</h3>
      <p>Use the {{up}} {{down}} buttons to move tasks up or down within their group. Completed tasks are automatically moved to the bottom.</p>
      <h3>Reports & history</h3>
      <p>Each day is automatically saved to your history when a new day is detected. In <strong>Reports</strong> you can view the time breakdown for any past day and download a PDF report. You can also see your time by group for the week, the month or all time, and export it to CSV.</p>
      <h3>Backup</h3>
      <p>Your history only exists in your browser: if you clear its data, it is gone. In <strong>Reports</strong> you can save a backup and restore it on this or another device. Restoring adds whatever is missing and never replaces anything.</p>
      <h3>New day</h3>
      <p>When you open the app on a new day, you'll see a prompt. You can start fresh or carry your tasks over — keeping or resetting accumulated times.</p>
      <h3>Install as an app</h3>
      <ul>
        <li><strong>iPhone / iPad (Safari):</strong> Share button → "Add to Home Screen".</li>
        <li><strong>Android (Chrome):</strong> Menu ⋮ → "Add to Home Screen" or "Install app".</li>
        <li><strong>Desktop (Chrome / Edge):</strong> Install icon (⊕) in the address bar.</li>
      </ul>
      <p>Once installed, the app opens full-screen without the browser bar and works offline.</p>
      <h3>Privacy</h3>
      <p>We collect no personal data. Everything is saved locally in your browser via <code>localStorage</code>. See our <a href="#" onclick="closeModal('aboutOverlay');openModal('privacyOverlay');return false;">Privacy Policy</a> for details.</p>
      <h3>Contact and code</h3>
      <p>DoYourStuff is open source. For questions, suggestions or bugs, open an issue on <a href="https://github.com/edmcdz/doyourstuff-app/issues" target="_blank" rel="noopener">GitHub</a>. You’re also welcome to fork it or propose changes: <a href="https://github.com/edmcdz/doyourstuff-app" target="_blank" rel="noopener">github.com/edmcdz/doyourstuff-app</a>.</p>
    `,
    privacyHtml: `
      <h3>Data Controller</h3>
      <p>DoYourStuff.com. Contact: <a href="https://github.com/edmcdz/doyourstuff-app" target="_blank" rel="noopener">github.com/edmcdz/doyourstuff-app</a></p>
      <h3>Data we collect</h3>
      <p><strong>None.</strong> DoYourStuff does not collect, store, or transmit any personal data to its own servers. There are no user accounts, visits are only measured in aggregate with Cloudflare Web Analytics (see below), and no data is sold to third parties.</p>
      <h3>Local storage</h3>
      <p>The application uses your browser's <code>localStorage</code> to store data exclusively on your device:</p>
      <div class="cookie-row">
        <span class="cookie-tag">dys_today_v4</span>
        <span class="cookie-tag">dys_history_v4</span>
        <span class="cookie-tag">dys_last_seen</span>
        <span class="cookie-tag">dys_default_group</span>
        <span class="cookie-tag">dys_lang</span>
        <span class="cookie-tag">dys_theme</span>
      </div>
      <ul>
        <li><strong>dys_today_v4:</strong> Today's tasks (title, status, elapsed time, groups).</li>
        <li><strong>dys_history_v4:</strong> History of past days. Kept indefinitely until the user clears it from Reports.</li>
        <li><strong>dys_last_seen:</strong> Last time the app was open with a timer running.</li>
        <li><strong>dys_default_group:</strong> Identifier of the default task group.</li>
        <li><strong>dys_lang / dys_theme:</strong> Language and theme preferences.</li>
      </ul>
      <p>If one of these records gets damaged, a copy is kept with the <code>_corrupt</code> suffix. The browser also keeps a copy of the app’s files so it works offline.</p>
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
      <p>Typefaces and the library that generates PDFs are served from our own domain. PDFs, CSV files and backups are created on your device.</p>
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
  play: '<path d="M7 4.5v15l12.5-7.5z"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  check: '<path d="M4.5 12.5l5 5L19.5 7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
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
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
function ic(name) {
  return `<svg class="svg-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ''}</svg>`;
}
function hydrateIcons(root) {
  (root || document).querySelectorAll('.ico[data-icon]').forEach(el => { if (!el.firstChild) el.innerHTML = ic(el.dataset.icon); });
}

// ── STORAGE ──
// Every read and write goes through here so a full or blocked store is reported, never ignored.
const LS_TODAY = 'dys_today_v4';
const LS_HIST = 'dys_history_v4';
const LS_SEEN = 'dys_last_seen';
const DEFAULT_GROUP_KEY = 'dys_default_group';
function readKey(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
function writeKey(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
function readJSON(k) {
  const raw = readKey(k); if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { writeKey(k + '_corrupt', raw); return null; } // keep a copy: the next save overwrites it
}
function loadHistory() { const h = readJSON(LS_HIST); return Array.isArray(h) ? h : []; }
function saveHistory(a) { const ok = writeKey(LS_HIST, JSON.stringify(a)); if (!ok) toastError(); return ok; }

// ── LANGUAGE ──
let currentLang = readKey('dys_lang') || ((navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en');
const urlLang = new URLSearchParams(location.search).get('lang');
if (urlLang === 'en' || urlLang === 'es') currentLang = urlLang;
if (!LANGS[currentLang]) currentLang = 'en';
const locale = () => currentLang === 'en' ? 'en-US' : 'es-MX';
function t(k, vars) {
  let s = LANGS[currentLang][k] ?? LANGS.en[k] ?? k;
  if (vars) for (const v in vars) s = s.replace(`{${v}}`, vars[v]);
  return s;
}
function tSt(s) { return LANGS[currentLang].statusLabel[s] || s; }
function setLang(lang) {
  currentLang = lang; writeKey('dys_lang', lang);
  const url = new URL(location.href);
  if (url.searchParams.has('lang')) { url.searchParams.set('lang', lang); history.replaceState(null, '', url); }
  applyLang(); render(); tick();
}

function applyLang() {
  const L = LANGS[currentLang];
  document.documentElement.lang = L.htmlLang;
  document.querySelectorAll('[id^="lbl-"]').forEach(el => { if (L[el.id]) el.textContent = L[el.id]; });
  for (const [id, lang] of [['langEs', 'es'], ['langEn', 'en']]) {
    const b = document.getElementById(id);
    b.classList.toggle('active', currentLang === lang);
    b.setAttribute('aria-pressed', currentLang === lang);
    b.title = t('tooltip-lang-' + lang);
  }
  document.getElementById('taskInput').placeholder = t('task-placeholder');
  document.getElementById('groupNameInput').placeholder = t('lbl-group-placeholder');
  document.getElementById('groupNameInput').setAttribute('aria-label', t('lbl-group-placeholder'));
  document.getElementById('reportTodayClearBtn').textContent = t('lbl-clear-day-btn');
  document.getElementById('about-body').innerHTML = L.aboutHtml.replace(/\{\{(\w+)\}\}/g, (m, n) => `<span class="inline-ico">${ic(n)}</span>`);
  document.getElementById('privacy-body').innerHTML = L.privacyHtml;
  for (const [id, key] of [['addBtn', 'tooltip-add'], ['reportsBtn', 'tooltip-reports'], ['aboutBtn', 'tooltip-about'], ['privacyBtn', 'tooltip-privacy'], ['summaryPrev', 'tooltip-prev'], ['summaryNext', 'tooltip-next']]) {
    const b = document.getElementById(id); b.title = t(key); b.setAttribute('aria-label', t(key));
  }
  labelThemeButton();
  // Keep default group name in sync with current language
  const dg = groups.find(g => g.isDefault);
  if (dg) dg.name = t('lbl-no-group');
  const setMeta = (sel, v) => { const e = document.querySelector(sel); if (e) e.setAttribute('content', v); };
  setMeta('meta[name="description"]', L.metaDesc);
  setMeta('meta[property="og:title"]', L.title); setMeta('meta[property="og:description"]', L.metaDesc);
  setMeta('meta[property="og:locale"]', currentLang === 'en' ? 'en_US' : 'es_MX');
  setMeta('meta[name="twitter:title"]', L.title); setMeta('meta[name="twitter:description"]', L.metaDesc);
  // Each language is its own canonical page, matching hreflang and the sitemap
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
  canonical.href = 'https://doyourstuff.com/' + (new URLSearchParams(location.search).get('lang') === 'es' ? '?lang=es' : '');
}

// ── THEME ──
// Follows the device until the user picks one.
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
let currentTheme = readKey('dys_theme') || (darkQuery.matches ? 'dark' : 'light');
function labelThemeButton() {
  const btn = document.getElementById('themeToggleBtn');
  btn.title = currentTheme === 'dark' ? t('tooltip-theme-dark') : t('tooltip-theme');
  btn.setAttribute('aria-label', btn.title);
}
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  document.getElementById('themeToggleBtn').innerHTML = ic(theme === 'dark' ? 'sun' : 'moon');
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.setAttribute('content', theme === 'dark' ? '#111217' : '#F3F4F6'));
  labelThemeButton();
}
function toggleTheme() { applyTheme(currentTheme === 'dark' ? 'light' : 'dark'); writeKey('dys_theme', currentTheme); }
darkQuery.addEventListener('change', e => { if (!readKey('dys_theme')) applyTheme(e.matches ? 'dark' : 'light'); });

// ── UTILS ──
const pad = n => String(n).padStart(2, '0');
function formatTimeFull(ms) {
  const s = Math.floor(ms / 1000);
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}
function formatTime(ms) { return ms >= 3600000 ? formatTimeFull(ms) : formatTimeFull(ms).slice(3); }
function formatDuration(ms) {
  const m = Math.round(ms / 60000);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
}
function dateKey(d) { d = d || new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function keyToDate(key, addDays = 0) { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d + addDays); }
function monthKey(ds) { return ds ? ds.slice(0, 7) : ''; }
function sentence(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function friendlyDate(d) { return sentence((d || new Date()).toLocaleDateString(locale(), { weekday: 'long', month: 'long', day: 'numeric' })); }
function friendlyMonth(ym) { return sentence(keyToDate(ym + '-01').toLocaleDateString(locale(), { month: 'long', year: 'numeric' })); }
function friendlyDateFromKey(dk) { return sentence(keyToDate(dk).toLocaleDateString(locale(), { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })); }
function escHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function downloadFile(name, type, content) {
  const url = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

// Parse "HH:MM:SS" or "MM:SS" into milliseconds; null when it is not a valid time
function parseTimeInput(str) {
  const m = str.trim().match(/^(?:(\d{1,3}):)?(\d{1,2}):(\d{1,2})$/);
  if (!m || +m[2] > 59 || +m[3] > 59) return null;
  return ((+m[1] || 0) * 3600 + +m[2] * 60 + +m[3]) * 1000;
}

// ── TOAST ──
let toastTimer = null;
function showToast(msg, actionLabel, onAction, ms = 6000) {
  const btn = document.getElementById('toastAction');
  document.getElementById('toastMsg').textContent = msg;
  btn.hidden = !actionLabel; btn.textContent = actionLabel || '';
  btn.onclick = () => { hideToast(); onAction(); };
  document.getElementById('toast').classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, ms);
}
function hideToast() { clearTimeout(toastTimer); document.getElementById('toast').classList.remove('show'); }
function toastError() { showToast(t('toast-storage-error'), null, null, 12000); }

// ── STATE ──
// A task's time is `elapsed` plus, while running, now - `startedAt`. The real
// startedAt is stored, so nothing is lost if the browser kills the page.
// `carried` is the part of that time that belongs to earlier days.
let tasks = [], groups = [], savedDate = dateKey();
let pendingDay = null;   // tasks from the previous day waiting for the "New day" answer
let gapSeen = null;      // set while asking about a timer left running with the app closed
let lastRaw = null;      // the stored state this tab is based on
let unsaved = false;     // the last write failed, so memory is ahead of storage
let editingTaskId = null, groupingTaskId = null, editingGroupId = null, viewingDayKey = null, editingTimeTaskId = null;
const GAP_LIMIT = 2 * 60 * 1000;

function getElapsed(tk) {
  if (tk.status !== 'running' || !tk.startedAt) return tk.elapsed;
  return tk.elapsed + Math.max(0, (gapSeen ?? Date.now()) - tk.startedAt);
}
function dayMs(tk) { return Math.max(0, getElapsed(tk) - (tk.carried || 0)); }
function getTotalElapsed() { return tasks.reduce((s, tk) => s + dayMs(tk), 0); }
function runningTasks() { return [...tasks, ...(pendingDay ? pendingDay.tasks : [])].filter(tk => tk.status === 'running'); }
function snapshotToday() { return tasks.map(tk => ({ ...tk, elapsed: getElapsed(tk), startedAt: null })); }

function persistState() {
  const raw = JSON.stringify({ date: savedDate, tasks, groups, ...(pendingDay ? { pendingDay } : {}) });
  unsaved = !writeKey(LS_TODAY, raw);
  if (unsaved) toastError(); else lastRaw = raw;
  touchSeen();
}
function touchSeen() { if (gapSeen === null && runningTasks().length) writeKey(LS_SEEN, String(Date.now())); }

// Adopt what another tab saved. Returns true when something changed.
function syncState() {
  if (unsaved) return false;
  const raw = readKey(LS_TODAY);
  if (raw === lastRaw) return false;
  const s = readJSON(LS_TODAY) || {};
  tasks = Array.isArray(s.tasks) ? s.tasks : [];
  groups = Array.isArray(s.groups) ? s.groups : [];
  savedDate = s.date || dateKey();
  pendingDay = s.pendingDay || null;
  lastRaw = raw;
  if (gapSeen !== null) { gapSeen = null; closeModal('resumeOverlay'); }
  syncNewDayModal();
  return true;
}
function commit(change) {
  syncState();
  if (change() !== false) persistState();
  render(); tick();
}

// ── TASK OPS ──
const findTask = id => tasks.find(x => x.id === id);
function getOrCreateDefaultGroup() {
  let dg = groups.find(g => g.isDefault);
  if (!dg) {
    dg = { id: Date.now(), name: t('lbl-no-group'), isDefault: true };
    groups.push(dg);
    writeKey(DEFAULT_GROUP_KEY, String(dg.id));
  }
  return dg;
}
function addTask(title) {
  commit(() => {
    const id = Math.max(Date.now(), ...tasks.map(x => x.id + 1));
    tasks.unshift({ id, title, status: 'idle', elapsed: 0, startedAt: null, createdAt: Date.now(), finishedAt: null, group: getOrCreateDefaultGroup().id });
  });
}
function stopClock(tk) { tk.elapsed = getElapsed(tk); tk.startedAt = null; }
function startTask(id) { commit(() => { const tk = findTask(id); if (!tk || tk.status === 'running') return false; tk.status = 'running'; tk.startedAt = Date.now(); }); }
function pauseTask(id) { commit(() => { const tk = findTask(id); if (!tk || tk.status !== 'running') return false; stopClock(tk); tk.status = 'paused'; }); }
function finishTask(id) { commit(() => { const tk = findTask(id); if (!tk || tk.status === 'done') return false; stopClock(tk); tk.status = 'done'; tk.finishedAt = Date.now(); }); }
function restoreTask(id) { commit(() => { const tk = findTask(id); if (!tk || tk.status !== 'done') return false; tk.status = 'paused'; tk.finishedAt = null; }); }

function deleteTask(id) {
  let removed = null, idx = -1;
  commit(() => { idx = tasks.findIndex(x => x.id === id); if (idx < 0) return false; removed = tasks.splice(idx, 1)[0]; });
  if (!removed) return;
  showToast(t('toast-deleted'), t('undo'), () => commit(() => {
    if (findTask(id)) return false;
    if (!groups.some(g => g.id === removed.group)) removed.group = null;
    tasks.splice(Math.min(idx, tasks.length), 0, removed);
  }), 8000);
}

function swap(list, a, b) { const i = list.indexOf(a), j = list.indexOf(b); [list[i], list[j]] = [list[j], list[i]]; }
function moveTask(id, dir) {
  commit(() => {
    const tk = findTask(id); if (!tk || tk.status === 'done') return false;
    const bucket = tasks.filter(x => x.group === tk.group && x.status !== 'done');
    const other = bucket[bucket.indexOf(tk) + dir]; if (!other) return false;
    swap(tasks, tk, other);
  });
}
function moveGroup(id, dir) {
  commit(() => {
    const visible = getAllGroups(), g = visible.find(x => x.id === id);
    const other = visible[visible.indexOf(g) + dir]; if (!g || !other) return false;
    swap(groups, g, other);
  });
}

// ── EDIT TASK NAME ──
function focusInput(id) { const i = document.getElementById(id); if (i) { i.focus(); i.select(); } }
function startEditTask(id) { editingTaskId = id; render(); focusInput('edit-input-' + id); }
function saveEditTask(id) {
  const i = document.getElementById('edit-input-' + id); if (!i) return;
  const v = i.value.trim(); editingTaskId = null;
  commit(() => { const tk = findTask(id); if (!tk || !v) return false; tk.title = v; });
}
function cancelEditTask() { editingTaskId = null; render(); }
function handleEditKeydown(e, id) { if (e.key === 'Enter') { e.preventDefault(); saveEditTask(id); } if (e.key === 'Escape') { e.preventDefault(); cancelEditTask(); } }

// ── EDIT TIME ──
function openEditTimeModal(id) {
  const tk = findTask(id); if (!tk) return;
  editingTimeTaskId = id;
  document.getElementById('editTimeInput').value = formatTimeFull(getElapsed(tk));
  document.getElementById('lbl-edit-time-error').style.display = 'none';
  openModal('editTimeOverlay');
  focusInput('editTimeInput');
}
function saveEditTime() {
  const inp = document.getElementById('editTimeInput'), ms = parseTimeInput(inp.value);
  if (ms === null) { document.getElementById('lbl-edit-time-error').style.display = 'block'; inp.focus(); return; }
  closeModal('editTimeOverlay');
  commit(() => {
    const tk = findTask(editingTimeTaskId); if (!tk) return false;
    tk.elapsed = ms; tk.carried = Math.min(tk.carried || 0, ms);
    if (tk.status === 'running') tk.startedAt = Date.now();
  });
}

// ── GROUPS ──
function getAllGroups() { const used = new Set(tasks.map(tk => tk.group).filter(Boolean)); return groups.filter(g => used.has(g.id)); }
function groupLabel(g) { return !g || g.isDefault ? t('lbl-no-group') : g.name; }
function mergeGroups(a, b) { return [...a, ...b.filter(g => !a.some(x => x.id === g.id))]; }

function openGroupModal(taskId) {
  const tk = findTask(taskId); if (!tk) return;
  groupingTaskId = taskId;
  const ex = getAllGroups();
  document.getElementById('groupExistingList').innerHTML = ex.length
    ? ex.map(g => `<button class="group-pick-btn${tk.group === g.id ? ' active' : ''}" onclick="assignGroup(${g.id})">${escHtml(groupLabel(g))}</button>`).join('')
    : `<div class="group-empty-hint">${t('lbl-group-sub')}</div>`;
  document.getElementById('groupNameInput').value = '';
  openModal('groupOverlay');
}
function assignGroup(gid, newGroup) {
  closeModal('groupOverlay');
  commit(() => { const tk = findTask(groupingTaskId); if (!tk) return false; if (newGroup) groups.push(newGroup); tk.group = gid; });
}
function createAndAssignGroup() {
  const name = document.getElementById('groupNameInput').value.trim(); if (!name) return;
  const gid = Date.now(); assignGroup(gid, { id: gid, name });
}

function startRenameGroup(gid) { editingGroupId = gid; render(); focusInput('group-rename-input-' + gid); }
function saveRenameGroup(gid) {
  const i = document.getElementById('group-rename-input-' + gid); if (!i) return;
  const name = i.value.trim(); editingGroupId = null;
  commit(() => { const g = groups.find(x => x.id === gid); if (!g || !name) return false; g.name = name; delete g.isDefault; });
}
function cancelRenameGroup() { editingGroupId = null; render(); }
function handleRenameKeydown(e, gid) { if (e.key === 'Enter') { e.preventDefault(); saveRenameGroup(gid); } if (e.key === 'Escape') { e.preventDefault(); cancelRenameGroup(); } }

// ── RENDER ──
function updateTabTitle() {
  const has = s => tasks.some(tk => tk.status === s);
  document.title = has('running') ? `▶ ${formatTime(getTotalElapsed())} · DoYourStuff` : has('paused') ? '⏸ DoYourStuff' : t('title');
}
function render() { updateStats(); renderList(); updateTabTitle(); }
function updateStats() {
  const count = s => tasks.filter(tk => tk.status === s).length;
  document.getElementById('statTotal').textContent = tasks.length;
  document.getElementById('statRunning').textContent = count('running');
  document.getElementById('statDone').textContent = count('done');
  document.body.classList.toggle('is-running', count('running') > 0);
  // Day strip: one segment per task, as wide as the time it took today
  document.getElementById('dayStrip').innerHTML = tasks.filter(tk => tk.status === 'running' || dayMs(tk) > 0)
    .sort((a, b) => a.id - b.id).map(tk => `<span data-status="${tk.status}" data-task="${tk.id}"></span>`).join('');
  updateStrip();
}
function updateStrip() { document.querySelectorAll('#dayStrip span').forEach(el => { const tk = findTask(+el.dataset.task); if (tk) el.style.flexGrow = Math.max(1, Math.round(dayMs(tk) / 1000)); }); }

function byFinished(a, b) { return (b.finishedAt || b.id) - (a.finishedAt || a.id); }
function renderTasksOf(gid) {
  const all = tasks.filter(tk => (tk.group || null) === gid);
  const active = all.filter(tk => tk.status !== 'done'), done = all.filter(tk => tk.status === 'done').sort(byFinished);
  return [...active, ...done].map(tk => renderTaskItem(tk, active.indexOf(tk), active.length)).join('');
}
const btn = (cls, call, tip, icon, off) => `<button class="${cls}" onclick="${call}" title="${t(tip)}" aria-label="${t(tip)}"${off ? ' disabled' : ''}>${ic(icon)}</button>`;

function renderGroupSection(g, idx, count) {
  const n = tasks.filter(tk => tk.group === g.id).length;
  const arrows = count > 1
    ? `<div class="group-arrows">${btn('group-arrow-btn', `moveGroup(${g.id},-1)`, 'tooltip-move-up', 'up', idx === 0)}${btn('group-arrow-btn', `moveGroup(${g.id},1)`, 'tooltip-move-down', 'down', idx === count - 1)}</div>` : '';
  const header = editingGroupId === g.id
    ? `<input type="text" class="group-rename-input" id="group-rename-input-${g.id}" aria-label="${t('tooltip-rename-group')}" value="${escHtml(groupLabel(g))}" maxlength="40" onkeydown="handleRenameKeydown(event,${g.id})">${btn('group-rename-save', `saveRenameGroup(${g.id})`, 'tooltip-edit-save', 'check')}${btn('group-rename-cancel', 'cancelRenameGroup()', 'tooltip-edit-cancel', 'x')}`
    : `<h2 class="group-name">${escHtml(groupLabel(g))}</h2><span class="group-count">${n}</span>${btn('group-rename-btn', `startRenameGroup(${g.id})`, 'tooltip-rename-group', 'edit')}`;
  return `<div class="group-header${g.isDefault ? ' group-header--default' : ''}" data-box="g${g.id}">${header}${arrows}</div>${renderTasksOf(g.id)}`;
}

function renderList() {
  const list = document.getElementById('tasksList');
  // The list is rebuilt on every change: keep focus and any half-typed name
  const active = list.contains(document.activeElement) ? document.activeElement : null;
  const box = active && active.closest('[data-box]');
  const spot = box && { box: box.dataset.box, idx: [...box.querySelectorAll('button')].indexOf(active) };
  const typed = [...list.querySelectorAll('input')].map(i => ({ id: i.id, value: i.value, focused: i === active, at: i.selectionStart }));

  if (!tasks.length) list.innerHTML = `<div class="empty-state"><strong>${t('empty-title')}</strong><p>${t('empty-tasks')}</p></div>`;
  else {
    const used = getAllGroups();
    list.innerHTML = used.map((g, i) => renderGroupSection(g, i, used.length)).join('') + renderTasksOf(null);
  }

  typed.forEach(o => { const i = document.getElementById(o.id); if (!i) return; i.value = o.value; if (o.focused) { i.focus(); i.setSelectionRange(o.at, o.at); } });
  if (spot && spot.idx >= 0) focusSpot(spot);
}
function focusSpot(spot) {
  const btns = [...document.querySelectorAll(`[data-box="${spot.box}"] button`)];
  const b = btns[Math.min(spot.idx, btns.length - 1)];
  const target = b && b.disabled ? btns.find(x => !x.disabled) : b;
  if (target) target.focus({ preventScroll: true });
}

function renderTaskItem(task, idx, activeCount) {
  const id = task.id, isDone = task.status === 'done', isRunning = task.status === 'running', isEditing = editingTaskId === id;
  const canEditTime = (isDone || task.status === 'paused') && !isEditing;
  const title = isEditing
    ? `<div class="task-edit-form"><input type="text" class="task-edit-input" id="edit-input-${id}" aria-label="${t('tooltip-edit')}" value="${escHtml(task.title)}" maxlength="80" onkeydown="handleEditKeydown(event,${id})">${btn('task-edit-save', `saveEditTask(${id})`, 'tooltip-edit-save', 'check')}${btn('task-edit-cancel', 'cancelEditTask()', 'tooltip-edit-cancel', 'x')}</div>`
    : `<div class="task-title">${escHtml(task.title)}</div>`;
  const meta = `<div class="task-meta">${task.status === 'idle' ? '' : `<div class="task-timer-row"><span class="task-timer">${formatTime(getElapsed(task))}</span>${canEditTime ? btn('timer-edit-btn', `openEditTimeModal(${id})`, 'tooltip-edit-time', 'edit') : ''}</div>`}`
    + `<span>${tSt(task.status)}</span>${task.carried ? `<span>${t('carried', { time: formatTime(task.carried) })}</span>` : ''}</div>`;
  const controls = isDone
    ? btn('ctrl-btn edit', `startEditTask(${id})`, 'tooltip-edit', 'edit', isEditing) + btn('ctrl-btn restore', `restoreTask(${id})`, 'tooltip-restore', 'undo') + btn('ctrl-btn delete', `deleteTask(${id})`, 'tooltip-delete', 'trash')
    : btn('ctrl-btn finish', `finishTask(${id})`, 'tooltip-finish', 'check', isEditing) + btn('ctrl-btn group-btn', `openGroupModal(${id})`, 'tooltip-group', 'folder', isEditing) + btn('ctrl-btn edit', `startEditTask(${id})`, 'tooltip-edit', 'edit', isEditing) + btn('ctrl-btn delete', `deleteTask(${id})`, 'tooltip-delete', 'trash')
    + (isRunning ? btn('ctrl-btn pause', `pauseTask(${id})`, 'tooltip-pause', 'pause', isEditing) : btn('ctrl-btn start', `startTask(${id})`, 'tooltip-start', 'play', isEditing));
  const arrows = isDone || activeCount < 2 ? '<div class="task-arrows task-arrows--done"></div>'
    : `<div class="task-arrows">${btn('arrow-btn up', `moveTask(${id},-1)`, 'tooltip-up', 'up', idx === 0)}${btn('arrow-btn down', `moveTask(${id},1)`, 'tooltip-down', 'down', idx === activeCount - 1)}</div>`;
  return `<div class="task-item" data-status="${task.status}" data-id="${id}" data-box="t${id}">${arrows}<div class="task-main">${title}${meta}</div><div class="task-controls">${controls}</div></div>`;
}

// ── TICK ──
function tick() {
  rollDay();
  const now = new Date();
  document.getElementById('headerClock').textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  document.getElementById('headerDate').textContent = friendlyDate(now);
  const total = formatTimeFull(getTotalElapsed());
  document.getElementById('endDayTotal').textContent = total;
  document.getElementById('reportTodayTime').textContent = total;
  document.querySelectorAll('.task-item[data-status="running"]').forEach(el => {
    const tk = findTask(+el.dataset.id);
    if (tk) el.querySelector('.task-timer').textContent = formatTime(getElapsed(tk));
  });
  if (tasks.some(tk => tk.status === 'running')) updateStrip();
  updateTabTitle();
}

// ── DAY CHANGE ──
// Pure: splits a stored day at every midnight up to `now`. Returns the closed
// days for the history and the tasks that wait for the "New day" answer.
function closeDays(day, now) {
  const today = dateKey(new Date(now)), closed = [], waiting = day.pendingDay;
  const old = new Set(waiting ? waiting.tasks.map(tk => tk.id) : []);
  const allGroups = mergeGroups(day.groups, waiting ? waiting.groups : []);
  let cur = [...day.tasks, ...(waiting ? waiting.tasks : [])], date = day.date;
  while (date < today) {
    const first = date === day.date, end = keyToDate(date, 1).getTime();
    const live = tk => tk.status === 'running' && tk.startedAt;
    if (!first && !cur.some(live)) break;
    const spent = tk => tk.elapsed + (live(tk) ? Math.max(0, end - tk.startedAt) : 0);
    const snap = cur.filter(tk => live(tk) || (first && !old.has(tk.id)))
      .map(tk => ({ ...tk, elapsed: spent(tk), status: live(tk) ? 'paused' : tk.status, startedAt: null }));
    if (snap.length) closed.push({ date, tasks: snap, groups: allGroups, totalMs: snap.reduce((s, tk) => s + Math.max(0, tk.elapsed - (tk.carried || 0)), 0) });
    cur = cur.map(tk => ({ ...tk, elapsed: spent(tk), carried: spent(tk), startedAt: live(tk) ? Math.max(tk.startedAt, end) : null }));
    date = dateKey(keyToDate(date, 1));
  }
  return { closed, pendingDay: cur.length ? { from: waiting ? waiting.from : day.date, tasks: cur, groups: allGroups } : null };
}
let rollRetryAt = 0;
function rollDay() {
  if (gapSeen !== null || savedDate >= dateKey() || Date.now() < rollRetryAt) return;
  if (syncState()) render();
  if (savedDate >= dateKey()) return;
  const r = closeDays({ date: savedDate, tasks, groups, pendingDay }, Date.now());
  const dates = new Set(r.closed.map(d => d.date));
  const hist = [...loadHistory().filter(d => !dates.has(d.date)), ...r.closed].sort((a, b) => b.date.localeCompare(a.date));
  // Never drop the day unless it reached the history
  if (r.closed.length && !saveHistory(hist)) { rollRetryAt = Date.now() + 60000; return; }
  tasks = []; groups = []; savedDate = dateKey(); pendingDay = r.pendingDay;
  editingTaskId = editingGroupId = null;
  hideToast(); persistState(); render(); syncNewDayModal();
}

function syncNewDayModal() {
  if (!pendingDay) { closeModal('newDayOverlay'); return; }
  while (modalStack.length && modalStack[modalStack.length - 1].id !== 'newDayOverlay') closeModal(modalStack[modalStack.length - 1].id);
  document.getElementById('newDaySubtitle').textContent = `${t('prev-day')}: ${friendlyDateFromKey(pendingDay.from)}`;
  document.getElementById('lbl-newday-live').hidden = !pendingDay.tasks.some(tk => tk.status === 'running');
  document.getElementById('newDayDoneRow').hidden = !pendingDay.tasks.some(tk => tk.status === 'done');
  document.getElementById('newDayIncludeDone').checked = false;
  showNewDayStep(1);
  openModal('newDayOverlay');
}
function showNewDayStep(n) {
  document.getElementById('newDayStep1').hidden = n !== 1;
  document.getElementById('newDayStep2').hidden = n !== 2;
}
// mode: 'fresh' | 'keep' | 'reset'. A running timer always continues, with today's time.
function resolveNewDay(mode) {
  const withDone = document.getElementById('newDayIncludeDone').checked;
  commit(() => {
    if (!pendingDay) return false;
    const picked = pendingDay.tasks.filter(tk => tk.status === 'running' || (mode !== 'fresh' && (tk.status !== 'done' || withDone)))
      .map(tk => {
        const c = { ...tk, finishedAt: null };
        if (mode !== 'keep') c.elapsed = c.carried = 0;
        if (c.status !== 'running') c.status = c.elapsed ? 'paused' : 'idle';
        return c;
      });
    tasks = [...tasks, ...picked];
    const used = new Set(tasks.map(tk => tk.group));
    groups = mergeGroups(groups, pendingDay.groups).filter(g => used.has(g.id));
    pendingDay = null;
  });
  closeModal('newDayOverlay');
}

// ── TIMER LEFT RUNNING ──
function askAboutGap() {
  const live = runningTasks(); if (!live.length) return;
  const seen = Math.max(+readKey(LS_SEEN) || 0, ...live.map(tk => tk.startedAt || 0));
  const gap = Date.now() - seen;
  if (gap < GAP_LIMIT) return;
  gapSeen = seen;
  document.getElementById('resumeSubtitle').textContent = live.map(tk => tk.title).join(', ');
  document.getElementById('resumeBody').textContent = t('resume-body', { time: formatDuration(gap) });
  document.getElementById('resumeAddBtn').textContent = t('resume-add', { time: formatDuration(gap) });
  openModal('resumeOverlay');
}
function resolveGap(keepTime) {
  if (!keepTime) runningTasks().forEach(tk => { stopClock(tk); tk.status = 'paused'; });
  gapSeen = null;
  closeModal('resumeOverlay');
  persistState(); render(); tick();
}

// ── CLEAR TODAY ──
function confirmClearToday() {
  commit(() => { tasks = []; groups = []; });
  closeModal('confirmClearTodayOverlay');
}

// ── PDF ──
let jsPDFLoading = null;
function loadJsPDF() {
  if (window.jspdf) return Promise.resolve();
  return jsPDFLoading ??= new Promise((ok, fail) => {
    const s = document.createElement('script');
    s.src = '/vendor/jspdf.umd.min.js';
    s.onload = ok; s.onerror = () => { jsPDFLoading = null; s.remove(); fail(new Error('jsPDF')); };
    document.head.appendChild(s);
  });
}
async function downloadPDF(dayTasks, dayDate, dayGroups) {
  try { await loadJsPDF(); buildPDF(dayTasks, dayDate, dayGroups).save(`dys-report-${dayDate}.pdf`); }
  catch (e) { console.error(e); showToast(t('toast-pdf-error')); }
}

function buildPDF(dayTasks, dayDate, dayGroups) {
  const doc = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210, M = 18, R = W - M, BOTTOM = 278;
  const INK = [20, 21, 26], MUTED = [90, 94, 105], LINE = [221, 224, 229], NOW = [255, 208, 0];
  const L = LANGS[currentLang], dl = friendlyDateFromKey(dayDate);
  let y = 0;
  const font = (size, style, color) => { doc.setFont('helvetica', style); doc.setFontSize(size); doc.setTextColor(...color); };
  const need = h => { if (y + h > BOTTOM) { doc.addPage(); y = 20; } };

  // The built-in PDF fonts only cover Western characters. Anything else (emoji,
  // Japanese, Cyrillic...) is drawn by the browser and placed as an image.
  const WESTERN = /^[\x20-\x7E\u00A0-\u00FF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]*$/;
  function text(str, x, base, size, style, color, maxW) {
    font(size, style, color);
    const mm = size * 0.3528, chars = [...str];
    if (WESTERN.test(str)) {
      while (chars.length && doc.getTextWidth(chars.join('') + (chars.length < [...str].length ? '…' : '')) > maxW) chars.pop();
      doc.text(chars.length < [...str].length ? chars.join('').trimEnd() + '…' : str, x, base);
      return;
    }
    const PX = 12, cv = document.createElement('canvas'), cx = cv.getContext('2d');
    const css = `${style === 'bold' ? 700 : 400} ${mm * PX}px Helvetica, Arial, sans-serif`;
    cx.font = css;
    let s = str;
    while (chars.length && cx.measureText(s).width > maxW * PX) { chars.pop(); s = chars.join('') + '…'; }
    cv.width = Math.ceil(cx.measureText(s).width) + 4; cv.height = Math.ceil(mm * PX * 1.5);
    cx.font = css; cx.fillStyle = `rgb(${color})`; cx.textBaseline = 'alphabetic';
    cx.fillText(s, 0, mm * PX * 1.1);
    doc.addImage(cv.toDataURL('image/png'), 'PNG', x, base - mm * 1.1, cv.width / PX, cv.height / PX);
  }

  // Header with the logo
  doc.setFillColor(...NOW); doc.setDrawColor(...INK); doc.setLineWidth(1); doc.circle(M + 5.5, 21, 5.2, 'FD');
  doc.setLineCap('round'); doc.setLineJoin('round'); doc.setLineWidth(1.15);
  doc.lines([[1.8, 1.8], [2.5, -3.5]], M + 3.4, 20.6, [1, 1], 'S');
  font(15, 'bold', INK); doc.text('DoYourStuff', M + 14, 23);
  font(9, 'normal', MUTED); doc.text(L['pdf-daily-label'], R, 19.5, { align: 'right' });
  font(9, 'bold', INK); doc.text(dl, R, 24, { align: 'right' });

  // Total
  const ms = tk => Math.max(0, (tk.elapsed || 0) - (tk.carried || 0));
  const total = dayTasks.reduce((s, tk) => s + ms(tk), 0);
  font(9, 'normal', MUTED); doc.text(L['pdf-total-row'], M, 42);
  font(40, 'bold', INK); doc.text(formatTimeFull(total), M - 0.6, 57);
  const count = (...st) => dayTasks.filter(tk => st.includes(tk.status)).length;
  const stats = [[dayTasks.length, 'lbl-total'], [count('done'), 'lbl-done'], [count('idle', 'paused', 'running'), 'pdf-open']];
  let sy = 46;
  stats.forEach(([n, k]) => { font(10, 'bold', INK); doc.text(String(n), R - 26, sy, { align: 'right' }); font(10, 'normal', MUTED); doc.text(L[k], R - 24, sy); sy += 5.5; });

  // Day strip, as on screen
  y = 64;
  const timed = dayTasks.filter(tk => ms(tk) > 0), usable = (W - M * 2) - Math.max(0, timed.length - 1) * 0.6;
  let sx = M;
  timed.forEach((tk, i) => { const w = usable * ms(tk) / total; doc.setFillColor(...(i % 2 ? MUTED : INK)); doc.rect(sx, y, w, 4, 'F'); sx += w + 0.6; });
  y = 80;

  if (!dayTasks.length) { font(10, 'normal', MUTED); doc.text(L['no-tasks'], M, y); }
  const sections = dayGroups.map(g => ({ name: groupLabel(g), tasks: dayTasks.filter(tk => tk.group === g.id) }));
  const known = new Set(dayGroups.map(g => g.id));
  sections.push({ name: t('lbl-no-group'), tasks: dayTasks.filter(tk => !known.has(tk.group)) });
  for (const sec of sections.filter(s => s.tasks.length)) {
    need(22); // a group title never sits alone at the bottom of a page
    text(sec.name, M, y, 12, 'bold', INK, 125);
    font(10, 'bold', INK); doc.text(formatTimeFull(sec.tasks.reduce((s, tk) => s + ms(tk), 0)), R, y, { align: 'right' });
    doc.setDrawColor(...INK); doc.setLineWidth(0.5); doc.line(M, y + 2.5, R, y + 2.5); y += 2.5;
    for (const tk of sec.tasks) {
      need(9);
      text(tk.title, M, y + 6, 10, 'normal', INK, 112);
      font(9, 'normal', MUTED); doc.text(L.statusLabel[tk.status] || '', M + 118, y + 6);
      font(10, 'normal', INK); doc.text(tk.status === 'idle' ? '—' : formatTimeFull(ms(tk)), R, y + 6, { align: 'right' });
      doc.setDrawColor(...LINE); doc.setLineWidth(0.2); doc.line(M, y + 9, R, y + 9); y += 9;
    }
    y += 10;
  }
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p); font(8, 'normal', MUTED);
    doc.text('doyourstuff.com', M, 288); doc.text(`${p} / ${pages}`, R, 288, { align: 'right' });
  }
  return doc;
}

// ── SUMMARY BY GROUP ──
let sumPeriod = 'week', sumOffset = 0;
function summaryRange() {
  const n = new Date();
  if (sumPeriod === 'all') return ['0000-00-00', '9999-99-99'];
  if (sumPeriod === 'month') return [new Date(n.getFullYear(), n.getMonth() + sumOffset, 1), new Date(n.getFullYear(), n.getMonth() + sumOffset + 1, 0)].map(dateKey);
  const monday = n.getDate() - (n.getDay() + 6) % 7 + sumOffset * 7;
  return [new Date(n.getFullYear(), n.getMonth(), monday), new Date(n.getFullYear(), n.getMonth(), monday + 6)].map(dateKey);
}
function daysInRange() {
  const [from, to] = summaryRange();
  const all = loadHistory().filter(d => d.date !== savedDate);
  if (tasks.length) all.push({ date: savedDate, tasks: snapshotToday(), groups });
  return all.filter(d => d.date >= from && d.date <= to).sort((a, b) => a.date.localeCompare(b.date));
}
function taskGroupName(day, tk) { return groupLabel((day.groups || []).find(g => g.id === tk.group)); }
function renderSummary() {
  const [from, to] = summaryRange(), days = daysInRange(), byGroup = new Map();
  days.forEach(d => d.tasks.forEach(tk => { const n = taskGroupName(d, tk); byGroup.set(n, (byGroup.get(n) || 0) + dayMs(tk)); }));
  const rows = [...byGroup].filter(r => r[1] > 0).sort((a, b) => b[1] - a[1]);
  const total = rows.reduce((s, r) => s + r[1], 0);
  const short = k => keyToDate(k).toLocaleDateString(locale(), { day: 'numeric', month: 'short' });
  document.getElementById('summaryRange').textContent = sumPeriod === 'all' ? t('all-time') : sumPeriod === 'month' ? friendlyMonth(from) : `${short(from)} – ${short(to)}`;
  document.querySelectorAll('[data-period]').forEach(b => { const on = b.dataset.period === sumPeriod; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); });
  document.getElementById('summaryPrev').disabled = sumPeriod === 'all';
  document.getElementById('summaryNext').disabled = sumPeriod === 'all' || sumOffset >= 0;
  document.getElementById('summaryCsvBtn').disabled = !days.length;
  document.getElementById('summaryBody').innerHTML = !rows.length ? `<div class="report-no-history">${t('summary-empty')}</div>`
    : `<div class="summary-total"><b>${formatTimeFull(total)}</b><span>${days.length} ${t(days.length === 1 ? 'day' : 'days')}</span></div>`
    + rows.map(([name, v]) => `<div class="summary-row"><div class="summary-row-label"><span>${escHtml(name)}</span><span>${formatTimeFull(v)} · ${Math.round(v / total * 100)}%</span></div><div class="summary-bar"><i style="width:${v / rows[0][1] * 100}%"></i></div></div>`).join('');
}
function exportCSV() {
  // A leading quote stops spreadsheets from running a title as a formula
  const cell = v => { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replace(/"/g, '""')}"`; };
  const rows = [t('csv-head')];
  const days = daysInRange();
  days.forEach(d => d.tasks.forEach(tk => rows.push([d.date, taskGroupName(d, tk), tk.title, tSt(tk.status), formatTimeFull(dayMs(tk)), Math.round(dayMs(tk) / 1000)])));
  downloadFile(`dys-${days[0].date}_${days[days.length - 1].date}.csv`, 'text/csv;charset=utf-8', '\uFEFF' + rows.map(r => r.map(cell).join(',')).join('\r\n'));
}

// ── BACKUP ──
function exportBackup() {
  const today = { date: savedDate, tasks: snapshotToday().map(tk => ({ ...tk, status: tk.status === 'running' ? 'paused' : tk.status })), groups };
  downloadFile(`dys-backup-${dateKey()}.json`, 'application/json', JSON.stringify({ app: 'doyourstuff', version: 1, today, history: loadHistory() }));
}
// Rebuild every field: the file may have been edited, and ids end up in markup
function cleanDay(d) {
  if (!d || !/^\d{4}-\d\d-\d\d$/.test(d.date) || !Array.isArray(d.tasks)) return null;
  const num = v => Number.isFinite(v) && v >= 0 ? v : 0, isId = v => Number.isSafeInteger(v) && v > 0;
  const list = d.tasks.filter(x => x && isId(x.id)).map(x => ({
    id: x.id, title: String(x.title ?? '').slice(0, 80),
    status: ['idle', 'paused', 'done'].includes(x.status) ? x.status : 'paused',
    elapsed: num(x.elapsed), carried: Math.min(num(x.carried), num(x.elapsed)), startedAt: null,
    createdAt: num(x.createdAt) || x.id, finishedAt: num(x.finishedAt) || null, group: isId(x.group) ? x.group : null
  }));
  const grps = (Array.isArray(d.groups) ? d.groups : []).filter(g => g && isId(g.id)).map(g => ({ id: g.id, name: String(g.name ?? '').slice(0, 40), ...(g.isDefault ? { isDefault: true } : {}) }));
  return { date: d.date, tasks: list, groups: grps, totalMs: list.reduce((s, x) => s + dayMs(x), 0) };
}
// Adds what is missing and never overwrites what is already here
async function importBackup(file) {
  let data;
  try { data = JSON.parse(await file.text()); } catch (e) { data = null; }
  if (!data || data.app !== 'doyourstuff' || !Array.isArray(data.history)) { showToast(t('toast-import-bad')); return; }
  syncState();
  const today = cleanDay(data.today), hist = loadHistory();
  const have = new Set(hist.map(d => d.date));
  const incoming = [...data.history.map(cleanDay), today].filter(d => {
    if (!d || !d.tasks.length || d.date >= savedDate || have.has(d.date)) return false;
    have.add(d.date); return true;
  });
  if (incoming.length && !saveHistory([...hist, ...incoming].sort((a, b) => b.date.localeCompare(a.date)))) return;
  let added = [];
  if (today && today.date === savedDate) commit(() => {
    added = today.tasks.filter(x => !findTask(x.id));
    if (!added.length) return false;
    const from = today.groups.find(g => g.isDefault), here = groups.find(g => g.isDefault);
    if (from && here && from.id !== here.id) {
      added.forEach(x => { if (x.group === from.id) x.group = here.id; });
      today.groups = today.groups.filter(g => g !== from);
    }
    groups = mergeGroups(groups, today.groups);
    added.forEach(x => { if (!groups.some(g => g.id === x.group)) x.group = null; });
    tasks = [...tasks, ...added];
  });
  refreshReports();
  showToast(t('toast-imported', { days: incoming.length, tasks: added.length }));
}

// ── REPORTS MODAL ──
function refreshReports() {
  document.getElementById('reportTodayDate').textContent = friendlyDate();
  document.getElementById('reportTodayTime').textContent = formatTimeFull(getTotalElapsed());
  document.getElementById('reportTodayTasks').innerHTML = renderReportTaskList(snapshotToday());
  let month = '';
  document.getElementById('reportHistory').innerHTML = loadHistory().map(d => {
    const mk = monthKey(d.date), head = mk === month ? '' : `<div class="report-month-divider">${friendlyMonth(mk)}</div>`;
    month = mk;
    return `${head}<div class="report-day-row"><div class="report-day-info"><div class="report-day-date">${friendlyDateFromKey(d.date)}</div><div class="report-day-meta">${d.tasks.length} ${t('lbl-total')} · ${formatTimeFull(d.totalMs || 0)}</div></div><div class="report-day-actions"><button class="report-action-btn" onclick="openDayReport('${d.date}')">${ic('eye')}${t('btn-view-report')}</button><button class="report-action-btn" onclick="downloadHistoryPDF('${d.date}')">${ic('download')}PDF</button></div></div>`;
  }).join('') || `<div class="report-no-history">${t('no-history')}</div>`;
  renderSummary();
}
function openReports() {
  syncState(); render();
  sumOffset = 0;
  refreshReports();
  openModal('reportsOverlay');
}
function renderReportTaskList(list) {
  if (!list.length) return `<div class="report-no-history">${t('no-tasks')}</div>`;
  return list.map(tk => `<div class="modal-summary-item"><div class="modal-task-name">${escHtml(tk.title)}</div><div class="modal-task-status" data-status="${tk.status}">${tSt(tk.status)}</div><div class="modal-task-time">${tk.status === 'idle' ? '—' : formatTimeFull(dayMs(tk))}</div></div>`).join('');
}
function openDayReport(dateStr) {
  const day = loadHistory().find(d => d.date === dateStr); if (!day) return;
  viewingDayKey = dateStr;
  document.getElementById('dayReportTitle').textContent = friendlyDateFromKey(dateStr);
  document.getElementById('dayReportSubtitle').textContent = `${day.tasks.length} ${t('lbl-total')} · ${formatTimeFull(day.totalMs || 0)}`;
  document.getElementById('dayReportContent').innerHTML = renderReportTaskList(day.tasks);
  openModal('dayReportOverlay');
}
function downloadHistoryPDF(dateStr) { const day = loadHistory().find(d => d.date === dateStr); if (day) return downloadPDF(day.tasks, dateStr, day.groups || []); }

// ── MODALS ──
// Open modals stack; only the top one reacts to Escape and Tab.
const MUST_ANSWER = ['newDayOverlay', 'resumeOverlay'];
const modalStack = [];
function openModal(id) {
  if (modalStack.some(m => m.id === id)) return;
  const el = document.activeElement, box = el && el.closest && el.closest('[data-box]');
  modalStack.push({ id, opener: el, spot: box && { box: box.dataset.box, idx: [...box.querySelectorAll('button')].indexOf(el) } });
  const overlay = document.getElementById(id);
  overlay.style.zIndex = 1000 + modalStack.length;
  overlay.classList.add('open');
  const dialog = overlay.querySelector('.modal');
  dialog.scrollTop = 0; dialog.focus();
}
function closeModal(id) {
  const i = modalStack.findIndex(m => m.id === id); if (i < 0) return;
  const [m] = modalStack.splice(i, 1);
  document.getElementById(id).classList.remove('open');
  if (m.opener && m.opener.isConnected) m.opener.focus({ preventScroll: true }); else if (m.spot) focusSpot(m.spot);
}
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  const dialog = overlay.querySelector('.modal');
  dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); dialog.tabIndex = -1;
  dialog.setAttribute('aria-labelledby', dialog.querySelector('.modal-title').id);
  if (!MUST_ANSWER.includes(overlay.id)) overlay.addEventListener('mousedown', e => { if (e.target === overlay) { e.preventDefault(); closeModal(overlay.id); } });
});
document.addEventListener('keydown', e => {
  const top = modalStack[modalStack.length - 1]; if (!top) return;
  if (e.key === 'Escape' && !MUST_ANSWER.includes(top.id)) { e.preventDefault(); closeModal(top.id); }
  if (e.key !== 'Tab') return;
  const dialog = document.querySelector(`#${top.id} .modal`);
  const items = [...dialog.querySelectorAll('button,input,a[href]')].filter(x => !x.disabled && x.offsetParent);
  if (!items.length) { e.preventDefault(); return; }
  const first = items[0], last = items[items.length - 1], at = document.activeElement;
  if (e.shiftKey && (at === first || at === dialog)) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (at === last || !dialog.contains(at))) { e.preventDefault(); first.focus(); }
});

// ── EVENTS ──
const on = (id, fn, type = 'click') => document.getElementById(id).addEventListener(type, fn);
on('addBtn', () => { const i = document.getElementById('taskInput'), v = i.value.trim(); if (v) { addTask(v); i.value = ''; } i.focus(); });
on('taskInput', e => { if (e.key === 'Enter' && !e.isComposing) document.getElementById('addBtn').click(); }, 'keydown');
on('themeToggleBtn', toggleTheme);
on('reportsBtn', openReports);
on('aboutBtn', () => openModal('aboutOverlay'));
on('privacyBtn', () => openModal('privacyOverlay'));
on('aboutCloseBtn', () => closeModal('aboutOverlay'));
on('privacyCloseBtn', () => closeModal('privacyOverlay'));
on('reportsCloseBtn', () => closeModal('reportsOverlay'));
on('reportTodayPdfBtn', () => downloadPDF(snapshotToday(), savedDate, groups));
on('reportTodayClearBtn', () => { closeModal('reportsOverlay'); openModal('confirmClearTodayOverlay'); });
on('confirmClearTodayYes', confirmClearToday);
on('confirmClearTodayNo', () => { closeModal('confirmClearTodayOverlay'); openReports(); });
on('reportsClearHistoryBtn', () => openModal('confirmClearHistoryOverlay'));
on('confirmClearHistoryYes', () => { saveHistory([]); try { localStorage.removeItem(LS_HIST + '_corrupt'); } catch (e) { } closeModal('confirmClearHistoryOverlay'); refreshReports(); });
on('confirmClearHistoryNo', () => closeModal('confirmClearHistoryOverlay'));
on('dayReportDownloadBtn', () => downloadHistoryPDF(viewingDayKey));
on('dayReportCloseBtn', () => closeModal('dayReportOverlay'));
document.querySelectorAll('[data-period]').forEach(b => b.addEventListener('click', () => { sumPeriod = b.dataset.period; sumOffset = 0; renderSummary(); }));
on('summaryPrev', () => { sumOffset--; renderSummary(); });
on('summaryNext', () => { sumOffset++; renderSummary(); });
on('summaryCsvBtn', exportCSV);
on('backupExportBtn', exportBackup);
on('backupImportBtn', () => document.getElementById('backupFile').click());
on('backupFile', async e => { const f = e.target.files[0]; if (f) await importBackup(f); e.target.value = ''; }, 'change');
on('groupCreateBtn', createAndAssignGroup);
on('groupNameInput', e => { if (e.key === 'Enter') createAndAssignGroup(); }, 'keydown');
on('groupRemoveBtn', () => assignGroup(null));
on('groupCancelBtn', () => closeModal('groupOverlay'));
on('editTimeSaveBtn', saveEditTime);
on('editTimeCancelBtn', () => closeModal('editTimeOverlay'));
on('editTimeInput', e => { if (e.key === 'Enter') { e.preventDefault(); saveEditTime(); } }, 'keydown');
on('newDayFreshBtn', () => resolveNewDay('fresh'));
on('newDayCarryBtn', () => { showNewDayStep(2); document.querySelector('#newDayOverlay .modal').focus(); });
on('newDayKeepTimesBtn', () => resolveNewDay('keep'));
on('newDayResetTimesBtn', () => resolveNewDay('reset'));
on('resumeAddBtn', () => resolveGap(true));
on('resumeStopBtn', () => resolveGap(false));

function refreshFromOtherTabs() { if (syncState()) render(); tick(); }
window.addEventListener('storage', e => {
  if (e.key === LS_TODAY || e.key === null) refreshFromOtherTabs();
  if ((e.key === LS_HIST || e.key === LS_TODAY) && modalStack.some(m => m.id === 'reportsOverlay')) refreshReports();
});
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshFromOtherTabs(); else touchSeen(); });
window.addEventListener('pageshow', e => { if (e.persisted) refreshFromOtherTabs(); });
window.addEventListener('pagehide', touchSeen);
setInterval(tick, 1000);
setInterval(touchSeen, 10000);

// ── MIGRATION: dys_v3 cookie → localStorage (dys_today_v4)
// TODO: remove this function once existing users have migrated (~3 months)
function migrateLegacyCookie() {
  const CK = 'dys_v3';
  const match = document.cookie.split('; ').find(r => r.startsWith(CK + '='));
  if (!match) return;
  try {
    const old = JSON.parse(decodeURIComponent(match.slice(CK.length + 1)));
    if (old && old.tasks && old.tasks.length && !readKey(LS_TODAY)) {
      writeKey(LS_TODAY, JSON.stringify({ date: old.date || dateKey(), tasks: old.tasks, groups: [] }));
    }
  } catch (e) { }
  document.cookie = `${CK}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
}

// ── INIT ──
hydrateIcons();
applyTheme(currentTheme);
migrateLegacyCookie();
syncState();
applyLang();
askAboutGap();
render();
tick();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => { });
