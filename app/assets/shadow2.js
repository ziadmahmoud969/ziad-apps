/* ===== Shadowing 3.40 — a real video lesson: watch, read along, record or type, get a score =====
   The screen keeps one YouTube player (an iframe served from the app's own https origin, see
   embed.html) and talks to it with postMessage: the parent sends seek/play/pause, the player
   sends its position back so the live text can follow the words. */

/* the lesson library lives in the repo; a harness can point it at a local folder instead */
const SH2_BASE = (typeof window !== `undefined` && window.SH2_BASE_OVERRIDE)
  ? window.SH2_BASE_OVERRIDE
  : `https://raw.githubusercontent.com/ziadmahmoud969/ziad-apps/main/lessons/shadowing/`;
const SH2_CACHE = `eng_shadow_cache`;
const SH2_EMBED = `https://com.ziad.englishapp/embed.html`;

const SH2I = {
  mic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0"/><line x1="12" y1="18" x2="12" y2="21.5"/></svg>`,
  stop: `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2.5"/></svg>`,
  spk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13L7.5 14.5H4z"/><path d="M16 8.6a5 5 0 0 1 0 6.8"/><path d="M18.6 6a8.5 8.5 0 0 1 0 12"/></svg>`,
  kb: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="3"/><path d="M7 10h.01M11 10h.01M15 10h.01M8 14h8"/></svg>`,
  ref: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><polyline points="20 3.5 20 8.5 15 8.5"/></svg>`,
  chk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7"/></svg>`,
  arr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="6" y2="12"/><polyline points="11.5 6.5 5.5 12 11.5 17.5"/></svg>`,
  chev: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9.5 5.5 16 12 9.5 18.5"/></svg>`,
  play: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>`,
  yt: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.9 4.8 12 4.8 12 4.8s-5.9 0-7.6.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.7.4 7.6.4 7.6.4s5.9 0 7.6-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z"/></svg>`
};

let SH2 = {
  load:`idle`,            // idle | loading | ready | err
  lesson:null,
  i:0,
  mode:`voice`,           // voice | type
  phase:`idle`,           // idle | rec | done
  t:0, dur:0, playing:false,
  rec:false, recName:``, recDur:0,
  live:false, heard:``,
  res:null, score:null, typed:``, msg:``,
  srpoll:null, vid:null, vidFor:``, vidReady:false, vidErr:0, segEnd:0, want:0
};

/* ---------- lesson data: a library of channels, each holding short videos ----------
   The copy inside the app is the fallback; the repo copy (lessons/shadowing/index.json and the
   lesson files next to it) replaces it at startup, so a new video is a commit, not a rebuild. */
function sh2Bundle(){
  if (typeof SHADOW_LIB !== `undefined` && SHADOW_LIB && SHADOW_LIB.channels) return SHADOW_LIB;
  if (typeof SHADOW_DEFAULT !== `undefined` && SHADOW_DEFAULT && SHADOW_DEFAULT.lesson) {
    const l = SHADOW_DEFAULT.lesson;
    return { channels:[{ id:`c1`, name:`Lessons`, kind:`learn`, videos:[{ id:l.id, title:l.title, videoId:l.videoId, file:l.id + `.json`, level:l.level || `A1` }] }],
             lessons:{ [l.id]: l } };
  }
  return { channels:[], lessons:{} };
}
let SHL = { ready:false, channels:[], lessons:{}, files:{}, state:{}, err:`` };

/* the index is small and comes once; each lesson file is fetched the moment it is opened,
   so a library of 200 videos costs one request on open instead of 200 */
function sh2LoadLib(){
  const b = sh2Bundle();
  SHL.channels = b.channels || [];
  SHL.lessons = b.lessons || {};
  SHL.ready = true;
  sh2MapFiles(SHL.channels);
  sh2FetchJson(SH2_BASE + `index.json`).then(function(idx){
    if (!idx || !idx.channels) return;
    SHL.channels = idx.channels;
    sh2MapFiles(idx.channels);
    /* lessons that were waiting for the index can be asked for now */
    Object.keys(SHL.state || {}).forEach(function(k){
      if (SHL.state[k] === `loading` && SHL.files[k]) delete SHL.state[k];
    });
    SHL.err = ``;
    if (route === `shadow` || String(route).indexOf(`shadowv:`) === 0) render();
  }).catch(function(){ /* offline: the bundled library stays */ });
}
function sh2MapFiles(channels){
  SHL.files = SHL.files || {};
  (channels || []).forEach(function(c){
    (c.videos || []).forEach(function(v){ if (v.file) SHL.files[v.id] = v.file; });
  });
}
/* one lesson, on demand. state: undefined (untried) | loading | err */
function sh2LoadLesson(id, force){
  if (!id) return null;
  if (SHL.lessons[id]) return Promise.resolve(SHL.lessons[id]);
  SHL.state = SHL.state || {};
  if (SHL.state[id] === `loading`) return null;
  if (SHL.state[id] === `err` && !force) return null;
  const file = (SHL.files || {})[id];
  /* the index may still be on its way on the very first paint: wait for it instead of failing */
  if (!file) { SHL.state[id] = `loading`; return null; }
  SHL.state[id] = `loading`;
  if (route === `shadowv:` + id) render();
  sh2FetchJson(SH2_BASE + file).then(function(l){
    if (l && l.sentences && l.sentences.length) { SHL.lessons[id] = l; delete SHL.state[id]; }
    else SHL.state[id] = `err`;
    if (route === `shadowv:` + id || route === `shadow`) render();
  }).catch(function(){
    SHL.state[id] = `err`;
    if (route === `shadowv:` + id || route === `shadow`) render();
  });
  return null;
}
function sh2FetchJson(url){
  return new Promise(function(resolve, reject){
    if (typeof netFetch !== `function`) return reject(new Error(`no net`));
    /* the lesson library is served from raw.githubusercontent.com, which caches aggressively:
       a fresh lesson would otherwise stay invisible until the cache expired */
    const bust = url + (url.indexOf(`?`) >= 0 ? `&` : `?`) + `t=` + Date.now();
    netFetch(`GET`, bust, ``, ``, ``).then(function(r){
      if (!r || !r.ok || !r.body) return reject(new Error(`bad`));
      let j = null;
      try { j = JSON.parse(r.body); } catch(e) { return reject(e); }
      resolve(j);
    }).catch(reject);
  });
}
function sh2LessonsList(){ return Object.keys(SHL.lessons || {}).map(function(k){ return SHL.lessons[k]; }); }
function sh2FindLesson(id){
  if (SHL.lessons[id]) return SHL.lessons[id];
  return null;
}
function sh2LessonByVideo(vid){
  const a = sh2LessonsList();
  for (let i = 0; i < a.length; i++) if (a[i].videoId === vid) return a[i];
  return null;
}

/* the user's level first, then the neighbouring one, then everything else (nothing is hidden) */
function sh2LvRank(lv){
  const me = ST.level || `A1`;
  const order = { A1:[`A1`,`A2`,`B1`], A2:[`A2`,`A1`,`B1`], B1:[`B1`,`A2`,`A1`] };
  const r = (order[me] || order.A1).indexOf(lv || `A1`);
  return r < 0 ? 3 : r;
}
function sh2LvColor(lv){
  return lv === `A1` ? `#1F9D63` : lv === `A2` ? `#B98509` : `#6B3FF2`;
}

/* ---------- lesson helpers ---------- */
function sh2List(){ return (SH2.lesson && SH2.lesson.sentences) || []; }
function sh2Index(){ const n = sh2List().length; if (!n) return 0; if (SH2.i >= n) SH2.i = n - 1; if (SH2.i < 0) SH2.i = 0; return SH2.i; }
function sh2Cur(){ return sh2List()[sh2Index()] || null; }
function sh2Words(x){ return String((x && x.en) || ``).split(/\s+/).filter(Boolean); }
function sh2Key(i){ return `sh2-` + ((SH2.lesson && SH2.lesson.id) || `l`) + `-` + i; }
function sh2HasRec(i){ return !!nativeCall(`recHas`, [sh2Key(i)]); }
function sh2RecDurOf(i){
  /* the bridge answers in milliseconds; everything on screen works in seconds */
  try { const d = parseInt(nativeCall(`recDur`, [sh2Key(i)]) || 0, 10) || 0; return Math.round(d / 100) / 10; } catch(e) { return 0; }
}
function sh2mmss(sec){
  const s = Math.max(0, Math.round(sec || 0));
  return Math.floor(s / 60) + `:` + ((s % 60) < 10 ? `0` : ``) + (s % 60);
}
function sh2Today(){
  const d = dayKey(new Date());
  if (!ST.shadow || ST.shadow.day !== d) ST.shadow = { day:d, ids:{} };
  if (!ST.shadow.ids) ST.shadow.ids = {};
  return ST.shadow;
}
function shDoneToday(){ return Object.keys(sh2Today().ids).length; }
function sh2Mark(i){
  const t = sh2Today();
  t.ids[sh2Key(i)] = 1;
  saveState();
}

/* any exception inside the training screen must show as a line on the screen, never as silence */
function sh2SafeRender(){
  try { render(); }
  catch(e){
    try {
      const app = document.getElementById(`app`);
      if (app) app.insertAdjacentHTML(`beforeend`, `<div class="sh2note sh2crash">خطأ داخلي: ${esc(String((e && e.message) || e))}</div>`);
    } catch(e2) { }
  }
}

/* ---------- the player ---------- */
function sh2EmbedSrc(){
  const l = SH2.lesson;
  return SH2_EMBED + `?v=` + encodeURIComponent((l && l.videoId) || ``);
}
/* keep the iframe alive across renders: it is moved, never re-created */
function sh2ParkPlayer(){
  if (!SH2.vid) return;
  let dock = document.getElementById(`sh2Dock`);
  if (!dock) {
    dock = document.createElement(`div`);
    dock.id = `sh2Dock`;
    dock.style.cssText = `position:absolute;left:-9999px;top:0;width:1px;height:1px;overflow:hidden`;
    document.body.appendChild(dock);
  }
  if (SH2.vid.parentNode !== dock) dock.appendChild(SH2.vid);
}
function sh2Mount(){
  const box = document.getElementById(`sh2VidBox`);
  if (!box || !SH2.lesson) return;
  if (SH2.vidFail) { if (SH2.vid) { try { SH2.vid.parentNode.removeChild(SH2.vid); } catch(e) { } SH2.vid = null; } return; }
  const want = sh2EmbedSrc();
  if (SH2.vid && SH2.vidFor === want) {
    /* the player is parked off-screen while the screen re-renders; moving it back inside the
       same document keeps its playback state, so nothing reloads and the second is kept */
    if (SH2.vid.parentNode !== box) box.insertBefore(SH2.vid, box.firstChild);
    return;
  }
  if (SH2.vid) { try { SH2.vid.parentNode.removeChild(SH2.vid); } catch(e) { } SH2.vid = null; }
  const f = document.createElement(`iframe`);
  f.setAttribute(`allow`, `autoplay; encrypted-media; picture-in-picture`);
  f.setAttribute(`allowfullscreen`, `true`);
  f.setAttribute(`referrerpolicy`, `strict-origin-when-cross-origin`);
  f.setAttribute(`frameborder`, `0`);
  f.className = `sh2frame`;
  f.src = want;
  box.insertBefore(f, box.firstChild);
  SH2.vid = f;
  SH2.vidFor = want;
  SH2.vidErr = 0; SH2.vidFail = false;
  SH2.resumeAt = SH2.t > 0.3 ? SH2.t : null;
  /* a player that never reports back (no network, interception refused) gets the fallback button */
  clearTimeout(SH2.readyTimer);
  SH2.readyTimer = setTimeout(function(){
    if (!SH2.vidReady && (route === `shadow` || String(route).indexOf(`shadowv:`) === 0)) {
      SH2.vidErr = SH2.vidErr || 99;
      SH2.vidFail = true;
      render();
    }
  }, 6000);
}
function sh2Cmd(c, t){
  try { if (SH2.vid && SH2.vid.contentWindow) SH2.vid.contentWindow.postMessage({ sh:`cmd`, c:c, t:t }, `*`); } catch(e) {}
}
window.addEventListener(`message`, function(ev){
  const m = ev.data;
  if (!m || typeof m !== `object` || !m.sh) return;
  if (m.sh === `ready`) {
    SH2.vidReady = true; SH2.dur = m.d || 0;
    clearTimeout(SH2.readyTimer);
    if (SH2.resumeAt) { sh2Cmd(`seek`, SH2.resumeAt); SH2.resumeAt = null; }
    sh2Paint();
    return;
  }
  if (m.sh === `err`) { SH2.vidErr = m.code || 1; SH2.vidFail = true; render(); return; }
  if (m.sh === `plain`) { SH2.vidReady = true; sh2Paint(); return; }
  if (m.sh === `state`) { SH2.playing = (m.s === 1 || m.s === 3); sh2Paint(); return; }
  if (m.sh === `time`) {
    SH2.t = m.t || 0;
    if (m.d) SH2.dur = m.d;
    if (SH2.segEnd && SH2.t >= SH2.segEnd - 0.05) { SH2.segEnd = 0; sh2Cmd(`pause`); }
    if (SH2.playing) sh2Follow();
    sh2Paint();
  }
});
/* while the video runs, the lesson follows the sentence being spoken */
function sh2Follow(){
  const list = sh2List();
  for (let k = 0; k < list.length; k++) {
    if (SH2.t >= list[k].start - 0.15 && SH2.t < list[k].end + 0.35) {
      if (SH2.i !== k && SH2.phase !== `done`) { SH2.i = k; sh2Texts(); }
      return;
    }
  }
}
/* the banner and the live text follow the current sentence in place */
function sh2Texts(){
  const x = sh2Cur();
  if (!x) return;
  const list = sh2List();
  const se = document.getElementById(`sh2Sent`);
  if (se) se.textContent = x.en;
  const ip = document.getElementById(`sh2Ipa`);
  if (ip) ip.textContent = x.ipa || ``;
  const ar = document.querySelector(`.sh2tar`);
  if (ar) ar.textContent = x.ar || ``;
  const pl = document.getElementById(`sh2Pill`);
  if (pl) pl.innerHTML = `<i></i>التدريب · المقطع ${sh2Index() + 1} من ${list.length}`;
  const tm = document.getElementById(`sh2Times`);
  if (tm) tm.innerHTML = `<span dir="ltr">0:00</span><span dir="ltr">${sh2mmss(x.end - x.start)}</span>`;
  const lt = document.getElementById(`sh2LT`);
  if (lt) {
    lt.innerHTML = sh2Words(x).map(function(w, k){
      return `<span class="w" data-w="${k}">` + esc(w) + `</span>`;
    }).join(` `);
  }
  sh2Paint();
}
/* the word being said right now gets the yellow mark, spread over the sentence by word length */
function sh2WordAt(x, t){
  const ws = sh2Words(x);
  if (!ws.length) return -1;
  const a = x.start, b = x.end;
  if (t < a - 0.2 || t > b + 0.4) return -1;
  const wt = ws.map(function(w){ return Math.max(2, w.replace(/[^A-Za-z']/g, ``).length); });
  const total = wt.reduce(function(p, c){ return p + c; }, 0);
  const f = Math.max(0, Math.min(0.999, (t - a) / Math.max(0.2, b - a)));
  let run = 0;
  for (let k = 0; k < ws.length; k++) {
    run += wt[k] / total;
    if (f <= run) return k;
  }
  return ws.length - 1;
}
function sh2Paint(){
  const x = sh2Cur();
  if (!x) return;
  const box = document.getElementById(`sh2LT`);
  if (box) {
    const k = SH2.playing || SH2.phase === `done` ? sh2WordAt(x, SH2.t) : -1;
    const ws = box.querySelectorAll(`.w`);
    for (let i = 0; i < ws.length; i++) ws[i].classList.toggle(`on`, i === k);
  }
  const bar = document.getElementById(`sh2Prog`);
  if (bar && SH2.dur) bar.style.width = Math.max(0, Math.min(100, SH2.t / SH2.dur * 100)) + `%`;
  const tc = document.getElementById(`sh2Time`);
  if (tc) tc.textContent = sh2mmss(SH2.t) + ` / ` + sh2mmss(SH2.dur);
  const ov = document.getElementById(`sh2ToggleBtn`);
  if (ov) {
    ov.classList.toggle(`on`, !!SH2.playing);
    const b = ov.querySelector(`.sh2vbtn`);
    if (b) b.innerHTML = SH2.playing
      ? `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7.5" y="5.5" width="3.4" height="13" rx="1.4"/><rect x="13.1" y="5.5" width="3.4" height="13" rx="1.4"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 5.2v13.6L19.5 12z"/></svg>`;
  }
  const wv = document.getElementById(`sh2Wave`);
  if (wv) wv.classList.toggle(`rec`, !!SH2.rec);
  if (SH2.rec) sh2WaveTick();
}
let SH2_WT = 0;
function sh2WaveTick(){
  const wv = document.getElementById(`sh2Wave`);
  if (!wv) return;
  const bars = wv.querySelectorAll(`i`);
  for (let i = 0; i < bars.length; i++) {
    const base = 0.28 + 0.62 * Math.abs(Math.sin((i + 1) * 1.7 + SH2_WT));
    bars[i].style.height = Math.round(8 + base * 34) + `px`;
  }
  SH2_WT += 0.28;
}


/* ---------- word by word comparison (kept from 3.38: the phone hears, we align) ---------- */
function shWords(x){ return String((x && x.en) || ``).split(/\s+/).filter(Boolean); }
function shNormWord(w){ return String(w || ``).toLowerCase().replace(/[^a-z0-9']/g, ``); }
function shLev(a, b){
  const m = a.length, n = b.length;
  if (Math.abs(m - n) > 1) return 9;
  let prev = [], cur = [];
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    cur[0] = i;
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur.slice();
  }
  return prev[n];
}
function shSame(a, b){
  if (!a || !b) return false;
  if (a === b) return true;
  // the phone often hears "where" as "were" or "we" for "we": allow one letter on real words
  if (a.length >= 4 && b.length >= 4 && shLev(a, b) <= 1) return true;
  return false;
}
/* word by word, in order: which words of the sentence the phone heard */
function shCompare(target, heard){
  const tw = shWords({ en:target }).map(shNormWord).filter(Boolean);
  const hw = sqNorm(heard).map(shNormWord).filter(Boolean);
  const n = tw.length, m = hw.length;
  const dp = [];
  for (let i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      dp[i][j] = shSame(tw[i - 1], hw[j - 1])
        ? dp[i - 1][j - 1] + 1
        : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
  }
  const marks = new Array(n).fill(false);
  let i = n, j = m;
  while (i > 0 && j > 0) {
    if (shSame(tw[i - 1], hw[j - 1]) && dp[i][j] === dp[i - 1][j - 1] + 1) { marks[i - 1] = true; i--; j--; }
    else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
    else j--;
  }
  const raw = shWords({ en:target });
  const missed = [];
  marks.forEach(function(ok, k){ if (!ok) missed.push(raw[k]); });
  return { marks:marks, missed:missed, words:raw, got:hw.length };
}
/* ---------- recording + scoring ---------- */
function sh2DiagText(){
  try {
    const raw = String(nativeCall(`micDiag`) || ``);
    if (!raw) return ``;
    const d = JSON.parse(raw);
    const bits = [];
    bits.push(`إذن: ${d.perm === `granted` ? `متاح` : d.asked ? `مرفوض` : `لسه متسألش`}`);
    if (d.recErr) bits.push(`خطأ التسجيل: ${d.recErr}`);
    if (d.sdk) bits.push(`أندرويد ${d.sdk}`);
    return bits.join(` · `);
  } catch(e) { return ``; }
}
/* one tap, then a visible answer every time: arming, recording, denied, or a real error line */
function sh2MicTap(){
  if (SH2.phase === `rec`) { sh2StopRec(); return; }
  if (SH2.arming) return;
  SH2.arming = true;
  SH2.needPerm = false;
  SH2.diag = ``;
  SH2.msg = `بجهّز المايك…`;
  render();
  setTimeout(sh2MicGo, 40);
}
function sh2MicGo(){
  SH2.arming = false;
  let st = `denied`;
  try { st = String(nativeCall(`micState`) || `denied`); } catch(e) { st = `denied`; }
  if (st === `granted`) { sh2StartRec(); return; }
  if (st === `unknown`) {
    try { nativeCall(`askMic`); } catch(e) { }
    SH2.msg = `مستني إذن المايك من الموبايل…`;
    render();
    let n = 0;
    if (SH2.poll) clearInterval(SH2.poll);
    SH2.poll = setInterval(function(){
      n++;
      const s2 = String(nativeCall(`micState`) || ``);
      if (s2 === `granted`) { clearInterval(SH2.poll); SH2.poll = null; SH2.msg = ``; sh2StartRec(); return; }
      if (s2 === `denied` || n > 40) {
        clearInterval(SH2.poll); SH2.poll = null;
        sh2NeedPerm(`إذن المايك مرفوض. فعّله من إعدادات التطبيق وجرّب تاني.`);
      }
    }, 400);
    return;
  }
  sh2NeedPerm(`إذن المايك مرفوض. فعّله من إعدادات التطبيق وجرّب تاني.`);
}
function sh2NeedPerm(text){
  SH2.needPerm = true;
  SH2.msg = text;
  SH2.diag = sh2DiagText();
  render();
}
function sh2StartRec(){
  const i = sh2Index();
  if (!sh2Cur()) return;
  sh2Cmd(`pause`);
  sh2StopSpeakAll();
  let ok = false, why = ``;
  try { ok = !!nativeCall(`recStart`, [sh2Key(i)]); } catch(e) { why = String(e && e.message ? e.message : e); }
  const srOk = String(nativeCall(`srReady`) || `no`) !== `no`;
  SH2.noFile = !ok;
  SH2.noSr = !srOk;
  if (!ok && !srOk) {
    SH2.needPerm = false;
    SH2.msg = `مش قادر أشغّل التسجيل ولا تعرّف الصوت على الموبايل ده.`;
    SH2.diag = (why ? `recStart: ${why} · ` : ``) + sh2DiagText();
    render();
    return;
  }
  SH2.rec = true;
  SH2.phase = `rec`;
  SH2.res = null; SH2.score = null; SH2.diag = ``;
  SH2.heard = ``; SH2.live = false;
  SH2.recStart = Date.now();
  SH2.speakStart = 0; SH2.speakEnd = 0;
  setTimeout(function(){
    const b = document.querySelector(`.sh2mic`);
    if (b && b.scrollIntoView) b.scrollIntoView({ block:`center`, behavior:`smooth` });
  }, 80);
  SH2.msg = ok ? `بسجّل… اتكلم عادي ودوس تاني لما تخلص.`
               : `التسجيل الصوتي مش متاح، بس بسمعك عشان أحسب النتيجة. اتكلم ودوس تاني.`;
  if (srOk) {
    setTimeout(function(){
      if (SH2.phase !== `rec`) return;
      let sok = false;
      try { sok = !!nativeCall(`srStart`); } catch(e) { sok = false; }
      if (sok) {
        SH2.live = true;
        if (SH2.poll) clearInterval(SH2.poll);
        SH2.poll = setInterval(sh2SrPoll, 250);
      } else {
        SH2.noSr = true;
        SH2.srErr = `start`;
      }
    }, 350);
  }
  render();
}
function sh2SrPoll(){
  const _now = Date.now();
  if (SH2.phase !== `rec` && !SH2.live) { if (SH2.poll) { clearInterval(SH2.poll); SH2.poll = null; } return; }
  const raw = String(nativeCall(`srGet`) || ``);
  const st = raw.split(`|`)[0];
  if (st === `listening` || st === `starting` || st === ``) {
    const h = String(nativeCall(`srHeard`) || ``);
    if (h && h !== SH2.heard) {
      if (!SH2.speakStart) SH2.speakStart = _now;
      SH2.speakEnd = _now;
      SH2.heard = h;
      const box = document.getElementById(`sh2Heard`);
      if (box) box.textContent = h;
    }
    return;
  }
  SH2.live = false;
  if (SH2.poll) { clearInterval(SH2.poll); SH2.poll = null; }
  if (st === `done`) SH2.heard = raw.split(`|`).slice(1).join(`|`);
  else SH2.srErr = raw.split(`|`)[1] || ``;
}
function sh2StopRec(){
  try { sh2StopRecInner(); }
  catch(e){
    /* whatever breaks, the learner sees an answer instead of a silent screen */
    SH2.rec = false; SH2.phase = `done`;
    SH2.msg = `حصلت مشكلة وأنا بجهّز النتيجة. جرّب تسجّل تاني.`;
    SH2.diag = String((e && e.message) || e);
    sh2SafeRender();
  }
}
function sh2StopRecInner(){
  const i = sh2Index();
  let name = ``;
  if (!SH2.noFile) { try { name = String(nativeCall(`recStop`) || ``); } catch(e) { } }
  /* from the first word the recogniser heard to the last one, so silence does not drag the pace down */
  const userDur = (SH2.speakStart && SH2.speakEnd)
    ? Math.max(0.4, (SH2.speakEnd - SH2.speakStart) / 1000)
    : (Date.now() - (SH2.recStart || Date.now())) / 1000;
  SH2.rec = false;
  SH2.recName = name || sh2Key(i);
  try { nativeCall(`srStop`); } catch(e) {}
  SH2.phase = `done`;
  SH2.msg = `بجهّز النتيجة…`;
  sh2SafeRender();
  let n = 0;
  const wait = setInterval(function(){
    n++;
    const raw = String(nativeCall(`srGet`) || ``);
    const st = raw.split(`|`)[0];
    if (st === `done` || st === `err` || st === `idle` || n > 8) {
      clearInterval(wait);
      if (st === `done`) SH2.heard = raw.split(`|`).slice(1).join(`|`);
      else if (st === `err`) SH2.srErr = raw.split(`|`)[1] || ``;
      sh2FinishRec(i, userDur);
    }
  }, 250);
}
function sh2FinishRec(i, userDur){
  const x = sh2List()[i];
  SH2.msg = ``;
  SH2.diag = ``;
  SH2.recDur = sh2RecDurOf(i) || (SH2.noFile ? 0 : userDur);
  if (x && SH2.heard) {
    SH2.score = sh2Score(x, SH2.heard, userDur);
    SH2.res = { marks:SH2.score.marks, missed:SH2.score.missed, words:SH2.score.words };
    sh2Mark(i);
    if (SH2.noFile) SH2.msg = `النتيجة اتحسبت من صوتك، بس الملف الصوتي مش اتسجّل فمش هتقدر تسمع نفسك.`;
  } else if (x && SH2.noSr) {
    SH2.msg = `الموبايل ده مفيهوش تعرّف صوت، فمش هقدر أحسب النتيجة. سجّلتك محفوظة — اسمعها وقارنها بالأصل.`;
    if (!SH2.noFile) sh2Mark(i);
  } else if (x && SH2.noFile) {
    SH2.msg = `مش قادر أسجّل ولا أسمعك. جرّب تقفل أي تطبيق تاني بيستخدم المايك، أو راجع إذن المايك.`;
    SH2.diag = sh2DiagText();
  } else {
    const code = String(SH2.srErr || ``);
    /* 3 = the recogniser could not reach its service, 8 = it was busy, 7/6 = nothing heard, 9 = mic blocked */
    SH2.msg = (code === `3`)
      ? `تعرّف الصوت محتاج نت أو خدمة مش متاحة على الموبايل. النتيجة مش هتتحسب من غيرها.`
      : (code === `8`)
        ? `المايك مشغول بتطبيق تاني. اقفل التطبيق ده وجرّب تاني.`
        : (code === `9`)
          ? `المايك مقفول. فعّله من إعدادات التطبيق.`
          : `مسمعتش حاجة واضحة. جرّب تسجّل تاني وقول الجملة أوضح.`;
    if (code === `9`) SH2.needPerm = true;
  }
  SH2.srErr = ``;
  SH2.noSr = false;
  if (!SH2.score && !SH2.msg) SH2.msg = `مش قادر أحسب النتيجة المرة دي. جرّب تسجّل تاني.`;
  sh2SafeRender();
}
function sh2Score(x, heard, userDur){
  const r = shCompare(x.en, heard);
  const total = r.words.length || 1;
  const matched = r.marks.filter(Boolean).length;
  const heardN = r.got || 0;
  const pron = Math.round(matched / total * 100);
  const completion = Math.round(Math.min(1, heardN / total) * 100);
  /* pace: words per minute, the phone's words against the sentence's own speed */
  const refDur = Math.max(0.6, (x.end - x.start));
  const refWpm = Math.round(total / refDur * 60);
  const myDur = Math.max(0.4, userDur || refDur);
  const myWpm = Math.round(heardN / myDur * 60);
  const pace = Math.max(0, Math.min(100, Math.round(100 - Math.abs(myWpm - refWpm) / Math.max(20, refWpm) * 100)));
  const overall = Math.max(0, Math.min(100, Math.round(0.5 * pron + 0.3 * pace + 0.2 * completion)));
  /* what was said wrong or left out: sentence words the phone never matched,
     and heard words that belong to no word of the sentence */
  const missed = r.missed.slice(0);
  const want = r.words.map(function(w){ return shNormWord(w); }).filter(Boolean);
  const got = String(heard || ``).split(/\s+/).map(shNormWord).filter(Boolean);
  const extra = got.filter(function(w){
    for (let i = 0; i < want.length; i++) if (shSame(w, want[i])) return false;
    return true;
  }).slice(0, 8);
  return { pron:pron, pace:pace, completion:completion, overall:overall,
           refWpm:refWpm, myWpm:myWpm, missed:missed, extra:extra,
           marks:r.marks, words:r.words };
}
/* typing mode: the typed sentence is compared with the original right on the phone */
function sh2CheckTyped(){
  const x = sh2Cur();
  if (!x) return;
  const typed = String(SH2.typed || ``).trim();
  if (!typed) { SH2.msg = `اكتب الجملة الأول.`; render(); return; }
  const r = shCompare(x.en, typed);
  const total = r.words.length || 1;
  const matched = r.marks.filter(Boolean).length;
  const typedN = typed.split(/\s+/).filter(Boolean).length;
  const pron = Math.round(matched / total * 100);
  const completion = Math.round(Math.min(1, typedN / total) * 100);
  const extra = String(typed).split(/\s+/).map(shNormWord).filter(Boolean).filter(function(w){
    return !r.words.map(function(x){ return shNormWord(x); }).some(function(t){ return shSame(w, t); });
  }).slice(0, 8);
  SH2.score = { pron:pron, pace:-1, completion:completion,
                overall:Math.round(0.65 * pron + 0.35 * completion),
                missed:r.missed, extra:extra, marks:r.marks, words:r.words };
  SH2.res = { marks:r.marks, missed:r.missed, words:r.words };
  SH2.phase = `done`;
  SH2.msg = ``;
  sh2Mark(sh2Index());
  render();
}

/* ---------- sound helpers ---------- */
function sh2StopSpeakAll(){
  try { nativeCall(`stopSpeak`); } catch(e) {}
  try { nativeCall(`recStopPlay`); } catch(e) {}
}
function sh2Toggle(){
  if (SH2.playing) { sh2Cmd(`pause`); SH2.playing = false; sh2Paint(); return; }
  const x = sh2Cur();
  let t = SH2.t;
  if (x && (t < x.start - 0.4 || t > x.end + 1)) t = x.start;
  sh2Cmd(`play`, t);
  SH2.playing = true;
  sh2Paint();
}
function sh2PlaySentence(){
  const x = sh2Cur();
  if (!x) return;
  sh2StopSpeakAll();
  SH2.segEnd = x.end;
  sh2Cmd(`play`, x.start);
  SH2.msg = ``;
}
function sh2PlayRec(){
  const i = sh2Index();
  if (!sh2HasRec(i)) { SH2.msg = `لسه مفيش تسجيل محفوظ للجملة دي.`; render(); return; }
  sh2StopSpeakAll();
  const ok = nativeCall(`recPlay`, [sh2Key(i)]);
  if (!ok) { SH2.msg = `مش قادر أشغّل التسجيل ده. سجّل الجملة تاني.`; render(); }
}
/* «سمّعني» is always the original sentence — the video's own audio, or the phone's English voice.
   The user's own recording is played only by its own button (data-sh2recplay). */
function sh2Hear(){
  const x = sh2Cur();
  if (!x) return;
  sh2StopSpeakAll();
  if (SH2.vidReady) { sh2PlaySentence(); return; }
  ttsSpeak(x.en);
}
function sh2Next(d){
  if (SH2.rec || SH2.phase === `rec`) { try { nativeCall(`recStop`); } catch(e) { } SH2.rec = false; }
  if (SH2.poll) { clearInterval(SH2.poll); SH2.poll = null; }
  try { nativeCall(`srCancel`); } catch(e) { }
  SH2.live = false;
  sh2StopSpeakAll();
  sh2Cmd(`pause`);
  const n = sh2List().length;
  if (!n) return;
  const sameLayout = (SH2.phase === `idle`);
  SH2.i = (sh2Index() + (d || 1) + n) % n;
  SH2.phase = `idle`; SH2.res = null; SH2.score = null; SH2.typed = ``; SH2.msg = ``;
  if (sameLayout) sh2Texts();
  else render();
  window.scrollTo(0, 0);
}
function sh2Again(){
  sh2StopSpeakAll();
  SH2.phase = `idle`; SH2.res = null; SH2.score = null; SH2.msg = ``; SH2.typed = ``;
  render();
}
function sh2Retry(){
  const id = (route.indexOf(`shadowv:`) === 0) ? route.slice(8) : ``;
  SH2.load = `idle`;
  SH2.missing = ``;
  if (id && SHL.state) delete SHL.state[id];
  if (id && (SHL.files || {})[id]) { sh2LoadLesson(id, true); render(); return; }
  SHL.ready = false;
  sh2LoadLib();
  render();
}
function sh2Mode(m){
  if (SH2.mode === m) return;
  if (SH2.rec) { try { nativeCall(`recStop`); } catch(e) {} SH2.rec = false; }
  try { nativeCall(`srStop`); nativeCall(`srCancel`); } catch(e) { }
  if (SH2.poll) { clearInterval(SH2.poll); SH2.poll = null; }
  SH2.live = false;
  sh2StopSpeakAll();
  SH2.mode = m;
  SH2.phase = `idle`; SH2.res = null; SH2.score = null; SH2.msg = ``;
  render();
}
function sh2TypeInput(v){
  SH2.typed = v;
  const x = sh2Cur();
  const c = document.getElementById(`sh2Count`);
  if (c && x) c.textContent = String(v.length) + ` من ` + String(x.en.length) + ` حرف`;
}
function shLeave(){
  try { sh2StopSpeakAll(); } catch(e) {}
  if (SH2.poll) { clearInterval(SH2.poll); SH2.poll = null; }
  if (SH2.srpoll) { clearInterval(SH2.srpoll); SH2.srpoll = null; }
  if (SH2.readyTimer) { clearTimeout(SH2.readyTimer); SH2.readyTimer = null; }
  if (SH2.rec) { try { nativeCall(`recStop`); } catch(e) {} SH2.rec = false; }
  try { nativeCall(`srCancel`); } catch(e) {}
  try { sh2Cmd(`pause`); } catch(e) {}
  SH2.live = false;
  SH2.segEnd = 0;
  if (SH2.vid) { try { SH2.vid.parentNode.removeChild(SH2.vid); } catch(e) {} SH2.vid = null; SH2.vidFor = ``; }
  SH2.phase = `idle`; SH2.res = null; SH2.score = null; SH2.msg = ``;
}


/* ---------- the library: channels, and the short videos inside them ---------- */
function sh2Dur(v){ return v.minutes ? v.minutes + ` د` : ``; }
function shLibraryHTML(){
  if (!SHL.ready) sh2LoadLib();
  const me = ST.level || `A1`;
  const chans = (SHL.channels || []).slice().sort(function(a, b){
    const ra = Math.min.apply(null, (a.videos || []).map(function(v){ return sh2LvRank(v.level); }).concat([9]));
    const rb = Math.min.apply(null, (b.videos || []).map(function(v){ return sh2LvRank(v.level); }).concat([9]));
    return ra - rb;
  });
  if (!chans.length) return topBar(`الشادونج`) + `<div class="note">مفيش فيديوهات لسه.</div>`;
  const KIND = { learn:`إنجليزي حقيقي من غير شرح`, movie:`مشاهد من أفلام`, theatre:`مسرحيات`, cartoon:`كرتون وأنيميشن` };
  const blocks = chans.map(function(c){
    const vids = (c.videos || []).slice().sort(function(a, b){ return sh2LvRank(a.level) - sh2LvRank(b.level); });
    return `<div class="shlch">
      <div class="shlhead">
        <div class="shlav" style="background:${c.tint || `#6B3FF2`}">${esc((c.name || `?`).slice(0, 1))}</div>
        <div class="shlht"><b>${esc(c.name || ``)}</b><span>${esc(KIND[c.kind] || c.kind || ``)}</span></div>
        <span class="shln">${vids.length} فيديو</span>
      </div>
      <div class="shlrow">${vids.map(function(v){
        const lv = v.level || `A1`;
        return `<button class="shlcard" data-go="shadowv:${esc(v.id)}">
          <span class="shlthumb"><img loading="lazy" src="https://i.ytimg.com/vi/${esc(v.videoId)}/mqdefault.jpg" alt="">
            <i class="shllv" style="background:${sh2LvColor(lv)}">${esc(lv)}</i>
            ${v.minutes ? `<i class="shlmin" dir="ltr">${v.minutes}:00</i>` : ``}</span>
          <span class="shlt" dir="ltr">${esc(v.title || ``)}</span>
          <span class="shls">${sh2SentsLabel(v.id)}</span>
        </button>`;
      }).join(``)}</div>
    </div>`;
  }).join(``);
  return topBar(`الشادونج`) + `
    <div class="shlintro">
      <b>اتكلم زي ما بتسمع</b>
      <span>فيديوهات قصيرة حقيقية — اسمع، اقرا مع الكلام، سجّل صوتك أو اكتب، وخد نتيجتك.</span>
      <div class="shlmylv"><span>مستواك</span><b>${esc(me)}</b><span>والفيديوهات الأقرب لمستواك فوق</span></div>
    </div>
    ${blocks}
    <div class="foot">كل فيديو مشهد قصير من قناة حقيقية، والكابشنز بتاعته محفوظة عندنا بالتوقيتات.</div>`;
}
function sh2Sents(id){
  const l = SHL.lessons[id];
  return (l && l.sentences) ? l.sentences.length : 0;
}
function sh2SentsLabel(id){
  const n = sh2Sents(id);
  if (n) return n + ` جمل`;
  const st = (SHL.state || {})[id];
  if (st === `loading`) return `جارٍ التحميل…`;
  if (st === `err`) return `مش متاح دلوقتي`;
  return `افتح للتحميل`;
}

/* ---------- the screen ---------- */
function sh2Ring(pct){
  const r = 46, c = 2 * Math.PI * r;
  const on = Math.max(0, Math.min(100, pct)) / 100 * c;
  return `<svg viewBox="0 0 110 110" class="sh2ring">
    <circle cx="55" cy="55" r="${r}" class="trk"/>
    <circle cx="55" cy="55" r="${r}" class="val" stroke-dasharray="${on.toFixed(1)} ${(c - on).toFixed(1)}"/>
  </svg>`;
}
function sh2Line(label, pct, color, sub){
  return `<div class="sh2line">
    <div class="sh2lt"><span>${esc(label)}</span><b>${pct}%</b></div>
    <div class="sh2lb"><i style="width:${Math.max(2, Math.min(100, pct))}%;background:${color}"></i></div>
    <div class="sh2lsub">${esc(sub)}</div>
  </div>`;
}
function sh2Wave(){
  let out = ``;
  for (let i = 0; i < 31; i++) {
    const h = Math.round(8 + (0.3 + 0.62 * Math.abs(Math.sin((i + 1) * 1.7))) * 34);
    out += `<i style="height:${h}px"></i>`;
  }
  return out;
}

function shadowHTML(id){
  if (!SHL.ready) sh2LoadLib();
  if (id && (!SH2.lesson || SH2.lesson.id !== id)) {
    const l = sh2FindLesson(id);
    if (l) { SH2.lesson = l; SH2.load = `ready`; SH2.i = 0; SH2.phase = `idle`; SH2.res = null; SH2.score = null; SH2.msg = ``; SH2.missing = ``; }
    else {
      SH2.missing = id;
      /* not downloaded yet: ask for it now and show a short loading state */
      if (SHL.state[id] !== `err`) sh2LoadLesson(id);
    }
  }
  if (SH2.load !== `ready` || !sh2Cur() || (id && SH2.missing === id)) {
    const loading = id && SHL.state[id] === `loading`;
    const failed = SH2.load === `err` || (id && SH2.missing === id && !loading);
    if (failed) SH2.load = `err`;
    return `<div class="sh2"><div class="sh2ban sh2bansolo">
      <div class="sh2top"><button class="sh2circ" data-back="1" aria-label="رجوع">${SH2I.arr}</button>
        <span class="sh2pill"><i></i>التدريب</span></div>
      <div class="sh2load">${failed ? `مش قادر أحمّل الدرس ده. اتأكد من النت وجرّب تاني.` : `بحمّل الدرس…`}</div>
      ${failed ? `<div class="sh2btns" style="margin:14px 26px 0"><button class="sh2b main" data-sh2retry="1">جرّب تاني</button></div>` : ``}
    </div><div class="sh2sheet sh2sheetempty"></div></div>`;
  }
  const list = sh2List();
  const x = sh2Cur();
  const ws = sh2Words(x);
  const done = SH2.phase === `done`;
  const isRec = SH2.phase === `rec`;

  const badge = (done && SH2.mode === `voice`) ? `<span class="sh2ok">${SH2I.chk}تم التسجيل</span>` : ``;
  const errNote = ``;

  const head = `
    <div class="sh2ban">
      <div class="sh2top">
        <button class="sh2circ" data-back="1" aria-label="رجوع">${SH2I.chev}</button>
        <span class="sh2pill" id="sh2Pill"><i></i>التدريب · المقطع ${sh2Index() + 1} من ${list.length}</span>
        <button class="sh2circ" data-sh2next="1" aria-label="next">${SH2I.arr}</button>
      </div>
      ${SH2.vidFail
        ? `<button class="sh2openbig" data-sh2open="1">
             <span class="sh2openico">${SH2I.play}</span>
             <span class="sh2openlab">افتح الفيديو</span>
             <span class="sh2opensub">المشغّل جوه التطبيق مش راضي يشتغل — هيفتح على يوتيوب</span>
           </button>`
        : `<div class="sh2vid" id="sh2VidBox">${badge}${errNote}
             <div class="sh2prog"><i id="sh2Prog" style="width:0%"></i></div>
           </div>
           <div class="sh2ctl">
             <button class="sh2cbtn" id="sh2ToggleBtn" data-sh2toggle="1" aria-label="play">
               <span class="sh2vbtn">${SH2I.play}</span></button>
             <span class="sh2tc" id="sh2Time" dir="ltr">0:00 / 0:00</span>
           </div>`}
      <button class="sh2yt" data-sh2open="1">${SH2I.yt}<span>افتح الفيديو في يوتيوب</span><i dir="ltr">${sh2mmss(SH2.t || 0)}</i></button>
      <div class="sh2sent" id="sh2Sent" dir="ltr">${esc(x.en)}</div>
      <div class="sh2ipa" id="sh2Ipa" dir="ltr">${esc(x.ipa || ``)}</div>
    </div>`;

  const seg = `
    <div class="sh2seg">
      <button class="sh2segb ${SH2.mode === `voice` ? `on` : ``}" data-sh2mode="voice">${SH2I.mic}تسجيل صوتي</button>
      <button class="sh2segb ${SH2.mode === `type` ? `on` : ``}" data-sh2mode="type">${SH2I.kb}كتابة</button>
    </div>`;

  let body = ``;
  if (done) {
    const sc = SH2.score;
    const rows = `
      <div class="sh2row2">
        <span class="sh2rlab">الجملة الأصلية</span>
        <button class="sh2playb" data-sh2orig="1" aria-label="play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></button>
        <span class="sh2rdur" dir="ltr">${sh2mmss(x.end - x.start)}</span>
      </div>
      ${SH2.mode === `voice`
        ? (sh2HasRec(sh2Index())
            ? `<div class="sh2row2">
                 <span class="sh2rlab">تسجيلك</span>
                 <button class="sh2playb" data-sh2recplay="1" aria-label="play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></button>
                 <span class="sh2rdur" dir="ltr">${sh2mmss(SH2.recDur || 0)}</span>
               </div>`
            : `<div class="sh2row2"><span class="sh2rlab">تسجيلك</span><span class="sh2rdur sh2typed">الملف الصوتي مش اتسجّل</span></div>`)
        : `<div class="sh2row2 sh2rowtype">
             <span class="sh2rlab">كتابتك</span>
             <span class="sh2rdur sh2typed" dir="ltr">${esc(String(SH2.typed || ``).slice(0, 60))}</span>
           </div>`}`;
    body = seg + `
      ${sc ? `<div class="sh2score">
        <div class="sh2ringbox">
          ${sh2Ring(sc.overall)}
          <div class="sh2ringnum"><b>${sc.overall}%</b><span>الإجمالي</span></div>
        </div>
        <div class="sh2lines">
          ${sh2Line(`دقة النطق`, sc.pron, `#6B3FF2`, `${sc.words.length - sc.missed.length}/${sc.words.length} كلمة`)}
          ${sc.pace >= 0 ? sh2Line(`سرعة الكلام`, sc.pace, `#1F9D63`, `${sc.myWpm} كلمة/دقيقة · الأصل ${sc.refWpm}`) : ``}
          ${sh2Line(`الاكتمال`, sc.completion, `#B98509`, `${sc.completion}% من الجملة`)}
        </div>
        ${(sc.missed && sc.missed.length) || (sc.extra && sc.extra.length) ? `<div class="sh2errs">
          <b>الأخطاء</b>
          ${(sc.missed && sc.missed.length) ? `<div class="sh2err"><span>ناقص</span><p dir="ltr">${esc(sc.missed.slice(0, 6).join(`, `))}</p></div>` : ``}
          ${(sc.extra && sc.extra.length) ? `<div class="sh2err bad"><span>اتقالت غلط</span><p dir="ltr">${esc(sc.extra.slice(0, 6).join(`, `))}</p></div>` : ``}
        </div>` : `<div class="sh2errs ok"><b>مفيش أخطاء</b><span>كل كلمات الجملة اتقالت صح</span></div>`}
      </div>` : ``}
      ${rows}
      ${SH2.msg ? `<div class="sh2note">${esc(SH2.msg)}</div>` : ``}
      <div class="sh2btns">
        <button class="sh2b ghost" data-sh2again="1">${SH2I.ref}${SH2.mode === `type` ? `إعادة المحاولة` : `إعادة التسجيل`}</button>
        <button class="sh2b main" data-sh2next="1">التالي ${SH2I.arr}</button>
      </div>`;
  } else if (SH2.mode === `type`) {
    body = seg + `
      <div class="sh2hint">اكتب الجملة زي ما سمعتها في الفيديو</div>
      <div class="sh2input ${SH2.msg ? `err` : ``}">
        <textarea id="sh2Type" dir="ltr" spellcheck="false" autocomplete="off" placeholder="">${esc(SH2.typed)}</textarea>
        <div class="sh2inrow"><span id="sh2Count">${String((SH2.typed || ``).length)} من ${x.en.length} حرف</span><span>بيتقارن بالجملة الأصلية</span></div>
      </div>
      ${SH2.msg ? `<div class="sh2note">${esc(SH2.msg)}</div>` : ``}
      <div class="sh2btns">
        <button class="sh2b ghost" data-sh2hear="1">${SH2I.spk}سمّعني</button>
        <button class="sh2b main" data-sh2check="1">${SH2I.chk}تحقّق</button>
      </div>`;
  } else {
    const recBtn = isRec
      ? `<button class="sh2mic rec" data-sh2rec="1" aria-label="stop">${SH2I.stop}</button>`
      : `<button class="sh2mic" data-sh2rec="1" aria-label="record">${SH2I.mic}</button>`;
    body = seg + `
      <div class="sh2live">
        <div class="sh2livelab"><i></i>النص الحيّ</div>
        <div class="sh2ltext" id="sh2LT" dir="ltr">${ws.map(function(w, k){
          return `<span class="w" data-w="${k}">${esc(w)}</span>`;
        }).join(` `)}</div>
      </div>
      <div class="sh2wave ${isRec ? `rec` : ``}" id="sh2Wave">${sh2Wave()}</div>
      <div class="sh2times" id="sh2Times"><span dir="ltr">0:00</span><span dir="ltr">${sh2mmss(x.end - x.start)}</span></div>
      ${isRec ? `<div class="sh2heard" id="sh2Heard">${esc(SH2.heard || `…`)}</div>` : ``}
      ${SH2.msg ? `<div class="sh2note">${esc(SH2.msg)}</div>` : ``}
      ${SH2.diag ? `<div class="sh2diag">${esc(SH2.diag)}</div>` : ``}
      ${SH2.needPerm ? `<div class="sh2btns"><button class="sh2b ghost" data-sh2settings="1">افتح إعدادات التطبيق</button></div>` : ``}
      <div class="sh2microw">
        <button class="sh2side" data-sh2next="1">${SH2I.arr}التالي</button>
        <div class="sh2micbox">${recBtn}<span class="sh2miclab">${isRec ? `دوس لما تخلص` : `دوس وسجّل`}</span></div>
        <button class="sh2side ghost col" data-sh2hear="1">${SH2I.spk}<span>سمّعني</span></button>
      </div>`;
  }

  const trans = done
    ? ``
    : `<div class="sh2trans"><span class="sh2tbadge">الترجمة</span><span class="sh2tar">${esc(x.ar || ``)}</span></div>`;

  setTimeout(sh2Mount, 0);
  return `<div class="sh2">${head}<div class="sh2sheet">${trans}${body}</div></div>`;
}
