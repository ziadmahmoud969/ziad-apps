/* ===== English — app logic (v3 — game and rank) ===== */

const LS = `eng_state_v2`;
const DEF = { level:null, score:0, done:{}, streak:0, lastDay:null, best:0, tests:0, maxStreak:0, srs:{} };
function freshState(){ return JSON.parse(JSON.stringify(DEF)); }

/* ===== Key/value storage (each account has its own state) ===== */
function kvGet(k){
  try { if (window.AndroidStore && AndroidStore.getItem) { const v = AndroidStore.getItem(k); if (v !== null && v !== undefined && v !== ``) return v; } } catch(e) {}
  try { return localStorage.getItem(k); } catch(e) { return null; }
}
function kvSet(k, v){
  try { if (window.AndroidStore && AndroidStore.setItem) AndroidStore.setItem(k, v); } catch(e) {}
  try { localStorage.setItem(k, v); } catch(e) {}
}
function kvDel(k){
  try { if (window.AndroidStore && AndroidStore.delItem) AndroidStore.delItem(k); } catch(e) {}
  try { localStorage.removeItem(k); } catch(e) {}
}
function rawGetLegacy(){
  try { if (window.AndroidStore && window.AndroidStore.getState) { const v = AndroidStore.getState(); if (v) return v; } } catch(e) {}
  try { return localStorage.getItem(LS); } catch(e) { return null; }
}
/* ===== v3.5: session (Firebase) ===== */
const SESS_KEY = `eng_session_v1`;
const FB = { project:`ziad-english`, key:`` };
let SESSION = { uid:``, email:``, name:``, idToken:``, refresh:``, exp:0 };
let SYNC = { busy:false, dirty:false, err:false, lastOk:0, timer:null };
let AUTH = { mode:`welcome`, name:``, email:``, pass:``, busy:false, err:`` };

function loadSession(){
  try {
    const v = JSON.parse(kvGet(SESS_KEY) || `null`);
    if (v && v.uid) {
      SESSION = { uid:v.uid, email:v.email || ``, name:v.name || ``, idToken:v.idToken || ``, refresh:v.refresh || ``, exp:v.exp || 0 };
      return true;
    }
  } catch(e) {}
  SESSION = { uid:``, email:``, name:``, idToken:``, refresh:``, exp:0 };
  return false;
}
function saveSession(){ kvSet(SESS_KEY, JSON.stringify(SESSION)); }
function clearSession(){
  kvDel(SESS_KEY);
  SESSION = { uid:``, email:``, name:``, idToken:``, refresh:``, exp:0 };
  SYNC.dirty = false; SYNC.err = false;
}
function stateKey(id){ return LS + `:` + id; }
function accName(){ return SESSION.name || (SESSION.email ? SESSION.email.split(`@`)[0] : ``); }

function rawGet(){ return SESSION.uid ? kvGet(stateKey(SESSION.uid)) : null; }
function rawSet(v){ if (SESSION.uid) kvSet(stateKey(SESSION.uid), v); }
function saveLocal(){ try { rawSet(JSON.stringify(ST)); } catch(e) {} }

/* ===== Firebase ===== */
function authURL(path){ return `https://identitytoolkit.googleapis.com/v1/` + path + `?key=` + FB.key; }
function fsURL(){ return `https://firestore.googleapis.com/v1/projects/` + FB.project + `/databases/(default)/documents/users/` + SESSION.uid; }
function authError(code){
  const m = {
    EMAIL_EXISTS:`This email is already registered — sign in`,
    EMAIL_NOT_FOUND:`Wrong email or password`,
    INVALID_LOGIN_CREDENTIALS:`Wrong email or password`,
    INVALID_PASSWORD:`Wrong password`,
    INVALID_EMAIL:`That email does not look right`,
    MISSING_EMAIL:`Enter your email`,
    MISSING_PASSWORD:`Enter your password`,
    WEAK_PASSWORD:`The password must be 6 characters or more`,
    PASSWORD_DOES_NOT_MEET_REQUIREMENTS:`Weak password — make it at least 6 characters`,
    TOO_MANY_ATTEMPTS_TRY_LATER:`Too many attempts — wait a bit and try again`,
    OPERATION_NOT_ALLOWED:`Email sign-up is not enabled on the server`,
    API_KEY_INVALID:`Server settings problem — contact support`
  };
  return m[code] || `Something went wrong — try again`;
}
function authFail(r){
  if (!r) return `No internet — try again`;
  if (r.err && !r.status) return `No internet — try again`;
  let j = null;
  try { j = JSON.parse(r.body || ``); } catch(e) {}
  const raw = j && j.error && j.error.message ? String(j.error.message) : ``;
  const code = raw.split(` `)[0] || ``;
  return authError(code);
}
function ensureToken(){
  return new Promise(function(resolve){
    if (SESSION.idToken && SESSION.exp > Date.now() + 60000) return resolve(true);
    if (!SESSION.refresh) return resolve(false);
    netFetch(`POST`, `https://securetoken.googleapis.com/v1/token?key=` + FB.key,
      `grant_type=refresh_token&refresh_token=` + encodeURIComponent(SESSION.refresh), ``, `form`)
      .then(function(r){
        let j = null; try { j = JSON.parse(r.body || ``); } catch(e) {}
        if (r.ok && j && j.id_token) {
          SESSION.idToken = j.id_token;
          SESSION.refresh = j.refresh_token || SESSION.refresh;
          SESSION.exp = Date.now() + (parseInt(j.expires_in || `3600`, 10) * 1000);
          saveSession();
          resolve(true);
        } else {
          // the saved sign-in is no longer valid (not a network problem): ask to sign in again
          const code = (j && (j.error && (j.error.message || j.error)) ) ? String((j.error && j.error.message) || j.error) : ``;
          if (/INVALID_REFRESH_TOKEN|TOKEN_EXPIRED|USER_DISABLED|USER_NOT_FOUND|INVALID_GRANT|MISSING_REFRESH_TOKEN/i.test(code)) {
            clearSession();
            AUTH = { mode:`signin`, name:``, email:``, pass:``, busy:false, err:`Your sign-in has ended. Please sign in again.` };
            route = `welcome`; hist = [];
            try { render(); } catch(e) {}
          }
          resolve(false);
        }
      });
  });
}
function fsGet(){ return netFetch(`GET`, fsURL(), ``, SESSION.idToken); }
function fsSet(){
  const body = JSON.stringify({ fields: {
    state:{ stringValue: JSON.stringify(ST) },
    name:{ stringValue: SESSION.name || `` },
    email:{ stringValue: SESSION.email || `` },
    updated:{ integerValue: String(Date.now()) }
  }});
  return netFetch(`PATCH`, fsURL(), body, SESSION.idToken);
}
function markDirty(){
  if (!SESSION.uid) return;
  SYNC.dirty = true;
  if (SYNC.timer) return;
  SYNC.timer = setTimeout(function(){ SYNC.timer = null; pushState(); }, 2500);
}
function pushState(){
  if (!SESSION.uid) return Promise.resolve();
  SYNC.busy = true;
  return ensureToken().then(function(ok){
    if (!ok) { SYNC.busy = false; SYNC.err = true; if (route === `account`) render(); return; }
    return fsSet().then(function(r){
      SYNC.busy = false;
      if (r.status === 401) { SESSION.idToken = ``; saveSession(); return pushState(); }
      SYNC.dirty = !r.ok;
      SYNC.err = !r.ok;
      if (r.ok) SYNC.lastOk = Date.now();
      if (route === `account` || route === `settings`) render();
    });
  });
}
function pullState(){
  if (!SESSION.uid) return Promise.resolve();
  return ensureToken().then(function(ok){
    if (!ok) { SYNC.err = true; return; }
    return fsGet().then(function(r){
      if (r.status === 404) { SYNC.err = false; return pushState(); }
      if (!r.ok) { SYNC.err = true; if (route === `account`) render(); return; }
      let doc = null; try { doc = JSON.parse(r.body || ``); } catch(e) {}
      const sv = doc && doc.fields && doc.fields.state && doc.fields.state.stringValue;
      let remote = null; try { remote = sv ? JSON.parse(sv) : null; } catch(e) {}
      if (!remote) return pushState();
      const lt = ST.ts || 0, rt = remote.ts || 0;
      if (rt > lt) {
        ST = normalizeState(remote);
        saveLocal();
        SYNC.err = false; SYNC.dirty = false; SYNC.lastOk = Date.now();
        render();
        toast(`Your progress was synced from the server`);
      } else {
        return pushState();
      }
    });
  });
}
function legacyState(){
  if (kvGet(`eng_legacy_moved`)) return null;
  let v = null;
  try {
    const raw = (window.AndroidStore && AndroidStore.getState) ? AndroidStore.getState() : null;
    v = JSON.parse(raw || localStorage.getItem(LS) || `null`);
  } catch(e) {}
  if (v && typeof v === `object`) return v;
  try {
    const a = JSON.parse(kvGet(`eng_accounts_v1`) || `null`);
    if (a && a.cur) {
      const sv = kvGet(stateKey(a.cur));
      if (sv) return JSON.parse(sv);
    }
  } catch(e) {}
  return null;
}
function startAccount(seedLegacy){
  route = `home`; hist = [];
  ST = loadState();
  const legacy = seedLegacy ? legacyState() : null;
  const hasLocal = !!rawGet();
  if (legacy && !hasLocal) {
    ST = normalizeState(legacy);
    ST.ts = ST.ts || Date.now();
    saveLocal();
    kvSet(`eng_legacy_moved`, SESSION.uid);
  }
  render();
  pullState();
}
function doAuth(kind){
  const name = String(AUTH.name || ``).trim();
  const email = String(AUTH.email || ``).trim();
  const pass = String(AUTH.pass || ``);
  if (!email) { AUTH.err = `Enter your email`; render(); return; }
  if (!pass) { AUTH.err = `Enter your password`; render(); return; }
  if (kind === `signup` && !name) { AUTH.err = `Enter your name`; render(); return; }
  AUTH.busy = true; AUTH.err = ``; render();
  const path = kind === `signup` ? `accounts:signUp` : `accounts:signInWithPassword`;
  const body = kind === `signup`
    ? { email:email, password:pass, returnSecureToken:true, displayName:name }
    : { email:email, password:pass, returnSecureToken:true };
  netFetch(`POST`, authURL(path), JSON.stringify(body)).then(function(r){
    AUTH.busy = false;
    let j = null; try { j = JSON.parse(r.body || ``); } catch(e) {}
    if (!r.ok || !j || !j.localId || !j.idToken) {
      AUTH.err = authFail(r);
      render();
      return;
    }
    SESSION = {
      uid:j.localId,
      email:j.email || email,
      name:(kind === `signup` ? name : (j.displayName || ``)) || email.split(`@`)[0],
      idToken:j.idToken,
      refresh:j.refreshToken || ``,
      exp:Date.now() + (parseInt(j.expiresIn || `3600`, 10) * 1000)
    };
    saveSession();
    AUTH = { mode:`welcome`, name:``, email:``, pass:``, busy:false, err:`` };
    startAccount(true);
  });
}
function startInAppUpdate(){
  const link = updLink();
  if (!link) { UPDL.err = `There is no download link yet. Try again in a minute.`; render(); return; }
  const allowed = nativeCall(`canInstall`);
  if (allowed === null) { window.open(link, `_blank`); return; }
  if (allowed === 0) {
    UPDL.needPerm = true; UPDL.err = ``; UPDL.busy = false;
    render();
    return;
  }
  UPDL.busy = true; UPDL.err = ``; UPDL.needPerm = false; UPDL.pct = 0;
  render();
  const l = UPD.newer || UPD.latest || {};
  if (!l.sha256 || String(l.sha256).length !== 64) {
    UPDL.busy = false;
    UPDL.err = `التحديث ده مش موثّق (مفيش بصمة SHA-256) — مش هثبّته.`;
    render();
    return;
  }
  nativeCall(`startUpdate`, [link, l.sha256, `english-app.apk`]);
}
window.onUpdProgress = function(p){
  UPDL.pct = p;
  if (UPDD.open) { UPDD.pct = p; }
  const b = document.getElementById(`upbar`), t = document.getElementById(`uptxt`);
  if (b) b.style.width = p + `%`;
  if (t) t.textContent = p + `%`;
};
window.onUpdDone = function(){
  UPDL.busy = false; UPDL.pct = 100; UPDL.err = ``;
  toast(`Opening the installer…`);
  render();
  if (UPDD.open) { UPDD.busy = false; UPDD.pct = 100; renderUpdDialog(); }
};
window.onUpdError = function(code){
  UPDL.busy = false;
  if (UPDD.open) {
    UPDD.busy = false; UPDD.pct = -1;
    UPDD.err = (code === `hash`)
      ? `الملف اللي نزل مش مطابق، فاتمسح. جرّب تاني.`
      : `التحميل مكملش. جرّب تاني.`;
    renderUpdDialog();
  }
  UPDL.pct = -1;
  UPDL.err = (code === `hash`)
    ? `The downloaded file did not match the expected one, so it was deleted. Try again, or download it in the browser.`
    : (String(code).indexOf(`http404`) === 0 || String(code).indexOf(`http403`) === 0)
      ? `The download link is not working right now. Try again in a bit, or download it in the browser.`
      : `The download did not finish. Try again, or download it in the browser.`;
  render();
};

function sendReset(){
  if (RESET.busy) return;
  const i = document.getElementById(`rsMail`);
  const email = String((i && i.value) || RESET.email || ``).trim();
  RESET.email = email;
  if (!email || email.indexOf(`@`) < 1) { RESET.err = `That email does not look right`; RESET.ok = ``; render(); return; }
  RESET.busy = true; RESET.err = ``; RESET.ok = ``; render();
  const body = JSON.stringify({ requestType:`PASSWORD_RESET`, email:email });
  netFetch(`POST`, authURL(`accounts:sendOobCode`), body, ``).then(function(r){
    RESET.busy = false;
    if (r.ok) {
      RESET.ok = `We sent a link to your email. Open it to set a new password.`;
      RESET.err = ``;
    } else {
      let code = ``;
      try { const j = JSON.parse(r.body || `{}`); code = (j && j.error && j.error.message) || ``; } catch(e) {}
      if (/EMAIL_NOT_FOUND|INVALID_EMAIL/.test(code)) RESET.err = `That email does not look right`;
      else if (/TOO_MANY_ATTEMPTS/.test(code)) RESET.err = `Too many attempts — wait a bit and try again`;
      else if (!r.status) RESET.err = `No internet — try again`;
      else RESET.err = `Could not send the link — try again`;
    }
    render();
  });
}

function changePassword(){
  if (ACCE.pwBusy) return;
  const cur = document.getElementById(`pwCur`), nw = document.getElementById(`pwNew`);
  const oldPass = String((cur && cur.value) || ``), newPass = String((nw && nw.value) || ``);
  if (!oldPass) { ACCE.pwErr = `Enter your current password`; ACCE.pwOk = ``; render(); return; }
  if (newPass.length < 6) { ACCE.pwErr = `The new password must be 6 characters or more`; ACCE.pwOk = ``; render(); return; }
  ACCE.pwBusy = true; ACCE.pwErr = ``; ACCE.pwOk = ``; render();
  const body = JSON.stringify({ email:SESSION.email, password:oldPass, returnSecureToken:true });
  netFetch(`POST`, authURL(`accounts:signInWithPassword`), body, ``).then(function(r){
    let j = null; try { j = JSON.parse(r.body || `{}`); } catch(e) {}
    if (!r.ok || !j || !j.idToken) {
      ACCE.pwBusy = false;
      ACCE.pwErr = /INVALID_PASSWORD|INVALID_LOGIN_CREDENTIALS/.test((j && j.error && j.error.message) || ``) ? `Your current password is not right` : `Cannot check your password right now — try again`;
      render(); return;
    }
    SESSION.idToken = j.idToken; SESSION.refresh = j.refreshToken || SESSION.refresh;
    SESSION.exp = Date.now() + (parseInt(j.expiresIn || `3600`, 10) * 1000); saveSession();
    const upd = JSON.stringify({ idToken:j.idToken, password:newPass, returnSecureToken:true });
    netFetch(`POST`, authURL(`accounts:update`), upd, ``).then(function(r2){
      ACCE.pwBusy = false;
      let j2 = null; try { j2 = JSON.parse(r2.body || `{}`); } catch(e) {}
      if (r2.ok && j2 && j2.idToken) {
        SESSION.idToken = j2.idToken; SESSION.refresh = j2.refreshToken || SESSION.refresh; saveSession();
        ACCE.pw = false; ACCE.pwOk = `Password changed ✓`; ACCE.pwErr = ``;
        toast(`Password changed`);
      } else {
        const code = (j2 && j2.error && j2.error.message) || ``;
        ACCE.pwErr = /WEAK_PASSWORD|PASSWORD_DOES_NOT_MEET/.test(code) ? `Weak password — make it at least 6 characters` : `Could not change the password — try again`;
      }
      render();
    });
  });
}

function deleteAccount(){
  if (!SESSION.uid || ACCE.busy) return;
  ACCE.busy = true; ACCE.err = ``; render();
  ensureToken().then(function(ok){
    if (!ok) { ACCE.busy = false; ACCE.err = `Cannot reach the server. Check your internet and try again. Nothing was deleted.`; render(); return; }
    const body = JSON.stringify({ idToken: SESSION.idToken });
    netFetch(`POST`, authURL(`accounts:delete`), body, ``).then(function(r){
      if (!r.ok) {
        let msg = `Could not delete the account. Nothing was deleted.`;
        try {
          const j = JSON.parse(r.body || `{}`);
          const code = (j && j.error && j.error.message) || ``;
          if (/RECENT_LOGIN|CREDENTIAL_TOO_OLD/.test(code)) msg = `For safety, sign in again and then delete the account. Nothing was deleted.`;
          else if (/NETWORK|TIMEOUT/.test(code)) msg = `No internet right now. Nothing was deleted.`;
        } catch(e) {}
        ACCE.busy = false; ACCE.err = msg; render();
        return;
      }
      netFetch(`DELETE`, fsURL(), ``, SESSION.idToken).then(function(){
        try { if (SESSION.uid) kvDel(stateKey(SESSION.uid)); } catch(e) {}
        clearSession();
        ST = freshState();
        ACCE = { edit:false, val:``, err:``, del:false, busy:false };
        AUTH = { mode:`welcome`, name:``, email:``, pass:false, busy:false, err:`` };
        route = `welcome`; hist = [];
        render();
        toast(`Account deleted`);
      });
    });
  });
}

function doLogout(){
  if (SYNC.dirty) pushState();
  clearSession();
  AUTH = { mode:`welcome`, name:``, email:``, pass:``, busy:false, err:`` };
  route = `welcome`; hist = [];
  render();
}

function normalizeState(v){
  const st = Object.assign(freshState(), v || {});
  if (typeof st.best !== `number` || (v && v.best === undefined && st.score)) st.best = st.score || 0;
  if (typeof st.maxStreak !== `number`) st.maxStreak = st.streak || 0;
  if (typeof st.tests !== `number`) st.tests = st.level ? 1 : 0;
  if (!st.bestOut) st.bestOut = 20;
  if (!st.done || typeof st.done !== `object`) st.done = {};
  if (!st.srs || typeof st.srs !== `object`) st.srs = {};
  return st;
}
function loadState(){
  try {
    const v = JSON.parse(rawGet());
    if (v && typeof v === `object`) return normalizeState(v);
  } catch(e) {}
  return freshState();
}
function saveState(){
  try { ST.ts = Date.now(); rawSet(JSON.stringify(ST)); } catch(e) {}
  markDirty();
}

loadSession();
let ST = loadState();

function dayKey(d){
  const x = d || new Date();
  const p = n => (n < 10 ? `0` : ``) + n;
  return x.getFullYear() + `-` + p(x.getMonth()+1) + `-` + p(x.getDate());
}
function yesterdayKey(){ return dayKey(new Date(Date.now() - 86400000)); }
function level(){ return ST.level || `A1`; }
/* the whole app (plan, units, assistant) follows the level picked at onboarding;
   the A1/A2/B1 bar on the old skill pages only filters that page */
const SECLV = {};
function contentLevel(){ return level(); }
function sectionLevel(k){ return SECLV[k] || level(); }
function itemsFor(lv){
  const src = CONTENT[lv] || {};
  const out = [];
  SECTIONS.forEach(function(sec){
    if (sec.k === `plan`) return;
    (src[sec.k] || []).forEach(function(it){ out.push(Object.assign({}, it, { sk: sec.k, lv: lv })); });
  });
  return out;
}
function levelItems(){ return itemsFor(contentLevel()); }
function planFor(lv){
  const us = (typeof UNITS !== `undefined` && UNITS[lv]) || [];
  if (!us.length) return [];
  return us.map(function(u, i){
    const tasks = [
      { id:`pl:${u.id}:l`, t:`الوحدة ${u.n} — ${u.t}: الدرس والفيديو`, sk:`lesson`, m:14, go:`unit:${u.id}` },
      { id:`pl:${u.id}:w`, t:`كلمات الوحدة (25 كلمة)`, sk:`vocab`, m:10, go:`wg:${u.id}` },
      { id:`pl:${u.id}:g`, t:`القاعدة + 12 تمرين`, sk:`grammar`, m:14, go:`unit:${u.id}:g` },
      { id:`pl:${u.id}:s`, t:`شادوينج — اسمع الجملة وكرّرها بصوتك`, sk:`pron`, m:6, go:`shadow` },
      { id:`pl:${u.id}:q`, t:`كويز الوحدة (6 أسئلة)`, sk:`quiz`, m:5, go:`quiz:${u.id}` }
    ];
    if ((i + 1) % 3 === 0) tasks.push({ id:`pl:${u.id}:r`, t:`مراجعة: كلمات وجمل اليوم`, sk:`daily`, m:8, go:`review` });
    return { d:i + 1, title:`يوم ${i + 1} — ${u.t}`, tasks:tasks, unit:u.id };
  });
}
let PLAN_CACHE = { lv:null, days:[] };
function plan(){
  const lv = contentLevel();
  if (PLAN_CACHE.lv !== lv) PLAN_CACHE = { lv:lv, days:planFor(lv) };
  return PLAN_CACHE.days;
}
function allTasks(){ return levelItems(); }
function skillName(k){ const s = SECTIONS.find(x=>x.k===k); return s ? s.name : k; }
function doneCount(){ return allTasks().filter(t=>ST.done[t.id]).length; }
function totalCount(){ return allTasks().length; }
function todayDay(){
  const p = plan();
  for (const d of p) { if (d.tasks.some(t=>!ST.done[t.id])) return d; }
  return p[p.length-1];
}
function touchDay(){
  const t = dayKey();
  if (ST.lastDay === t) return;
  ST.streak = (ST.lastDay === yesterdayKey()) ? (ST.streak || 0) + 1 : 1;
  ST.lastDay = t;
  ST.maxStreak = Math.max(ST.maxStreak || 0, ST.streak || 0);
}

/* ===== XP and tiers ===== */
function fullDays(){ return plan().filter(d=>d.tasks.every(t=>ST.done[t.id])).length; }
function xpTotal(){
  const base = allTasks().filter(t=>ST.done[t.id]).reduce((a,t)=>a + (t.m || 10), 0);
  return base + fullDays() * XP_DAY_BONUS + Math.round((ST.best || 0) * 20 / (ST.bestOut || 20)) * XP_PER_CORRECT + unitXp();
}
function tierIndex(xp){
  const x = (xp === undefined) ? xpTotal() : xp;
  let i = 0;
  TIERS.forEach((t,k)=>{ if (x >= t.xp) i = k; });
  return i;
}
function tierOf(i){ return TIERS[i === undefined ? tierIndex() : i]; }
function tierNext(){ const i = tierIndex(); return TIERS[i+1] || null; }
function tierProgress(){
  const i = tierIndex(), cur = TIERS[i], nx = TIERS[i+1], xp = xpTotal();
  if (!nx) return 100;
  return Math.max(0, Math.min(100, Math.round((xp - cur.xp) / (nx.xp - cur.xp) * 100)));
}
function tierStyle(t){ return `background:linear-gradient(140deg,${t.c1},${t.c2});color:${t.ink}`; }
function badgeStats(){
  return { done:doneCount(), total:totalCount(), fullDays:fullDays(), xp:xpTotal(),
           maxStreak:ST.maxStreak || 0, best:ST.best || 0, tests:ST.tests || 0, tier:tierIndex()+1 };
}
function badgeList(){
  const s = badgeStats();
  return BADGES.map(b => ({ k:b.k, n:b.n, ic:b.ic, got: !!b.test(s) }));
}
function badgesGot(){ return badgeList().filter(b=>b.got).length; }

/* ===== Support tools ===== */
function nativeCall(name, args){
  try {
    if (window.AndroidStore && typeof AndroidStore[name] === `function`) {
      return AndroidStore[name].apply(AndroidStore, args || []);
    }
  } catch(e) {}
  return null;
}
let TTS_RETRY = 0;
function ttsSpeak(text){
  const t = String(text || ``).trim();
  if (!t) return;
  const r = nativeCall(`speak`, [t]);
  if (r === 1) {
    if (TTS_RETRY < 6) {
      TTS_RETRY++;
      setTimeout(function(){ ttsSpeak(t); }, 500);
    } else {
      toast(`The voice is still loading — try again in a moment`);
    }
    return;
  }
  TTS_RETRY = 0;
  if (r === 2) {
    toast(`No English voice on this device. Install one from Android settings → Language and input → Text-to-speech.`);
    return;
  }
  if (r === null) {
    toast(`Voice works on the phone only`);
  }
}
function appVer(){
  // APP_V / APP_B are bumped with every build, so they are always the version of this APK.
  if (APP_V) return { v: APP_V, code: APP_B };
  try { const r = nativeCall(`appInfo`); if (r) { const o = JSON.parse(r); if (o && o.v) return o; } } catch(e) {}
  return { v: `?`, code: 0 };
}
function deviceLine(){
  try { const r = nativeCall(`deviceInfo`); if (r) { const o = JSON.parse(r); if (o && o.model) return o; } } catch(e) {}
  const ua = (navigator.userAgent || ``);
  const os = ua.match(/Android\s([\d.]+)/);
  const md = ua.match(/;\s?([^;)]+?)\sBuild/);
  return { model: md ? md[1].trim() : `Android device`, os: os ? os[1] : `?`, sdk: `` };
}
function esc(t){ return String(t).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`); }
function pad2(n){ return (n < 10 ? `0` : ``) + n; }
function reportText(){
  const v = appVer(), d = deviceLine(), n = new Date();
  const stamp = n.getFullYear() + `-` + pad2(n.getMonth()+1) + `-` + pad2(n.getDate()) + ` ` + pad2(n.getHours()) + `:` + pad2(n.getMinutes());
  const desc = (SUP.text || ``).trim() || `(no details)`;
  return `Problem report — English app\n` +
    `Type: ${PROBLEM_TYPES[SUP.type]}\n` +
    `Description: ${desc}\n\n` +
    `Version: ${v.v} (build ${v.code})\n` +
    `Device: ${d.model}\n` +
    `Android: ${d.os}${d.sdk ? ` (SDK ${d.sdk})` : ``}\n` +
    `Date: ${stamp}`;
}
function copyText(txt){
  const ok = nativeCall(`copy`, [txt]);
  if (ok) return true;
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(txt); return true; } } catch(e) {}
  try {
    const ta = document.createElement(`textarea`);
    ta.value = txt; ta.style.position = `fixed`; ta.style.opacity = `0`;
    document.body.appendChild(ta); ta.select();
    const ok2 = document.execCommand(`copy`); document.body.removeChild(ta);
    return ok2;
  } catch(e) { return false; }
}
let toastT = null;
function toast(msg){
  let el = document.getElementById(`toast`);
  if (!el) { el = document.createElement(`div`); el.id = `toast`; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add(`on`);
  if (toastT) clearTimeout(toastT);
  toastT = setTimeout(function(){ el.classList.remove(`on`); }, 2600);
}


/* ===== v3.3: network (through the native bridge) ===== */
let NETQ = {}, NETID = 0;
function netFetch(method, url, body, token, ctype){
  return new Promise(function(resolve){
    const id = `n` + (++NETID);
    let done = false;
    const timer = setTimeout(function(){
      if (done) return; done = true; delete NETQ[id];
      resolve({ ok:false, err:`timeout` });
    }, 16000);
    NETQ[id] = function(r){
      if (done) return; done = true; clearTimeout(timer); delete NETQ[id];
      resolve(r || { ok:false, err:`empty` });
    };
    let launched = false;
    try {
      if (window.AndroidStore && typeof AndroidStore.net === `function`) {
        AndroidStore.net(id, method, url, body || ``, token || ``, ctype || `json`);
        launched = true;
      }
    } catch(e) {}
    if (!launched) {
      done = true; clearTimeout(timer); delete NETQ[id];
      resolve({ ok:false, err:`no_bridge` });
    }
  });
}
window.onNet = function(id, json){
  let r = { ok:false, err:`bad` };
  try { r = JSON.parse(json) || r; } catch(e) {}
  const cb = NETQ[id];
  if (cb) cb(r);
};

/* ===== Update check ===== */
let UPD = { busy:false, checkedAt:0, err:false, latest:null, newer:null };
function loadUpdCache(){
  try {
    const c = JSON.parse(localStorage.getItem(`eng_upd`) || `null`);
    if (c && c.code) {
      UPD.latest = c;
      UPD.newer = c.code > APP_B ? c : null;
      UPD.checkedAt = c.ts || 0;
    }
  } catch(e) {}
}
const UPD_SKIP_KEY = `eng_upd_skip`;
function updSkipped(code){
  try {
    const v = JSON.parse(localStorage.getItem(UPD_SKIP_KEY) || `{}`);
    if (!v || v.code !== code) return false;
    return (Date.now() - (v.ts || 0)) < 24 * 3600 * 1000;   // 24 hours
  } catch(e) { return false; }
}
function skipUpd(code){
  try { localStorage.setItem(UPD_SKIP_KEY, JSON.stringify({ code: code, ts: Date.now() })); } catch(e) {}
}
function maybeShowUpdDialog(){
  if (!UPD.newer || !SESSION.uid || UPDD.open) return;
  if (updSkipped(UPD.newer.code)) return;
  UPDD = { open:true, pct:-1, err:``, busy:false };
  renderUpdDialog();
}
function renderUpdDialog(){
  const ovl = document.getElementById(`ovl`);
  if (!ovl) return;
  if (!UPDD.open) { ovl.classList.remove(`on`); ovl.innerHTML = ``; return; }
  const nv = UPD.newer ? UPD.newer.version : ``;
  ovl.innerHTML = `<div class="xpm upm">
    <div class="upic">${NI.sync}</div>
    <h3>فيه تحديث جديد</h3>
    <div class="sub">نسخة ${esc(String(nv))} جاهزة — ومش هيمسح تقدمك.</div>
    <div class="upnotes">
      <b>الجديد في ${esc(String(nv))}:</b>
      ${(UPD.newer && UPD.newer.notes && UPD.newer.notes.length)
        ? `<ul>${UPD.newer.notes.map(function(x){ return `<li>${esc(String(x))}</li>`; }).join(``)}</ul>`
        : `<div class="upl">تحديثات وتحسينات صغيرة في التطبيق.</div>`}
    </div>
    ${UPDD.pct >= 0 ? `<div class="upwrap"><div class="upbar"><i id="upbar" style="width:${UPDD.pct}%"></i></div><div class="verline" id="uptxt">${UPDD.pct}%</div></div>` : ``}
    ${UPDD.err ? `<div class="kmsg bad" style="margin:10px 0 0">${esc(UPDD.err)}</div>` : ``}
    <div class="btns" style="margin-top:14px">
      <button class="btn ghost sm" data-updlater="1" ${UPDD.busy ? `disabled` : ``}>بعدين</button>
      <button class="btn sm" data-updnow="1" ${UPDD.busy ? `disabled` : ``}>${UPDD.busy ? `بيحمّل…` : `تحديث`}</button>
    </div>
  </div>`;
  ovl.classList.add(`on`);
}
function shareApp(asFile){
  const l = UPD.latest || UPD.newer || {};
  const url = l.release || updLink() || UPD_URL.replace(`version.json`, ``);
  const text = `جرّب تطبيق إنجليزي — تعلّم إنجليزي في 10 دقايق كل يوم، من غير نت.`;
  const ok = asFile ? nativeCall(`shareApk`, [text]) : nativeCall(`shareLink`, [url, text]);
  if (ok) return;
  // no bridge (or the share sheet failed): fall back to copying the link
  if (copyText(text + ` ` + url)) toast(`Message copied — paste it in the chat`);
  else toast(`Could not share — try again`);
}

function startUpdFromDialog(){
  const link = updLink();
  if (!link) { UPDD.err = `مفيش لينك تحميل دلوقتي. جرّب من شاشة التحديثات بعد شوية.`; renderUpdDialog(); return; }
  const allowed = nativeCall(`canInstall`);
  if (allowed === null) { window.open(link, `_blank`); return; }
  if (allowed === 0) {
    UPDD.err = `اسمح للتطبيق إنه يثبّت تطبيقات الأول، وبعدين ارجع وادوس تحديث.`;
    renderUpdDialog();
    nativeCall(`openInstallSettings`);
    return;
  }
  const l0 = UPD.newer || UPD.latest || {};
  if (!l0.sha256 || String(l0.sha256).length !== 64) {
    UPDD.busy = false;
    UPDD.err = `التحديث ده مش موثّق (مفيش بصمة SHA-256) — مش هثبّته.`;
    renderUpdDialog();
    return;
  }
  UPDD.busy = true; UPDD.err = ``; UPDD.pct = 0;
  renderUpdDialog();
  nativeCall(`startUpdate`, [link, l0.sha256, `english-app.apk`]);
}

function checkUpdate(){
  if (UPD.busy) return;
  UPD.busy = true;
  const bust = UPD_URL + (UPD_URL.indexOf(`?`) >= 0 ? `&` : `?`) + `t=` + Date.now();
  netFetch(`GET`, bust, ``).then(function(r){
    UPD.busy = false;
    let j = null;
    try { j = JSON.parse(r.body || ``); } catch(e) {}
    const e = j && j.apps && j.apps.english;
    if (!r.ok || !e || !e.version_code) {
      UPD.err = true;
      if (route === `home` || route === `support`) render();
      return;
    }
    const info = { version:e.version, code:e.version_code,
                   apk_url:e.apk_url || ``, mirror:e.mirror_url || ``,
                   sha256:(e.sha256 || ``),
                   release:e.release_url || ``,
                   notes:(Object.prototype.toString.call(e.notes) === `[object Array]`) ? e.notes.slice(0, 8) : [],
                   ts:Date.now() };
    UPD.latest = info; UPD.err = false; UPD.checkedAt = info.ts;
    UPD.newer = info.code > appVer().code ? info : null;
    try { localStorage.setItem(`eng_upd`, JSON.stringify(info)); } catch(e) {}
    if (route === `home` || route === `support`) render();
    maybeShowUpdDialog();
  });
}
function updLink(u){
  const l = u || UPD.newer || UPD.latest;
  if (!l) return ``;
  // the mirror is only used when there is no apk_url at all, and never when it is empty or broken
  if (typeof l.apk_url === `string` && /^https?:\/\//i.test(l.apk_url)) return l.apk_url;
  if (typeof l.mirror === `string` && /^https?:\/\//i.test(l.mirror)) return l.mirror;
  return ``;
}
function updBanner(){
  const u = UPD.newer;
  if (!u) return ``;
  const link = updLink(u);
  const pct = Math.max(0, Math.min(100, UPDL.pct || 0));
  return `<div class="updbar">
    <div class="ubrow">
      <div class="ubi">${NI.bolt}</div>
      <div class="ubt"><b>New version ${esc(u.version)}</b><span>you have ${esc(APP_V)} · build ${APP_B}</span></div>
      ${(link && !UPDL.busy) ? `<button class="ubb" data-inapp-update="1">Download</button>` : ``}
    </div>
    ${UPDL.busy ? `<div class="ubwrap"><div class="upbar"><i id="upbar" style="width:${pct}%"></i></div><div class="ubpct" id="uptxt">${pct}%</div></div>` : ``}
    ${(!UPDL.busy && UPDL.needPerm) ? `<div class="ubperm">
      <div class="uberr">This app needs permission to install apps.</div>
      <button class="ubset" data-install-settings="1">Open settings</button>
      <div class="ubhint">then come back and tap Download</div>
    </div>` : ``}
    ${(!UPDL.busy && !UPDL.needPerm && UPDL.err) ? `<div class="uberr">${esc(UPDL.err)}</div>` : ``}
  </div>`;
}

/* ===== Support by email (3.39: no key, no server) ===== */
const SUPPORT_MAIL = `mahmoudziad546@gmail.com`;
const REP_KEY = `eng_reports`;
function reportsList(){
  try {
    const a = JSON.parse(localStorage.getItem(REP_KEY) || `[]`);
    return Array.isArray(a) ? a : [];
  } catch(e) { return []; }
}
function reportsSave(a){
  try { localStorage.setItem(REP_KEY, JSON.stringify(a.slice(0, 40))); } catch(e) {}
}
function mailBody(text){
  const v = appVer(), d = deviceLine();
  return String(text || ``).trim() + `\n\n---\nEnglish ${v.v} (build ${v.code}) · ${d.model} · Android ${d.os}`;
}
function mailSubject(topic){
  const t = String(topic || ``).replace(/\s+/g, ` `).trim();
  return `English app — ` + (t.length > 60 ? t.slice(0, 60) + `…` : (t || `message`));
}
function openMail(subject, body){
  // the phone's own email app opens with the address, subject and text already filled in
  const r = nativeCall(`sendMail`, [SUPPORT_MAIL, subject, body]);
  if (r === 1) return true;
  // no email app on the phone, or no native bridge: say so, never move the page
  toast(`مفيش تطبيق إيميل على الجهاز — انسخ الرسالة وابعتلها بنفسك`);
  return false;
}

/* ===== Support chat ===== */
let CH = { dev:null, threads:null, loading:false, err:false, open:null, state:``,
           msgs:null, mload:false, merr:false, draft:``, sending:false,
           composing:false, poll:null, lastSync:0 };
function metaLine(role){
  const v = appVer(), d = deviceLine();
  const o = { v:1, role:role, app:`english`, version:v.v, device:d.model, android:d.os, ts:new Date().toISOString() };
  return `<!-- ziadsupport ` + JSON.stringify(o) + ` -->`;
}
function fmtWhen(iso){
  const d = new Date(iso);
  if (!iso || isNaN(d.getTime())) return ``;
  const hm = pad2(d.getHours()) + `:` + pad2(d.getMinutes());
  if (dayKey(d) === dayKey(new Date())) return `Today ${hm}`;
  if (dayKey(d) === yesterdayKey()) return `Yesterday ${hm}`;
  return d.getDate() + `/` + (d.getMonth() + 1) + ` · ${hm}`;
}
function firstLine(t){
  const l = String(t || ``).split(`\n`).map(x => x.trim()).filter(Boolean)[0] || ``;
  return l.length > 62 ? l.slice(0, 62) + `…` : l;
}
function saveChatDraft(){
  const t = document.getElementById(`chatText`);
  if (t) CH.draft = t.value;
}
function loadThreads(){
  CH.loading = false; CH.err = false;
  CH.threads = reportsList();
  CH.lastSync = Date.now();
  if (route === `support`) render();
  return Promise.resolve();
}
function loadThread(id){
  const rec = reportsList().filter(function(x){ return x.id === id; })[0];
  CH.mload = false;
  CH.merr = !rec;
  CH.msgs = rec ? [{ role:`user`, text:rec.text, at:rec.at, id:rec.id }] : [];
  if (route === `thread:` + id) render();
  return Promise.resolve();
}
function createThread(text){
  const txt = String(text || ``).trim();
  if (!txt) { toast(`Write your message first`); return; }
  CH.sending = true; render();
  const list = reportsList();
  const rec = { id:`r` + Date.now(), n:(list.length ? (list[0].n || 0) + 1 : 1),
                at:new Date().toISOString(), text:txt };
  const ok = openMail(mailSubject(txt), mailBody(txt));
  CH.sending = false;
  if (!ok) { toast(`No email app found — try again or copy your message`); render(); return; }
  list.unshift(rec); reportsSave(list);
  CH.draft = ``; CH.composing = false; CH.threads = list;
  toast(`Your email app is open — tap Send there`);
  go(`thread:` + rec.id, true);
  render();
}
function sendMsg(id, text){
  const txt = String(text || ``).trim();
  if (!txt) { toast(`Write your message first`); return; }
  const list = reportsList();
  const rec = list.filter(function(x){ return x.id === id; })[0];
  const topic = rec ? (firstLine(rec.text) || txt) : txt;
  CH.sending = true; render();
  const ok = openMail(`Re: ` + mailSubject(topic), mailBody(txt));
  CH.sending = false;
  if (!ok) { toast(`No email app found — try again or copy your message`); render(); return; }
  if (rec) {
    rec.text = rec.text + `\n\n` + txt;
    rec.at = new Date().toISOString();
    reportsSave(list);
  }
  CH.draft = ``;
  toast(`Your email app is open — tap Send there`);
  loadThread(id);
  render();
}
function managePoll(){
  // nothing to poll: a message leaves the app through the user's own email app
  if (CH.poll) { clearInterval(CH.poll); CH.poll = null; }
}

/* ===== Icons ===== */
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const NI = {
  home: sv(`<path d="M3 10.6 12 3l9 7.6"/><path d="M5.4 9.6V21h13.2V9.6"/><path d="M9.8 21v-6h4.4v6"/>`),
  book: sv(`<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`),
  check: sv(`<rect x="3" y="3" width="18" height="18" rx="5"/><polyline points="7.8 12.4 10.8 15.4 16.4 9"/>`),
  cal: sv(`<rect x="3" y="4" width="18" height="18" rx="4"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`),
  back: sv(`<polyline points="9 6 15 12 9 18"/>`),
  next: sv(`<polyline points="15 6 9 12 15 18"/>`),
  ext: sv(`<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>`),
  flame: sv(`<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`),
  trophy: sv(`<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5.5a2.5 2.5 0 0 0 2.5 4.5"/><path d="M16 6h2.5A2.5 2.5 0 0 1 16 10.5"/><path d="M12 13v4"/><path d="M8.5 20h7"/>`),
  bolt: sv(`<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>`),
  star: sv(`<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.4l5.9-.8z"/>`),
  gear: sv(`<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1A1.7 1.7 0 0 0 8.9 19a1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 5 8.9a1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9.5A1.7 1.7 0 0 0 10.5 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`),
  user: sv(`<circle cx="12" cy="8" r="3.6"/><path d="M4.6 20.4a7.4 7.4 0 0 1 14.8 0"/>`),
  play: sv(`<path d="M8 5.5v13l11-6.5z"/>`),
  chat: sv(`<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.3 9.3 0 0 1-3.4-.7L3 21l1.8-4.6A8.4 8.4 0 0 1 3.6 11 8.4 8.4 0 0 1 12 2.6a8.4 8.4 0 0 1 9 8.9z"/>`),
  send: sv(`<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-4-7.5L3 9.5z"/>`),
  sync: sv(`<path d="M21 12a9 9 0 0 1-15.3 6.4L3 16"/><path d="M3 12a9 9 0 0 1 15.3-6.4L21 8"/><polyline points="21 3 21 8 16 8"/><polyline points="3 21 3 16 8 16"/>`),
  trash: sv(`<path d="M4 7h16"/><path d="M9.5 7V5.2A1.2 1.2 0 0 1 10.7 4h2.6a1.2 1.2 0 0 1 1.2 1.2V7"/><path d="M6.5 7l.9 12.1A2 2 0 0 0 9.4 21h5.2a2 2 0 0 0 2-1.9L17.5 7"/><path d="M10.5 11v6"/><path d="M13.5 11v6"/>`)
};

const TINT = {
  listen:{bg:`#E8F0FF`, fg:`#3D6FE0`},
  speak:{bg:`#FFEDE1`, fg:`#DE7134`},
  vocab:{bg:`#E5F6EC`, fg:`#1E8F57`},
  grammar:{bg:`#FFF5DB`, fg:`#B98509`},
  read:{bg:`#F1E9FF`, fg:`#7746DE`},
  pron:{bg:`#FFE8EE`, fg:`#D2416A`},
  daily:{bg:`#E3F6F9`, fg:`#17869B`},
  plan:{bg:`#EAEBFF`, fg:`#4B51D6`},
  progress:{bg:`#EFEDF6`, fg:`#5B5878`}
};

/* ===== Navigation ===== */
const TABS = [
  { r:`home`,    t:`الرئيسية`, ic:`home` },
  { r:`lessons`, t:`الدروس`,   ic:`book` },
  { r:`rank`,    t:`الرانك`,   ic:`trophy` },
  { r:`test`,    t:`اختيار`,   ic:`check` },
  { r:`plan`,    t:`الخطة`,    ic:`cal` }
];

// a saved sign-in opens straight on the home screen (no sign-in screen after a restart)
let route = (typeof SESSION !== `undefined` && SESSION.uid) ? `home` : `welcome`;
let hist = [];
let SUP = { type:0, text:`` };
let TS = { mode:`intro`, i:0, score:0, locked:false };

function go(r, push){
  if (r !== `shadow` && r.indexOf(`shadowv:`) !== 0) shLeave();
  if (r !== `words` && r !== `shadow` && r.indexOf(`shadowv:`) !== 0) { try { wmStop(); } catch(e) { } }
  if (r !== `test`) tbTimerOff();
  if (push && r !== route) hist.push(route);
  if (!push) hist = [];
  if (r === `test`) TS = { mode:`intro`, i:0, score:0, locked:false };
  if (r.indexOf(`thread:`) === 0) { CH.open = r.split(`:`)[1]; CH.msgs = null; }
  route = r;
  render();
  if (r === `support`) { loadThreads(); if (!UPD.busy) checkUpdate(); }
  if (r.indexOf(`thread:`) === 0) loadThread(CH.open);
}
function back(){
  shLeave();
  sqLeave();
  wmStop();
  if (!SESSION.uid && route === `support`) { route = `welcome`; hist = []; render(); return; }
  const p = hist.pop();
  route = p || `home`;
  render();
}
function appBack(){
  if (route === `test` && TS.mode === `q`) { toast(`مفيش رجوع في الاختبار`); return true; }
  if (route === `home` && hist.length === 0) return false;
  back();
  return true;
}
window.appBack = appBack;

function activeTab(){
  if (route === `settings` || route === `support` || route === `updates` || route === `account` || route === `ask` || route.indexOf(`thread:`) === 0) return `home`;
  if (route === `plan`) return `plan`;
  if (route === `test`) return `test`;
  if (route === `rank`) return `rank`;
  if (route === `shadow` || route.indexOf(`shadowv:`) === 0 || route === `sentences` || route === `units` || route.indexOf(`sent:`) === 0 || route.indexOf(`unit:`) === 0 || route.indexOf(`quiz:`) === 0 || route.indexOf(`gate:`) === 0) return `lessons`;
  if (route === `words` || route === `lessons` || route.indexOf(`skill:`) === 0 || route.indexOf(`item:`) === 0 || route.indexOf(`word:`) === 0 || route.indexOf(`wg:`) === 0 || route.indexOf(`wgs:`) === 0) return `lessons`;
  return `home`;
}

function renderNav(){
  if (route === `test` && TS.mode === `q`) { document.getElementById(`nav`).innerHTML = ``; document.getElementById(`nav`).style.display = `none`; return; }
  if (!ST.level) { document.getElementById(`nav`).innerHTML = ``; document.getElementById(`nav`).style.display = `none`; return; }
  document.getElementById(`nav`).style.display = ``;
  const a = activeTab();
  document.getElementById(`nav`).innerHTML = TABS.map(t =>
    `<button class="ni ${a===t.r?`on`:``}" data-go="${t.r}"><span>${NI[t.ic]}</span><span>${t.t}</span></button>`
  ).join(``);
}

/* ===== Shared elements ===== */
function greeting(){
  const h = new Date().getHours();
  const n = accName() || `Ziad`;
  return (h >= 4 && h < 13 ? `صباح الخير يا ` : `مساء الخير يا `) + n;
}
function xpTag(t){ return `+${t.m} XP`; }
function showAr(){
  // Arabic help under the English text is for A1 learners only; A2 and B1 see English only
  const lv = ST.level || ``;
  return lv === `A1`;
}
const SKILL_AR = { lesson:`درس`, listen:`استماع`, speak:`كلام`, vocab:`كلمات`, grammar:`قواعد`, read:`قراءة`, pron:`نطق`, daily:`ممارسة يومية`, quiz:`كويز` };
function rowHTML(t, lang){
  const isDone = !!ST.done[t.id];
  const meta = (lang === `ar`)
    ? `${t.m} دقيقة · ${SKILL_AR[t.sk] || t.sk} · <b class="xpt" dir="ltr">${xpTag(t)}</b>`
    : `${t.m} min · ${skillName(t.sk)} · <b class="xpt">${xpTag(t)}</b>`;
  const open = t.go ? `data-go="${t.go}"` : `data-item="${t.id}"`;
  return `<div class="item ${isDone?`done`:``}" ${open}>
    <div class="txt"><div class="tt">${t.t}</div><div class="mm" dir="${lang === `ar` ? `rtl` : `ltr`}" style="text-align:right">${meta}</div></div>
    <button class="circ ${isDone?`on`:``}" data-done="${t.id}" aria-label="Done">${isDone?`✓`:``}</button>
  </div>`;
}
function taskCard(t){
  const isDone = !!ST.done[t.id];
  return `<div class="card ${isDone?`done`:``}">
    <h3>${t.t}</h3>
    <div class="meta"><span class="tag">${t.m} min</span><span class="tag">${skillName(t.sk)}</span><span class="tag xp">${xpTag(t)}</span></div>
    ${(t.st && t.st.length) ? `<ol class="steps">${t.st.map(x=>`<li>${x}</li>`).join(``)}</ol>` : ``}
    <div class="btns">
      <button class="btn ${isDone?`ok`:`ghost`} sm" data-done="${t.id}">${isDone?`✓ Done`:`Done`}</button>
      <button class="btn sm" ${t.go ? `data-go="${t.go}"` : `data-item="${t.id}"`}>Open the lesson</button>
    </div>
  </div>`;
}
function topBar(title){
  return `<div class="top"><button class="bk" data-back="1" aria-label="Back">${NI.back}</button><h1>${title}</h1></div>`;
}
function rankStrip(lang){
  const i = tierIndex(), t = TIERS[i], nx = TIERS[i+1], xp = xpTotal();
  const sub = (lang === `ar`)
    ? (nx ? `${xp} XP · فاضلك ${nx.xp - xp} XP لـ ${nx.ar}` : `${xp} XP · انت في أعلى تير`)
    : (nx ? `${xp} XP · ${nx.xp - xp} XP to ${nx.en}` : `${xp} XP · You are on the top tier`);
  return `<div class="rstrip" data-go="rank">
    <div class="rb" style="${tierStyle(t)}">${BICONS[t.ic] || NI.star}</div>
    <div class="rt"><b>${t.ar}</b><span><span dir="ltr">${sub}</span></span>
      <div class="rbar"><i style="width:${tierProgress()}%;background:linear-gradient(90deg,${t.c1},${t.c2})"></i></div>
    </div>
    <div class="chev">${NI.next}</div>
  </div>`;
}

/* ===== Sign in and sign up ===== */
function saveAuthDraft(){
  const n = document.getElementById(`auName`); if (n) AUTH.name = n.value;
  const e = document.getElementById(`auMail`); if (e) AUTH.email = e.value;
  const p = document.getElementById(`auPass`); if (p) AUTH.pass = p.value;
}
function authErrHTML(){
  return AUTH.err ? `<div class="kmsg bad">${esc(AUTH.err)}</div>` : ``;
}
function welcomeHTML(){
  return `<div class="namewrap">
    <div class="nlogo">E</div>
    <h1>English</h1>
    <div class="nsub">Your daily plan, your level and your progress, all in one place and synced to the server.</div>
    <button class="btn wide" data-authmode="signup">Sign up</button>
    <button class="btn wide ghost" style="margin-top:10px" data-authmode="signin">I have an account</button>
    <div class="foot">Your progress is saved on your phone and uploads as soon as you have internet.</div>
  </div>`;
}
function signupHTML(){
  return `<div class="namewrap">
    <div class="nlogo">E</div>
    <h1>Sign up</h1>
    <div class="nsub">Your name, email and password, so your progress is saved and synced.</div>
    <input id="auName" class="ta namein" maxlength="24" placeholder="Your name" autocomplete="off" value="${esc(AUTH.name)}">
    <input id="auMail" class="ta namein" dir="ltr" inputmode="email" placeholder="Email" autocomplete="off" value="${esc(AUTH.email)}">
    <input id="auPass" class="ta namein" dir="ltr" type="password" placeholder="Password (at least 6 characters)" autocomplete="off" value="${esc(AUTH.pass)}">
    ${authErrHTML()}
    <button class="btn wide" style="margin-top:14px" ${AUTH.busy ? `disabled` : ``} data-authdo="signup">${AUTH.busy ? `Checking…` : `Create the account`}</button>
    <button class="btn wide ghost" style="margin-top:10px" data-authmode="signin">I already have an account</button>
    <div class="foot">Your password goes to the Firebase server and is not stored in the app.</div>
  </div>`;
}
function signinHTML(){
  return `<div class="namewrap">
    <div class="nlogo">E</div>
    <h1>Sign in</h1>
    <div class="nsub">Sign in with your email and password and your progress will be where you left it.</div>
    <input id="auMail" class="ta namein" dir="ltr" inputmode="email" placeholder="Email" autocomplete="off" value="${esc(AUTH.email)}">
    <input id="auPass" class="ta namein" dir="ltr" type="password" placeholder="Password" autocomplete="off" value="${esc(AUTH.pass)}">
    ${authErrHTML()}
    <button class="btn wide" style="margin-top:14px" ${AUTH.busy ? `disabled` : ``} data-authdo="signin">${AUTH.busy ? `Signing in…` : `Sign in`}</button>
    <button class="btn wide ghost" style="margin-top:10px" data-authmode="signup">Sign up</button>
    <button class="btn wide ghost" style="margin-top:10px" data-reset-open="1">Forgot password?</button>
    <button class="btn wide ghost" style="margin-top:10px" data-go="support">Contact support</button>
    ${RESET.open ? `<div class="card" style="margin-top:16px;text-align:start">
      <div class="lbl">Reset your password</div>
      <div class="note" style="margin:6px 0 10px">Type your email and we will send you a link to set a new password.</div>
      <input id="rsMail" class="ta namein" dir="ltr" inputmode="email" placeholder="Email" autocomplete="off" value="${esc(RESET.email || AUTH.email)}">
      ${RESET.err ? `<div class="kmsg bad" style="margin-top:8px">${esc(RESET.err)}</div>` : ``}
      ${RESET.ok ? `<div class="kmsg ok" style="margin-top:8px">${esc(RESET.ok)}</div>` : ``}
      <div class="btns" style="margin-top:12px">
        <button class="btn ghost sm" data-reset-cancel="1">Close</button>
        <button class="btn sm" data-reset-send="1" ${RESET.busy ? `disabled` : ``}>${RESET.busy ? `Sending…` : `Send the link`}</button>
      </div>
    </div>` : ``}
    <div class="foot">Your password goes to the Firebase server and is not stored in the app.</div>
  </div>`;
}
function authHTML(){
  if (AUTH.mode === `signup`) return signupHTML();
  if (AUTH.mode === `signin`) return signinHTML();
  return welcomeHTML();
}

/* ===== Account page ===== */
function accountHTML(){
  const v = appVer();
  const state = SYNC.dirty || SYNC.err ? (SYNC.err ? `Cannot reach the server — it will upload when the internet is back` : `Changes are still waiting to upload`) : `Synced with the server ✓`;
  const cls = SYNC.dirty || SYNC.err ? `bad` : `ok`;
  const editBox = ACCE.edit ? `
      <div class="card" style="margin-top:12px">
        <div class="lbl">Your name</div>
        <input id="accName" class="ta namein" maxlength="24" autocomplete="off" placeholder="Your name" value="${esc(ACCE.val || accName())}">
        ${ACCE.err ? `<div class="kmsg bad" style="margin-top:8px">${esc(ACCE.err)}</div>` : ``}
        <div class="btns" style="margin-top:12px">
          <button class="btn ghost sm" data-accname-cancel="1">Cancel</button>
          <button class="btn sm" data-accname-save="1">Save name</button>
        </div>
      </div>` : ``;
  return topBar(`Account`) + `
    <div class="card">
      <div class="accrow on" style="box-shadow:none;border-color:transparent;margin:0">
        <div class="av">${esc(accInitial())}</div>
        <div class="ainf"><b>${esc(accName())}</b><span dir="ltr">${esc(SESSION.email)}</span></div>
        <button class="btn ghost sm" data-accname-edit="1">Edit name</button>
      </div>
      <div class="kmsg ${cls}" style="margin-top:12px">${esc(state)}</div>
    </div>
    ${editBox}
    <div class="card" style="margin-top:12px">
      <div class="setrow" data-syncnow="1">
        <div class="sic2" style="background:#EAF3FF;color:#2F6FD0">${NI.sync}</div>
        <div class="st2"><b>Sync now</b><span>${SYNC.busy ? `Syncing…` : (SYNC.lastOk ? `Last sync: ${fmtWhen(new Date(SYNC.lastOk).toISOString())}` : `Not synced yet`)}</span></div>
      </div>
    </div>
    <div class="card" style="margin-top:12px">
      <div class="setrow" data-accpw-open="1">
        <div class="sic2" style="background:#F1E9FF;color:#7746DE">${NI.check}</div>
        <div class="st2"><b>Change password</b><span>${ACCE.pwOk || `Use a new password for this account`}</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      ${ACCE.pw ? `<div style="padding:0 4px 12px">
        <input id="pwCur" class="ta namein" dir="ltr" type="password" placeholder="Current password" autocomplete="off">
        <input id="pwNew" class="ta namein" dir="ltr" type="password" placeholder="New password (6 characters or more)" autocomplete="off">
        ${ACCE.pwErr ? `<div class="kmsg bad" style="margin-top:8px">${esc(ACCE.pwErr)}</div>` : ``}
        <div class="btns" style="margin-top:12px">
          <button class="btn ghost sm" data-accpw-cancel="1" ${ACCE.pwBusy?`disabled`:``}>Cancel</button>
          <button class="btn sm" data-accpw-save="1" ${ACCE.pwBusy?`disabled`:``}>${ACCE.pwBusy ? `Saving…` : `Save password`}</button>
        </div>
      </div>` : ``}
    </div>
    <div class="btns" style="margin-top:14px"><button class="btn ghost sm" data-logout="1">Sign out</button></div>
    ${ACCE.del ? `<div class="card" style="margin-top:18px;border-color:#F3C9C9;background:#FFF7F7">
      <div class="lbl" style="color:#B23B3B">Delete this account?</div>
      <div class="note" style="margin:6px 0 0">This deletes your account, your saved progress on the server and on this phone. You cannot undo it.</div>
      ${ACCE.err ? `<div class="kmsg bad" style="margin-top:10px">${esc(ACCE.err)}</div>` : ``}
      <div class="btns" style="margin-top:12px">
        <button class="btn ghost sm" data-accdel-cancel="1" ${ACCE.busy?`disabled`:``}>Cancel</button>
        <button class="btn danger sm" data-accdel-yes="1" ${ACCE.busy?`disabled`:``}>${ACCE.busy ? `Deleting…` : `Delete account`}</button>
      </div>
    </div>` : `
    <div class="btns" style="margin-top:26px"><button class="btn danger sm" data-accdel-ask="1">Delete account</button></div>`}
    <div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-switchacc="1">Sign in with another account</button></div>
    <div class="foot">English ${v.v} · build ${v.code}<br>Your progress is on your phone and uploads to the server when you have internet.</div>
  `;
}

/* ===== Home ===== *//* ===== Home ===== */
function homeHTML(){
  const td = todayDay();
  const dn = td.tasks.filter(t=>ST.done[t.id]).length;
  const pct = Math.round(dn / td.tasks.length * 100);
  const lvTxt = ST.level ? `مستوى ${ST.level} · إنجليزي` : `لسه مفيش مستوى · اعمل الاختبار`;
  const RVN = srsCounts();

  /* next lesson = next unfinished task of the unit plan, same level as the units */
  const nextTask = (function(){
    const days = plan();
    let t = td.tasks.find(x=>!ST.done[x.id]);
    if (!t) {
      for (let i = 0; i < days.length && !t; i++) {
        t = days[i].tasks.find(x=>!ST.done[x.id]);
      }
    }
    if (!t) {
      const last = days[days.length-1];
      t = last ? last.tasks[last.tasks.length-1] : null;
    }
    return t;
  })();

  return `<div class="hd">
    <div class="who">
      <div class="hi">${greeting()}</div>
      <div class="sm">${lvTxt}</div>
    </div>
    <button class="gbtn" data-go="settings" aria-label="Settings">${NI.gear}</button>
    ${avatarBtn()}
  </div>

  ${updBanner()}

  <div class="hero">
    <span class="q"></span>
    <div class="h1">اليوم ${td.d} من ${plan().length}</div>
    <div class="h2">خلصت ${dn} من ${td.tasks.length} مهام النهاردة</div>
    <div class="bar"><i style="width:${pct}%"></i></div>
  </div>

  <div class="stats" data-go="progress">
    <div class="stat"><div class="n">${ST.streak || 0}</div><div class="l">يوم متواصل</div></div>
    <div class="stat"><div class="n">${doneCount()}</div><div class="l">دروس خلصتها</div></div>
    <div class="stat"><div class="n">${xpTotal()}</div><div class="l">إجمالي XP</div></div>
  </div>

  ${rankStrip(`ar`)}

  <div class="rvcard" data-go="review">
    <div class="rvic">${NI.sync}</div>
    <div class="rvt">
      <b>${RVN.due ? (RVN.dueSents ? `عندك ${RVN.due} عنصر مستحق للمراجعة` : `عندك ${RVN.due} كلمة مستحقة للمراجعة`) : `مفيش كلمات مستحقة النهاردة`}</b>
      <span>${RVN.due ? `المراجعة بتاخد 3 دقايق` : `${RVN.known} كلمة عارفها · ${RVN.learning} لسه بتتعلمها`}</span>
    </div>
    <button class="btn sm" data-go="review">${RVN.due ? `ابدأ` : `ذاكر`}</button>
  </div>

  <div class="rvcard" data-go="words">
    <div class="rvic">${NI.book}</div>
    <div class="rvt"><b>كل الكلمات</b><span>${RVN.total} كلمة · بحث ومستوى وحالة كل كلمة</span></div>
    <div class="chev">${NI.next}</div>
  </div>

  <div class="rvcard" data-ask="1">
    <div class="rvic">${NI.chat}</div>
    <div class="rvt"><b>اسأل المساعد</b><span>أبدأ منين · الوحدة فيها إيه · أي سؤال عن المنهج</span></div>
    <div class="chev">${NI.next}</div>
  </div>

  <div class="sh"><h2>مهام النهاردة</h2><div class="s">${td.title}</div></div>
  ${td.tasks.map(function(t){ return rowHTML(t, `ar`); }).join(``)}

  <div class="sh" style="margin-top:20px"><h2>الدرس الجاي</h2></div>
  <div class="next">
    <span class="chip">${SKILL_AR[nextTask.sk] || nextTask.sk} · ${nextTask.m} دقيقة · <span dir="ltr">${xpTag(nextTask)}</span></span>
    <h3>${esc(nextTask.t)}</h3>
    <div class="src">درس جوه التطبيق — بيشتغل من غير نت</div>
    <div class="btns">
      <button class="btn alt" data-go="test">اختبر نفسك</button>
      <button class="btn" data-go="${nextTask.go}">ابدأ الدرس</button>
    </div>
  </div>

  <div class="next" style="margin-top:14px">
    <span class="chip">اختياري · 3 دقايق</span>
    <h3>اختبار تحديد المستوى</h3>
    <div class="src">${ST.levelDefault ? `الخطة دلوقتي على مستوى ${esc(ST.level)} الافتراضي — اعمل الاختبار والخطة تتظبط على نتيجتك.` : `مستواك الحالي ${esc(ST.level)} — تقدر تعيد الاختبار في أي وقت.`}</div>
    <div class="btns"><button class="btn ghost" data-go="test">${ST.levelDefault ? `ابدأ الاختبار` : `إعادة الاختبار`}</button></div>
  </div>

  <div class="foot">كل المصادر رسمية ومجانية: BBC · British Council · VOA · Cambridge · YouGlish<br>المحتوى بيفتح على الموقع الأصلي — التطبيق فيه الخطة والشرح بس.</div>
  `;
}

/* round avatar in the top corner: first letter of the account name, opens the account screen */
let ACCE = { edit:false, val:``, err:``, del:false, busy:false, pw:false, pwErr:``, pwOk:``, pwBusy:false };
let RESET = { open:false, email:``, busy:false, ok:``, err:`` };
let UPDL = { pct:-1, err:``, busy:false, needPerm:false };
let UPDD = { open:false, pct:-1, err:``, busy:false };
let LVOPEN = false;
function avatarBtn(){
  const ch = ((accName() || `Z`).trim().charAt(0) || `Z`).toUpperCase();
  return `<button class="fav" data-go="account" aria-label="Account">${esc(ch)}</button>`;
}
function accInitial(){ return ((accName() || `Z`).trim().charAt(0) || `Z`).toUpperCase(); }

/* icon for a vocabulary word: a bundled picture when we have one, otherwise the emoji */
function wordIcon(w){
  const src = w.img && /\.(webp|jpg|jpeg|png)$/i.test(w.img) ? `img/` + w.img : ``;
  if (src) return `<img class="wimg" src="${src}" alt="">`;
  return `<span class="wemoji">${esc(w.e || `🖼️`)}</span>`;
}

/* ===== Words · word list and spaced repetition ===== */
const SRS_DAYS = [1, 3, 7, 16, 35, 60];
let WIDX = null, WMAP = null;

function wKey(w){ return String((w && w.en) || ``).toLowerCase().trim(); }

function wordIndex(){
  if (WIDX) return WIDX;
  const out = [];
  if (typeof UNITS !== `undefined`) {
    [`A1`, `A2`, `B1`].forEach(function(lv){
      (UNITS[lv] || []).forEach(function(u){
        (u.words || []).forEach(function(w){
          const k = wKey(w);
          if (!k) return;
          out.push({ key:k, lv:lv, gid:u.id, grp:`Unit ${u.n} — ${u.t}`, en:w.en, d:w.d || ``,
                     ex:w.ex || ``, pr:w.pr || ``, e:w.e || ``, img:w.img || `` });
        });
      });
    });
  }
  [`A1`, `A2`, `B1`].forEach(function(lv){
    const src = CONTENT[lv] || {};
    (src.vocab || []).forEach(function(les){
      (les.words || []).forEach(function(w){
        const k = wKey(w);
        if (!k) return;
        out.push({ key:k, lv:lv, gid:les.id, grp:les.t, en:w.en, d:w.d || ``, ex:w.ex || ``,
                   pr:w.pr || ``, e:w.e || ``, img:w.img || `` });
      });
    });
  });
  WIDX = out;
  WMAP = {};
  out.forEach(function(x){ if (!WMAP[x.key]) WMAP[x.key] = x; });
  return WIDX;
}

function wordByKey(k){
  const all = wordIndex();
  const lv = contentLevel();
  const same = all.filter(function(x){ return x.key === k && x.lv === lv; })[0];
  return same || WMAP[k] || null;
}

function wordPool(lv){ return wordIndex().filter(function(x){ return x.lv === (lv || contentLevel()) && x.d; }); }

function shuffleArr(a){
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = b[i]; b[i] = b[j]; b[j] = t; }
  return b;
}

/* --- the state of every word: new / learning / known, plus when it comes back --- */
function srsMap(){ if (!ST.srs || typeof ST.srs !== `object`) ST.srs = {}; return ST.srs; }
function srsRec(k){ return srsMap()[k] || null; }
function srsState(k){ const r = srsRec(k); if (!r) return `new`; return (r.b || 0) >= 3 ? `known` : `learning`; }
function srsDue(k){ const r = srsRec(k); return !!r && (r.due || 0) <= Date.now(); }

/* a right answer moves the word one step (1 → 3 → 7 → 16 → 35 days); a miss sends it back to tomorrow */
function srsGrade(k, ok){
  const m = srsMap();
  const r = m[k] || { b:0, n:0, r:0, w:0, due:0 };
  const days = SRS_DAYS[Math.min(r.b || 0, SRS_DAYS.length - 1)];
  r.n = (r.n || 0) + 1;
  if (ok) { r.r = (r.r || 0) + 1; r.b = Math.min((r.b || 0) + 1, 5); }
  else { r.w = (r.w || 0) + 1; r.b = 0; }
  r.due = Date.now() + (ok ? days : 1) * 86400000;
  r.t = Date.now();
  m[k] = r;
}

function srsItem(k){
  if (k.indexOf(`s:`) === 0) {
    const x = sentById(k.slice(2));
    return x ? { kind:`sent`, key:k, sent:x } : null;
  }
  const w = WMAP[k];
  return w ? { kind:`word`, key:k, word:w } : null;
}
function srsDueList(){
  wordIndex();
  const m = srsMap(), now = Date.now(), out = [];
  Object.keys(m).forEach(function(k){
    const r = m[k];
    if (r && (r.due || 0) <= now) out.push({ k:k, due:r.due || 0 });
  });
  out.sort(function(a, b){ return a.due - b.due; });
  return out.map(function(x){ return srsItem(x.k); }).filter(Boolean);
}

function srsNewList(lv, limit){
  const m = srsMap(), n = limit || 10;
  const pick = function(L){ return wordIndex().filter(function(x){ return x.lv === L && x.d && !m[x.key]; }); };
  let list = pick(lv || contentLevel());
  [`A1`, `A2`, `B1`].forEach(function(L){ if (list.length < n && L !== (lv || contentLevel())) list = list.concat(pick(L)); });
  return list.slice(0, n);
}

function srsCounts(){
  const m = srsMap(), now = Date.now();
  let due = 0, known = 0, learning = 0, dueWords = 0, dueSents = 0;
  Object.keys(m).forEach(function(k){
    const r = m[k]; if (!r) return;
    const isSent = k.indexOf(`s:`) === 0;
    if ((r.due || 0) <= now) { due++; if (isSent) dueSents++; else dueWords++; }
    if ((r.b || 0) >= 3) known++; else learning++;
  });
  return { due:due, dueWords:dueWords, dueSents:dueSents, known:known, learning:learning,
           total:wordIndex().length, seen:Object.keys(m).length };
}

function srsWhen(k){
  const r = srsRec(k);
  if (!r) return `not studied yet`;
  const d = Math.ceil(((r.due || 0) - Date.now()) / 86400000);
  if (d <= 0) return `due now`;
  return d === 1 ? `back tomorrow` : `back in ${d} days`;
}

/* --- one question: a meaning, four words --- */
function wordQuestion(w, pool){
  const seen = {};
  seen[String(w.en).toLowerCase()] = 1;
  const others = [];
  shuffleArr((pool || wordPool(w.lv)).filter(function(x){
    return x.key !== w.key && x.d && x.d !== w.d;
  })).forEach(function(x){
    const k = String(x.en).toLowerCase();
    if (seen[k] || others.length >= 3) return;
    seen[k] = 1;
    others.push(x);
  });
  const opts = shuffleArr([w.en].concat(others.map(function(x){ return x.en; })));
  return { type:`word`, key:w.key, word:w, q:`Which word means: “${w.d}”?`, o:opts, a:opts.indexOf(w.en) };
}

/* --- the practice quiz inside a vocabulary lesson --- */
let WQ = {};
function wordQuiz(it){
  if (WQ[it.id]) return WQ[it.id].qs;
  const pool = wordIndex().filter(function(x){ return x.lv === it.lv && x.d; });
  const mine = (it.words || []).map(function(w){
    return { key:wKey(w), lv:it.lv, gid:it.id, grp:it.t, en:w.en, d:w.d || ``, ex:w.ex || ``,
             pr:w.pr || ``, e:w.e || ``, img:w.img || `` };
  }).filter(function(x){ return x.d; });
  const qs = mine.slice(0, 6).map(function(w){ return wordQuestion(w, pool); });
  WQ[it.id] = { qs:qs, ans:{} };
  return qs;
}

function wordQuizBlock(it, qs){
  const st = WQ[it.id] || { ans:{} };
  return qs.map(function(q, i){
    const picked = st.ans[i];
    const answered = picked !== undefined;
    return `<div class="qcard">
      <div class="wqico">${wordIcon(q.word)}</div>
      <p class="qtext">${esc(q.q)}</p>
      <div class="qopts">${q.o.map(function(o, oi){
        const cls = answered ? (oi === q.a ? `right` : (oi === picked ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-wq="${i}" data-wqo="${oi}">${esc(o)}</button>`;
      }).join(``)}</div>
      ${answered && picked !== q.a ? `<div class="fb bad" dir="ltr">Correct: <b>${esc(q.o[q.a])}</b></div>` : ``}
      ${answered && picked === q.a ? `<div class="fb good">Correct ✓</div>` : ``}
    </div>`;
  }).join(``);
}

/* --- the review session --- */
let RV = { items:[], i:0, pick:null, right:0, wrong:0, mode:`due`, done:false, started:false };

function reviewStart(mode){
  const pool = wordPool();
  let items = [];
  if (mode === `new`) {
    items = srsNewList(contentLevel(), 10).map(function(w){ return wordQuestion(w, pool); });
  } else {
    items = srsDueList().slice(0, 10).map(function(x){
      return x.kind === `sent` ? sentenceQuestion(x.sent) : wordQuestion(x.word, pool);
    });
    if (!items.length) items = srsNewList(contentLevel(), 10).map(function(w){ return wordQuestion(w, pool); });
  }
  RV = { items:items, i:0, pick:null,
         right:0, wrong:0, mode:mode, done:false, started:true };
  route = `review`;
  render();
}

function reviewHTML(){
  const top = topBar(`Review`);
  const c = srsCounts();
  if (!RV.started) {
    return top + `
      <div class="rvhero">
        <div class="n">${c.due}</div>
        <div class="l">${c.due === 1 ? `word is due for review today` : `words are due for review today`}</div>
        <div class="s" dir="ltr">${c.known} known · ${c.learning} learning · ${c.total} words in the app</div>
      </div>
      ${c.due
        ? `<button class="btn wide" data-rvstart="due">Start the review · ${Math.min(c.due, 10)} words</button>`
        : `<div class="note">Nothing is due right now. Come back tomorrow, or learn a few new words now.</div>`}
      <div style="height:10px"></div>
      <button class="btn ghost wide" data-rvstart="new">Study 10 new words</button>
      <div class="foot">A word you miss comes back tomorrow. A word you know comes back after 1, 3, 7, 16 and 35 days.</div>`;
  }
  if (!RV.items.length) {
    return top + `<div class="note">There are no words to review right now.</div>
      <div class="btns"><button class="btn wide" data-go="home">Back home</button></div>`;
  }
  if (RV.done) {
    const last = RV.wrong
      ? `${RV.wrong} ${RV.wrong === 1 ? `word comes` : `words come`} back tomorrow`
      : `Nothing to redo tomorrow`;
    return top + `
      <div class="rvhero">
        <div class="n">${RV.right}/${RV.items.length}</div>
        <div class="l">words right</div>
        <div class="s" dir="ltr">${last}</div>
      </div>
      <div class="btns"><button class="btn ghost" data-go="home">Home</button>
        <button class="btn" data-go="words">Word list</button></div>`;
  }
  const q = RV.items[RV.i];
  const answered = RV.pick !== null;
  const pct = Math.round(RV.i / RV.items.length * 100);
  if (q.type === `sent`) {
    const s = q.sent;
    return top + `
      <div class="rvbar"><i style="width:${pct}%"></i></div>
      <div class="rvcount" dir="ltr"><span>${RV.i + 1} / ${RV.items.length}</span><span><b>${RV.right}</b> right</span></div>
      <div class="qcard rvq">
        <div class="slbl">Say this sentence out loud</div>
        <p class="qtext" dir="ltr">${esc(s.en)}</p>
        ${(showAr() && s.ar) ? `<div class="sar" style="margin-top:8px">${esc(s.ar)}</div>` : ``}
        <div class="btns" style="margin-top:10px">
          <button class="btn ghost sm" data-saysent="${esc(s.id)}">Play ${NI.play}</button>
        </div>
        ${answered
          ? `<div class="fb ${RV.pick ? `good` : `bad`}">${RV.pick ? `Nice — it comes back later` : `No problem, it comes back tomorrow`}</div>`
          : `<div class="btns" style="margin-top:12px">
               <button class="btn ghost" data-rvs="0">Not yet</button>
               <button class="btn" data-rvs="1">I said it</button>
             </div>`}
      </div>
      ${answered ? `<button class="btn wide" data-rvnext="1">${RV.i + 1 === RV.items.length ? `Finish` : `Next`}</button>` : ``}`;
  }
  return top + `
    <div class="rvbar"><i style="width:${pct}%"></i></div>
    <div class="rvcount" dir="ltr"><span>${RV.i + 1} / ${RV.items.length}</span><span><b>${RV.right}</b> right</span></div>
    <div class="qcard rvq">
      <p class="qtext">${esc(q.q)}</p>
      <div class="qopts">${q.o.map(function(o, oi){
        const cls = answered ? (oi === q.a ? `right` : (oi === RV.pick ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-rvo="${oi}">${esc(o)}</button>`;
      }).join(``)}</div>
      ${answered ? `<div class="fb ${RV.pick === q.a ? `good` : `bad`}" dir="ltr">${RV.pick === q.a ? `Correct ✓` : `Correct answer: <b dir="ltr">${esc(q.o[q.a])}</b>`}</div>` : ``}
      ${answered ? `<div class="exline"><div class="exhead"><span dir="ltr" style="flex:1;text-align:left">${esc(q.word.ex)}</span>
        <button class="pbtn sm" data-sayw="${esc(q.word.key)}" aria-label="Play">${NI.play}</button></div></div>` : ``}
    </div>
    ${answered
      ? `<button class="btn wide" data-rvnext="1">${RV.i + 1 === RV.items.length ? `Finish` : `Next word`}</button>`
      : `<div class="foot">Tap the word that matches the meaning.</div>`}`;
}

/* --- the word list --- */
let WL = { lv:null, q:`` };

function wBadge(x){
  if (srsDue(x.key)) return `<span class="wst due">due</span>`;
  const st = srsState(x.key);
  if (st === `known`) return `<span class="wst known">known</span>`;
  if (st === `learning`) return `<span class="wst learn">learning</span>`;
  return `<span class="wst new">new</span>`;
}

/* ===== word sub-categories (3.32) ===== */
const WSUB = [
  { k:`place`, t:`أماكن`, w:`home house flat room bedroom bathroom kitchen garden shop market office factory hospital school restaurant station airport bank pharmacy cafe café hotel cinema street road bridge city village museum park beach sea country world library club`.split(` `) },
  { k:`food`, t:`أكل وشرب`, w:`bread rice egg cheese milk tea coffee juice fruit apple banana orange chicken fish meat salad soup sugar water cake steak dessert menu plate fork knife spoon glass bottle kilo oil olive food breakfast lunch dinner`.split(` `) },
  { k:`cloth`, t:`هدوم`, w:`shirt t-shirt shoes trousers jacket bag coat dress hat socks size colour`.split(` `) },
  { k:`home`, t:`حاجات البيت`, w:`table bed lamp key tv fridge shelf toilet bin sofa chair carpet curtains sink shower floor wall mirror wardrobe door window clock photo living-room`.split(` `) },
  { k:`people`, t:`أشخاص`, w:`teacher student doctor nurse engineer driver friend mother father brother sister son daughter grandmother grandfather uncle aunt cousin baby family farmer pilot waiter chef artist singer dentist mechanic builder journalist lawyer soldier postman manager worker customer neighbour child person boss professor passenger`.split(` `) },
  { k:`move`, t:`مواصلات وسفر`, w:`bus train car taxi bike motorbike plane boat metro ticket journey travel seat road map station airport`.split(` `) },
  { k:`body`, t:`جسم وصحة`, w:`head eye ear nose mouth hand tooth arm medicine pain fever cough headache stomachache toothache health ambulance ill sick`.split(` `) },
  { k:`verb`, t:`أفعال`, w:`get go come eat drink see take make give swim sleep buy sit run tell write read win meet work study finish start cook watch listen clean visit talk arrive leave walk stay help call wait play open close need want know think say ask answer live love like hate`.split(` `) },
  { k:`adj`, t:`صفات`, w:`big small hot cold good bad new old cheap expensive beautiful ugly easy difficult happy tired busy free ready near far fast slow quiet noisy long short young tall clean dirty light dark`.split(` `) }
];
const WSUB_T = { place:`أماكن`, food:`أكل وشرب`, cloth:`هدوم`, home:`حاجات البيت`, people:`أشخاص`, move:`مواصلات وسفر`, body:`جسم وصحة`, verb:`أفعال`, adj:`صفات`, other:`كلمات الوحدة` };
const WSUB_I = { place:`📍`, food:`🍽️`, cloth:`👕`, home:`🛋️`, people:`👤`, move:`🚌`, body:`💊`, verb:`🏃`, adj:`🎨`, other:`📘` };
WSUB.forEach(function(g){ g.set = {}; g.w.forEach(function(w){ g.set[w] = 1; }); });
function subOf(en){
  const k = String(en || ``).toLowerCase();
  for (let i = 0; i < WSUB.length; i++) if (WSUB[i].set[k]) return WSUB[i].k;
  return `other`;
}
function subGroups(g){
  const out = [], map = {};
  (g.words || []).forEach(function(x){
    const k = subOf(x.en);
    if (!map[k]) { map[k] = { k:k, t:WSUB_T[k] || k, i:WSUB_I[k] || `📘`, words:[] }; out.push(map[k]); }
    map[k].words.push(x);
  });
  return out;
}

/* ===== word mic check (3.32) — optional, per word ===== */
let WMIC = { key:null, phase:`idle`, ok:null, msg:``, poll:null };
const MIC_SVG = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V22h2v-3.1A7 7 0 0 0 19 12h-2z"/></svg>`;
function wmStop(){
  if (WMIC.poll) { clearInterval(WMIC.poll); WMIC.poll = null; }
  try { nativeCall(`srCancel`); } catch(e) {}
}
function wmSay(key){
  const w = wordByKey(key);
  if (!w) return;
  try { nativeCall(`stopSpeak`); } catch(e) {}
  nativeCall(`speak`, [w.en]);
}
function wmStart(key){
  const w = wordByKey(key);
  if (!w) return;
  wmStop();
  WMIC = { key:key, phase:`idle`, ok:null, msg:``, poll:null };
  const st = String(nativeCall(`micState`) || ``);
  if (st === `unknown`) { nativeCall(`askMic`); WMIC.msg = `Waiting for the microphone…`; render(); wmWaitMic(key); return; }
  if (st !== `granted`) { WMIC.msg = `الميكروفون مش مفتوح. تقدر تتعلم الكلمة عادي من غير المايك.`; render(); return; }
  wmListen(key);
}
function wmWaitMic(key){
  let n = 0;
  WMIC.poll = setInterval(function(){
    n++;
    const s2 = String(nativeCall(`micState`) || ``);
    if (s2 === `granted`) { clearInterval(WMIC.poll); WMIC.poll = null; wmListen(key); }
    else if (s2 === `denied` || n > 45) { clearInterval(WMIC.poll); WMIC.poll = null; WMIC.msg = `الميكروفون مش مفتوح. تقدر تتعلم الكلمة من غير المايك.`; render(); }
  }, 400);
}
function wmListen(key){
  const w = wordByKey(key);
  if (!w) return;
  const ready = String(nativeCall(`srReady`) || ``);
  if (ready === `no`) { WMIC.msg = `الموبايل ده مفيهوش تعرّف صوت، بس تقدر تسمع الكلمة وتكرّرها لوحدك.`; WMIC.phase = `done`; WMIC.ok = null; render(); return; }
  try { nativeCall(`stopSpeak`); } catch(e) {}
  const ok = nativeCall(`srStart`);
  if (!ok) { WMIC.msg = `مش عارف أبدأ التسجيل. جرّب تاني.`; WMIC.phase = `done`; WMIC.ok = null; render(); return; }
  WMIC = { key:key, phase:`listening`, ok:null, msg:``, poll:null };
  render();
  WMIC.poll = setInterval(function(){ wmTick(key); }, 350);
}
function wmTick(key){
  if (WMIC.phase !== `listening`) { if (WMIC.poll) { clearInterval(WMIC.poll); WMIC.poll = null; } return; }
  const raw = String(nativeCall(`srGet`) || ``);
  const p = raw.split(`|`);
  const st = p[0] || ``;
  if (st === `listening` || st === `starting` || st === ``) return;
  if (WMIC.poll) { clearInterval(WMIC.poll); WMIC.poll = null; }
  const w = wordByKey(key);
  if (!w) { WMIC.phase = `idle`; render(); return; }
  if (st === `done`) {
    const heard = (p.slice(1).join(`|`) || ``).trim();
    const r = sqCheck(heard, [w.en.toLowerCase()]);
    WMIC.phase = `done`;
    if (r.score >= 70) {
      WMIC.ok = true; WMIC.msg = `نطقك صح ✓`;
      if (!ST.wm) ST.wm = {};
      ST.wm[key] = 1; saveState();
      render();
    } else {
      WMIC.ok = false;
      WMIC.msg = r.words ? `مش واضح. اسمع الكلمة تاني وكرّرها.` : `مسمعتش حاجة. اسمع الكلمة وكرّرها.`;
      render();
      wmSay(key);
    }
    return;
  }
  WMIC.phase = `done`; WMIC.ok = false;
  WMIC.msg = `مش عارف أسمع. جرّب تاني أو كمّل من غير المايك.`;
  render();
}

function wordRowHTML(x){
  const m = (WMIC.key === x.key) ? WMIC : null;
  const listening = !!(m && m.phase === `listening`);
  const spoke = !!(ST.wm && ST.wm[x.key]);
  return `<div class="wcard2" data-word="${esc(x.key)}">
    <div class="wthumb">${wordIcon(x)}</div>
    <div class="wmain">
      <div class="wtop"><span class="wen2" dir="ltr">${esc(x.en)}</span><span class="wpr3">${esc(x.pr || ``)}</span></div>
      <div class="wdef2" dir="ltr">${esc(x.d)}</div>
      ${(m && m.phase === `idle` && m.msg) ? `<div class="wfb">${esc(m.msg)}</div>` : ``}
      ${listening ? `<div class="wfb">بسمعك… قول الكلمة</div>` : ``}
      ${(m && m.phase === `done` && m.ok) ? `<div class="wfb ok">نطقك صح ✓</div>` : ``}
      ${(m && m.phase === `done` && !m.ok && m.msg) ? `<div class="wfb bad">${esc(m.msg)}</div>` : ``}
    </div>
    <div class="wacts">
      <button class="pbtn" data-sayw="${esc(x.key)}" aria-label="Play">${NI.play}</button>
      <button class="pbtn mic ${listening ? `on` : ``} ${spoke ? `done` : ``}" data-wmic="${esc(x.key)}" aria-label="Speak">${MIC_SVG}</button>
    </div>
  </div>`;
}

function wordGroups(lv){
  const all = wordIndex().filter(function(x){ return x.lv === lv; });
  const order = [], map = {};
  all.forEach(function(x){
    if (!map[x.gid]) { map[x.gid] = { gid:x.gid, t:x.grp, lv:x.lv, words:[] }; order.push(map[x.gid]); }
    map[x.gid].words.push(x);
  });
  return order;
}
function groupIcon(g){
  const w = (g.words || [])[0] || {};
  return w.e || `\uD83D\uDCD8`;
}
function groupKnown(g){
  return g.words.filter(function(x){ return srsState(x.key) === `known`; }).length;
}
function wordListHTML(gid){
  const lv = contentLevel();
  const q = WL.q.trim().toLowerCase();
  let all = wordIndex().filter(function(x){ return x.lv === lv; });
  if (gid) all = all.filter(function(x){ return x.gid === gid; });
  if (q) all = all.filter(function(x){ return x.key.indexOf(q) >= 0 || String(x.d).toLowerCase().indexOf(q) >= 0; });
  if (!all.length) return `<div class="note">${q ? `No word matches \u201C${esc(WL.q)}\u201D.` : `No words for ${lv} yet.`}</div>`;
  if (gid) return all.map(wordRowHTML).join(``);
  const order = [], map = {};
  all.forEach(function(x){
    if (!map[x.gid]) { map[x.gid] = { gid:x.gid, t:x.grp, words:[] }; order.push(map[x.gid]); }
    map[x.gid].words.push(x);
  });
  return order.map(function(g){
    return `<div class="wgrp">
      <div class="wgh"><b>${esc(g.t)}</b><span dir="ltr">${g.words.length} ${g.words.length === 1 ? `word` : `words`}</span></div>
      ${g.words.map(wordRowHTML).join(``)}
    </div>`;
  }).join(``);
}
function wcount(n){ return n + (n === 1 ? ` word` : ` words`); }

function wordCatsHTML(){
  const lv = contentLevel();
  const gs = wordGroups(lv);
  if (!gs.length) return `<div class="note">No words for ${lv} yet.</div>`;
  return `<div class="wgrid">${gs.map(function(g){
    const n = g.words.length, k = groupKnown(g);
    const p = n ? Math.round(k / n * 100) : 0;
    return `<button class="wcat" data-go="wg:${esc(g.gid)}">
      <span class="wci">${esc(groupIcon(g))}</span>
      <span class="wct" dir="ltr">${esc(g.t)}</span>
      <span class="wcn" dir="ltr">${wcount(n)}</span>
      <span class="wcp"><i style="width:${p}%"></i></span>
    </button>`;
  }).join(``)}</div>`;
}

function wordsHTML(){
  const lv = WL.lv || contentLevel();
  const chips = [`A1`, `A2`, `B1`].map(function(l){
    const n = wordIndex().filter(function(x){ return x.lv === l; }).length;
    return `<button class="chip2 ${l === lv ? `on` : ``}" data-wlv="${l}">${l} <i>${n}</i></button>`;
  }).join(``);
  const c = srsCounts();
  const searching = !!WL.q.trim();
  return topBar(`Word list`) + `
    <div class="arline">كلمات</div>
    <div class="lvchips">${chips}</div>
    <input id="wSearch" class="wsearch" type="search" autocomplete="off" placeholder="Search a word or a meaning…" value="${esc(WL.q)}">
    <div class="wsum" dir="ltr">${wordIndex().filter(function(x){ return x.lv === lv; }).length} words · ${c.dueWords} due · ${c.known} known</div>
    <div id="wList">${searching ? wordListHTML() : wordCatsHTML()}</div>
    <div class="foot">${searching ? `Tap a word to see its meaning and its example.` : `اختر قايمة تفتح كلماتها.`}</div>`;
}

function wgroupHTML(gid){
  const lv = contentLevel();
  const g = wordGroups(lv).filter(function(x){ return x.gid === gid; })[0];
  if (!g) return topBar(`Words`) + `<div class="note">That list is not here.</div>
    <div class="btns"><button class="btn" data-go="words">رجوع للقوايم</button></div>`;
  const k = groupKnown(g), n = g.words.length;
  const subs = subGroups(g);
  return topBar(g.t) + `
    <div class="arline">كلمات</div>
    <div class="whead2">
      <span class="whi">${esc(groupIcon(g))}</span>
      <div class="wht"><b dir="ltr">${esc(g.t)}</b><span dir="ltr">${wcount(n)} · ${k} known · ${g.lv || lv}</span></div>
    </div>
    <div class="wgrid">${subs.map(function(sg){
      const done = sg.words.filter(function(x){ return srsState(x.key) === `known`; }).length;
      const p = sg.words.length ? Math.round(done / sg.words.length * 100) : 0;
      return `<button class="wcat" data-go="wgs:${esc(gid)}:${esc(sg.k)}">
        <span class="wci">${esc(sg.i)}</span>
        <span class="wct">${esc(sg.t)}</span>
        <span class="wcn" dir="ltr">${wcount(sg.words.length)}</span>
        <span class="wcp"><i style="width:${p}%"></i></span>
      </button>`;
    }).join(``)}</div>
    <div class="btns" style="margin-top:14px">
      <button class="btn ghost sm" data-go="words">كل القوايم</button>
      <button class="btn ghost sm" data-go="wg:${esc(gid)}">كل كلمات القايمة</button>
    </div>
    <div class="foot">اختر جزء من القايمة يفتح كلماته.</div>`;
}

function wgsubHTML(gid, sub){
  const lv = contentLevel();
  const g = wordGroups(lv).filter(function(x){ return x.gid === gid; })[0];
  const sg = g ? subGroups(g).filter(function(x){ return x.k === sub; })[0] : null;
  if (!g || !sg) return topBar(`Words`) + `<div class="note">That part is not here.</div>
    <div class="btns"><button class="btn" data-go="words">رجوع للقوايم</button></div>`;
  return topBar(sg.t) + `
    <div class="arline">كلمات</div>
    <div class="whead2">
      <span class="whi">${esc(sg.i)}</span>
      <div class="wht"><b>${esc(sg.t)}</b><span dir="ltr">${sg.words.length} words · ${esc(g.t)}</span></div>
    </div>
    <div class="wlist2">${sg.words.map(wordRowHTML).join(``)}</div>
    <div class="btns" style="margin-top:14px">
      <button class="btn ghost sm" data-go="wg:${esc(gid)}">رجوع لأجزاء القايمة</button>
    </div>
    <div class="foot">دوس على الكلمة تسمعها، والمايك اختياري: بيسمعك ويقولك نطقك صح ولا لأ.</div>`;
}

function wordHTML(key){
  const w = wordByKey(key);
  if (!w) return topBar(`Word`) + `<div class="note">That word is not in the app.</div>`;
  const st = srsState(w.key), r = srsRec(w.key);
  return topBar(`Word`) + `
    <div class="card" style="text-align:center">
      <div class="wico big">${wordIcon(w)}</div>
      <div class="wbig" dir="ltr">${esc(w.en)}</div>
      <div class="wpr2">${esc(w.pr)}</div>
      <div class="btns" style="justify-content:center">
        <button class="btn ghost sm" data-sayw="${esc(w.key)}">Play ${NI.play}</button>
      </div>
    </div>
    <div class="card">
      <div class="lbl">Meaning</div>
      <div class="wdef" style="font-size:15px;margin-top:-2px">${esc(w.d)}</div>
      <div class="lbl" style="margin-top:14px">Example</div>
      <div class="wex" dir="ltr">${esc(w.ex)}</div>
    </div>
    <div class="card">
      <div class="setrow">
        <div class="st2"><b>${st === `known` ? `Known word` : st === `learning` ? `Learning` : `New word`}</b>
          <span dir="ltr">${r ? `${r.r || 0} right · ${r.w || 0} wrong · ${srsWhen(w.key)}` : `not practised yet`}</span></div>
        ${wBadge(w)}
      </div>
    </div>
    <button class="btn wide" data-wordrev="${esc(w.key)}">Review it now</button>
    <div class="foot">${esc(w.grp)} · ${w.lv}</div>`;
}

/* ===== Sentences (3.14) ===== */
let SL = { lv:null };
let UL = { lv:null };
function sentSets(lv){ return (typeof SENTS !== `undefined` && SENTS[lv || contentLevel()]) || []; }
function sentAll(lv){
  const out = [];
  sentSets(lv).forEach(function(t){
    t.items.forEach(function(x){ out.push(Object.assign({}, x, { topic:t.t, tid:t.id, lv:lv || contentLevel() })); });
  });
  return out;
}
function sentById(id){
  const lvs = [`A1`, `A2`, `B1`];
  for (let i = 0; i < lvs.length; i++) {
    const f = sentAll(lvs[i]).filter(function(x){ return x.id === id; })[0];
    if (f) return f;
  }
  return null;
}
function sentKey(id){ return `s:` + id; }
function sentIn(id){ return !!srsRec(sentKey(id)); }
function sentAdd(id){
  const m = srsMap();
  const k = sentKey(id);
  if (!m[k]) m[k] = { b:0, n:0, r:0, w:0, due:Date.now() };
  saveState();
}
function sentDrop(id){ const m = srsMap(); delete m[sentKey(id)]; saveState(); }

function sentenceQuestion(x){
  return { type:`sent`, key:sentKey(x.id), sent:x, q:``, o:[], a:0 };
}

function sentencesHTML(){
  const lv = SL.lv || contentLevel();
  const chips = [`A1`, `A2`, `B1`].map(function(l){
    const n = sentAll(l).length;
    return `<button class="chip2 ${l === lv ? `on` : ``}" data-slv="${l}">${l} <i>${n}</i></button>`;
  }).join(``);
  const sets = sentSets(lv);
  const added = sentAll(lv).filter(function(x){ return sentIn(x.id); }).length;
  return topBar(`Sentences`) + `
    <div class="lvchips">${chips}</div>
    <div class="arline">جمل كاملة</div>
    <div class="wsum" dir="ltr">${sentAll(lv).length} sentences · ${added} in review</div>
    ${sets.map(function(t){
      const n = t.items.length;
      const a = t.items.filter(function(x){ return sentIn(x.id); }).length;
      return `<div class="lcard" data-go="sent:${t.id}">
        <div class="ic" style="background:#E8F0FF;color:#3D6FE0">${NI.chat}</div>
        <div class="t"><b>${esc(t.t)}</b><span dir="ltr">${n} sentences${a ? ` · ${a} in review` : ``}</span></div>
        <div class="chev">${NI.next}</div>
      </div>`;
    }).join(``)}
    <div class="foot">Tap a topic, listen to each sentence, then add the ones you want to practise again to your review.</div>`;
}

function sentTopicHTML(tid){
  const lv = contentLevel();
  const t = sentSets(lv).filter(function(x){ return x.id === tid; })[0];
  if (!t) return topBar(`Sentences`) + `<div class="note">That topic is not here.</div>`;
  return topBar(t.t) + `
    <div class="note" dir="ltr">${t.items.length} sentences · listen, then say it out loud.</div>
    ${t.items.map(function(x){
      const inRev = sentIn(x.id);
      return `<div class="srow">
        <div class="stxt" dir="ltr">${esc(x.en)}</div>
        ${(showAr() && x.ar) ? `<div class="sar">${esc(x.ar)}</div>` : ``}
        <div class="srow2">
          <button class="pbtn sm" data-saysent="${esc(x.id)}" aria-label="Play">${NI.play}</button>
          ${inRev
            ? `<button class="btn ok sm sin" data-srem="${esc(x.id)}">In review ✓</button>`
            : `<button class="btn ghost sm sin" data-sadd="${esc(x.id)}">Add to review</button>`}
        </div>
      </div>`;
    }).join(``)}`;
}


/* ===== shared word helpers (kept when Speaking Q&A was removed: the shadowing score and the
   word microphone check still use them) ===== */
function sqNorm(s){
  return String(s || ``).toLowerCase().replace(/[^a-z0-9' ]+/g, ` `).split(/\s+/).filter(Boolean);
}
/* which of the expected words the phone heard, in any order; tolerant of a prefix match */
function sqCheck(heard, keys){
  const toks = sqNorm(heard);
  const hit = {}, miss = [];
  (keys || []).forEach(function(k){
    const kk = String(k).toLowerCase();
    const ok = toks.some(function(t){
      return t === kk || (kk.length >= 4 && t.indexOf(kk) === 0) || (t.length >= 4 && kk.indexOf(t) === 0);
    });
    if (ok) hit[k] = 1; else miss.push(k);
  });
  const n = (keys || []).length || 1;
  return { hit:hit, miss:miss, score:Math.round(Object.keys(hit).length / n * 100), words:toks.length };
}
/* leaving a screen: stop listening and stop talking */
function sqLeave(){
  try { nativeCall(`srCancel`); } catch(e) {}
  try { nativeCall(`stopSpeak`); } catch(e) {}
}

/* ===== Units (3.18) — the course, one topic per unit ===== */
const U_SECT = [`l`, `v`, `w`, `g`];

function unitById(id){
  const lvs = [`A1`, `A2`, `B1`];
  for (let i = 0; i < lvs.length; i++) {
    const u = (UNITS[lvs[i]] || []).filter(function(x){ return x.id === id; })[0];
    if (u) return Object.assign({ lv:lvs[i] }, u);
  }
  return null;
}
function unitList(lv){ return UNITS[lv || (contentLevel())] || []; }
function unitState(id){
  if (!ST.units || typeof ST.units !== `object`) ST.units = {};
  if (!ST.units[id]) ST.units[id] = { l:0, v:0, w:0, g:0, ex:{}, done:0 };
  const s = ST.units[id];
  if (!s.ex || typeof s.ex !== `object`) s.ex = {};
  return s;
}
function unitPct(id){
  const u = unitById(id);
  if (!u) return 0;
  const s = unitState(id);
  const secs = U_SECT.filter(function(k){ return s[k]; }).length;
  const exs = Object.keys(s.ex).length;
  const total = 4 + (u.ex || []).length;
  return Math.round((secs + exs) / total * 100);
}
function unitUnlocked(u){
  if (u.n > 6 && !gatePassed(u.lv || contentLevel(), 1)) return false;
  if (u.n === 1) return true;
  const list = unitList(u.lv);
  const prev = list.filter(function(x){ return x.n === u.n - 1; })[0];
  return !!prev && !!unitState(prev.id).done;
}
function unitXp(){
  if (!ST.units || typeof ST.units !== `object`) return 0;
  return Object.keys(ST.units).filter(function(k){ return ST.units[k] && ST.units[k].done; }).length * 30;
}
function gateBanner(lv, n){
  const rec = gateRec(lv, n);
  const last = unitList(lv).filter(function(x){ return x.n === (n === 1 ? 6 : 12); })[0];
  const ready = last ? unitState(last.id).done : false;
  const label = n === 1 ? `امتحان البوابة · الوحدات 1-6` : `امتحان المستوى · كل الوحدات`;
  if (rec && rec.pass) {
    return `<div class="gcard ok"><b>${n === 1 ? `البوابة اتفتحت` : `نجحت في امتحان المستوى`}</b>
      <span dir="ltr">${rec.best || rec.score} / ${rec.total || gateTotal()}</span></div>`;
  }
  return `<div class="gcard">
    <b>${label}</b>
    <span>${gateTotal()} سؤال · ${gateMinutes()} دقيقة · لازم ${gatePassMark()} صح (60%)</span>
    ${ready ? `<button class="btn sm" data-go="gate:${lv}:${n}">ابدأ الامتحان</button>`
            : `<span class="gnote">خلّص الوحدة ${n === 1 ? 6 : 12} الأول</span>`}
  </div>`;
}
function unitsHTML(){
  const lv = UL.lv || contentLevel();
  const chips = [`A1`, `A2`, `B1`].map(function(l){
    return `<button class="chip2 ${l === lv ? `on` : ``}" data-ulv="${l}">${l}</button>`;
  }).join(``);
  const list = unitList(lv);
  const doneN = list.filter(function(u){ return unitState(u.id).done; }).length;
  const slots = [];
  for (let n = 1; n <= 12; n++) {
    const u = list.filter(function(x){ return x.n === n; })[0];
    if (!u) {
      slots.push(`<div class="ucard soon"><div class="un">${n}</div>
        <div class="ut"><b>Coming soon</b><span>قريبًا</span></div></div>`);
      continue;
    }
    const open = unitUnlocked(u), p = unitPct(u.id), done = !!unitState(u.id).done;
    const gateLocked = u.n > 6 && !gatePassed(lv, 1);
    slots.push(`<div class="ucard ${open ? `` : `lock`} ${done ? `done` : ``}" ${open ? `data-unit="${u.id}"` : (gateLocked ? `data-go="gate:${lv}:1"` : ``)}>
      <div class="un">${done ? `✓` : u.n}</div>
      <div class="ut"><b>${esc(u.t)}</b><span>${esc(u.ar)}</span>
        <div class="ubar"><i style="width:${p}%"></i></div></div>
      <div class="up ${open ? `` : `locknote`}">${open ? (done ? `Done` : p + `%`) : (gateLocked ? `امتحان الوحدة 6 الأول` : `🔒`)}</div>
    </div>`);
    if (n === 6) slots.push(gateBanner(lv, 1));
    if (n === 12) slots.push(gateBanner(lv, 2));
  }
  return topBar(`الوحدات`) + `
    <div class="lvchips">${chips}</div>
    <div class="note">${list.length ? `${doneN} من ${list.length} ${list.length === 1 ? `وحدة` : `وحدات`} خلصتها في ${lv}.` : `وحدات ${lv} لسه بتتبني — ابدأ من A1.`}</div>
    <div class="ugrid">${slots.join(``)}</div>`;
}
let PENDING_SCROLL = null;
function ytWatch(id){ return `https://www.youtube.com/watch?v=${id}`; }
/* the video plays in its own full-screen player screen (a WebView of its own), never in the app page */
function openYt(id, v){
  v = v || {};
  const url = v.url || ytWatch(id);
  try { if (window.AndroidStore && AndroidStore.openPlayer) { AndroidStore.openPlayer(id, v.ttl || ``, v.ch || ``, url); return; } } catch(e) {}
  window.location.href = `player.html?id=${encodeURIComponent(id)}&ttl=${encodeURIComponent(v.ttl || ``)}&ch=${encodeURIComponent(v.ch || ``)}&url=${encodeURIComponent(url)}`;
}

function unitHTML(id){
  const parts = String(id).split(`:`);
  const uid = parts[0], tab = parts[1] || ``;
  const u = unitById(uid);
  const scrollTo = tab === `g` ? `#ugram` : (tab === `x` ? `#uex` : (tab === `w` ? `#uwds` : ``));
  if (!u) { PENDING_SCROLL = null; return topBar(`Unit`) + `<div class="note">That unit is not here.</div>`; }
  if (!unitUnlocked(u)) {
    PENDING_SCROLL = null;
    if (u.n > 6 && !gatePassed(u.lv || contentLevel(), 1)) {
      return topBar(`Unit ${u.n}`) + `<div class="note">الوحدات 7-12 بتفتح بعد امتحان الوحدة 6 (${gateTotal()} سؤال · ${gateMinutes()} دقيقة · لازم 60%).</div>
        <div class="btns"><button class="btn" data-go="gate:${u.lv || contentLevel()}:1">امتحان الوحدة 6</button>
        <button class="btn ghost" data-go="units">رجوع للوحدات</button></div>`;
    }
    return topBar(`Unit ${u.n}`) + `<div class="note">الوحدة دي مقفولة. خلّص الوحدة ${u.n - 1} الأول.</div>
      <div class="btns"><button class="btn" data-go="units">رجوع للوحدات</button></div>`;
  }
  PENDING_SCROLL = scrollTo || null;
  const s = unitState(uid);
  const p = unitPct(uid);
  const sec = function(k, label){
    return `<button class="usecc ${s[k] ? `on` : ``}" data-usecc="${k}">${s[k] ? `✓ ${label}` : label}</button>`;
  };
  const dialog = (u.dialog || []).map(function(x, i){
    return `<div class="uline">
      <div class="uwho">${esc(x.who)}</div>
      <div class="uen" dir="ltr">${esc(x.en)}</div>
      ${(showAr() && x.ar) ? `<div class="uar">${esc(x.ar)}</div>` : ``}
      <button class="pbtn sm" data-uplay="${i}" aria-label="Play">${NI.play}</button>
    </div>`;
  }).join(``);
  const words = (u.words || []).map(function(w, i){
    return `<div class="uword" data-uword="${i}">
      <span class="uwico">${wordIcon(w) || esc(w.e || `🖼️`)}</span>
      <div class="uwt"><b dir="ltr">${esc(w.en)}</b><span class="uwpr">${esc(w.pr || ``)}</span>
        <span class="uwd" dir="ltr">${esc(w.d || ``)}</span>
        <span class="uwex" dir="ltr">${esc(w.ex || ``)}</span></div>
      <span class="uwp">${NI.play}</span>
    </div>`;
  }).join(``);
  const gram = u.gram ? `
    <div class="ugram">
      <div class="ugt" dir="ltr">${esc(u.gram.title)}</div>
      ${(showAr() && u.gram.note) ? `<div class="ugnote">${esc(u.gram.note)}</div>` : ``}
      <table class="utable">${(u.gram.rows || []).map(function(r){
        return `<tr><td dir="ltr">${esc(r.en)}</td><td>${esc(r.ar || ``)}</td></tr>`;
      }).join(``)}</table>
      ${(u.gram.notes || []).map(function(n){
        return `<div class="ugli" dir="ltr">${esc(n)}</div>`;
      }).join(``)}
    </div>` : ``;
  const exs = (u.ex || []).map(function(x, i){
    const picked = s.ex[i];
    const answered = picked !== undefined;
    const ok = answered && picked === x.a;
    return `<div class="qcard uex">
      <p class="qtext"${x.t === `mc` ? ` dir="ltr"` : ``}>${i + 1}. ${esc(x.q)}</p>
      ${x.t === `hear` ? `<button class="btn ghost sm" data-usay="${i}">${NI.play} Play the sentence</button>` : ``}
      <div class="qopts">${qzOrder(u.id + `:ex:` + i, x.o.length).map(function(oi){
        const cls = answered ? (oi === x.a ? `right` : (oi === picked ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-uex="${i}" data-uo="${oi}" dir="ltr">${esc(x.o[oi])}</button>`;
      }).join(``)}</div>
      ${answered && !ok ? `<div class="fb bad" dir="ltr">Correct: <b>${esc(x.o[x.a])}</b></div>` : ``}
      ${answered && ok ? `<div class="fb good">Correct ✓</div>` : ``}
    </div>`;
  }).join(``);
  const exDone = Object.keys(s.ex).length, exAll = (u.ex || []).length;
  const canFinish = U_SECT.every(function(k){ return s[k]; });
  return topBar(`Unit ${u.n} — ${u.t}`) + `
    <div class="uhead">
      <div class="uht"><b dir="ltr">${esc(u.t)}</b><span>${esc(u.ar)} · ${u.lv} · ${u.min} min · ${(u.words || []).length} words</span></div>
      <div class="upct">${p}%</div>
    </div>
    <div class="bar" style="margin-bottom:14px"><i style="width:${p}%"></i></div>
    <div class="useccs">${sec(`l`, `الدرس`)}${sec(`v`, `الفيديو`)}${sec(`w`, `الكلمات`)}${sec(`g`, `القاعدة`)}</div>

    <div class="sh"><h2>1 · Lesson</h2><div class="s" dir="ltr">${esc(u.intro || ``)}</div></div>
    <div class="udialog">${dialog}</div>

    <div class="sh"><h2>2 · Video</h2><div class="s">بيشتغل جوه التطبيق — محتاج نت</div></div>
    <div class="uvideo">
      <button class="uvplay" data-ytopen="${u.v.yt}" data-ytunit="${u.id}" aria-label="Watch the video">
        <img class="uvthumb" src="img/yt-${u.v.yt}.jpg" alt="">
        <span class="uvmask"></span>
        <span class="uvbtn" dir="ltr"><span class="uvico">${NI.play}</span><b>Watch the video</b></span>
      </button>
    </div>
    <div class="uvmeta">
      <div class="uvch" dir="ltr">${esc(u.v.ch)}</div>
      <div class="uvttl" dir="ltr">${esc(u.v.ttl)}</div>
      <button class="btn ghost sm" data-open="${u.v.url}">المصدر على يوتيوب ${NI.ext}</button>
    </div>

    <div class="sh" id="uwds"><h2>3 · Words</h2><div class="s" dir="ltr">${(u.words || []).length} words · tap to hear</div></div>
    <div class="uwords">${words}</div>

    <div class="sh" id="ugram"><h2>4 · Grammar</h2><div class="s" dir="ltr">${esc(u.gr)}</div></div>
    ${gram}

    <div class="sh" id="uex"><h2>5 · Exercises</h2><div class="s" dir="ltr">${exDone} / ${exAll}</div></div>
    ${exs}
    <div class="btns" style="margin-top:16px">
      <button class="btn ghost wide" data-go="quiz:${u.id}">كويز الوحدة · 6 أسئلة ${NI.check}</button>
    </div>
    <div class="btns" style="margin-top:10px">
      ${s.done
        ? `<button class="btn ok wide" disabled>Unit finished ✓</button>`
        : `<button class="btn wide" data-ufin="1" ${canFinish ? `` : `disabled`}>${canFinish ? `Finish the unit · +30 XP` : `علّم على الدرس والفيديو والكلمات والقاعدة الأول`}</button>`}
    </div>
    <div class="btns" style="margin-top:10px">
      <button class="btn ghost sm" data-askunit="${esc(u.id)}">اسأل عن الوحدة ${NI.chat}</button>
      <button class="btn ghost sm" data-go="units">كل الوحدات</button>
    </div>
    <div class="foot">الوحدة كلها شغالة أوفلاين ما عدا الفيديو.</div>`;
}


/* ===== Unit quiz (3.35) — 6 easy questions from the unit's own words and grammar =====
   No timer, no pressure: tap an answer, read the feedback, move on.
   The options are shuffled with a fixed seed so the right one is not always first. */
let QZ = { unit:null, i:0, ans:[], done:false };

function qzOrder(seed, n){
  const idx = [];
  for (let i = 0; i < n; i++) idx.push(i);
  let sd = 7;
  const str = String(seed || ``);
  for (let i = 0; i < str.length; i++) sd = (sd * 31 + str.charCodeAt(i)) % 2147483647;
  for (let i = n - 1; i > 0; i--) {
    sd = (sd * 1103515245 + 12345) % 2147483648;
    const j = sd % (i + 1);
    const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
  }
  return idx;
}

function quizQs(u){
  const out = [];
  const ws = (u.words || []).slice();
  const words = [];
  for (let k = 0; k < 4 && k < ws.length; k++) {
    const w = ws[k];
    const d = [];
    for (let j = 1; j < ws.length && d.length < 3; j++) {
      const other = ws[(k + j) % ws.length];
      if (other.d && other.d !== w.d && d.indexOf(other.d) < 0) d.push(other.d);
    }
    if (d.length === 3) words.push({ q:`What does “${w.en}” mean?`, o:[w.d].concat(d), a:0, fix:`${w.en} = ${w.d}` });
  }
  const gram = [];
  (u.ex || []).forEach(function(x){
    if (x.t === `mc` && (x.o || []).length === 4 && gram.length < 2) {
      gram.push({ q:x.q, o:x.o.slice(), a:x.a, fix:`${x.q} → ${x.o[x.a]}` });
    }
  });
  const pick = [words[0], words[1], gram[0], words[2], words[3], gram[1]];
  pick.forEach(function(q){ if (q) out.push(q); });
  return out.slice(0, 6);
}

function quizTaskId(uid){ return `pl:${uid}:q`; }

function quizHTML(uid){
  const u = unitById(uid);
  if (!u) return topBar(`Quiz`) + `<div class="note">That quiz is not here.</div>`;
  if (QZ.unit !== uid) QZ = { unit:uid, i:0, ans:[], done:false };
  const qs = quizQs(u);
  if (!qs.length) return topBar(`Unit quiz`) + `<div class="note">مفيش كويز للوحدة دي لسه.</div>`;
  if (QZ.done) return quizResultHTML(u, qs);

  const i = QZ.i, q = qs[i], picked = QZ.ans[i], answered = picked !== undefined;
  const ord = qzOrder(uid + `:q:` + i, q.o.length);
  return topBar(`Unit ${u.n} quiz`) + `
    <div class="note" style="margin-bottom:10px">${esc(u.ar)} · ${qs.length} أسئلة · من غير وقت — خد راحتك</div>
    <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(i / qs.length * 100)}%"></i></div>
    <div class="tbi" style="margin-bottom:10px">سؤال <b>${i + 1}</b> من ${qs.length}</div>
    <div class="qcard"><p class="qtext" dir="ltr">${esc(q.q)}</p>
      <div class="qopts">${ord.map(function(oi){
        const cls = answered ? (oi === q.a ? `right` : (oi === picked ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-qzo="${oi}" dir="ltr">${esc(q.o[oi])}</button>`;
      }).join(``)}</div>
    </div>
    ${answered ? (picked === q.a
        ? `<div class="fb good">Correct ✓</div>`
        : `<div class="fb bad">Correct: <b dir="ltr">${esc(q.o[q.a])}</b></div>`) : ``}
    ${answered ? `<div class="btns" style="margin-top:14px">
      <button class="btn wide" data-qznext="1">${i === qs.length - 1 ? `شوف نتيجتك` : `السؤال اللي بعده`}</button>
    </div>` : ``}
    <div class="btns" style="margin-top:10px">
      <button class="btn ghost sm" data-go="unit:${u.id}">رجوع للوحدة</button>
    </div>`;
}

function quizResultHTML(u, qs){
  const score = QZ.ans.filter(function(a, i){ return a === qs[i].a; }).length;
  const wrong = qs.map(function(q, i){ return { q:q, a:QZ.ans[i] }; })
    .filter(function(x){ return x.a !== x.q.a; });
  const done = !!ST.done[quizTaskId(u.id)];
  return topBar(`Quiz result`) + `
    <div class="note" style="margin-bottom:10px">${esc(u.ar)} · ${esc(u.t)}</div>
    <div class="card" style="text-align:center">
      <div class="bnum" dir="ltr" style="color:var(--purple)">${score} / ${qs.length}</div>
      <div class="sub" dir="auto">${score === qs.length ? `كلهم صح — تمام!` : (score >= 4 ? `كويس — راجع اللي غلط تحت.` : `راجع الوحدة تاني وبعدين عيده.`)}</div>
    </div>
    ${wrong.length ? `<div class="sh"><h2>اللي غلط</h2><div class="s" dir="ltr">${wrong.length} ${wrong.length === 1 ? `question` : `questions`}</div></div>
      ${wrong.map(function(x){
        return `<div class="qcard"><p class="qtext" dir="ltr">${esc(x.q.q)}</p>
          <div class="fb bad" dir="ltr">Correct: <b>${esc(x.q.o[x.q.a])}</b></div></div>`;
      }).join(``)}` : `<div class="note">مفيش غلط — كل الإجابات صح.</div>`}
    <div class="btns" style="margin-top:16px">
      <button class="btn" data-go="unit:${u.id}">رجوع للوحدة</button>
      <button class="btn ghost" data-qzretry="1">إعادة الكويز</button>
    </div>
    <div class="foot">${done ? `الكويز ده اتحسب في تقدمك.` : ``}</div>`;
}

/* ===== Gate exam (3.35) — 20 questions, 15 minutes, 60% to pass =====
   Gate 1 sits after unit 6 and opens units 7-12.
   Gate 2 sits after unit 12 and opens the next level. */
let GT = { lv:null, n:1, i:0, ans:[], done:false, end:0, tid:null, score:0, pass:false, byTime:false };

function gateKey(lv, n){ return `${lv}:${n}`; }
function gateRec(lv, n){ return (ST.gates && ST.gates[gateKey(lv, n)]) || null; }
function gatePassed(lv, n){ const r = gateRec(lv, n); return !!(r && r.pass); }
function gateTotal(){ return 20; }
function gatePassMark(){ return Math.ceil(gateTotal() * 0.6); }
function gateMinutes(){ return 15; }

function gateUnits(lv, n){
  const all = unitList(lv);
  const half = n === 1 ? [1,2,3,4,5,6] : [1,2,3,4,5,6,7,8,9,10,11,12];
  return all.filter(function(u){ return half.indexOf(u.n) >= 0; });
}

function gateQs(lv, n){
  const us = gateUnits(lv, n);
  const words = [], mc = [];
  us.forEach(function(u){
    (u.words || []).forEach(function(w){ if (w.d) words.push({ en:w.en, d:w.d }); });
    (u.ex || []).forEach(function(x){ if (x.t === `mc` && (x.o || []).length === 4) mc.push({ q:x.q, o:x.o.slice(), a:x.a }); });
  });
  const out = [];
  const wn = Math.min(14, words.length);
  for (let k = 0; k < wn; k++) {
    const w = words[Math.floor(k * words.length / wn)];
    const d = [];
    for (let j = 1; j < words.length && d.length < 3; j++) {
      const other = words[(Math.floor(k * words.length / wn) + j) % words.length];
      if (other.d && other.d !== w.d && d.indexOf(other.d) < 0) d.push(other.d);
    }
    if (d.length === 3) out.push({ q:`What does “${w.en}” mean?`, o:[w.d].concat(d), a:0, fix:`${w.en} = ${w.d}` });
  }
  for (let k = 0; k < 6 && k < mc.length; k++) {
    const x = mc[Math.floor(k * mc.length / Math.min(6, mc.length))];
    out.push({ q:x.q, o:x.o.slice(), a:x.a, fix:`${x.q} → ${x.o[x.a]}` });
  }
  return out.slice(0, gateTotal());
}

function gateTimerStop(){
  if (GT.tid) { clearInterval(GT.tid); GT.tid = null; }
}
function gateTimerStart(){
  gateTimerStop();
  GT.tid = setInterval(function(){
    const left = GT.end - Date.now();
    const el = document.getElementById(`gtclock`);
    if (el) {
      el.textContent = tbMMSS(left);
      if (left <= 120000) el.classList.add(`low`);
    }
    if (left <= 0) { gateFinish(true); }
  }, 500);
}

function gateHTML(lv, n){
  const u = unitList(lv).filter(function(x){ return x.n === (n === 1 ? 6 : 12); })[0];
  const qs = gateQs(lv, n);
  if (!qs.length) return topBar(`Gate exam`) + `<div class="note">مفيش أسئلة للامتحان ده لسه.</div>`;
  if (GT.lv !== lv || GT.n !== n || (GT.done && GT.key !== gateKey(lv, n))) {
    GT = { lv:lv, n:n, i:0, ans:[], done:false, end:0, tid:null, score:0, pass:false, byTime:false, key:gateKey(lv, n) };
  }
  if (!GT.end && !GT.done) {
    GT.end = Date.now() + gateMinutes() * 60000;
    gateTimerStart();
  }
  if (GT.done) return gateResultHTML(lv, n, qs);

  const i = GT.i, q = qs[i], picked = GT.ans[i], answered = picked !== undefined;
  const ord = qzOrder(gateKey(lv, n) + `:g:` + i, q.o.length);
  const left = Math.max(0, GT.end - Date.now());
  return topBar(n === 1 ? `Gate exam` : `Final exam`) + `
    <div class="tbtop">
      <div class="tbtimer ${left <= 120000 ? `low` : ``}" id="gtclock" dir="ltr">${tbMMSS(left)}</div>
      <div class="tbi">سؤال <b>${i + 1}</b> من ${qs.length}</div>
      <div class="tbcat">${n === 1 ? `الوحدات 1-6` : `الوحدات 1-12`}</div>
    </div>
    <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(i / qs.length * 100)}%"></i></div>
    <div class="qcard"><p class="qtext" dir="ltr">${esc(q.q)}</p>
      <div class="qopts">${ord.map(function(oi){
        const cls = answered ? (oi === q.a ? `right` : (oi === picked ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-gto="${oi}" dir="ltr">${esc(q.o[oi])}</button>`;
      }).join(``)}</div>
    </div>
    ${answered ? (picked === q.a ? `<div class="fb good">Correct ✓</div>` : `<div class="fb bad">Correct: <b dir="ltr">${esc(q.o[q.a])}</b></div>`) : ``}
    ${answered ? `<div class="btns" style="margin-top:14px">
      <button class="btn wide" data-gtnext="1">${i === qs.length - 1 ? `سلّم الامتحان` : `السؤال اللي بعده`}</button>
    </div>` : ``}
    <div class="note" style="margin-top:12px">لازم ${gatePassMark()} من ${gateTotal()} (60%) عشان تعدّي. الوقت ${gateMinutes()} دقيقة.</div>`;
}

function gateResultHTML(lv, n, qs){
  const score = GT.score, total = qs.length, pass = GT.pass;
  const wrong = qs.map(function(q, i){ return { q:q, a:GT.ans[i] }; }).filter(function(x){ return x.a !== x.q.a; });
  const nextLv = lv === `A1` ? `A2` : (lv === `A2` ? `B1` : null);
  return topBar(`Gate result`) + `
    <div class="note" style="margin-bottom:10px">${n === 1 ? `امتحان الوحدات 1-6` : `امتحان المستوى كله`} · ${lv}${GT.byTime ? ` · الوقت خلص` : ``}</div>
    <div class="card" style="text-align:center">
      <div class="bnum" dir="ltr" style="color:${pass ? `var(--green)` : `var(--red)`}">${score} / ${total}</div>
      <div class="sub" dir="auto">${pass ? `نجحت — ${Math.round(score / total * 100)}%` : `${Math.round(score / total * 100)}% — محتاج ${gatePassMark()} من ${total}`}</div>
    </div>
    ${wrong.length ? `<div class="sh"><h2>اللي غلط</h2><div class="s" dir="ltr">${wrong.length} ${wrong.length === 1 ? `question` : `questions`}</div></div>
      ${wrong.map(function(x){
        return `<div class="qcard"><p class="qtext" dir="ltr">${esc(x.q.q)}</p>
          <div class="fb bad" dir="ltr">Correct: <b>${esc(x.q.o[x.q.a])}</b></div></div>`;
      }).join(``)}` : `<div class="note">كل الإجابات صح.</div>`}
    <div class="btns" style="margin-top:16px">
      ${pass && n === 2 && nextLv ? `<button class="btn" data-gtpromote="${nextLv}">ابدأ ${nextLv}</button>` : ``}
      <button class="btn ${pass && n === 2 && nextLv ? `ghost` : ``}" data-gtretry="1">إعادة الامتحان</button>
      <button class="btn ghost" data-go="units">رجوع للوحدات</button>
    </div>
    <div class="foot">${pass ? (n === 1 ? `الوحدات 7-12 اتفتحت.` : `الامتحان اتحفظ — تقدر تطلع للمستوى اللي بعده.`) : `تقدر تعيد على طول — مفيش حد للعدد.`}</div>`;
}

function gateFinish(byTime){
  gateTimerStop();
  const lv = GT.lv, n = GT.n;
  const qs = gateQs(lv, n);
  const score = GT.ans.filter(function(a, i){ return a === qs[i].a; }).length;
  const pass = score / qs.length >= 0.6;
  GT.done = true; GT.score = score; GT.pass = pass; GT.byTime = !!byTime;
  if (pass) {
    ST.gates = ST.gates || {};
    const prev = ST.gates[gateKey(lv, n)] || {};
    ST.gates[gateKey(lv, n)] = { pass:1, score:score, total:qs.length, best:Math.max(prev.best || 0, score), ts:Date.now() };
    saveState();
  }
  render();
  window.scrollTo(0, 0);
}

/* ===== Content elements ===== */
function itemRow(it){
  const done = !!ST.done[it.id];
  const sub = it.q ? `${it.q.length} Questions` : it.words ? `${it.words.length} word` : it.drills ? `${it.drills.length} exercises` : it.phrases ? `${it.phrases.length} phrases` : ``;
  return `<div class="item ${done ? `done` : ``}" data-item="${it.id}">
    <div class="txt"><div class="tt">${it.t}</div><div class="mm" dir="ltr" style="text-align:right">${it.m} min${sub ? ` · ${sub}` : ``} · <b class="xpt">+${it.m} XP</b></div></div>
    <button class="circ ${done ? `on` : ``}" aria-label="Done">${done ? `✓` : ``}</button>
  </div>`;
}
function itemById(id){
  const lvs = [`A1`, `A2`, `B1`];
  for (let i = 0; i < lvs.length; i++) {
    const lv = lvs[i], src = CONTENT[lv] || {};
    const keys = Object.keys(src);
    for (let j = 0; j < keys.length; j++) {
      const k = keys[j];
      const f = (src[k] || []).filter(function(x){ return x.id === id; })[0];
      if (f) return Object.assign({}, f, { sk:k, lv:lv });
    }
  }
  return null;
}
let IT = { id:null, ans:{}, show:{} };
function itemQs(it){
  return it.q || [];
}
function qBlock(it, list){
  if (!list || !list.length) return ``;
  return list.map(function(q, i){
    const picked = IT.ans[i];
    const answered = picked !== undefined;
    return `<div class="qcard">
      <p class="qtext">${i + 1}. ${q.q}</p>
      <div class="qopts">${q.o.map(function(o, oi){
        const cls = answered ? (oi === q.a ? `right` : (oi === picked ? `wrong` : ``)) : ``;
        return `<button class="opt ${cls}" ${answered ? `disabled` : ``} data-iq="${i}" data-io="${oi}">${o}</button>`;
      }).join(``)}</div>
      ${answered && picked !== q.a ? `<div class="fb bad">Correct: <b dir="ltr">${q.o[q.a]}</b></div>` : ``}
      ${answered && picked === q.a ? `<div class="fb good">Correct ✓</div>` : ``}
    </div>`;
  }).join(``);
}
function itemHTML(id){
  const it = itemById(id);
  if (!it) return topBar(`Lesson`) + `<div class="note">That lesson is not here.</div>`;
  if (IT.id !== id) IT = { id:id, ans:{}, show:{} };
  const sec = SECTIONS.filter(function(x){ return x.k === it.sk; })[0];
  const done = !!ST.done[id];
  const head = topBar(it.t) + `
    <div class="meta" style="margin:0 0 14px">
      <span class="tag">${it.lv}</span>
      <span class="tag">${sec ? sec.name : it.sk}</span>
      <span class="tag">${it.m} min</span>
      <span class="tag xp">+${it.m} XP</span>
    </div>`;
  let body = ``;
  if (it.text && it.q) {
    const full = Array.isArray(it.text) ? it.text.join(` `) : it.text;
    body += `<div class="card"><div class="txthead"><h3>Text</h3>
        <button class="pbtn" data-sayall="1" aria-label="Play the text">${NI.play}</button></div>` +
      (Array.isArray(it.text)
        ? it.text.map(function(l, li){
            return `<div class="linerow"><div class="line" dir="ltr">${esc(l)}</div>
              <button class="pbtn sm" data-sayline="${li}" aria-label="Play">${NI.play}</button></div>`;
          }).join(``)
        : `<div class="linerow"><div class="para" dir="ltr">${esc(it.text)}</div>
            <button class="pbtn sm" data-sayline="0" aria-label="Play">${NI.play}</button></div>`) +
      `</div>`;
  }
  if (it.words) {
    body += `<div class="card">` + it.words.map(function(w, i){
      return `<div class="wrow">
        <div class="wico">${wordIcon(w)}</div>
        <div class="wbody">
          <div class="wen"><span dir="ltr">${esc(w.en)}</span><span class="wpr">${esc(w.pr)}</span>
            <button class="pbtn sm" data-sayword="${i}" aria-label="Play the word">${NI.play}</button></div>
          <div class="wdef">${esc(w.d || ``)}</div>
          <div class="wex" dir="ltr">${esc(w.ex)}</div>
        </div>
      </div>`;
    }).join(``) + `</div>`;
  }
  if (it.rule) {
    body += `<div class="card"><div class="rule">${esc(it.rule).replace(/\n/g, `<br>`)}</div>` +
      (it.ex ? it.ex.map(function(e, ei){ return `<div class="exline"><div class="exhead"><span dir="ltr">${esc(e.en)}</span>
        <button class="pbtn sm" data-sayex="${ei}" aria-label="Play">${NI.play}</button></div>${(showAr() && e.ar) ? `<i>${esc(e.ar)}</i>` : ``}</div>`; }).join(``) : ``) +
      `</div>`;
  }
  if (it.tip) body += `<div class="note">${esc(it.tip)}</div>`;
  if (it.drills) {
    body += `<div class="card">` + it.drills.map(function(d, di){
      return `<div class="drillrow"><div class="drill" dir="ltr">${esc(d)}</div>
        <button class="pbtn sm" data-saydrill="${di}" aria-label="Play">${NI.play}</button></div>`;
    }).join(``) + `</div>`;
  }
  if (it.scene) body += `<div class="note">${esc(it.scene)}</div>`;
  if (it.phrases) {
    body += `<div class="card">` + it.phrases.map(function(ph, pi){
      return `<div class="exline"><div class="exhead"><span dir="ltr">${esc(ph.en)}</span>
        <button class="pbtn sm" data-sayphrase="${pi}" aria-label="Play">${NI.play}</button></div>${(showAr() && ph.ar) ? `<i>${esc(ph.ar)}</i>` : ``}</div>`;
    }).join(``) + `</div>`;
  }
  if (it.tasks) {
    body += `<div class="sh"><h2>Try saying</h2></div><div class="card"><ol class="steps" dir="ltr" style="text-align:left">` +
      it.tasks.map(function(t){ return `<li>${esc(t)}</li>`; }).join(``) + `</ol></div>`;
  }
  if (it.words && it.words.length >= 4) {
    const wqs = wordQuiz(it);
    const wans = (WQ[it.id] && WQ[it.id].ans) || {};
    body += `<div class="sh" style="margin-top:16px"><h2>Practice these words</h2>
      <div class="s" dir="ltr">${Object.keys(wans).length} of ${wqs.length}</div></div>` + wordQuizBlock(it, wqs);
  }
  const qs = itemQs(it);
  if (qs.length) {
    const answered = Object.keys(IT.ans).length;
    const right = qs.filter(function(q, i){ return IT.ans[i] === q.a; }).length;
    body += `<div class="sh"><h2>Questions</h2><div class="s">${answered} of ${qs.length}${answered ? ` · ${right} correct` : ``}</div></div>`;
    body += qBlock(it, qs);
  }
  const btn = done
    ? `<button class="btn ok wide" disabled>Lesson finished ✓</button>`
    : `<button class="btn wide" data-itemdone="${it.id}">Finish the lesson</button>`;
  return head + body + `<div class="btns" style="margin-top:16px">${btn}</div>` +
    `<div class="foot">The lesson is saved in the app and works without internet.</div>`;
}

/* ===== Lessons ===== */
function lessonsHTML(){
  const cards = SECTIONS.filter(s=>s.k!==`plan`).map(s => {
    const n = ((CONTENT[contentLevel()] || {})[s.k] || []).length;
    const tint = TINT[s.k] || TINT.progress;
    const sub = s.k === `daily` ? `Today's tasks` : s.k === `progress` ? `Your numbers and your streak` : s.k === `support` ? `Help and questions` : `${n} tasks`;
    return `<div class="lcard" data-go="skill:${s.k}">
      <div class="ic" style="background:${tint.bg};color:${tint.fg}">${ICONS[s.k] || ``}</div>
      <div class="t"><b>${s.name}</b><span><span dir="ltr">${sub}</span></span></div>
      <div class="chev">${NI.next}</div>
    </div>`;
  }).join(``);
  const c = srsCounts();
  const extra = `<div class="rvcard" data-go="review">
      <div class="rvic">${NI.sync}</div>
      <div class="rvt"><b>Review</b><span dir="ltr">${c.due ? `${c.due} ${c.due === 1 ? `word is` : `words are`} due today` : `nothing due — learn new words`}</span></div>
      <div class="chev">${NI.next}</div>
    </div>
    <div class="rvcard" data-go="words">
      <div class="rvic">${NI.book}</div>
      <div class="rvt"><b>Word list — كلمات</b><span dir="ltr">${c.total} words · A1 / A2 / B1 · search</span></div>
      <div class="chev">${NI.next}</div>
    </div>
    <div class="rvcard" data-go="sentences">
      <div class="rvic">${NI.chat}</div>
      <div class="rvt"><b>Sentences — جمل كاملة</b><span dir="ltr">${sentAll(contentLevel()).length} sentences · ${sentSets(contentLevel()).length} topics</span></div>
      <div class="chev">${NI.next}</div>
    </div>
    <div class="rvcard" data-go="shadow">
      <div class="rvic">${ICONS.speak}</div>
      <div class="rvt"><b>Shadowing — تقليد الصوت</b><span dir="ltr">listen, record, compare · ${shDoneToday()} today</span></div>
      <div class="chev">${NI.next}</div>
    </div>
    <div class="rvcard" data-go="units">
      <div class="rvic">${NI.book}</div>
      <div class="rvt"><b>Units — الوحدات</b><span dir="ltr">${unitList(contentLevel()).length} ${unitList(contentLevel()).length === 1 ? `unit` : `units`} · lesson · video · words</span></div>
      <div class="chev">${NI.next}</div>
    </div>
`;
  return `<div class="hd"><div class="who"><div class="hi">Lessons</div><div class="sm">Pick the skill you want to work on</div></div>${avatarBtn()}</div>${extra}${cards}`;
}

/* ===== Skill page ===== */
function skillHTML(k){
  if (k === `progress`) return progressHTML();
  if (k === `support`) return supportHTML();
  if (k === `daily`) {
    const d = todayDay();
    const dn = d.tasks.filter(t=>ST.done[t.id]).length;
    return topBar(`Daily practice`) +
      `<div class="note">Today: <b>${d.title}</b>${d.focus ? ` — ${d.focus}` : ``}<br>${dn} of ${d.tasks.length} tasks done.</div>` +
      `<div class="bar" style="margin-bottom:16px"><i style="width:${Math.round(dn/d.tasks.length*100)}%"></i></div>` +
      d.tasks.map(taskCard).join(``);
  }
  const sec = SECTIONS.find(s=>s.k===k);
  if (!sec) return `<div class="note">That section is not here.</div>`;
  const lv = sectionLevel(k);
  const items = (CONTENT[lv] || {})[k] || [];
  const bar = [`A1`, `A2`, `B1`].map(function(l){
    const n = ((CONTENT[l] || {})[k] || []).length;
    return `<button class="lvb ${lv === l ? `on` : ``}" data-clv="${l}">${l}${n ? `<i>${n}</i>` : `<i>—</i>`}</button>`;
  }).join(``);
  const list = items.length
    ? items.map(itemRow).join(``)
    : `<div class="note">content ${lv} Still being built — coming in a near update. Try A1 for now.</div>`;
  return topBar(sec.name) +
    `<div class="note">${sec.intro}</div>` +
    `<div class="lvbar">${bar}</div>` +
    list;
}

/* ===== Plan ===== */
function planRow(t){
  const isDone = !!ST.done[t.id];
  return `<div class="item ${isDone?`done`:``}" data-go="${t.go}">
    <div class="txt"><div class="tt">${t.t}</div>
      <div class="mm" dir="rtl" style="text-align:right">${t.m} دقيقة · ${SKILL_AR[t.sk] || t.sk}</div></div>
    <button class="circ ${isDone?`on`:``}" data-done="${t.id}" aria-label="Done">${isDone?`✓`:``}</button>
  </div>`;
}
function planHTML(){
  const cur = todayDay();
  const lv = level();
  const days = plan().map(function(d){
    const dn = d.tasks.filter(function(t){ return ST.done[t.id]; }).length;
    const full = dn === d.tasks.length;
    return `<div class="day ${d.d === cur.d ? `open` : ``}">
      <div class="dh" data-day="${d.d}">
        <div class="dnum">${full?`✓`:d.d}</div>
        <div class="dt"><b>${d.title}</b><span><span dir="ltr">${dn}/${d.tasks.length}</span> خلصتوا</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      <div class="dbody">${d.tasks.map(planRow).join(``)}</div>
    </div>`;
  }).join(``);
  return `<div class="sh"><h2>الخطة</h2><div class="s">مستوى ${lv} · ${plan().length} وحدة</div></div>
    <div class="note">كل يوم = وحدة كاملة: درس + فيديو، 25 كلمة، قاعدة و12 تمرين، وبعدهم <b>شادوينج</b> (بتسمع الجملة وتكرّرها بصوتك).<br>
    كل 3 أيام فيه يوم مراجعة. اليوم الواحد من 40 لـ 45 دقيقة، وكل يوم تخلصه بيديك <b>+30 XP</b>.</div>${days}`;
}

/* ===== Level test (3.17) — 40 questions, 20 minutes, adaptive, no going back ===== */
const TB_N = 40;
const TB_MIN = 20;
const TB_ORDER = [`grammar`, `listen`, `vocab`, `read`];
const TB_CAT_AR = { grammar:`نحو`, vocab:`مفردات`, listen:`استماع`, read:`قراءة` };
const TB_LV = [`A1`, `A2`, `B1`];
const TB_ADVICE = {
  grammar:`القواعد: خد قاعدة واحدة كل يوم، وحل 5 أسئلة عليها بعدها على طول.`,
  vocab:`المفردات: راجع 10 كلمات كل يوم من قسم Review، واستخدمهم في جملة.`,
  listen:`الاستماع: اسمع مقطع مرتين — مرة من غير ما تقرا، ومرة وإنت بتقرا السبتايتل.`,
  read:`القراءة: اقرا النص مرة بسرعة، وبعدين دوّر على الكلمة اللي في السؤال.`
};
let TB_IV = 0;
let TBA = null;

function tbHash(s){ let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991; return h; }
function tbShuffle(q){
  const n = q.o.length, idx = [];
  for (let i = 0; i < n; i++) idx.push(i);
  let seed = tbHash(q.id) + 13;
  for (let i = n - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
  }
  return { o: idx.map(function(i){ return q.o[i]; }), a: idx.indexOf(q.a) };
}
function tbMMSS(ms){
  const s = Math.max(0, Math.round(ms / 1000)), m = Math.floor(s / 60), r = s % 60;
  return (m < 10 ? `0` : ``) + m + `:` + (r < 10 ? `0` : ``) + r;
}
function tbPick(){
  const cat = TB_ORDER[TS.i % TB_ORDER.length];
  const pool = (TB[cat] || []).filter(function(q){ return !TS.used[q.id]; });
  const order = [TS.lv].concat(TB_LV.filter(function(l){ return l !== TS.lv; }));
  for (let i = 0; i < order.length; i++) {
    const hit = pool.filter(function(q){ return q.l === order[i]; });
    if (hit.length) return Object.assign({ c:cat }, hit[0]);
  }
  return null;
}
function tbTimerOff(){ if (TB_IV) { clearInterval(TB_IV); TB_IV = 0; } }
function tbTimerOn(){
  tbTimerOff();
  TB_IV = setInterval(function(){
    if (route !== `test` || TS.mode !== `q`) { tbTimerOff(); return; }
    const left = Math.max(0, TS.end - Date.now());
    const el = document.getElementById(`tclock`);
    if (el) {
      el.textContent = tbMMSS(left);
      if (left <= 120000) el.classList.add(`low`);
    }
    if (left <= 0) { tbTimerOff(); tbFinish(true); }
  }, 500);
}
function tbStart(){
  TS = { mode:`q`, i:0, score:0, locked:false, lv:`A2`, used:{}, ans:[], answered:0,
         t0:Date.now(), end:Date.now() + TB_MIN * 60000, cur:null, plays:0, auto:`` };
  TS.cur = tbPick();
  if (TS.cur) TS.used[TS.cur.id] = 1;
  tbTimerOn();
  render();
  tbMaybePlay();
}
function tbMaybePlay(){
  const id = TS.cur && TS.cur.id;
  if (!id || !TS.cur.snd) return;
  TS.auto = id;
  setTimeout(function(){
    if (route === `test` && TS.mode === `q` && TS.cur && TS.cur.id === id) tbPlay();
  }, 350);
}
function tbPlay(){
  const q = TS.cur;
  if (!q || !q.snd) return;
  if (!TBA) TBA = new Audio();
  TBA.src = `snd/` + q.snd + `.webm`;
  try { TBA.currentTime = 0; } catch(e) {}
  const pr = TBA.play();
  if (pr && pr.catch) pr.catch(function(){
    TS.plays = Math.max(0, (TS.plays || 1) - 1);
    const d0 = document.querySelector(`.tbplays`);
    if (d0) d0.textContent = `دوس Play عشان تسمع السؤال`;
  });
  TS.plays = (TS.plays || 0) + 1;
  const b = document.querySelector(`[data-tbplay]`);
  const d = document.querySelector(`.tbplays`);
  if (b) b.innerHTML = `${NI.play} Play again`;
  if (d) d.textContent = `${TS.plays} ${TS.plays === 1 ? `play` : `plays`} · you can play it again`;
}
function tbAnswer(i){
  if (TS.locked || !TS.cur) return;
  TS.locked = true;
  const q = TS.cur, sh = tbShuffle(q);
  const ok = i === sh.a;
  document.querySelectorAll(`#opts .opt`).forEach(function(el, idx){
    el.disabled = true;
    if (idx === sh.a) el.classList.add(`right`);
    if (idx === i && !ok) el.classList.add(`wrong`);
  });
  if (ok) TS.score++;
  TS.ans.push({ id:q.id, c:q.c, l:q.l, ok:ok });
  TS.answered++;
  const at = TB_LV.indexOf(TS.lv);
  TS.lv = ok ? TB_LV[Math.min(2, at + 1)] : TB_LV[Math.max(0, at - 1)];
  const tr = q.tr ? `<div class="fbtr"><b>You heard</b><span dir="ltr">${esc(q.tr)}</span></div>` : ``;
  document.getElementById(`fb`).innerHTML = tr +
    `<div class="fb ${ok ? `good` : `bad`}">${ok ? `Correct ✓` : `Correct: <b dir="ltr">${esc(sh.o[sh.a])}</b>`}</div>`;
  document.getElementById(`nxt`).innerHTML =
    `<button class="btn wide" data-next="1">${TS.i === TB_N - 1 ? `شوف نتيجتك` : `السؤال اللي بعده`}</button>`;
}
function tbNext(){
  if (TS.i === TB_N - 1) { tbFinish(false); return; }
  TS.i++; TS.locked = false; TS.plays = 0;
  TS.cur = tbPick();
  if (!TS.cur) { tbFinish(false); return; }
  TS.used[TS.cur.id] = 1;
  render();
  tbMaybePlay();
}
function tbLevel(){
  let out = `A1`;
  TB_LV.forEach(function(L){
    const rows = TS.ans.filter(function(a){ return a.l === L; });
    if (rows.length >= 3) {
      const ok = rows.filter(function(a){ return a.ok; }).length;
      if (ok / rows.length >= 0.5) out = L;
    }
  });
  return out;
}
function tbFinish(byTime){
  tbTimerOff();
  try { if (TBA) TBA.pause(); } catch(e) {}
  const lv = tbLevel();
  const score = TS.score, answered = TS.answered;
  const used = Math.min(TB_MIN * 60000, Date.now() - TS.t0);
  const prevBest = ST.best || 0, prevOut = ST.bestOut || 20;
  const prevLevel = ST.level;
  const prevTier = tierIndex();
  const prevXP = Math.round(prevBest * 20 / (prevOut || 20)) * XP_PER_CORRECT;
  ST.level = lv; ST.score = score; ST.testSize = TB_N; ST.bestOut = TB_N; ST.levelDefault = false;
  ST.tests = (ST.tests || 0) + 1;
  if (score / TB_N > (prevOut ? prevBest / prevOut : 0)) ST.best = score;
  saveState();
  const ans = TS.ans.slice();
  TS = { mode:`result`, score:score, answered:answered, level:lv, ans:ans, byTime:byTime,
         time:used, prevLevel:prevLevel, locked:false, i:0 };
  render();
  const nowTier = tierIndex();
  const nowXP = Math.round((ST.best || 0) * 20 / (ST.bestOut || 20)) * XP_PER_CORRECT;
  const gained = Math.max(0, nowXP - prevXP);
  showXP({
    xp: gained,
    title: gained > 0 ? `Nice score!` : `Test finished`,
    sub: `${score} of ${TB_N} correct · tier ${TIERS[nowTier].en}`,
    rows: gained > 0
      ? [{ t:`${score} correct answers`, x:`+${gained} XP` }]
      : [{ t:`Your best so far ${ST.best} of ${ST.bestOut || TB_N}`, x:`0 XP` }],
    lvlUp: nowTier > prevTier ? TIERS[nowTier].ar : null
  });
}
function tbBreak(cat){
  const rows = TS.ans.filter(function(a){ return a.c === cat; });
  return { n:rows.length, ok:rows.filter(function(a){ return a.ok; }).length };
}
function tbResultHTML(){
  const pct = Math.round(TS.score / TB_N * 100);
  const cats = [`grammar`, `vocab`, `listen`, `read`].map(function(c){
    const b = tbBreak(c);
    const p = b.n ? Math.round(b.ok / b.n * 100) : 0;
    return `<div class="drow"><div class="dl"><span>${TB_CAT_AR[c]}</span><span dir="ltr">${b.ok}/${b.n}</span></div>
      <div class="dbar"><i style="width:${p}%"></i></div></div>`;
  }).join(``);
  const lvs = TB_LV.map(function(L){
    const rows = TS.ans.filter(function(a){ return a.l === L; });
    const ok = rows.filter(function(a){ return a.ok; }).length;
    return `<div class="drow"><div class="dl"><span>أسئلة ${L}</span><span dir="ltr">${ok}/${rows.length}</span></div>
      <div class="dbar"><i style="width:${rows.length ? Math.round(ok / rows.length * 100) : 0}%"></i></div></div>`;
  }).join(``);
  const ranked = [`grammar`, `vocab`, `listen`, `read`].map(function(c){
    const b = tbBreak(c);
    return { c:c, n:b.n, p:b.n ? b.ok / b.n : -1 };
  }).filter(function(x){ return x.n > 0; }).sort(function(a, b){ return a.p - b.p; });
  const weak = ranked.length ? ranked[0].c : `grammar`;
  const strong = ranked.length ? ranked[ranked.length - 1].c : `grammar`;
  const moved = TS.prevLevel && TS.prevLevel !== TS.level
    ? `<div class="note">مستواك اتغيّر من <b>${TS.prevLevel}</b> لـ <b>${TS.level}</b> — الخطة والمحتوى بقوا على المستوى الجديد.</div>`
    : ``;
  return `<div class="sh"><h2>نتيجتك</h2><div class="s" style="font-size:13.5px;font-weight:700;color:#4B4568">${TS.byTime ? `خلص الوقت — الاختبار اتقفل لوحده` : `جاوبت ${TS.answered} سؤال في ${tbMMSS(TS.time)}`}</div></div>
    <div class="next center">
      <div class="big" dir="ltr">${TS.score} / ${TB_N}</div>
      <div class="src" dir="ltr">${pct}%</div>
      <h3 style="font-size:19px;margin:8px 0 6px">${LEVELS[TS.level].name}</h3>
      <div class="src" style="line-height:1.8">${LEVELS[TS.level].desc}</div>
      <div class="xpmini" dir="ltr">${tbMMSS(TS.time)} of ${TB_MIN}:00 · test ${ST.tests}</div>
    </div>
    ${moved}
    <div class="card" style="margin-bottom:12px"><h3 style="margin-bottom:12px">تحليل حسب النوع</h3>${cats}</div>
    <div class="card" style="margin-bottom:12px"><h3 style="margin-bottom:12px">تحليل حسب الصعوبة</h3>${lvs}</div>
    <div class="note">أقوى حاجة عندك: <b>${TB_CAT_AR[strong]}</b> · اللي محتاج شغل: <b>${TB_CAT_AR[weak]}</b>.<br>${TB_ADVICE[weak]}</div>
    <div class="btns">
      <button class="btn alt" data-start-test="1">إعادة الاختبار</button>
      <button class="btn" data-go="plan">شوف خطتك</button>
    </div>`;
}
function tbQHTML(){
  const q = TS.cur;
  if (!q) return `<div class="note">There are no questions here.</div>`;
  const sh = tbShuffle(q);
  const left = Math.max(0, TS.end - Date.now());
  return `<div class="tbtop">
      <div class="tbtimer ${left <= 120000 ? `low` : ``}" id="tclock" dir="ltr">${tbMMSS(left)}</div>
      <div class="tbi">سؤال <b>${TS.i + 1}</b> من ${TB_N}</div>
      <div class="tbcat">${TB_CAT_AR[q.c]}</div>
    </div>
    <div class="bar" style="margin-bottom:14px"><i style="width:${Math.round(TS.i / TB_N * 100)}%"></i></div>
    ${q.t ? `<div class="tbread" dir="ltr">${esc(q.t)}</div>` : ``}
    ${q.snd ? `<div class="tbsnd">
        <button class="btn ghost" data-tbplay="1">${NI.play} ${TS.plays ? `Play again` : `Play the clip`}</button>
        <div class="tbplays">${TS.plays ? `${TS.plays} ${TS.plays === 1 ? `play` : `plays`} · you can play it again` : `Listen, then answer`}</div>
      </div>` : ``}
    <div class="qcard"><p class="qtext" dir="ltr">${esc(q.q)}</p></div>
    <div id="opts">${sh.o.map(function(o, i){ return `<button class="opt" dir="ltr" data-opt="${i}">${esc(o)}</button>`; }).join(``)}</div>
    <div id="fb"></div>
    <div id="nxt"></div>`;
}
function testHTML(){
  if (TS.mode === `intro`) {
    const lvl = ST.level
      ? `<div class="note">مستواك الحالي: <b>${LEVELS[ST.level].name}</b>${ST.score ? ` — جاوبت ${ST.score} من ${ST.bestOut || TB_N} صح` : ``}. لو حابب تعيده، النتيجة هتحدّث خطتك.</div>`
      : `<div class="note">40 سؤال في 20 دقيقة. الاختبار بيصعّب ويصعّب على حسب إجاباتك، ومفيش رجوع لسؤال فات — زي الاختبارات الرسمية.</div>`;
    return `<div class="sh"><h2>اختبار المستوى</h2><div class="s">يحدد خطتك A1 / A2 / B1</div></div>
      ${lvl}
      <div class="next" style="margin-top:6px">
        <span class="chip">40 سؤال · 20 دقيقة · +${XP_PER_CORRECT} XP لكل إجابة صح</span>
        <h3>جاهز؟ نبدأ</h3>
        <div class="src">4 أقسام: نحو، مفردات، استماع (بصوت جوه التطبيق)، وقراءة. أول ما تدوس ابدأ، الساعة بتمشي — ومفيش رجوع.</div>
        <div class="btns"><button class="btn" data-start-test="1">ابدأ الاختبار</button></div>
      </div>`;
  }
  if (TS.mode === `result`) return tbResultHTML();
  return tbQHTML();
}

/* ===== Progress ===== */
function progressHTML(){
  const done = doneCount(), total = totalCount();
  const days = plan().map(d=>{
    const dn = d.tasks.filter(t=>ST.done[t.id]).length;
    return `<div class="drow"><div class="dl"><span>Day ${d.d} — ${d.title}</span><span>${dn}/${d.tasks.length}</span></div>
      <div class="dbar"><i style="width:${Math.round(dn/d.tasks.length*100)}%"></i></div></div>`;
  }).join(``);
  return topBar(`التقدم`) + `
    <div class="stats" style="margin-bottom:16px">
      <div class="stat"><div class="n">${ST.streak || 0}</div><div class="l">يوم متواصل</div></div>
      <div class="stat"><div class="n">${done}</div><div class="l">مهام مكتملة</div></div>
      <div class="stat"><div class="n">${xpTotal()}</div><div class="l">إجمالي XP</div></div>
    </div>
    ${rankStrip(`ar`)}
    <div class="next" style="margin-bottom:12px">
      <span class="chip">مستواك</span>
      <h3>${ST.level ? LEVELS[ST.level].name : `لسه معمولش الاختبار`}</h3>
      <div class="src">${ST.score ? `جاوبت ${ST.score} من ${ST.bestOut || 20} صح` : `اعمل الاختبار عشان خطتك تتظبط`} · شارات: ${badgesGot()} من ${BADGES.length}</div>
    </div>
    <div class="card" style="margin-bottom:12px"><h3 style="margin-bottom:10px">ممارسة النهاردة</h3>
      <div class="drow"><div class="dl"><span>Shadowing — جمل اتقالت</span><span dir="ltr">${shDoneToday()}</span></div></div>
    </div>
    <div class="card"><h3 style="margin-bottom:12px">تقدمك في الأسبوع</h3>${days}</div>
    <div class="btns" style="margin-bottom:10px">
      <button class="btn ghost sm" data-go="test">إعادة الاختبار</button>
      <button class="btn ghost sm" data-open="${SRC.bclv.u}">British Council level test ${NI.ext}</button>
    </div>
  `;
}

/* ===== Leaderboard page (tiers) ===== */
function rankHTML(){
  const i = tierIndex(), cur = TIERS[i], nx = TIERS[i+1], xp = xpTotal();
  const bs = badgeList(), got = bs.filter(b=>b.got).length;

  const ladder = TIERS.map((t,k)=>{
    const st = k < i ? `done` : (k === i ? `cur` : `lock`);
    const on = k <= i;
    return `<div class="rrow ${st}">
      <div class="rnum" style="${on ? tierStyle(t) : ``}">${BICONS[t.ic] || NI.star}</div>
      <div class="rname"><b>${t.ar}</b><span>${t.en}</span></div>
      <div class="rxp"${on ? ` style="color:${t.c2}"` : ``}>${t.xp} XP</div>
    </div>`;
  }).join(``);

  const grid = bs.map(b=>`<div class="bg ${b.got?`got`:``}">
      <div class="bgc">${BICONS[b.ic] || NI.star}</div>
      <span>${b.n}</span>
    </div>`).join(``);

  const nextCard = nx
    ? `<div class="tnext">
        <div class="tnb" style="${tierStyle(nx)}">${BICONS[nx.ic] || NI.star}</div>
        <div class="tnt"><b>Next tier: ${nx.en}</b><span>you need ${nx.xp - xp} XP · the tier starts at ${nx.xp} XP</span></div>
      </div>`
    : `<div class="tnext">
        <div class="tnb" style="${tierStyle(cur)}">${BICONS[cur.ic] || NI.star}</div>
        <div class="tnt"><b>Top tier: ${cur.ar}</b><span>Keep collecting XP and make your number grow</span></div>
      </div>`;

  return topBar(`Leaderboard`) + `
    <div class="rhero">
      <span class="q"></span>
      <div class="rwho">${esc(accName())}</div>
      <div class="rbadge" style="${tierStyle(cur)}">${BICONS[cur.ic] || NI.star}</div>
      <div class="rn2">${cur.ar}</div>
      <div class="re" dir="ltr">${cur.en} · TIER ${i+1} / ${TIERS.length}</div>
      <div class="rbar"><i style="width:${tierProgress()}%;background:linear-gradient(90deg,${cur.c1},${cur.c2})"></i></div>
      <div class="rnext">${nx ? `you need <b>${nx.xp - xp} XP</b> to move up to ${nx.en}` : `You are on the top tier`}</div>
      <div class="rxpbig">${xp} XP · level ${i+1}</div>
    </div>

    ${nextCard}

    <div class="scard">
      <div class="sic">${NI.flame}</div>
      <div><b>${ST.streak || 0} ${(ST.streak || 0) === 1 ? `day` : `days`} in a row</b><span>Your longest streak: ${ST.maxStreak || 0} ${(ST.maxStreak || 0) === 1 ? `day` : `days`}</span></div>
    </div>

    <div class="sh"><h2>All tiers</h2><div class="s">${TIERS.length} tiers</div></div>
    ${ladder}

    <div class="sh" style="margin-top:18px"><h2>Badges</h2><div class="s">${got} of ${BADGES.length}</div></div>
    <div class="bgrid">${grid}</div>

    <div class="note"><b>How do you earn XP?</b><br>Each task gives you XP equal to its minutes (10 to 20).<br>If you finish the whole day: <b>+${XP_DAY_BONUS} XP</b> bonus.<br>The test: <b>+${XP_PER_CORRECT} XP</b> for each correct answer (counted the first time, or when you beat your score).<br>When you collect enough XP you move up to the next tier.</div>`;
}

/* ===== Settings ===== */
function settingsHTML(){
  const v = appVer();
  const i = tierIndex(), t = TIERS[i];
  return topBar(`Settings`) + `
    <div class="card">
      <div class="setrow" data-go="rank">
        <div class="sic2" style="${tierStyle(t)}">${BICONS[t.ic] || NI.star}</div>
        <div class="st2"><b>${t.ar} · level ${i+1}</b><span dir="ltr" style="text-align:right">${xpTotal()} XP · ${doneCount()} of ${totalCount()} task</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      <div class="setrow" data-lvpick="1">
        <div class="sic2" style="background:#F1E9FF;color:#7746DE">${NI.check}</div>
        <div class="st2"><b>Your level</b><span dir="ltr" style="text-align:right">${ST.level ? LEVELS[ST.level].name : `Not taken yet`} · tap to change</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      ${LVOPEN ? `<div class="lvpick">
        ${[`A1`,`A2`,`B1`].map(function(k){
          return `<button class="lvb ${ST.level===k?`on`:``}" data-lvset="${k}">${LEVELS[k].name}</button>`;
        }).join(``)}
        <div class="verline">A1 shows the Arabic help under the English text. A2 and B1 hide it.</div>
      </div>` : ``}
    </div>

    <div class="sh"><h2>المساعد الذكي</h2></div>
    ${aiKeyCard()}

    <div class="sh"><h2>Help</h2></div>
    <div class="card">
      <div class="setrow" data-go="support">
        <div class="sic2" style="background:#FFF6DA;color:#9A6B00">${ICONS.support}</div>
        <div class="st2"><b>Support</b><span>Quick questions · Report a problem</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      <div class="setrow" data-share-link="1">
        <div class="sic2" style="background:#EAF3FF;color:#2F6FD0">${NI.send}</div>
        <div class="st2"><b>Share the app</b><span>Send the download link to a friend</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      <div class="setrow" data-share-apk="1">
        <div class="sic2" style="background:#F1E9FF;color:#7746DE">${NI.ext}</div>
        <div class="st2"><b>Share the file</b><span>Send the app itself (APK)</span></div>
        <div class="chev">${NI.next}</div>
      </div>
      <div class="setrow" data-go="updates">
        <div class="sic2" style="background:#EAF7EE;color:#2C8A50">${NI.sync}</div>
        <div class="st2"><b>Updates</b><span>You have ${v.v} · build ${v.code}</span></div>
        <div class="chev">${NI.next}</div>
      </div>
    </div>

    <div class="sh"><h2>Account</h2></div>
    <div class="card">
      <div class="setrow" data-go="account">
        <div class="sic2" style="background:#EAF3FF;color:#2F6FD0">${NI.user}</div>
        <div class="st2"><b>${esc(accName())}</b><span dir="ltr">${esc(SESSION.email)}</span></div>
        <div class="chev">${NI.next}</div>
      </div>
    </div>

    <div class="sh"><h2>Your data</h2></div>
    <div class="card">
      <div class="setrow" data-reset="1">
        <div class="sic2" style="background:#FDECEC;color:#C0453F">${NI.trash}</div>
        <div class="st2"><b>Reset progress</b><span>Erases tasks, XP and tier</span></div>
      </div>
    </div>

    <div class="foot">English ${v.v} · build ${v.code}<br>Sources are official and free: BBC · British Council · VOA · Cambridge · YouGlish</div>
  `;
}

/* ===== Updates (its own screen, reached from Settings) ===== */
function updatesHTML(){
  const v = appVer();
  const L = UPD.latest || { version: LATEST_V, code: LATEST_B };
  const live = !!UPD.latest;
  const upToDate = !(UPD.newer || (!live && v.code < LATEST_B));
  const newV = UPD.newer ? UPD.newer.version : LATEST_V;
  const link = updLink();
  const checked = UPD.checkedAt ? fmtWhen(new Date(UPD.checkedAt).toISOString()) : ``;
  return topBar(`Updates`) + `
    <div class="note">This screen checks for a newer version of the app.</div>
    <div class="card">
      <div class="urow"><span>You have</span><b>${v.v} · build ${v.code}</b></div>
      <div class="urow"><span>Latest version</span><b>${esc(String(L.version))} · build ${L.code}</b><span class="s">${live ? `From the server` : `Local copy`}</span></div>
      <div class="ustat ${upToDate ? `ok` : `new`}">${upToDate ? `You are on the latest version ✓` : `Newer version (${esc(String(newV))})`}</div>
      ${UPDL.pct >= 0 ? `<div class="upwrap"><div class="upbar"><i id="upbar" style="width:${UPDL.pct}%"></i></div><div class="verline" id="uptxt">${UPDL.pct}%</div></div>` : ``}
      ${UPDL.err ? `<div class="kmsg bad" style="margin-top:10px">${esc(UPDL.err)}</div>` : ``}
      <div class="btns">
        ${(!upToDate) ? `<button class="btn sm" data-inapp-update="1" ${UPDL.busy ? `disabled` : ``}>${UPDL.busy ? `Downloading…` : `Update`}</button>` : ``}
        <button class="btn ghost sm" data-updcheck="1">Check for updates ${NI.sync}</button>
      </div>
      ${(!upToDate && link) ? `<div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-open="${esc(link)}">Download in the browser</button></div>` : ``}
      <div class="btns" style="margin-top:8px"><button class="btn ghost sm" data-updates="1">See updates in chat ${NI.ext}</button></div>
      <div class="verline">${checked ? `Last check: ${checked}` : (UPD.err ? `Cannot check the connection — this is the last known state` : ``)}</div>
    </div>
    <div class="foot">English ${v.v} · build ${v.code}</div>
  `;
}

/* ===== Support (FAQ + chat) ===== */
function threadRow(t){
  const topic = firstLine(t.text) || `Message`;
  return `<div class="thr" data-thread="${t.id}">
    <div class="tic op">${NI.chat}</div>
    <div class="tinf">
      <b>${esc(topic)}</b>
      <span>#${t.n} · ${fmtWhen(t.at)} · email</span>
    </div>
    <div class="tst op">Email</div>
  </div>`;
}
function chatBoxHTML(){
  const v = appVer(), d = deviceLine();
  if (CH.composing) {
    return `<div class="card">
      <div class="lbl">Your message</div>
      <textarea id="chatText" class="ta" rows="4" placeholder="Write what is happening in detail and I will reply by email.">${esc(CH.draft)}</textarea>
      <div class="autoinfo"><b>Sent with the message:</b> English ${v.v} (build ${v.code}) · ${esc(d.model)} · Android ${esc(d.os)}</div>
      <div class="btns">
        <button class="btn ghost sm" data-cancelnew="1">Cancel</button>
        <button class="btn sm" ${CH.sending ? `disabled` : ``} data-newsend="1">${CH.sending ? `Opening…` : `Send by email ${ICONS.send}`}</button>
      </div>
    </div>`;
  }
  return `<div class="btns"><button class="btn" data-newthread="1">New message ${NI.chat}</button></div>`;
}
function supportHTML(){
  const v = appVer();
  const faq = FAQ.map((f, i) => `<div class="fq" data-faq="${i}">
      <div class="fqh"><span class="fqq">${f.q}</span><span class="fqc">${NI.next}</span></div>
      <div class="fqa">${f.a}</div>
    </div>`).join(``);

  const n = (CH.threads || []).length;
  const list = n ? CH.threads.map(threadRow).join(``)
    : `<div class="note">No messages yet. Write one below and it opens in your email app ready to send.</div>`;

  return topBar(`Support`) + `
    <div class="note">Anything stuck or unclear, write it here. The app opens your email app with the message ready to send to Ziad.</div>

    <div class="sh"><h2>Quick questions</h2><div class="s">Tap a question</div></div>
    ${faq}

    <div class="sh" style="margin-top:18px"><h2>Messages you sent</h2><div class="s">${n ? n + ` Message` : `By email`}</div></div>
    ${list}
    ${chatBoxHTML()}

    <div class="foot">English ${v.v} · build ${v.code}<br>Your message opens in your email app. Ziad replies to your email.</div>
  `;
}

/* ===== One topic ===== */
function threadHTML(id){
  const t = (CH.threads || []).find(x => x.id === id);
  const topic = t ? (firstLine(t.text) || `Message`) : `Message`;

  let body;
  if (!CH.msgs) body = `<div class="note">Loading…</div>`;
  else body = CH.msgs.map(function(x){
    return `<div class="msg me">
      <div class="bub">${esc(x.text).replace(/\n/g, `<br>`)}</div>
      <div class="mt">you${x.at ? ` · ${fmtWhen(x.at)}` : ``}</div>
    </div>`;
  }).join(``);

  return topBar(`Message`) + `
    <div class="thead">
      <div class="tst op">Email</div>
      <div class="tht"><b>${esc(topic)}</b><span>${t ? fmtWhen(t.at) : ``}</span></div>
    </div>
    <div class="chat">${body}</div>
    <div class="note">This message went to your email app. Ziad's reply comes to your email inbox.</div>
    <div class="card">
      <textarea id="chatText" class="ta" rows="3" placeholder="Add something and send it again by email…">${esc(CH.draft)}</textarea>
      <div class="btns"><button class="btn sm" ${CH.sending ? `disabled` : ``} data-tsend="${id}">${CH.sending ? `Opening…` : `Send by email ${ICONS.send}`}</button></div>
    </div>
  `;
}

/* ===== XP popup ===== */
function showXP(o){
  const ovl = document.getElementById(`ovl`);
  const rows = (o.rows || []).map(r=>`<div class="xpr"><span dir="auto">${r.t}</span><b dir="auto">${r.x}</b></div>`).join(``);
  ovl.innerHTML = `<div class="xpm">
    <div class="burst"><div><div class="bnum">+${o.xp}</div><div class="blab">XP</div></div></div>
    <h3>${o.title}</h3>
    <div class="sub" dir="auto">${o.sub || ``}</div>
    ${rows ? `<div class="xpl">${rows}</div>` : ``}
    ${o.lvlUp ? `<div class="lvlup">${NI.trophy}<span>New tier: ${o.lvlUp}</span></div>` : ``}
    <button class="btn" data-xpclose="1">OK</button>
  </div>`;
  ovl.classList.add(`on`);
}
function hideXP(){
  const ovl = document.getElementById(`ovl`);
  ovl.classList.remove(`on`);
  ovl.innerHTML = ``;
}

/* ===== Rendering ===== */
function saveReportText(){
  const t = document.getElementById(`rtext`);
  if (t) SUP.text = t.value;
}
/* ===== AI assistant (3.33) — Gemini when a key is saved, local curriculum helper otherwise ===== */
const AI_KEY = `gemini_key`;
const AI_MODELS = [`gemini-3.8-flash`, `gemini-3.5-flash-lite`, `gemini-3.1-flash-lite`, `gemini-2.5-flash`];
let AI = { msgs: [], busy: false, draft: ``, err: ``, unit: null, key: null };

function aiKey(){
  if (AI.key === null) { AI.key = String(kvGet(AI_KEY) || ``); }
  return AI.key;
}
function aiSaveKey(v){
  const k = String(v || ``).trim();
  AI.key = k;
  if (k) kvSet(AI_KEY, k); else kvDel(AI_KEY);
}
function aiPush(role, text){
  AI.msgs.push({ r: role, t: String(text || ``) });
  if (AI.msgs.length > 40) AI.msgs = AI.msgs.slice(-40);
}
function aiCurrentUnit(){
  const list = unitList(contentLevel());
  if (!list.length) return null;
  if (AI.unit) {
    const pick = list.filter(function(x){ return x.id === AI.unit; })[0];
    if (pick) return pick;
  }
  const open = list.filter(function(u){ return !unitState(u.id).done; });
  return open[0] || list[list.length - 1];
}
function aiMissing(u){
  const s = unitState(u.id);
  const miss = [];
  if (!s.l) miss.push(`الدرس`);
  if (!s.v) miss.push(`الفيديو`);
  if (!s.w) miss.push(`الكلمات`);
  if (!s.g) miss.push(`القاعدة`);
  const exLeft = (u.ex || []).length - Object.keys(s.ex || {}).length;
  return { miss: miss, exLeft: exLeft, state: s };
}
function planMin(u, sk){
  const days = planFor(contentLevel());
  for (let i = 0; i < days.length; i++) {
    if (days[i].unit !== u.id) continue;
    const t = days[i].tasks.filter(function(x){ return x.sk === sk; })[0];
    if (t) return t.m;
  }
  return null;
}
function aiStartText(){
  const lv = contentLevel(), list = unitList(lv);
  const doneN = list.filter(function(u){ return unitState(u.id).done; }).length;
  const u = aiCurrentUnit();
  if (!u) return `لسه مفيش وحدات في مستواك.`;
  const m = aiMissing(u);
  const lines = [];
  lines.push(`إنت في مستوى ${lv} — خلّصت ${doneN} من ${list.length} وحدة.`);
  lines.push(``);
  lines.push(`الوحدة اللي إنت واقف فيها:`);
  lines.push(`Unit ${u.n} — ${u.t}`);
  lines.push(unitPct(u.id) ? `خلصت منها ${unitPct(u.id)} في المية.` : `لسه مبدأتش فيها.`);
  if (m.miss.length) lines.push(`فاضل: ${m.miss.join(` · `)}.`);
  lines.push(`التمارين: خلّصت ${(u.ex || []).length - m.exLeft} من ${(u.ex || []).length}.`);
  if (!m.miss.length && m.exLeft === 0) lines.push(`كل حاجة فيها خلصت — دوس «خلصت الوحدة».`);
  lines.push(``);
  lines.push(`خطوتك الجاية:`);
  const mLesson = planMin(u, `lesson`) || 14;
  const mVocab = planMin(u, `vocab`) || 10;
  const mGram = planMin(u, `grammar`) || 14;
  if (m.miss.indexOf(`الدرس`) > -1) lines.push(`1) افتح الدرس واسمع الحوار — ${mLesson} دقيقة.`);
  else if (m.miss.indexOf(`الفيديو`) > -1) lines.push(`1) اتفرج على فيديو الوحدة — ${mLesson} دقيقة (محتاج نت).`);
  else if (m.miss.indexOf(`الكلمات`) > -1) lines.push(`1) خد الكلمات ${(u.words || []).length} كلمة — ${mVocab} دقايق، واسمع كل كلمة بالصوت.`);
  else if (m.miss.indexOf(`القاعدة`) > -1) lines.push(`1) اقرا القاعدة: ${u.gram ? u.gram.title : u.gr}.`);
  else lines.push(`1) خلّص التمارين الباقية — ${mGram} دقيقة.`);
  lines.push(`2) بعدها اعمل مراجعة الكلمات اللي مستحقة عشان تثبت.`);
  return lines.join(`\n`);
}
function aiUnitText(u){
  const m = aiMissing(u);
  const words = (u.words || []);
  const allEx = (u.ex || []).length;
  const sample = words.slice(0, 5).map(function(w){ return w.en; }).join(`, `);
  const lines = [];
  lines.push(`Unit ${u.n} — ${u.t}`);
  lines.push(`${u.ar ? u.ar + ` · ` : ``}${u.lv || contentLevel()} · ${u.min || 30} دقيقة`);
  lines.push(``);
  lines.push(`الدرس: ${(u.dialog || []).length} جمل حوار.`);
  lines.push(`الكلمات: ${words.length} كلمة${sample ? ` — زي ${sample}` : ``}.`);
  if (u.gram) {
    const note = u.gram.note ? ` — ` + String(u.gram.note).split(`.`)[0] : ``;
    lines.push(`القاعدة: ${u.gram.title}${note}.`);
  } else if (u.gr) lines.push(`القاعدة: ${u.gr}.`);
  lines.push(`التمارين: خلّصت ${allEx - m.exLeft} من ${allEx}.`);
  lines.push(`الفيديو: ${u.v ? u.v.ch : `—`} (محتاج نت).`);
  lines.push(``);
  if (m.miss.length) lines.push(`فاضل: ${m.miss.join(`، `)}.`);
  else if (m.exLeft > 0) lines.push(`فاضل ${m.exLeft} تمرين.`);
  else lines.push(`كل حاجة فيها خلصت ✓`);
  return lines.join(`\n`);
}
function aiGrammarText(q){
  const lv = contentLevel(), list = unitList(lv);
  const cur = aiCurrentUnit();
  const qs = String(q || ``).toLowerCase();
  let hit = null;
  list.forEach(function(u){
    const t = ((u.gram && u.gram.title) || u.gr || ``).toLowerCase();
    if (!t) return;
    const keys = t.split(/[^a-z]+/).filter(function(x){ return x.length > 2; });
    keys.forEach(function(k){ if (!hit && qs.indexOf(k) > -1) hit = u; });
  });
  const u = hit || cur;
  if (!u) return `مفيش قاعدة في المنهج بالاسم ده.`;
  const lines = [];
  lines.push(`القاعدة: ${(u.gram && u.gram.title) || u.gr} — من Unit ${u.n}.`);
  if (u.gram && u.gram.note) lines.push(u.gram.note);
  if (u.gram && (u.gram.rows || []).length) {
    lines.push(``);
    (u.gram.rows || []).slice(0, 4).forEach(function(r){ lines.push(`${r.en}${r.ar ? ` — ${r.ar}` : ``}`); });
  }
  if (u.gram && (u.gram.notes || []).length) {
    lines.push(``);
    (u.gram.notes || []).slice(0, 3).forEach(function(n){ lines.push(`• ${n}`); });
  }
  lines.push(``);
  lines.push(`لو عايز تدريب عليها: التمارين في Unit ${u.n} كلها على نفس القاعدة.`);
  return lines.join(`\n`);
}
function aiWordText(hit){
  const lines = [];
  lines.push(`${hit.en}${hit.pr ? ` (${hit.pr})` : ``}`);
  if (hit.d) lines.push(hit.d);
  if (hit.ex) lines.push(`مثال: ${hit.ex}`);
  lines.push(``);
  lines.push(`من ${hit.grp} · مستوى ${hit.lv}.`);
  return lines.join(`\n`);
}
function aiNeedKeyText(){
  return [
    `السؤال ده برا المنهج، وعشان أجاوب عليه محتاج مفتاح Gemini.`,
    ``,
    `افتح الإعدادات ← «مفتاح Gemini»، الصق المفتاح مرة واحدة (مجاني من Google AI Studio)، وهو بيتخزن على جهازك بس.`,
    ``,
    `من غير مفتاح أنا بجاوب على: أبدأ منين · الوحدة فيها إيه · شرح القواعد · معنى أي كلمة في المنهج.`
  ].join(`\n`);
}
function aiLocal(q){
  const s = String(q || ``).toLowerCase();
  if (/أبدأ|ابدا|ابدأ|منين|أول حاجة|اول حاجه|start|begin|where do i/.test(s)) return aiStartText();
  if (/وحدة|unit|الوحده/.test(s)) {
    const list = unitList(contentLevel());
    const m = s.match(/unit\s*(\d+)/) || s.match(/الوحدة\s*(\d+)/);
    const n = m ? parseInt(m[1], 10) : 0;
    const target = n ? list.filter(function(x){ return x.n === n; })[0] : aiCurrentUnit();
    if (target) return aiUnitText(target);
  }
  if (/قاعدة|قواعد|grammar|شرح|tense|verb|قاعده/.test(s)) return aiGrammarText(s);
  const words = s.match(/[a-z][a-z'\-]{2,}/g) || [];
  for (let i = 0; i < words.length; i++) {
    const hit = wordByKey(words[i].trim());
    if (hit) return aiWordText(hit);
  }
  if (/خطة|خطه|plan|النهاردة|النهارده|today/.test(s)) {
    const td = todayDay();
    const dn = td.tasks.filter(function(t){ return ST.done[t.id]; }).length;
    return `خطة النهاردة: ${td.title}\nخلصت ${dn} من ${td.tasks.length} مهام.\n\n` + td.tasks.map(function(t, i){
      return `${i + 1}) ${t.t} — ${t.m} دقيقة${ST.done[t.id] ? ` ✓` : ``}`;
    }).join(`\n`);
  }
  return aiNeedKeyText();
}
function aiSystemPrompt(){
  const lv = contentLevel();
  const u = aiCurrentUnit();
  const list = unitList(lv);
  const doneN = list.filter(function(x){ return unitState(x.id).done; }).length;
  const known = wordIndex().filter(function(x){ return srsState(x.key) === `known`; }).length;
  const s = u ? unitState(u.id) : { ex: {} };
  const exDone = Object.keys(s.ex || {}).length;
  const exAll = u ? (u.ex || []).length : 0;
  const last = ST.best ? `آخر أفضل نتيجة في الاختبار: ${ST.best}%` : `لسه معملش اختبار مستوى كامل`;
  const miss = u ? aiMissing(u) : { miss: [] };
  return [
    `انت «مستر» — مدرس إنجليزي مصري لطيف وبسيط جوه تطبيق تعليم إنجليزي.`,
    `بتتكلم مع زياد، عنده 19 سنة، مستواه تحت B1 (A1–A2).`,
    `قواعد الكلام:`,
    `- الشرح بالعربي المصري البسيط، والأمثلة بالإنجليزي.`,
    `- جمل قصيرة. مفيش كلام معقد ولا مصطلحات.`,
    `- لو الكلمة صعبة، اشرحها بالعربي.`,
    `- شجّعه، ومتطولش: 5 سطور كتير.`,
    `- ردودك على أسئلة المنهج: قوله يفتح أنهي وحدة وأنهي قسم.`,
    `- متألفش حاجات مش في المنهج على إنها فيه.`,
    ``,
    `معلومات عن زياد دلوقتي:`,
    `- المستوى الحالي: ${lv}. خلّص ${doneN} من ${list.length} وحدة.`,
    u ? `- الوحدة اللي واقف فيها: Unit ${u.n} — ${u.t} (${unitPct(u.id)}%)${miss.miss.length ? `، فاضل: ${miss.miss.join(` / `)}` : ``}.` : ``,
    `- تمارين الوحدة: ${exDone} من ${exAll}.`,
    `- كلمات عارفها كويس: ${known}.`,
    `- ${last}.`
  ].filter(Boolean).join(`\n`);
}
function aiFallbackLocal(note){
  const last = AI.msgs.slice().reverse().filter(function(m){ return m.r === `me`; })[0];
  AI.busy = false;
  aiPush(`ai`, (note ? note + `\n\n` : ``) + aiLocal(last ? last.t : ``));
  render();
}
function aiTryModel(i, body){
  if (i >= AI_MODELS.length) { aiFallbackLocal(`مقدرتش أوصل للمساعد الذكي.`); return; }
  const url = `https://generativelanguage.googleapis.com/v1beta/models/` + AI_MODELS[i] +
    `:generateContent?key=` + encodeURIComponent(aiKey());
  netFetch(`POST`, url, body).then(function(r){
    if (!r || !r.ok) {
      const st = r && r.status ? r.status : 0;
      const txt = (r && r.body) || ``;
      if (st === 404) { aiTryModel(i + 1, body); return; }
      if (st === 400 || st === 403) {
        AI.busy = false;
        if (/api key|API_KEY|permission/i.test(txt)) {
          aiPush(`ai`, `المفتاح مش مقبول. راجع المفتاح في الإعدادات (لازم يكون من Google AI Studio ومفعّل عليه Generative Language API).`);
          render();
          return;
        }
        aiFallbackLocal(`المساعد الذكي رفض الطلب.`);
        return;
      }
      aiFallbackLocal(`النت قطع أو السيرفر مش راضي يرد — جاوبتك من المنهج.`);
      return;
    }
    let out = ``;
    try {
      const j = JSON.parse(r.body);
      const c = (j.candidates || [])[0];
      out = ((c && c.content && c.content.parts) || []).map(function(p){ return p.text || ``; }).join(``).trim();
    } catch(e) { }
    if (!out) { aiTryModel(i + 1, body); return; }
    AI.busy = false;
    aiPush(`ai`, out);
    render();
  });
}
function aiAskGemini(){
  const body = JSON.stringify({
    system_instruction: { parts: [{ text: aiSystemPrompt() }] },
    contents: AI.msgs.slice(-10).map(function(m){
      return { role: m.r === `me` ? `user` : `model`, parts: [{ text: m.t }] };
    }),
    generationConfig: { temperature: 0.7, maxOutputTokens: 700 }
  });
  aiTryModel(0, body);
}
function aiSend(text){
  const q = String(text || ``).trim();
  if (!q || AI.busy) return;
  aiPush(`me`, q);
  AI.draft = ``;
  AI.busy = true;
  AI.err = ``;
  render();
  if (aiKey()) { aiAskGemini(); return; }
  setTimeout(function(){
    AI.busy = false;
    aiPush(`ai`, aiLocal(q));
    render();
  }, 400);
}
function askHTML(){
  const key = aiKey();
  const u = aiCurrentUnit();
  const bubbles = AI.msgs.length ? AI.msgs.map(function(m){
    const me = m.r === `me`;
    return `<div class="msg ${me ? `me` : `ag`}">
      <div class="bub">${esc(m.t).replace(/\n/g, `<br>`)}</div>
      <div class="mt">${me ? `إنت` : `مستر`}</div>
    </div>`;
  }).join(``) : `<div class="aempty">اسألني أي حاجة عن المنهج — «أبدأ منين؟» أحسن بداية.</div>`;
  const chips = [`أبدأ منين؟`, `الوحدة اللي أنا فيها فيها إيه؟`, `اشرح القاعدة`, `خطة النهاردة`];
  return topBar(`المساعد`) + `
    <div class="aimode ${key ? `on` : ``}">
      <span class="aico">${NI.chat}</span>
      <span>${key ? `Gemini متوصل — أي سؤال` : `مساعد محلي — بيجاوب من المنهج`}</span>
      ${u ? `<span class="aiunit" dir="ltr">Unit ${u.n}</span>` : ``}
    </div>
    <div class="chat">${bubbles}
      ${AI.busy ? `<div class="msg ag"><div class="bub typing">بيكتب…</div></div>` : ``}
    </div>
    <div class="aichips">${chips.map(function(c){ return `<button class="achip" data-aichip="${esc(c)}">${esc(c)}</button>`; }).join(``)}</div>
    <div class="card">
      <input id="aiText" class="ta aiin" placeholder="اكتب سؤالك…" autocomplete="off" value="${esc(AI.draft)}">
      <div class="btns" style="margin-top:10px">
        <button class="btn sm" data-aisend="1" ${AI.busy ? `disabled` : ``}>${AI.busy ? `بيبعت…` : `ابعت ${NI.send}`}</button>
        <button class="btn ghost sm" data-aiclear="1">مسح الشات</button>
      </div>
    </div>
    <div class="verline">${key ? `المفتاح محفوظ على جهازك بس.` : `من غير مفتاح: أبدأ منين · الوحدة فيها إيه · القواعد · معنى كلمة. لأي سؤال تاني حط مفتاح Gemini في الإعدادات.`}</div>`;
}
function aiKeyCard(){
  const has = !!aiKey();
  return `<div class="card" style="margin-top:12px">
    <div class="st2" style="padding:0 4px 10px">
      <b>مفتاح Gemini</b>
      <span>${has ? `محفوظ على الجهاز ✓ — المساعد بيجاوب على أي سؤال` : `مش موجود — المساعد بيشتغل محلي من المنهج`}</span>
    </div>
    <input id="aiKeyIn" class="ta aiin" dir="ltr" type="password" autocomplete="off" spellcheck="false" placeholder="${has ? `•••••••••••••••• (محفوظ)` : `AIza…`}">
    <div class="btns" style="margin-top:10px">
      <button class="btn sm" data-aikeysave="1">حفظ المفتاح</button>
      ${has ? `<button class="btn ghost sm" data-aikeydel="1">مسح المفتاح</button>` : ``}
    </div>
    <div class="verline">المفتاح بيتخزن على جهازك بس ومش بيتبعت لأي مكان غير جوجل.</div>
  </div>`;
}

function render(){
  if (typeof route !== `undefined` && route.indexOf(`gate:`) !== 0) gateTimerStop();
  saveReportText();
  saveChatDraft();
  saveAuthDraft();
  managePoll();
  if (!SESSION.uid) {
    document.getElementById(`nav`).innerHTML = ``;
    document.getElementById(`nav`).style.display = `none`;
    document.getElementById(`app`).innerHTML = (route === `support`) ? supportHTML() : authHTML();
    try { if (window.AndroidStore && typeof AndroidStore.showAd === `function`) AndroidStore.showAd(0); } catch(e) { }
    window.scrollTo(0, 0);
    return;
  }
  renderNav();
  // the level test comes first: no other screen opens until the level is set
  /* the level test is a choice, not a gate: without it the app runs on a sensible default plan */
  if (!ST.level) { ST.level = `A1`; ST.levelDefault = true; saveState(); }
  let html = ``;
  if (route === `home`) html = homeHTML();
  else if (route === `lessons`) html = lessonsHTML();
  else if (route === `plan`) html = planHTML();
  else if (route === `test`) html = testHTML();
  else if (route === `rank`) html = rankHTML();
  else if (route === `support`) html = supportHTML();
  else if (route === `updates`) html = updatesHTML();
  else if (route.indexOf(`thread:`) === 0) html = threadHTML(route.split(`:`)[1]);
  else if (route === `account`) html = accountHTML();
  else if (route.indexOf(`item:`) === 0) html = itemHTML(route.split(`:`)[1]);

  else if (route === `ask`) html = askHTML();
  else if (route === `settings`) html = settingsHTML();
  else if (route.indexOf(`skill:`) === 0) html = skillHTML(route.split(`:`)[1]);
  else if (route === `progress`) html = progressHTML();
  else if (route === `review`) html = reviewHTML();
  else if (route === `words`) html = wordsHTML();
  else if (route.indexOf(`wgs:`) === 0) { const p2 = route.slice(4).split(`:`); html = wgsubHTML(p2[0], p2.slice(1).join(`:`)); }
  else if (route.indexOf(`wg:`) === 0) html = wgroupHTML(route.slice(3));
  else if (route === `sentences`) html = sentencesHTML();
  else if (route === `shadow`) html = shLibraryHTML();
  else if (route.indexOf(`shadowv:`) === 0) html = shadowHTML(route.slice(8));
  else if (route === `units`) html = unitsHTML();
  else if (route.indexOf(`unit:`) === 0) html = unitHTML(route.slice(5));
  else if (route.indexOf(`quiz:`) === 0) html = quizHTML(route.slice(5));
  else if (route.indexOf(`gate:`) === 0) { const gp = route.slice(5).split(`:`); html = gateHTML(gp[0], parseInt(gp[1] || `1`, 10)); }
  else if (route.indexOf(`sent:`) === 0) html = sentTopicHTML(route.slice(5));
  else if (route.indexOf(`word:`) === 0) html = wordHTML(decodeURIComponent(route.slice(5)));
  /* the video player must survive a re-render: park it, swap the screen, put it back */
  try { if (typeof sh2ParkPlayer === `function`) sh2ParkPlayer(); } catch(e) { }
  document.getElementById(`app`).innerHTML = html;
  adRoute();
  window.scrollTo(0, 0);
  if (PENDING_SCROLL) {
    const target = document.querySelector(PENDING_SCROLL);
    PENDING_SCROLL = null;
    if (target) window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 70);
  }
}

/* ===== Ads: one banner, home + lesson only ===== */
function adRoute(){
  try {
    if (!window.AndroidStore || typeof AndroidStore.showAd !== `function`) return;
    const on = (route === `home` || String(route).indexOf(`unit:`) === 0);
    AndroidStore.showAd(on ? 1 : 0);
  } catch(e) { }
}

/* ===== Events ===== */
document.addEventListener(`input`, (ev)=>{
  const t = ev.target;
  if (t && t.id === `sh2Type`) { sh2TypeInput(t.value); return; }
  if (!t || t.id !== `wSearch`) return;
  WL.q = t.value;
  const box = document.getElementById(`wList`);
  if (box) box.innerHTML = wordListHTML();
});

document.addEventListener(`click`, (ev)=>{
  const el = ev.target.closest(`[data-go],[data-back],[data-open],[data-done],[data-start-test],[data-opt],[data-next],[data-day],[data-reset],[data-xpclose],[data-faq],[data-ptype],[data-report-send],[data-report-copy],[data-contact],[data-updates],[data-thread],[data-newthread],[data-newsend],[data-cancelnew],[data-tsend],[data-syncthr],[data-updcheck],[data-authmode],[data-authdo],[data-logout],[data-switchacc],[data-syncnow],[data-lvpick],[data-lvset],[data-share-link],[data-share-apk],[data-updnow],[data-updlater],[data-inapp-update],[data-install-settings],[data-reset-open],[data-reset-cancel],[data-reset-send],[data-accpw-open],[data-accpw-cancel],[data-accpw-save],[data-accname-edit],[data-accname-cancel],[data-accname-save],[data-accdel-ask],[data-accdel-cancel],[data-accdel-yes],[data-item],[data-clv],[data-iq],[data-itemdone],[data-rvstart],[data-rvo],[data-rvnext],[data-wlv],[data-word],[data-wordrev],[data-wq],[data-sayw],[data-wmic],[data-slv],[data-sadd],[data-srem],[data-saysent],[data-rvs],[data-sh2toggle],[data-sh2retry],[data-sh2settings],[data-sh2mode],[data-sh2rec],[data-sh2next],[data-sh2hear],[data-sh2check],[data-sh2again],[data-sh2orig],[data-sh2recplay],[data-sh2open],[data-tbplay],[data-ulv],[data-unit],[data-usecc],[data-uex],[data-usay],[data-uplay],[data-uword],[data-ufin],[data-sayall],[data-sayline],[data-sayword],[data-saydrill],[data-sayphrase],[data-sayex],[data-ask],[data-askunit],[data-aisend],[data-aichip],[data-aiclear],[data-aikeysave],[data-aikeydel],[data-ytopen],[data-qzo],[data-qznext],[data-qzretry],[data-gto],[data-gtnext],[data-gtretry],[data-gtpromote]`);
  if (!el) return;

  if (el.dataset.xpclose) { hideXP(); return; }

  if (el.dataset.ask) { AI.unit = null; go(`ask`, true); return; }
  if (el.dataset.askunit) { AI.unit = el.dataset.askunit; if (!AI.msgs.length) AI.draft = `الوحدة دي فيها إيه؟`; go(`ask`, true); return; }
  if (el.dataset.aisend) { const t = document.getElementById(`aiText`); aiSend(t ? t.value : ``); return; }
  if (el.dataset.aichip) { aiSend(el.dataset.aichip); return; }
  if (el.dataset.aiclear) { AI.msgs = []; AI.draft = ``; AI.err = ``; render(); return; }
  if (el.dataset.aikeysave) {
    const inp = document.getElementById(`aiKeyIn`);
    const v = inp ? inp.value : ``;
    if (!String(v).trim()) { toast(`الصق المفتاح الأول`); return; }
    aiSaveKey(v); toast(`المفتاح اتحفظ`); render(); return;
  }
  if (el.dataset.aikeydel) { aiSaveKey(``); toast(`المفتاح اتمسح`); render(); return; }

  if (el.dataset.wlv) { WL.lv = el.dataset.wlv; WL.q = ``; render(); return; }
  if (el.dataset.slv) { SL.lv = el.dataset.slv; render(); return; }
  if (el.dataset.ulv) { UL.lv = el.dataset.ulv; render(); return; }
  if (el.dataset.rvstart) { reviewStart(el.dataset.rvstart); return; }
  if (el.dataset.sh2toggle) { sh2Toggle(); return; }
  if (el.dataset.sh2retry) { sh2Retry(); return; }
  if (el.dataset.sh2settings) { try { nativeCall(`openAppSettings`); } catch(e) { } return; }
  if (el.dataset.sh2mode) { sh2Mode(el.dataset.sh2mode); return; }
  if (el.dataset.sh2rec) { sh2MicTap(); return; }
  if (el.dataset.sh2next) { sh2Next(el.dataset.sh2next === `-1` ? -1 : 1); return; }
  if (el.dataset.sh2hear) { sh2Hear(); return; }
  if (el.dataset.sh2check) { sh2CheckTyped(); return; }
  if (el.dataset.sh2again) { sh2Again(); return; }
  if (el.dataset.sh2orig) { sh2PlaySentence(); return; }
  if (el.dataset.sh2recplay) { sh2PlayRec(); return; }
  if (el.dataset.sh2open) {
    const lz = SH2.lesson || {};
    const at = Math.max(0, Math.floor(SH2.t || 0));
    const base = lz.source || (`https://www.youtube.com/watch?v=` + (lz.videoId || ``));
    const src = base + (base.indexOf(`?`) >= 0 ? `&` : `?`) + `t=` + at + `s`;
    const opened = nativeCall(`openUrl`, [src]);
    if (!opened) nativeCall(`openPlayer`, [lz.videoId || ``, lz.title || ``, lz.channel || ``, src]);
    return;
  }

  if (el.dataset.unit) { go(`unit:` + el.dataset.unit, true); return; }
  if (el.dataset.usecc) {
    const u = unitById(route.slice(5));
    if (!u) return;
    const st2 = unitState(u.id);
    st2[el.dataset.usecc] = st2[el.dataset.usecc] ? 0 : 1;
    saveState(); render(); return;
  }
  if (el.dataset.uplay) {
    const u = unitById(route.slice(5));
    const line = u && u.dialog ? u.dialog[parseInt(el.dataset.uplay, 10)] : null;
    if (line) ttsSpeak(line.en);
    return;
  }
  if (el.dataset.uword) {
    const u = unitById(route.slice(5));
    const w = u && u.words ? u.words[parseInt(el.dataset.uword, 10)] : null;
    if (w) ttsSpeak(w.en);
    return;
  }
  if (el.dataset.usay) {
    const u = unitById(route.slice(5));
    const x = u && u.ex ? u.ex[parseInt(el.dataset.usay, 10)] : null;
    if (x && x.say) ttsSpeak(x.say);
    return;
  }
  if (el.dataset.uex !== undefined && el.dataset.uex !== ``) {
    const u = unitById(route.slice(5));
    if (!u) return;
    const st3 = unitState(u.id);
    const i = parseInt(el.dataset.uex, 10);
    if (st3.ex[i] !== undefined) return;
    st3.ex[i] = parseInt(el.dataset.uo, 10);
    saveState(); render(); return;
  }
  if (el.dataset.ufin) {
    const u = unitById(route.slice(5));
    if (!u) return;
    const st4 = unitState(u.id);
    if (st4.done) return;
    if (!U_SECT.every(function(k){ return st4[k]; })) return;
    st4.done = 1;
    saveState();
    toast(`الوحدة خلصت · +30 XP`);
    showXP({ xp:30, title:`Unit ${u.n} done!`, sub:`${u.t} — ${u.ar}`, rows:[{ t:`Unit ${u.n} finished`, x:`+30 XP` }], lvlUp:null });
    render(); return;
  }
  if (el.dataset.sadd) { sentAdd(el.dataset.sadd); toast(`Added to review`); render(); return; }
  if (el.dataset.srem) { sentDrop(el.dataset.srem); toast(`Removed from review`); render(); return; }
  if (el.dataset.saysent) {
    const x = sentById(el.dataset.saysent);
    if (x) ttsSpeak(x.en);
    return;
  }
  if (el.dataset.rvs !== undefined && el.dataset.rvs !== ``) {
    const q = RV.items[RV.i];
    if (q && RV.pick === null) {
      RV.pick = el.dataset.rvs === `1` ? 1 : 0;
      if (RV.pick) RV.right++; else RV.wrong++;
      srsGrade(q.key, !!RV.pick);
      saveState();
      render();
      setTimeout(function(){
        const b = document.querySelector(`[data-rvnext]`);
        if (b && b.scrollIntoView) b.scrollIntoView({ block:`nearest` });
      }, 30);
    }
    return;
  }
  if (el.dataset.rvo !== undefined && el.dataset.rvo !== ``) {
    if (RV.pick === null && RV.items[RV.i]) {
      const q = RV.items[RV.i];
      RV.pick = parseInt(el.dataset.rvo, 10);
      if (RV.pick === q.a) RV.right++; else RV.wrong++;
      srsGrade(q.key, RV.pick === q.a);
      saveState();
      render();
      setTimeout(function(){
        const b = document.querySelector(`[data-rvnext]`);
        if (b && b.scrollIntoView) b.scrollIntoView({ block:`nearest` });
      }, 30);
    }
    return;
  }
  if (el.dataset.rvnext) {
    if (RV.i + 1 >= RV.items.length) { RV.done = true; RV.pick = null; }
    else { RV.i++; RV.pick = null; }
    render();
    return;
  }
  if (el.dataset.word !== undefined && el.dataset.word !== ``) { go(`word:` + encodeURIComponent(el.dataset.word), true); return; }
  if (el.dataset.wordrev) {
    const k = el.dataset.wordrev;
    const m = srsMap();
    const r = m[k] || { b:0, n:0, r:0, w:0, due:0 };
    r.due = Date.now();
    m[k] = r;
    saveState();
    reviewStart(`due`);
    return;
  }
  if (el.dataset.wq !== undefined && el.dataset.wq !== ``) {
    const id = (route.indexOf(`item:`) === 0) ? route.split(`:`)[1] : ``;
    const it = itemById(id);
    if (it && WQ[it.id]) {
      const qi = parseInt(el.dataset.wq, 10);
      if (WQ[it.id].ans[qi] === undefined) {
        WQ[it.id].ans[qi] = parseInt(el.dataset.wqo, 10);
        const q = WQ[it.id].qs[qi];
        srsGrade(q.key, WQ[it.id].ans[qi] === q.a);
        saveState();
        render();
      }
    }
    return;
  }
  if (el.dataset.wmic !== undefined && el.dataset.wmic !== ``) { wmStart(el.dataset.wmic); return; }
  if (el.dataset.sayw !== undefined && el.dataset.sayw !== ``) {
    const w = wordByKey(el.dataset.sayw);
    if (w) ttsSpeak(w.en);
    return;
  }

  if (el.dataset.faq !== undefined && el.dataset.faq !== ``) {
    el.closest(`.fq`).classList.toggle(`open`); return;
  }
  if (el.dataset.ptype !== undefined && el.dataset.ptype !== ``) {
    saveReportText();
    SUP.type = parseInt(el.dataset.ptype, 10);
    render(); return;
  }
  if (el.dataset.reportSend) {
    saveReportText();
    const txt = reportText();
    const sent = nativeCall(`share`, [txt]);
    if (!sent) { copyText(txt); toast(`No share app — the message was copied, paste it in the chat`); }
    return;
  }
  if (el.dataset.reportCopy) {
    saveReportText();
    const ok = copyText(reportText());
    toast(ok ? `Message copied — paste it in the chat` : `Could not copy, try again`);
    return;
  }
  if (el.dataset.authmode) {
    saveAuthDraft();
    AUTH.mode = el.dataset.authmode;
    AUTH.err = ``; AUTH.pass = ``;
    render();
    return;
  }
  if (el.dataset.authdo) {
    saveAuthDraft();
    doAuth(el.dataset.authdo);
    return;
  }
  if (el.dataset.logout || el.dataset.switchacc) {
    const toSignin = !!el.dataset.switchacc;
    if (SYNC.dirty) pushState();
    clearSession();
    AUTH = { mode: toSignin ? `signin` : `welcome`, name:``, email:``, pass:``, busy:false, err:`` };
    route = `welcome`; hist = [];
    render();
    return;
  }
  if (el.dataset.accnameEdit) { ACCE.edit = true; ACCE.val = accName(); ACCE.err = ``; render(); const i = document.getElementById(`accName`); if (i) { i.focus(); if (i.select) i.select(); } return; }
  if (el.dataset.accnameCancel) { ACCE.edit = false; ACCE.err = ``; render(); return; }
  if (el.dataset.accnameSave) {
    const i = document.getElementById(`accName`);
    const val = (i && i.value ? i.value : ``).trim();
    if (!val) { ACCE.err = `Enter your name`; render(); return; }
    SESSION.name = val.slice(0, 24); saveSession();
    ACCE.edit = false; ACCE.err = ``;
    render(); pushState();
    return;
  }
  if (el.dataset.inappUpdate) { startInAppUpdate(); return; }
  if (el.dataset.installSettings) { nativeCall(`openInstallSettings`); return; }
  if (el.dataset.lvpick) { LVOPEN = !LVOPEN; render(); return; }
  if (el.dataset.lvset) { ST.level = el.dataset.lvset; ST.levelDefault = false; ST.ts = Date.now(); saveState(); markDirty(); LVOPEN = false; toast(`Level: ` + ST.level); render(); return; }
  if (el.dataset.shareLink) { shareApp(false); return; }
  if (el.dataset.shareApk) { shareApp(true); return; }
  if (el.dataset.updnow) { startUpdFromDialog(); return; }
  if (el.dataset.updlater) { UPDD.open = false; if (UPD.newer) skipUpd(UPD.newer.code); renderUpdDialog(); return; }
  if (el.dataset.resetOpen) { RESET.open = true; RESET.err = ``; RESET.ok = ``; RESET.email = AUTH.email || ``; render(); return; }
  if (el.dataset.resetCancel) { RESET.open = false; RESET.err = ``; RESET.ok = ``; render(); return; }
  if (el.dataset.resetSend) { sendReset(); return; }
  if (el.dataset.accpwOpen) { ACCE.pw = true; ACCE.pwErr = ``; ACCE.pwOk = ``; render(); return; }
  if (el.dataset.accpwCancel) { ACCE.pw = false; ACCE.pwErr = ``; ACCE.pwOk = ``; render(); return; }
  if (el.dataset.accpwSave) { changePassword(); return; }
  if (el.dataset.accdelAsk) { ACCE.del = true; ACCE.err = ``; render(); return; }
  if (el.dataset.accdelCancel) { ACCE.del = false; ACCE.err = ``; render(); return; }
  if (el.dataset.accdelYes) { deleteAccount(); return; }
  if (el.dataset.syncnow) {
    toast(`Syncing…`);
    pullState().then(function(){ pushState(); });
    return;
  }
  if (el.dataset.sayall || el.dataset.sayline !== undefined || el.dataset.sayword !== undefined
      || el.dataset.saydrill !== undefined || el.dataset.sayphrase !== undefined || el.dataset.sayex !== undefined) {
    const it = itemById((route.indexOf(`item:`) === 0) ? route.split(`:`)[1] : ``);
    if (!it) return;
    if (el.dataset.sayall) {
      ttsSpeak(Array.isArray(it.text) ? it.text.join(` `) : (it.text || ``));
    } else if (el.dataset.sayline !== undefined && el.dataset.sayline !== ``) {
      const i = parseInt(el.dataset.sayline, 10);
      ttsSpeak(Array.isArray(it.text) ? it.text[i] : it.text);
    } else if (el.dataset.sayword !== undefined && el.dataset.sayword !== ``) {
      const w = it.words && it.words[parseInt(el.dataset.sayword, 10)];
      if (w) ttsSpeak(w.en);
    } else if (el.dataset.saydrill !== undefined && el.dataset.saydrill !== ``) {
      const d = it.drills && it.drills[parseInt(el.dataset.saydrill, 10)];
      if (d) ttsSpeak(d);
    } else if (el.dataset.sayphrase !== undefined && el.dataset.sayphrase !== ``) {
      const ph = it.phrases && it.phrases[parseInt(el.dataset.sayphrase, 10)];
      if (ph) ttsSpeak(ph.en);
    } else if (el.dataset.sayex !== undefined && el.dataset.sayex !== ``) {
      const e = it.ex && it.ex[parseInt(el.dataset.sayex, 10)];
      if (e) ttsSpeak(e.en);
    }
    return;
  }
  if (el.dataset.item) { go(`item:` + el.dataset.item, true); return; }
  if (el.dataset.clv) {
    const sk = (route.indexOf(`skill:`) === 0) ? route.split(`:`)[1] : ``;
    if (sk) SECLV[sk] = el.dataset.clv;
    render();
    return;
  }
  if (el.dataset.iq !== undefined && el.dataset.iq !== ``) {
    const qi = parseInt(el.dataset.iq, 10);
    if (IT.ans[qi] === undefined) { IT.ans[qi] = parseInt(el.dataset.io, 10); render(); }
    return;
  }
  if (el.dataset.itemdone) {
    const id = el.dataset.itemdone;
    const it = itemById(id);
    if (!ST.done[id]) {
      const prevTier = tierIndex();
      ST.done[id] = true;
      touchDay();
      saveState();
      const nowTier = tierIndex();
      render();
      showXP({
        xp: it ? it.m : 10,
        title: `Lesson done!`,
        sub: it ? `${it.t} · ${it.lv}` : ``,
        rows: [{ t: it ? it.t : `Lesson`, x: `+${it ? it.m : 10} XP` }],
        lvlUp: nowTier > prevTier ? TIERS[nowTier].ar : null
      });
    } else { render(); }
    return;
  }
  if (el.dataset.updcheck) {
    if (UPD.busy) { toast(`Checking now…`); return; }
    toast(`Checking for updates…`);
    checkUpdate();
    return;
  }
  if (el.dataset.thread !== undefined && el.dataset.thread !== ``) {
    saveChatDraft();
    go(`thread:` + el.dataset.thread, true);
    return;
  }
  if (el.dataset.newthread) {
    CH.composing = true; CH.draft = ``; render(); return;
  }
  if (el.dataset.cancelnew) {
    CH.composing = false; CH.draft = ``; render(); return;
  }
  if (el.dataset.newsend) {
    saveChatDraft();
    createThread(CH.draft);
    return;
  }
  if (el.dataset.tsend) {
    saveChatDraft();
    sendMsg(el.dataset.tsend, CH.draft);
    return;
  }
  if (el.dataset.updates) {
    const opened = nativeCall(`openTelegram`);
    if (!opened) {
      const ok = copyText(`See English app updates in our Telegram chat (latest version ${LATEST_V}).`);
      toast(ok ? `No Telegram on this device — the message was copied` : `No Telegram on this device`);
    }
    return;
  }
  if (el.dataset.contact) {
    const txt = `Hi, I need help with the English app (${appVer().v}).`;
    const sent = nativeCall(`share`, [txt]);
    if (!sent) { const ok = copyText(txt); toast(ok ? `Copied — paste it in the chat` : `Could not copy`); }
    return;
  }

  if (el.dataset.done) {
    const id = el.dataset.done;
    if (ST.done[id]) { delete ST.done[id]; saveState(); render(); return; }

    const prevTier = tierIndex();
    const t = allTasks().find(x=>x.id===id);
    const day = plan().find(d=>d.tasks.some(x=>x.id===id));
    ST.done[id] = true;
    touchDay();
    const dayFull = day && day.tasks.every(x=>ST.done[x.id]);
    saveState();
    render();

    const nowTier = tierIndex();
    const rows = [{ t:t ? t.t : `Task`, x:`+${t ? t.m : 10} XP` }];
    if (dayFull) rows.push({ t:`Full-day bonus`, x:`+${XP_DAY_BONUS} XP` });
    const gained = (t ? t.m : 10) + (dayFull ? XP_DAY_BONUS : 0);
    showXP({
      xp: gained,
      title: dayFull ? `Full day done!` : `Nice, task done`,
      sub: t ? `${skillName(t.sk)} · ${t.m} min` : ``,
      rows: rows,
      lvlUp: nowTier > prevTier ? TIERS[nowTier].ar : null
    });
    return;
  }
  if (el.dataset.gto !== undefined && el.dataset.gto !== ``) {
    const gi = GT.i;
    if (GT.ans[gi] === undefined) { GT.ans[gi] = parseInt(el.dataset.gto, 10); render(); }
    return;
  }
  if (el.dataset.gtnext) {
    const gqs = gateQs(GT.lv, GT.n);
    if (GT.i >= gqs.length - 1) { gateFinish(false); return; }
    GT.i++;
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (el.dataset.gtretry) {
    GT = { lv:GT.lv, n:GT.n, i:0, ans:[], done:false, end:0, tid:null, score:0, pass:false, byTime:false, key:gateKey(GT.lv, GT.n) };
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (el.dataset.gtpromote) {
    ST.level = el.dataset.gtpromote;
    PLAN_CACHE = { lv:null, days:[] };
    saveState();
    go(`home`);
    toast(`المستوى بقى ${ST.level}`);
    return;
  }
  if (el.dataset.qzo !== undefined && el.dataset.qzo !== ``) {
    const qi = QZ.i;
    if (QZ.ans[qi] === undefined) { QZ.ans[qi] = parseInt(el.dataset.qzo, 10); render(); }
    return;
  }
  if (el.dataset.qznext) {
    const qzU = unitById(QZ.unit);
    const qzList = qzU ? quizQs(qzU) : [];
    if (QZ.i >= qzList.length - 1) {
      QZ.done = true;
      if (qzU) { ST.done[quizTaskId(qzU.id)] = 1; saveState(); }
      render();
      window.scrollTo(0, 0);
      return;
    }
    QZ.i++;
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (el.dataset.qzretry) { QZ = { unit:QZ.unit, i:0, ans:[], done:false }; render(); window.scrollTo(0, 0); return; }
  if (el.dataset.ytopen) {
    const ytu = unitById(el.dataset.ytunit || ``);
    openYt(el.dataset.ytopen, ytu ? ytu.v : null);
    return;
  }
  if (el.dataset.open) { window.location.href = el.dataset.open; return; }
  if (el.dataset.back) { back(); return; }
  if (el.dataset.go) {
    const r = el.dataset.go;
    if (r === `review` && !RV.items.length) { RV.started = false; RV.done = false; RV.pick = null; RV.i = 0; }
    if (r === `progress` || r === `rank` || r === `settings` || r === `support` || r === `account` || r.indexOf(`skill:`) === 0 || r.indexOf(`shadowv:`) === 0) go(r, true);
    else go(r, false);
    return;
  }
  if (el.dataset.startTest) { tbStart(); return; }
  if (el.dataset.tbplay) { tbPlay(); return; }
  if (el.dataset.opt !== undefined && el.dataset.opt !== ``) { tbAnswer(parseInt(el.dataset.opt, 10)); return; }
  if (el.dataset.next) { tbNext(); return; }
  if (el.dataset.day) { el.closest(`.day`).classList.toggle(`open`); return; }
  if (el.dataset.reset) {
    if (confirm(`Are you sure? This erases all your progress and XP.`)) { ST = freshState(); saveState(); render(); }
    return;
  }
});

loadUpdCache();
render();
checkUpdate();
if (SESSION.uid) pullState();

/* Sync comes back by itself when the internet returns, or after a while */
window.addEventListener(`online`, function(){
  if (SESSION.uid && (SYNC.dirty || SYNC.err)) pushState();
});
setInterval(function(){
  if (SESSION.uid && (SYNC.dirty || SYNC.err) && !SYNC.busy) pushState();
}, 60000);


/* ===== assistant input (3.33) ===== */
document.addEventListener(`input`, function(ev){
  if (ev.target && ev.target.id === `aiText`) AI.draft = ev.target.value;
});
document.addEventListener(`keydown`, function(ev){
  if (ev.target && ev.target.id === `aiText` && ev.key === `Enter`) {
    ev.preventDefault();
    aiSend(ev.target.value);
  }
  if (ev.target && ev.target.id === `aiKeyIn` && ev.key === `Enter`) {
    ev.preventDefault();
    aiSaveKey(ev.target.value); toast(`المفتاح اتحفظ`); render();
  }
});
