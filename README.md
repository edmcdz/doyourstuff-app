# DoYourStuff

**English** · [Español](README.es.md)

**Do it. Time it. Done.** A daily task tracker with a timer on every task, groups, permanent history and PDF reports. No accounts, no backend, no data in the cloud. In development since 2025.

**[Live site → doyourstuff.com](https://doyourstuff.com/?lang=en)** · [MIT License](LICENSE)

![DoYourStuff main screen showing grouped tasks and their timers](docs/screenshot.png)

---

## Features

- Add the day's tasks and organize them into groups.
- Start, pause, finish and restore tasks.
- Track time per task and for the whole day, and correct a task's time by hand.
- Reorder groups, and tasks within a group.
- Save each day to the history automatically when the date changes.
- Review today and past days, grouped by month, in **Reports**.
- See time by group for the week, the month or all time, and export it to CSV.
- Download a PDF report for any day.
- Save a backup of your data and restore it on another device.
- Undo a deleted task.
- Install it as an app and use it offline.
- Start a new day fresh, or carry tasks over with or without their times.
- Switch between English and Spanish, and between light and dark themes.

---

## Tech stack

A static single-page app in plain HTML, CSS and JavaScript, with no framework and no build step. [jsPDF](https://github.com/parallax/jsPDF) and the [Archivo](https://github.com/Omnibus-Type/Archivo) typeface are served from the site itself, so nothing loads from third parties except Cloudflare Web Analytics.

| File | Purpose |
|---|---|
| `index.html` | App structure, SEO meta tags and modals |
| `styles.css` | Visual design, responsive layout and themes |
| `app.js` | State, timers, groups, i18n, storage, PDF export and events |
| `images/` | App icon and social sharing thumbnail |
| `fonts/`, `vendor/` | Archivo (OFL) and jsPDF (MIT) |
| `sw.js`, `manifest.webmanifest` | Offline support and installation |
| `tests/` | Automated tests |
| `_redirects` | SPA routing rules (Cloudflare Pages) |
| `sitemap.xml` | Bilingual sitemap |

---

## Running locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`. The app opens in the browser's language (Spanish or English) and theme; use the ES/EN switch or the `lang` parameter to change the language.

Use an HTTP server rather than opening `index.html` directly, so that `localStorage` behaves consistently.

### Tests

```bash
cd tests && npm install && npx playwright install chromium && npm test
```

---

## How it works

### Tasks

Each task stores these fields:

```
id          unique timestamp
title       task name
status      idle | running | paused | done
elapsed     accumulated milliseconds
carried     part of elapsed that belongs to earlier days
startedAt   timestamp of the current run, or null
createdAt   creation timestamp
finishedAt  completion timestamp, or null
group       id of the assigned group, or null
```

Starting a task records `startedAt`. Pausing or finishing it adds the time since then to `elapsed`. Finished tasks move to the bottom of their group and can be restored as paused.

### Groups

New tasks go into a default group. The folder button moves a task to another group, creates a new one or removes the task from its group. Groups can be renamed inline and are hidden when they have no tasks.

### New day

When the date changes, the previous day is saved to the history and the app offers to:

1. **Start fresh**, clearing all tasks.
2. **Carry tasks over**, either keeping their accumulated times or resetting them to zero. Completed tasks stay behind unless you ask for them.

A timer running past midnight is split between both days and keeps running. Time kept from earlier days never counts toward the new day's total.

### Reports

Reports shows today's summary and the previous days. Each day can be opened in detail or downloaded as a PDF, which is generated in the browser. Today's tasks can be cleared without saving them to the history, and the full history can be deleted.

### Storage

Everything is kept in the browser's `localStorage`:

| Key | Content |
|---|---|
| `dys_today_v4` | Current day: `{ date, tasks[], groups[], pendingDay? }` |
| `dys_history_v4` | Previous days: `[{ date, tasks[], groups[], totalMs }]` |
| `dys_last_seen` | Last time the app was open with a timer running |
| `dys_default_group` | Id of the default group |
| `dys_lang` | Language (`es` / `en`) |
| `dys_theme` | Theme (`light` / `dark`) |

If a timer is running when the app is closed, it asks whether to count that time when you come back. Open tabs stay in sync.

Backups are JSON files. Restoring one adds missing days and tasks and never overwrites existing ones.

### Internationalization

All interface text lives in the `LANGS` object in `app.js`, including the modals, PDF labels and SEO title and description.

### Design

The logo is a clock whose hands form a check mark. Yellow (`#FFD000`) belongs to the brand and, inside the app, means one thing only: running right now.

---

## Privacy

Your tasks and history never leave your browser. There are no accounts and no database, and you can delete your history at any time from Reports.

---

## Contributing

Questions, bugs and ideas go in [Issues](https://github.com/edmcdz/doyourstuff-app/issues). Forks and pull requests are welcome.

---

## License

Released under the [MIT License](LICENSE) © Edgar M. ([@edmcdz](https://github.com/edmcdz)).

You may use, modify and redistribute this code, including commercially, as long as you **keep the copyright and license notice** in all copies or substantial portions of it.

If you use it in a project, a visible credit is also appreciated:

> Based on [DoYourStuff](https://github.com/edmcdz/doyourstuff-app) by Edgar M.
