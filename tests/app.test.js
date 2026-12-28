// Runs the real page in Chromium with a fake clock.
// cd tests && npm install && npx playwright install chromium && npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const MIN = 60000, HOUR = 60 * MIN;
let server, browser, URL_;

before(async () => {
  server = http.createServer((req, res) => {
    const p = new URL(req.url, 'http://x').pathname, f = path.join(ROOT, p === '/' ? 'index.html' : p);
    if (!fs.existsSync(f)) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'text/plain' }).end(fs.readFileSync(f));
  });
  await new Promise(r => server.listen(0, r));
  URL_ = `http://localhost:${server.address().port}/`;
  browser = await chromium.launch();
});
after(async () => { await browser.close(); server.closeAllConnections(); server.close(); });

async function open({ at = '2026-12-28T10:00:00', storage, ctx, url = URL_, ...opts } = {}) {
  ctx ??= await browser.newContext({ serviceWorkers: 'block', locale: 'en-US', ...opts });
  const page = await ctx.newPage();
  page.errors = [];
  page.on('pageerror', e => page.errors.push(e.message));
  await page.clock.install({ time: new Date(at) });
  if (storage) await page.addInitScript(s => { if (!sessionStorage.seeded) { sessionStorage.seeded = 1; Object.assign(localStorage, s); } }, storage);
  await page.goto(url);
  return page;
}
const add = async (p, title) => { await p.fill('#taskInput', title); await p.press('#taskInput', 'Enter'); };
const state = p => p.evaluate(() => tasks.map(tk => ({ title: tk.title, status: tk.status, min: Math.round(getElapsed(tk) / 6000) / 10, today: Math.round(dayMs(tk) / 6000) / 10 })));
const hist = p => p.evaluate(() => loadHistory().map(d => [d.date, Math.round(d.totalMs / 60000)]));
const isOpen = (p, id) => p.evaluate(i => document.getElementById(i).classList.contains('open'), id);
const dump = p => p.evaluate(() => ({ ...localStorage }));

test('start, pause, finish and restore', async () => {
  const p = await open();
  await add(p, 'A');
  await p.click('.ctrl-btn.start'); await p.clock.runFor(5 * MIN); await p.click('.ctrl-btn.pause');
  await p.clock.runFor(5 * MIN);
  assert.deepEqual(await state(p), [{ title: 'A', status: 'paused', min: 5, today: 5 }]);
  await p.click('.ctrl-btn.finish'); assert.equal((await state(p))[0].status, 'done');
  await p.click('.ctrl-btn.restore'); assert.equal((await state(p))[0].status, 'paused');
  assert.deepEqual(p.errors, []);
});

test('opening Reports does not stop the timer', async () => {
  const p = await open();
  await add(p, 'A'); await p.click('.ctrl-btn.start');
  await p.click('#reportsBtn'); await p.clock.runFor(3 * MIN); await p.keyboard.press('Escape');
  assert.deepEqual(await state(p), [{ title: 'A', status: 'running', min: 3, today: 3 }]);
});

for (const [name, button, min, status] of [['added', '#resumeAddBtn', 121, 'running'], ['discarded', '#resumeStopBtn', 1, 'paused']]) {
  test(`time with the app closed can be ${name}`, async () => {
    const a = await open(); await add(a, 'A'); await a.click('.ctrl-btn.start'); await a.clock.runFor(MIN);
    const b = await open({ at: '2026-12-28T12:01:00', storage: await dump(a) });
    assert.ok(await isOpen(b, 'resumeOverlay'));
    await b.keyboard.press('Escape'); assert.ok(await isOpen(b, 'resumeOverlay'), 'needs an answer');
    await b.click(button);
    const [tk] = await state(b);
    assert.equal(tk.status, status); assert.ok(Math.abs(tk.min - min) <= 0.3, String(tk.min));
  });
}

test('a quick reload keeps the timer running without asking', async () => {
  const p = await open(); await add(p, 'A'); await p.click('.ctrl-btn.start'); await p.clock.runFor(MIN);
  await p.reload();
  assert.ok(!await isOpen(p, 'resumeOverlay')); assert.equal((await state(p))[0].status, 'running');
});

test('data saved by the previous version loads', async () => {
  const at = new Date('2026-12-28T09:00:00').getTime();
  const old = { date: '2026-12-28', groups: [], tasks: [{ id: 1, title: 'old', status: 'running', elapsed: 10 * MIN, startedAt: at, createdAt: at, finishedAt: null, group: null }] };
  const p = await open({ storage: { dys_today_v4: JSON.stringify(old) } });
  await p.click('#resumeStopBtn');
  assert.deepEqual(await state(p), [{ title: 'old', status: 'paused', min: 10, today: 10 }]);
});

test('two tabs do not overwrite each other', async () => {
  const a = await open(); const b = await open({ ctx: a.context() });
  await add(a, 'A'); await add(b, 'B'); await add(a, 'C');
  await a.reload();
  assert.deepEqual((await state(a)).map(x => x.title), ['C', 'B', 'A']);
});

test('midnight splits a running timer between both days', async () => {
  const p = await open({ at: '2026-12-28T23:00:00' });
  await add(p, 'late'); await p.click('.ctrl-btn.start');
  await p.clock.fastForward(3 * HOUR);
  assert.deepEqual(await hist(p), [['2026-12-28', 60]]);
  await p.click('#newDayCarryBtn'); await p.click('#newDayKeepTimesBtn');
  assert.deepEqual(await state(p), [{ title: 'late', status: 'running', min: 180, today: 120 }]);
});

test('unanswered New day survives a reload and another midnight', async () => {
  const p = await open({ at: '2026-12-28T23:00:00' });
  await add(p, 'late'); await p.click('.ctrl-btn.start');
  await p.clock.fastForward(2 * HOUR); await p.reload();
  assert.ok(await isOpen(p, 'newDayOverlay'));
  await p.clock.fastForward(24 * HOUR);
  assert.deepEqual(await hist(p), [['2026-12-29', 1440], ['2026-12-28', 60]]);
  await p.click('#newDayFreshBtn');
  assert.deepEqual(await state(p), [{ title: 'late', status: 'running', min: 60, today: 60 }]);
});

test('carrying over leaves done tasks behind unless asked, and never double counts', async () => {
  const mk = (id, title, status, min) => ({ id, title, status, elapsed: min * MIN, startedAt: null, createdAt: id, finishedAt: null, group: null });
  const storage = { dys_today_v4: JSON.stringify({ date: '2026-12-27', groups: [], tasks: [mk(1, 'open', 'paused', 30), mk(2, 'closed', 'done', 60)] }) };
  let p = await open({ storage });
  await p.click('#newDayCarryBtn'); await p.click('#newDayKeepTimesBtn');
  assert.deepEqual(await state(p), [{ title: 'open', status: 'paused', min: 30, today: 0 }]);
  assert.deepEqual(await hist(p), [['2026-12-27', 90]]);
  p = await open({ storage });
  await p.click('#newDayCarryBtn'); await p.check('#newDayIncludeDone'); await p.click('#newDayResetTimesBtn');
  assert.deepEqual((await state(p)).map(x => [x.title, x.status, x.min]), [['open', 'idle', 0], ['closed', 'idle', 0]]);
});

test('a full store is reported and the day is not dropped', async () => {
  const p = await open({ at: '2026-12-28T23:58:00' });
  await add(p, 'A');
  await p.evaluate(() => { Storage.prototype.setItem = () => { throw new Error('quota'); }; });
  await add(p, 'B');
  assert.ok(await p.evaluate(() => toast.classList.contains('show')));
  await p.clock.runFor(4 * MIN);
  assert.deepEqual((await state(p)).map(x => x.title), ['B', 'A']);
});

test('delete can be undone', async () => {
  const p = await open(); await add(p, 'A'); await add(p, 'B');
  await p.locator('.ctrl-btn.delete').first().click();
  assert.deepEqual((await state(p)).map(x => x.title), ['A']);
  await p.click('#toastAction');
  assert.deepEqual((await state(p)).map(x => x.title), ['B', 'A']);
});

test('time input only accepts real times', async () => {
  const p = await open();
  const r = await p.evaluate(() => ['01:30:00', '05:10', '100:00:00', '1:99:99', '12abc:5', '2:-30:00', ''].map(parseTimeInput));
  assert.deepEqual(r, [90 * MIN, 310000, 100 * HOUR, null, null, null, null]);
});

test('backup restores into an empty browser, merges, and rejects bad files', async () => {
  const day = { date: '2026-12-27', groups: [{ id: 5, name: 'G' }], totalMs: HOUR, tasks: [{ id: 1, title: '<b>x</b>', status: 'done', elapsed: HOUR, group: 5 }] };
  const a = await open({ storage: { dys_history_v4: JSON.stringify([day]) } });
  await add(a, 'today');
  await a.click('#reportsBtn');
  const [d] = await Promise.all([a.waitForEvent('download'), a.click('#backupExportBtn')]);
  const file = await d.path(), b = await open();
  await add(b, 'mine'); await b.click('#reportsBtn');
  const load = async f => { await b.setInputFiles('#backupFile', f); await b.waitForFunction(() => toast.classList.contains('show')); };
  await load({ name: 'b.json', mimeType: 'application/json', buffer: fs.readFileSync(file) });
  await b.waitForFunction(() => tasks.length === 2);
  assert.deepEqual(await hist(b), [['2026-12-27', 60]]);
  await load({ name: 'b.json', mimeType: 'application/json', buffer: fs.readFileSync(file) });
  assert.equal((await state(b)).length, 2);
  const evil = { app: 'doyourstuff', history: [], today: { date: '2026-12-28', tasks: [{ id: '1);alert(1', title: 'x' }], groups: [] } };
  await load({ name: 'e.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(evil)) });
  assert.equal((await state(b)).length, 2);
  await load({ name: 'n.json', mimeType: 'application/json', buffer: Buffer.from('nope') });
  assert.deepEqual(b.errors, []);
});

test('summary groups time and CSV is safe', async () => {
  const mk = (id, title, min, group) => ({ id, title, status: 'done', elapsed: min * MIN, group });
  const groups = [{ id: 5, name: 'Client' }];
  const p = await open({ at: '2026-12-31T10:00:00', storage: { dys_history_v4: JSON.stringify([
    { date: '2026-12-29', groups, totalMs: 90 * MIN, tasks: [mk(1, '=1+1', 60, 5), mk(2, 'say "hi"', 30, null)] },
    { date: '2026-12-01', groups, totalMs: 60 * MIN, tasks: [mk(3, 'z', 60, 5)] }]) } });
  await p.click('#reportsBtn');
  const rows = () => p.locator('.summary-row-label').allInnerTexts().then(a => a.map(s => s.replace(/\s+/g, ' ')));
  assert.deepEqual(await rows(), ['Client 01:00:00 · 67%', 'Ungrouped 00:30:00 · 33%']);
  await p.click('#summaryMonth');
  assert.deepEqual(await rows(), ['Client 02:00:00 · 80%', 'Ungrouped 00:30:00 · 20%']);
  const [d] = await Promise.all([p.waitForEvent('download'), p.click('#summaryCsvBtn')]);
  const csv = fs.readFileSync(await d.path(), 'utf8');
  assert.match(csv, /"'=1\+1"/); assert.match(csv, /"say ""hi"""/); assert.equal(csv.split('\r\n').length, 4);
});

test('PDF: the total and every row stay on the page, for any number of tasks', async () => {
  const p = await open();
  const out = await p.evaluate(async () => {
    await loadJsPDF(); const bad = [], pages = {};
    const proto = jspdf.jsPDF.API, seen = [];
    proto.events.push(['initialized', function () { const f = this.text; this.text = function (s, x, y, ...r) { seen.push([s, y]); return f.call(this, s, x, y, ...r); }; }]);
    for (let n = 0; n <= 60; n++) {
      seen.length = 0;
      const list = Array.from({ length: n }, (_, i) => ({ id: i + 1, title: i ? 'Task ' + i : '🚀 日本', status: 'done', elapsed: 60000, group: i % 2 ? 1 : null }));
      const doc = buildPDF(list, '2026-12-28', [{ id: 1, name: 'G' }]);
      if (seen.some(([s, y]) => y > 278 && y !== 288) || seen.filter(([s]) => /^Task/.test(s)).length !== Math.max(0, n - 1)) bad.push(n);
      pages[n] = doc.getNumberOfPages();
    }
    return { bad, few: pages[5], many: pages[60] };
  });
  assert.deepEqual(out, { bad: [], few: 1, many: 3 });
});

test('a PDF that cannot load says so', async () => {
  const p = await open(); await p.route('**/vendor/*', r => r.abort());
  await p.click('#reportsBtn'); await p.click('#reportTodayPdfBtn');
  await p.waitForFunction(() => toast.classList.contains('show'));
  assert.deepEqual(p.errors, []);
});

test('dialogs trap focus, close with Escape and give focus back', async () => {
  const p = await open(); await add(p, 'A');
  await p.click('.ctrl-btn.group-btn');
  assert.equal(await p.locator('#groupOverlay [role=dialog]').count(), 1);
  for (let i = 0; i < 12; i++) { await p.keyboard.press('Tab'); assert.ok(await p.evaluate(() => groupOverlay.contains(document.activeElement))); }
  await p.keyboard.press('Escape');
  assert.ok(!await isOpen(p, 'groupOverlay'));
  assert.ok(await p.evaluate(() => document.activeElement.classList.contains('group-btn')));
});

test('language, theme, title and canonical follow the visitor', async () => {
  const p = await open({ locale: 'es-MX', colorScheme: 'dark', url: URL_ + '?lang=es' });
  assert.deepEqual(await p.evaluate(() => [document.documentElement.lang, currentTheme, document.title.length > 20, document.querySelector('link[rel=canonical]').href]),
    ['es', 'dark', true, 'https://doyourstuff.com/?lang=es']);
  const q = await open({ locale: 'es-MX' });
  assert.equal(await q.evaluate(() => currentLang), 'es');
});

test('works offline after the first visit', async () => {
  const ctx = await browser.newContext({ serviceWorkers: 'allow' }), p = await ctx.newPage();
  await p.goto(URL_); await p.evaluate(() => navigator.serviceWorker.ready);
  await p.waitForFunction(() => navigator.serviceWorker.controller);
  await ctx.setOffline(true); await p.goto(URL_ + '?lang=es');
  await p.fill('#taskInput', 'offline'); await p.press('#taskInput', 'Enter');
  assert.equal(await p.locator('.task-item').count(), 1);
  await p.evaluate(() => loadJsPDF());
  assert.ok(await p.evaluate(() => !!window.jspdf));
});

test('both languages define the same strings', async () => {
  const p = await open();
  assert.deepEqual(await p.evaluate(() => Object.keys(LANGS.es).filter(k => !(k in LANGS.en)).concat(Object.keys(LANGS.en).filter(k => !(k in LANGS.es)))), []);
});
