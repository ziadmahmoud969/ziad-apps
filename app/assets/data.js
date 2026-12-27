/* ===== English — app data ===== */

const SRC = {
  voa1: { n: `VOA — Let's Learn English 1`, u: `https://learningenglish.voanews.com/p/5644.html` },
  voa:  { n: `VOA Learning English`, u: `https://learningenglish.voanews.com/` },
  bca1l:{ n: `British Council — A1 Listening`, u: `https://learnenglish.britishcouncil.org/skills/listening/a1-listening` },
  bca2l:{ n: `British Council — A2 Listening`, u: `https://learnenglish.britishcouncil.org/skills/listening/a2-listening` },
  bcb1l:{ n: `British Council — B1 Listening`, u: `https://learnenglish.britishcouncil.org/skills/listening/b1-listening` },
  bca1s:{ n: `British Council — A1 Speaking`, u: `https://learnenglish.britishcouncil.org/skills/speaking/a1-speaking` },
  bca2s:{ n: `British Council — A2 Speaking`, u: `https://learnenglish.britishcouncil.org/skills/speaking/a2-speaking` },
  bcb1s:{ n: `British Council — B1 Speaking`, u: `https://learnenglish.britishcouncil.org/skills/speaking/b1-speaking` },
  bca1r:{ n: `British Council — A1 Reading`, u: `https://learnenglish.britishcouncil.org/skills/reading/a1-reading` },
  bca2r:{ n: `British Council — A2 Reading`, u: `https://learnenglish.britishcouncil.org/skills/reading/a2-reading` },
  bcb1r:{ n: `British Council — B1 Reading`, u: `https://learnenglish.britishcouncil.org/skills/reading/b1-reading` },
  bcv12:{ n: `British Council — A1-A2 Vocabulary`, u: `https://learnenglish.britishcouncil.org/vocabulary/a1-a2-vocabulary` },
  bcvb: { n: `British Council — B1-B2 Vocabulary`, u: `https://learnenglish.britishcouncil.org/vocabulary/b1-b2-vocabulary` },
  bcg12:{ n: `British Council — A1-A2 Grammar`, u: `https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar` },
  bcgr: { n: `British Council — English grammar reference`, u: `https://learnenglish.britishcouncil.org/grammar/english-grammar-reference` },
  bclv: { n: `British Council — Level test`, u: `https://learnenglish.britishcouncil.org/english-levels` },
  bbc6: { n: `BBC — 6 Minute English`, u: `https://www.bbc.co.uk/learningenglish/english/features/6-minute-english` },
  bbcp: { n: `BBC — Pronunciation (Tim's Workshop)`, u: `https://www.bbc.co.uk/learningenglish/english/features/pronunciation` },
  bbce: { n: `BBC — The English We Speak`, u: `https://www.bbc.co.uk/learningenglish/english/features/the-english-we-speak` },
  bbcw: { n: `BBC — English at Work`, u: `https://www.bbc.co.uk/learningenglish/english/features/english-at-work` },
  bbc:  { n: `BBC Learning English`, u: `https://www.bbc.co.uk/learningenglish/` },
  cam:  { n: `Cambridge — English/Arabic dictionary`, u: `https://dictionary.cambridge.org/dictionary/english-arabic/` },
  yg:   { n: `YouGlish — pronunciation in real sentences`, u: `https://youglish.com/english` }
};

const SECTIONS = [
  { k:`listen`,  name:`Listening`,         icon:`🎧`, c:`rgba(91,140,255,.22)`,
    intro:`Listening is the first skill you build. The golden rule: listen once without translation, then listen while you read the text, then write down the words you caught. Do not try to understand every word.` },
  { k:`speak`,   name:`Speaking`,           icon:`🗣️`, c:`rgba(255,138,76,.22)`,
    intro:`Mistakes are part of learning. Record yourself on your phone and listen back — you will hear a big difference in a week. Speak out loud even when you are alone.` },
  { k:`vocab`,   name:`Vocabulary`,          icon:`📚`, c:`rgba(47,191,113,.22)`,
    intro:`8 words a day beats 50 at once. Write the word, its Arabic meaning, and a sentence of your own. Review yesterday’s words before you start today’s.` },
  { k:`grammar`, name:`Grammar`,          icon:`✏️`, c:`rgba(255,196,84,.22)`,
    intro:`One rule a day is enough. After you read it, write 5 sentences from your own life, not from the book.` },
  { k:`read`,    name:`Reading`,          icon:`📖`, c:`rgba(160,107,255,.22)`,
    intro:`Do not translate every word. Read the whole text once quickly, then go back to the words that stopped you and guess their meaning from the sentence.` },
  { k:`pron`,    name:`Pronunciation`,            icon:`🔊`, c:`rgba(255,99,132,.22)`,
    intro:`YouGlish shows you the word spoken by real people, and Cambridge has both British and American pronunciation. Listen, then repeat at the same speed.` },
  { k:`daily`,   name:`Daily practice`,   icon:`⚡`, c:`rgba(0,200,220,.22)`,
    intro:`These are today’s tasks only. Do not look at the whole plan — finish 3 tasks and that is it.` },
  { k:`plan`,    name:`Plan`,          icon:`🗓️`, c:`rgba(120,150,255,.22)`,
    intro:`A 7-day plan at your level. 3 tasks a day, 30 to 40 minutes.` },
  { k:`progress`,name:`Progress`,         icon:`📊`, c:`rgba(255,255,255,.16)`,
    intro:`All your numbers in one place: the tasks you finished, your day streak, and your progress in the plan.` }
];

const LEVELS = {
  A1: { name:`A1 — مبتدئ`, desc:`You start from the basics: simple words, short sentences, and slow clear listening. Do not rush — a strong base is what gets you there.` },
  A2: { name:`A2 — ما قبل المتوسط`, desc:`You understand simple everyday situations. We will strengthen your listening and speaking and widen the words you use.` },
  B1: { name:`B1 — متوسط`, desc:`You can handle many situations. We will work on fluency, speed and the real expressions people use.` }
};


const QUIZ = [
  { q:`My name ___ Ahmed.`, o:[`is`,`are`,`am`,`be`], a:0, l:`A1` },
  { q:`She ___ a teacher.`, o:[`are`,`is`,`am`,`be`], a:1, l:`A1` },
  { q:`I have two ___.`, o:[`brother`,`brothers`,`brother's`,`brotheres`], a:1, l:`A1` },
  { q:`This is my book. ___ book is new.`, o:[`A`,`An`,`The`,`Some`], a:2, l:`A1` },
  { q:`They ___ football every Friday.`, o:[`plays`,`play`,`playing`,`played`], a:1, l:`A1` },
  { q:`He ___ to school by bus.`, o:[`go`,`goes`,`going`,`gone`], a:1, l:`A1` },
  { q:`There ___ some milk in the fridge.`, o:[`are`,`is`,`have`,`has`], a:1, l:`A1` },
  { q:`Where ___ you from?`, o:[`is`,`am`,`are`,`do`], a:2, l:`A1` },
  { q:`I like ___ TV in the evening.`, o:[`watch`,`watching`,`to watching`,`watched`], a:1, l:`A2` },
  { q:`She is ___ than her sister.`, o:[`tall`,`taller`,`tallest`,`more tall`], a:1, l:`A2` },
  { q:`Yesterday I ___ to the market.`, o:[`go`,`goes`,`went`,`gone`], a:2, l:`A2` },
  { q:`I ___ in Cairo since 2019.`, o:[`live`,`lived`,`have lived`,`am living`], a:2, l:`A2` },
  { q:`Choose the word closest in meaning to "happy":`, o:[`sad`,`glad`,`angry`,`tired`], a:1, l:`A2` },
  { q:`I'm looking forward to ___ you.`, o:[`see`,`seeing`,`saw`,`seen`], a:1, l:`A2` },
  { q:`If it ___ tomorrow, we will stay at home.`, o:[`rain`,`rains`,`will rain`,`rained`], a:1, l:`B1` },
  { q:`He asked me ___ I was tired.`, o:[`if`,`that`,`which`,`whose`], a:0, l:`B1` },
  { q:`The book ___ by a famous writer.`, o:[`write`,`wrote`,`was written`,`is writing`], a:2, l:`B1` },
  { q:`She has been working here ___ 2015.`, o:[`since`,`for`,`from`,`at`], a:0, l:`B1` },
  { q:`I need to ___ a decision.`, o:[`do`,`make`,`take`,`put`], a:1, l:`B1` },
  { q:`By the time we arrived, the film ___.`, o:[`started`,`has started`,`had started`,`was starting`], a:2, l:`B1` }
];

const EXTRA = {
  listen: [`bbc6`, `voa`],
  speak:  [`bca1s`, `yg`],
  vocab:  [`cam`, `bcv12`],
  grammar:[`bcgr`, `bcg12`],
  read:   [`bbc`, `bca1r`],
  pron:   [`yg`, `bbcp`],
  daily:  [],
  plan:   [],
  progress: []
};

const SVG = (p, extra) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"${extra||``}>${p}</svg>`;

const ICONS = {
  listen:  SVG(`<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z"/><path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>`),
  speak:   SVG(`<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 11a7 7 0 0 1-14 0"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>`),
  vocab:   SVG(`<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>`),
  grammar: SVG(`<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>`),
  read:    SVG(`<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>`),
  pron:    SVG(`<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M19 4.9a10 10 0 0 1 0 14.2"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/>`),
  daily:   SVG(`<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>`),
  plan:    SVG(`<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>`),
  progress:SVG(`<line x1="6" y1="20" x2="6" y2="15"/><line x1="12" y1="20" x2="12" y2="8"/><line x1="18" y1="20" x2="18" y2="4"/>`),
  flame:   SVG(`<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`),
  ext:     SVG(`<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>`),
  support: SVG(`<circle cx="12" cy="12" r="9"/><path d="M9.4 9.4a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.1-2.6 3.9"/><path d="M12 17.2h.01"/>`),
  send:    SVG(`<path d="M21 3 10.5 13.5"/><path d="M21 3l-6.5 18-4-7.5L3 9.5z"/>`),
  copyi:   SVG(`<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"/>`)
};

/* ===== Game: XP, tiers and badges (v3) ===== */
const XP_DAY_BONUS = 30;
const XP_PER_CORRECT = 5;

/* Game-style tiers: the colour and the icon change with every tier */
const TIERS = [
  { k:`bronze`,   ar:`Bronze`,     en:`Bronze`,   xp:0,   c1:`#E5A96F`, c2:`#A9662A`, ink:`#42220A`, ic:`star` },
  { k:`silver`,   ar:`Silver`,     en:`Silver`,   xp:80,  c1:`#E3E8EF`, c2:`#9AA3B2`, ink:`#2B3140`, ic:`shield` },
  { k:`gold`,     ar:`Gold`,      en:`Gold`,     xp:180, c1:`#FFDD73`, c2:`#DFA114`, ink:`#453100`, ic:`crown` },
  { k:`platinum`, ar:`Platinum`, en:`Platinum`, xp:290, c1:`#A6EAE4`, c2:`#3FAEA6`, ink:`#0C3D3A`, ic:`gem` },
  { k:`diamond`,  ar:`Diamond`,   en:`Diamond`,  xp:400, c1:`#B3E0FF`, c2:`#3AA5E6`, ink:`#0A3350`, ic:`diamond` },
  { k:`master`,   ar:`Master`,     en:`Master`,   xp:500, c1:`#E0C2FF`, c2:`#7A2FE6`, ink:`#2A0B52`, ic:`trophy` }
];

const BADGES = [
  { k:`first`,  n:`First step`,       ic:`spark`,  test:s=>s.done>=1 },
  { k:`five`,   n:`5 tasks`,         ic:`star`,   test:s=>s.done>=5 },
  { k:`ten`,    n:`10 tasks`,        ic:`medal`,  test:s=>s.done>=10 },
  { k:`day`,    n:`Full day`,       ic:`check`,  test:s=>s.fullDays>=1 },
  { k:`s3`,     n:`3 days in a row`, ic:`flame`,  test:s=>s.maxStreak>=3 },
  { k:`week`,   n:`Full week`,     ic:`flame`,  test:s=>s.maxStreak>=7 },
  { k:`test1`,  n:`You tested yourself`,     ic:`target`, test:s=>s.tests>=1 },
  { k:`test14`, n:`28 out of 40`,       ic:`trophy`, test:s=>s.best>=28 },
  { k:`xp100`,  n:`100 XP`,         ic:`bolt`,   test:s=>s.xp>=100 },
  { k:`xp300`,  n:`300 XP`,         ic:`bolt`,   test:s=>s.xp>=300 },
  { k:`gold`,   n:`You reached Gold`,      ic:`crown`,  test:s=>s.tier>=3 },
  { k:`all`,    n:`Plan complete`,     ic:`gem`,    test:s=>s.done>=s.total }
];

const BICONS = {
  flag:    SVG(`<path d="M5.5 3v18"/><path d="M5.5 4.5h10l-2 3.75 2 3.75h-10z"/>`),
  spark:   SVG(`<path d="M12 3.6l1.9 4.9 4.9 1.9-4.9 1.9L12 17.2l-1.9-4.9L5.2 10.4l4.9-1.9z"/><path d="M18.6 16.4l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>`),
  star:    SVG(`<path d="M12 3.2l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.4l5.9-.8z"/>`),
  medal:   SVG(`<circle cx="12" cy="15" r="5.2"/><path d="M8.5 10.2 6 3h4l2 4 2-4h4l-2.5 7.2"/>`),
  shield:  SVG(`<path d="M12 3 5 6v6c0 4.2 3 7.2 7 9 4-1.8 7-4.8 7-9V6z"/><path d="M9.2 12.2 11.4 14.4 15 10.6"/>`),
  crown:   SVG(`<path d="M3 8l3.5 9h11L21 8l-4.5 3.5L12 5 7.5 11.5z"/>`),
  gem:     SVG(`<path d="M7 4h10l3.2 5L12 20.5 3.8 9z"/><path d="M3.8 9h16.4"/><path d="M12 20.5 8.4 9 12 4l3.6 5z"/>`),
  diamond: SVG(`<path d="M12 2.8 21 12l-9 9.2L3 12z"/><path d="M12 7.4 16.6 12 12 16.6 7.4 12z"/>`),
  check:   SVG(`<circle cx="12" cy="12" r="9"/><polyline points="7.6 12.4 10.6 15.4 16.4 9"/>`),
  flame:   SVG(`<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`),
  target:  SVG(`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.4"/>`),
  trophy:  SVG(`<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5.5a2.5 2.5 0 0 0 2.5 4.5"/><path d="M16 6h2.5A2.5 2.5 0 0 1 16 10.5"/><path d="M12 13v4"/><path d="M8.5 20h7"/>`),
  bolt:    SVG(`<path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/>`)
};

/* ===== Support (v3.1) ===== */
const APP_V = `3.49`;
const APP_B = 57;
/* Latest released version — updated with every new build (local copy, no server) */
const LATEST_V = `3.49`;
const LATEST_B = 57;
const LATEST_DATE = `26 December 2026`;


const PROBLEM_TYPES = [
  `Progress is not saved`,
  `The voice is not working`,
  `XP is not counted`,
  `The app is frozen or slow`,
  `Something else`
];

const FAQ = [
  { q:`Progress is not saved`, a:`Your progress is saved on your phone the moment you tap the task circle. If you close the app, open it again and the progress has gone back: check you did not tap “Reset progress” on the progress page, then close the app from the recent apps list (swipe up from the bottom) and open it again. If it still goes back, send me a report from below and I will fix it.` },
  { q:`The voice is not working`, a:`Lessons and the shadowing videos play inside the app. If there is no sound: check the phone is not on silent, raise the media volume, and in the shadowing screen tap the video once to start it. If there is no sound: check the phone is not on silent, try opening the lesson in the browser directly, and if it is a YouTube video tap the speaker icon on the video.` },
  { q:`XP is not going up`, a:`XP is counted when you tap the task circle (✓), not when you just open the lesson. If you finish the whole day you get +30 more. The test gives 5 XP for each correct answer, but only the first time or when you beat your old score, so the test is not farmed for free.` },
  { q:`How do I move my progress to another phone`, a:`Progress is saved on this phone and also synced to your account when you are signed in, so signing in on another phone brings your numbers with you. If you update the app with the same key your progress stays as it is. If you change your phone, send me a report saying you want to move your progress and I will find a solution.` }
];

/* ===== v3.3: updates and chat ===== */
const UPD_URL = `https://raw.githubusercontent.com/ziadmahmoud969/ziad-apps/main/version.json`;
/* v3.39: support is an email from the user's own mail app — no server, no key inside the app */
