// Walks every screen of the web app in headless Chrome, screenshots it, and fails the run when a
// screen throws, renders empty, is missing its content, or when the record -> stop flow shows no
// feedback. Used by .github/workflows/screens.yml.
import puppeteer from 'puppeteer-core';
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, resolve, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const outDir = resolve(root, 'screens');

/* The app is served over http, not file://, because a page with no origin cannot embed a YouTube
   player (YouTube answers error 153). Serving it here also mirrors how the app really loads. */
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.png': 'image/png' };
const server = createServer((req, res) => {
  const path = decodeURIComponent((req.url || '/').split('?')[0]);
  const file = resolve(root, '.' + path);
  if (!file.startsWith(root) || !existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const harness = `http://127.0.0.1:${port}/tools/screens/harness.html`;

const SCREENS = [
  ['home', 'home'],
  ['plan', 'plan'],
  ['lessons', 'lessons'],
  ['level-test', 'test'],
  ['rank', 'rank'],
  ['progress', 'progress'],
  ['review', 'review'],
  ['words', 'words'],
  ['sentences', 'sentences'],
  ['units', 'units'],
  ['ask', 'ask'],
  ['account', 'account'],
  ['settings', 'settings'],
  ['support', 'support'],
  ['updates', 'updates'],
  ['shadow-library', 'shadow'],
  ['shadow-lesson', 'shadowv:en-easy-01'],
  ['shadow-lesson-2', 'shadowv:en-ted-01'],
  ['shadow-typing', 'shadowv:en-easy-02'],
];

/* what each screen must actually show — an empty page with no JS error is not a pass */
const EXPECT = {
  'shadow-lesson': { lesson: true, minSentences: 4 },
  'shadow-lesson-2': { lesson: true, minSentences: 4 },
  'shadow-typing': { lesson: true, minSentences: 4 },
};

const FLOWS = [
  ['shadow-feedback', 'shadowv:en-easy-01', 'record'],
  ['first-open', 'home', 'no-level'],
];

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const only = process.argv[2] || '';

mkdirSync(outDir, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2'],
});

const results = [];

function wire(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e.message)));
  page.on('console', (m) => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (t.indexOf('Failed to load resource') === 0) return;   // a missing thumbnail is not a fault
    errors.push(t.slice(0, 200));
  });
  page.on('response', (r) => {
    if (r.status() === 404 && r.url().indexOf('favicon') < 0) errors.push('404 ' + r.url());
  });
  page.on('requestfailed', (r) => {
    const u = r.url();
    if (u.indexOf('favicon') >= 0) return;
    if ((r.failure() || {}).errorText === 'net::ERR_ABORTED') return;   // iframe torn down on close
    errors.push('failed request: ' + u);
  });
  return errors;
}

for (const [name, route] of SCREENS) {
  if (only && name !== only) continue;
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 900, deviceScaleFactor: 2 });
  const errors = wire(page);
  let ok = true, note = '';
  try {
    await page.goto(`${harness}?screen=${encodeURIComponent(route)}`, { waitUntil: 'load', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 1500));

    const info = await page.evaluate(() => {
      const app = document.getElementById('app');
      return { text: ((app && app.innerText) || '').trim().length, html: (app && app.innerHTML) || '',
               errs: window.__errors || [] };
    });
    if (info.html.length < 40 || info.text < 8) { ok = false; note = 'screen rendered empty'; }
    if (info.errs.length) { ok = false; note = (note ? note + '; ' : '') + info.errs.join(' | '); }

    const exp = EXPECT[name];
    if (exp && exp.lesson) {
      /* the lesson file is fetched on open: give it up to 6s before calling it a failure */
      for (let i = 0; i < 12; i++) {
        const ready = await page.evaluate(() => !!((document.getElementById('sh2Sent') || {}).textContent || '').trim());
        if (ready) break;
        await new Promise((r2) => setTimeout(r2, 500));
      }
      const l = await page.evaluate(() => {
        const sent = ((document.getElementById('sh2Sent') || {}).textContent || '').trim();
        const pill = ((document.getElementById('sh2Pill') || {}).textContent || '');
        const m = pill.match(/من\s*(\d+)/);
        const load = ((document.querySelector('.sh2load') || {}).textContent || '');
        return { sent, total: m ? parseInt(m[1], 10) : 0,
                 player: !!document.querySelector('.sh2frame, #sh2VidBox'),
                 missing: /مش قادر أحمّل|مش موجود/.test(load) };
      });
      if (l.missing) { ok = false; note = 'lesson did not load'; }
      else if (!l.sent) { ok = false; note = 'no sentence on screen'; }
      else if (l.total < exp.minSentences) { ok = false; note = 'only ' + l.total + ' sentences'; }
      else if (!l.player) { ok = false; note = 'no player area'; }
      else note = l.total + ' sentences, first: ' + l.sent.slice(0, 40);
    }

    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    if (errors.length) { ok = false; note = (note ? note + '; ' : '') + errors.slice(0, 3).join(' | '); }
    results.push({ name, route, ok, note, file: `screens/${name}.png` });
  } catch (e) {
    results.push({ name, route, ok: false, note: String(e.message).slice(0, 200), file: '' });
  }
  await page.close();
}

for (const [name, route, flow] of FLOWS) {
  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 900, deviceScaleFactor: 2 });
  const errors = wire(page);
  let ok = true, note = '';
  try {
    await page.goto(`${harness}?screen=${encodeURIComponent(route)}&flow=${flow}`, { waitUntil: 'load', timeout: 30000 });
    await new Promise((r) => setTimeout(r, 7000));
    if (flow === 'no-level') {
      const st = await page.evaluate(() => window.__nolevel || {});
      ok = st.route === 'home' && !!st.home;
      note = ok ? 'opens home without forcing the test, test button present'
                : 'level test still forced: ' + JSON.stringify(st);
    } else {
      const fb = await page.evaluate(() => {
        const ring = document.querySelector('.sh2ring');
        const noteEl = document.querySelector('.sh2note');
        const pct = ring && ring.parentElement ? (ring.parentElement.textContent || '').match(/(\d+)%/) : null;
        return { shown: !!(ring || noteEl), pct: pct ? parseInt(pct[1], 10) : -1,
                 rings: document.querySelectorAll('.sh2ring').length,
                 notes: document.querySelectorAll('.sh2note').length,
                 text: ((noteEl && noteEl.textContent) || '').trim().slice(0, 120),
                 steps: window.__steps || [] };
      });
      ok = !!fb.shown;
      note = ok ? (fb.pct >= 0 ? 'score ' + fb.pct + '%' : 'message: ' + fb.text)
                : 'no result after recording stopped [rings=' + fb.rings + ' notes=' + fb.notes +
                  ' steps=' + fb.steps.join(' / ') + ']';
    }
    await page.screenshot({ path: `${outDir}/${name}.png`, fullPage: true });
    if (errors.length) { ok = false; note = (note ? note + '; ' : '') + errors.slice(0, 2).join(' | '); }
    results.push({ name, route: route + ' (' + flow + ')', ok, note, file: `screens/${name}.png` });
  } catch (e) {
    results.push({ name, route, ok: false, note: String(e.message).slice(0, 200), file: '' });
  }
  await page.close();
}

await browser.close();
server.close();

const bad = results.filter((r) => !r.ok);
const md = [
  '# App screens', '',
  `Generated ${new Date().toISOString()} — ${results.length} screens, ${bad.length} failing.`, '',
  '| screen | route | status |', '|---|---|---|',
  ...results.map((r) => `| ![${r.name}](${r.name}.png) | \`${r.route}\` | ${r.ok ? 'ok' : 'FAIL: ' + r.note} |`),
  '',
].join('\n');
writeFileSync(resolve(outDir, 'index.md'), md);
writeFileSync(resolve(outDir, 'report.json'), JSON.stringify(results, null, 1));

for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name.padEnd(18)} ${r.route}${r.note ? ' — ' + r.note : ''}`);
console.log(`\n${results.length} screens, ${bad.length} failing. Images in screens/`);
if (bad.length) process.exit(1);
