/* ═══════════════════════════════════════════════════════
   SBAC PRACTICE · MAKE AND SUPPORT INFERENCES (INFORMATIONAL) · Grade 4 FIAB · script.js · MRS. WRIGHT'S COPY
   (Mr. O's site was built for his own class: the FIAB the grade takes Mon 12/7 – Fri 12/11/2026), on his newest FIAB engine: SBAC Practice:
   Make and Support Inferences (Literary), its 11/20 rebuild — the roster sign-in, his class sheet, 📍 Right Now rows,
   spot-sync, Ava from kokoro/ with the device voice when a line has no recording, the passage screen and the passage
   beside every question, the Teacher screen, the guest links. What is different here is only what this test needs:
     Step 1  WARM UP   form W  2 takes (try 1 → take 1, try 2 → take 2, then they alternate); a 💡 reminder on every
                               question, open and read by itself; unlimited; finishing it (any score) opens the Review
     Step 2  REVIEW    form R  2 takes, the same way; no reminders; unlimited; finishing it (any score) opens Test A
     Step 3  TEST A    form A  one try, then locked       } open or shut by THE TEST WINDOW SWITCH below (TEST_A_OPEN /
     Step 4  TEST B    form B  one try, after Test A     }  TEST_B_OPEN); Teacher Access and the guest links open them
     A retake of a test needs the Teacher PIN: the SAME form again with a NEW session id; the sheet's form column says
     "Test A — Retake" / "Test B — Retake". Tests are taken at school only (school-clock.js).
   The questions: data/if2_w.js … if2_b.js, if2_skills.js, made from the approved drafts by the site's private build step
   (tools/, never published). 3 passages × their questions, the real FIAB's map: passage 1 → 1–2, 2 → 3–7, 3 → 8–10.
     type 'mc'    4 choices                                  questions 1, 2, 5, 8, 9, 10
     type 'ebsr'  Part A + Part B on one screen, the real intro line above them (the draft's: 3, 4, 6 "The following
                  question has two parts. …", 7 "This question has two parts. …"); each part its own point (his choice)
                                                             questions 3, 4, 6, 7      → 6 + 4 × 2 = 14 points
   FEEDBACK AFTER EVERY QUESTION: ✅ / ❌, the right choice marked, the Why for the choice picked, read aloud by itself — in
   every part; on the tests too (TEST_FEEDBACK = 'why', his 11/21 call).
   THE PASSAGES LOOK LIKE A REAL PUBLICATION (the real test's dressing, drafts/TARGETS.md): "from *Book Title*" with the
   book title in italics, the byline, passage 2's bold dek, its subheads, passage 3's section head and epigraph with its
   "— Surname" line, italic words inside paragraphs, a one-word italic paragraph, the ¹ mark on its word with the footnote
   under the passage, ". . ." cuts as spaced dots, and "Written for this practice test."
   The real test's look in the stems: only the cue words bold (**best**, and **detail** / **sentence** where the real
   stem bolds them).
   Each student's own order, the same on any computer: the passages rotate and every question's choices are mixed by a
   fair shuffle worked out from the student's name and the set — never Math.random, never a sort. A pick is kept as the
   choice's place in the DATA (0–3), never the letter on the student's screen.
   Game keys ifw-warmup (Warm Up) / ifr-review (Review) / ifa-test (Test A) / ifb-test (Test B), storage prefix ifwr_
   (Mr. O's site: if2_), session ids IF-…

   ★ MRS. WRIGHT'S COPY (12/7/2026 — Marcos: "Yes, build it": his grade partner's own copy of this site, made the way her
   copy of his Base Ten site was, sbac-base-ten-iab-wright). The same site as Mr. O's sbac-inferences-info-fiab-review
   (copied at 8758fb6): the same passages, questions, Whys, reminders, Answer key, Print the test, guest links, school
   clock and form label. What differs:
   - Sign in = typed first and last name (tidyName / nameProblem): no class list, no student numbers, no guest slots;
   - every save goes to Mrs. Wright's Corner (her own Google Sheet + script, wright-corner-apps-script/) under this site's
     four game keys — never to Mr. O's class sheet or dashboard;
   - the Teacher PIN is checked BY HER SHEET (action 'pin'); no PIN is in this site's files;
   - THE GATES: in order, any score (Marcos for her class 11/17: "In order, any score") — finishing a part opens the next;
   - 📊 Class Scores is the teacher's one screen (class-scores.js): every student, working now, 1st → latest try, the
     question heat map, top 3 / bottom 3, what each student picked, ✏️ Fix a name, 📐 standards, ⏱ time;
   - its own storage names (ifwr_…): Mr. O's site lives at the same web address (mroteacher.com), so the same names
     would mix the two classes' saved work on a shared Chromebook.
═══════════════════════════════════════════════════════ */

/* ── CONFIG ─────────────────────────────────────────── */
// Each part opens on its own. false = students locked out of that part; Teacher Access and the guest links still open
// it. Set true to open.
const SHARE_MODE    = !!window.SHARE_MODE;   // set by share.js — a visitor's link, never a student's
const WARM_UP_OPEN  = true;    // Step 1 · Warm Up — the reminders read themselves aloud
const REVIEW_OPEN   = true;    // Step 2 · Review — no reminders
/* ★ THE TEST WINDOW SWITCH (Mrs. Wright's copy, 12/7) — Marcos decides at push time. Built as Mr. O's Grade 4 site has it
   right now: Test A and Test B OPEN (his word 11/30 20:45), at school only (school-clock.js: Monday–Friday, 8:40 AM–3:10 PM,
   by the site's own clock), one try each, a retake needs the Teacher PIN. The district window: Mon 12/7 – Fri 12/11/2026.
   To shut the tests: set both to false (Teacher Access and the guest links still open them). */
const TEST_A_OPEN   = true;    // Step 3 · Test A — OPEN, at school only (see THE TEST WINDOW SWITCH)
const TEST_B_OPEN   = true;    // Step 4 · Test B — OPEN, at school only (see THE TEST WINDOW SWITCH)
// THE GATES (PASS_PCT; Mrs. Wright's copy: 0 = IN ORDER, ANY SCORE — Marcos for her class 11/17: "In order, any score"):
//   Warm Up, Review   as many times as they like
//   Review   opens once a Warm Up is finished (any score)
//   Test A   opens once a Review is finished (any score)
//   Test B   opens after Test A is finished (any score)
// The Teacher PIN lets one student past a gate. ANY_ORDER true = no gates at all.
const ANY_ORDER     = false;
const PASS_PCT      = 0;    // Mrs. Wright's copy (Marcos 11/17: "In order, any score"): finishing a part opens the next (Mr. O's site: 70)
/* WHAT A TEST SHOWS AFTER EACH ANSWER — Mr. O 11/21: "Answer and Why" (so 'why'). The Warm Up and the Review always show the
   whole feedback. On Test A and Test B:
     'why'   ✅ / ❌, the right answer marked and named, and the Why for the pick, read aloud — the same as the Warm Up
             and the Review (what SBAC Practice: Inferences (Literary) does)
     'mark'  ✅ / ❌ and the student's own pick marked, nothing more (no right answer, no Why)
     'none'  "Your answer is saved." — nothing marked, nothing read */
const TEST_FEEDBACK = 'why';
const FORMS = ['W', 'R', 'A', 'B'];   // Warm Up · Review · Test A · Test B
const isWarmUp = form => form === 'W';
const isReview = form => form === 'R';
const isTest   = form => form === 'A' || form === 'B';
// The 💡 reminder is a Warm Up support only: open and read by itself there; none anywhere else
const reminders = form => isWarmUp(form);
const feedbackKind = form => (isTest(form) ? TEST_FEEDBACK : 'why');
const FORM_NAMES = { W: 'Warm Up', R: 'Review', A: 'Test A', B: 'Test B' };
const testFlag = form => (form === 'A' ? TEST_A_OPEN : form === 'B' ? TEST_B_OPEN : false);
function formOpen(form) {
  return SHARE_MODE || (isWarmUp(form) ? WARM_UP_OPEN : isReview(form) ? REVIEW_OPEN : testFlag(form) && atSchoolNow());
}
const ANY_OPEN = WARM_UP_OPEN || REVIEW_OPEN || TEST_A_OPEN || TEST_B_OPEN;
/* Sheet / dashboard game key — one per part (never the Literary site's il… keys) */
function gameKey(form) {
  return { W: 'ifw-warmup', R: 'ifr-review', A: 'ifa-test', B: 'ifb-test' }[form];
}
// The site's name on every printout and the tab (his SBAC title rule, 11/14); the answer key's printed title
const SITE_TITLE = 'SBAC Practice: Make and Support Inferences (Informational)';
const KEY_TITLE  = 'SBAC Practice: Inferences (Informational) Answer Key';
const STANDARD   = 'RI.4.1';
/* The Teacher screen (see promptTeacherReview): the PIN holds in this tab; a Try-it link is ?share=…&teach=<part>.<take> */
const TEACHER_KEY      = 'ifwr_teacher';        // sessionStorage: '1' = the Teacher PIN was given in this tab (Mr. O's site: if2_)
const TEACHER_PICK_KEY = 'ifwr_teacher_pick';   // sessionStorage: the last part and take picked
const TEACH = (() => {
  const m = /^([WRAB])\.(\d+)$/.exec(new URLSearchParams(location.search).get('teach') || '');
  return SHARE_MODE && m ? { form: m[1], version: Number(m[2]) } : null;
})();
function teacherUnlocked() { try { return sessionStorage.getItem(TEACHER_KEY) === '1'; } catch (e) { return false; } }
const INSTRUCT_SECS = 15;
const PASSAGE_SECS  = 60;     // passage screen lock — a 700-word article needs longer than a math item
const READ_SECS     = 15;     // 3s longer than the math FIAB: many of these choices are whole sentences
const NEXT_SECS     = 8;
const STORAGE_KEY   = 'ifwr_session_v1';      // ifwr_ = Mrs. Wright's copy (Mr. O's site: if2_)
const SCORES_KEY    = 'ifwr_scores_v1';
const IF2_SESSION_ID_KEY = 'ifwr_session_id_v1';
const newSessionId = () => 'IF-' + Math.random().toString(36).slice(2, 9).toUpperCase();
let SESSION_ID = (() => {
  let id = localStorage.getItem(IF2_SESSION_ID_KEY);
  if (!id) { id = newSessionId(); localStorage.setItem(IF2_SESSION_ID_KEY, id); }
  return id;
})();

/* THE TAKES: IF2_W_V / IF2_R_V hold the Warm Up's and the Review's two takes (data/if2_w.js, if2_r.js); a test has one
   (IF2_A, IF2_B). takesOf(form) = the list; setOf(form, version) = one take ({ passages, items }). */
function takesOf(form) {
  const v = window['IF2_' + form + '_V'];
  return Array.isArray(v) && v.length ? v : (window['IF2_' + form] ? [window['IF2_' + form]] : []);
}
const versionCount = form => takesOf(form).length || 1;
function setOf(form, version) { const t = takesOf(form); return t[version || 0] || t[0] || { passages: [], items: [] }; }
// the drafts' name of each take (the build's): what each student's own order is worked out from, with the name
const SET_KEYS = { W: ['warmup', 'warmup-2'], R: ['review', 'review-2'], A: ['test-a'], B: ['test-b'] };
// the one-part questions whose choices are the passage's own words (set in the passage's type); every Part B is too
const QUOTED_MC = new Set([1, 5, 8, 10]);
const setKeyOf = (form, version) => (SET_KEYS[form] || [])[version || 0] || `${form}${(version || 0) + 1}`;

/* A TRY SAVED BEFORE THE QUESTIONS OR PASSAGES CHANGED STARTS OVER (Marcos 11/18: "Yes, start over"). A save keeps its own
   copy of the questions, but the passages always come from the site, so an old try would show an old question beside a
   new passage. Each take's fingerprint is taken once, as the page loads, and stamped on every save; checkResume drops a
   save with no stamp or a different one -- the same as the teacher's Discard, so the student just picks the part again. */
function formFingerprint(form, version) {
  const d = setOf(form, version);
  const s = JSON.stringify([d.passages, d.items]);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16);
}
const FORM_SIGS = Object.fromEntries(FORMS.map(f => [f, takesOf(f).map((_, v) => formFingerprint(f, v))]));
const sigOf = (form, version) => (FORM_SIGS[form] || [])[version || 0] || '';
function saveIsCurrent(raw) {
  try {
    const s = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return !!(s && FORMS.includes(s.currentForm) && sigOf(s.currentForm, s.version) && s.dataSig === sigOf(s.currentForm, s.version));
  } catch (e) { return false; }
}

/* EACH STUDENT'S OWN ORDER, THE SAME ON ANY COMPUTER (asked 11/18: "rotate the order of the passages, keep the order for
   each set of passage questions, but rotate the answer choices per question"; worked out the way G3/G5 do it): from the
   student's name and the set, never from Math.random — so a student who signs in on another computer, or picks the part
   again, sees the same order, and nothing new has to be saved. The passages start at a different one per student
   (1-2-3, 2-3-1 or 3-1-2), each passage's questions stay in the real test's order, and every question's choices are mixed
   by the engine's own Fisher–Yates shuffle (fair: every spot equally likely), fed by a seeded generator. */
const normName = name => String(name == null ? '' : name).toLowerCase().replace(/\s+/g, ' ').trim();
function hash32(s) {
  let h = 0x811c9dc5;
  for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  return h >>> 0;
}
/* A seeded generator (xorshift32): the same seed gives the same numbers in [0, 1) on every computer */
function seeded(seed) {
  let x = (seed >>> 0) || 0x9e3779b9;
  return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
}
const orderSeed = (name, form, version, what) => hash32(`${normName(name)}|${setKeyOf(form, version)}|${what}`);
/* One student's questions for one take: the passages rotated, each passage's questions in the real order, every question's
   choices mixed (each part of a two-part question on its own). The same name and take give the same bank on any computer. */
function studentBank(name, form, version) {
  const data = setOf(form, version);
  const nP = data.passages.length;
  const first = nP ? hash32(`${normName(name)}|${setKeyOf(form, version)}`) % nP : 0;
  const mix = (q, part, list) => shuffledCopy(list, seeded(orderSeed(name, form, version, `${q.id}|${part}`)));
  const bank = [];
  for (let k = 0; k < nP; k += 1) {
    const p = (first + k) % nP;
    data.items.filter(q => q.p === p).forEach(q => bank.push(q.type === 'ebsr'
      ? { ...q, partA: { ...q.partA, choices: mix(q, 'A', q.partA.choices) }, partB: { ...q.partB, choices: mix(q, 'B', q.partB.choices) } }
      : { ...q, choices: mix(q, '', q.choices) }));
  }
  return bank;
}
/* A pick as it is kept: the choice's place in the DATA's list (0–3), never the letter on the student's screen */
function dataIndexOf(form, version, id, part, text) {
  const q = setOf(form, version).items.find(x => x.id === id);
  const d = q && (part ? q['part' + part] : q);
  return d ? d.choices.indexOf(text) : -1;
}

/* ── SHEET SUBMISSION ───────────────────────────────── */
/* Mrs. Wright's Corner (wright-corner-apps-script): her own sheet. It answers the same requests Mr. O's class sheet does
   (submit, spotSave/spotGet/spotClear, recSave) plus 'pin', 'scores' and 'rename'; it keeps only its allowed games
   (this site's four keys and her Base Ten site's) and sites. */
const SHEET_URL = 'https://script.google.com/macros/s/AKfycby0XszjRmp0R2pG5C2dHi5eDpM0DhzFuBTPS5lRWAjPP90XaZHgJqe67q4YwofVjIiH9w/exec';

let tabSwitchCount = 0;

/* One saved miss: "[ID] (Skill) question (picked: answer) (right: answer)" — the standard every review uses, plus the
   right answer (Mrs. Wright's copy, as on her Base Ten site: 📊 Class Scores shows what each student picked and what was
   right, even after the site's words change). " | " separates entries, so it is swapped out of the words just in case. */
const missText = v => plainText(v).replace(/\s*\|\s*/g, ' / ').replace(/\s+/g, ' ').trim();
function missEntry(m) {
  // the pick's words (no italic marks); the same text on every student's sheet row, whatever letter it had on the screen
  const picked = m.yourAnswer == null || m.yourAnswer === '' ? '' : ` (picked: ${missText(m.yourAnswer)})`;
  const right  = m.correct == null || m.correct === '' ? '' : ` (right: ${missText(m.correct)})`;
  return `[${m.id}] (${m.skill || 'Unsorted'}) ${missText(plainCue(m.q))}${picked}${right}`;
}

/* What the sheet's "form" column says: Warm Up · Review · Test A · Test B, and "— Retake" on a test taken again with the
   Teacher PIN */
function sheetFormName() {
  return FORM_NAMES[app.currentForm] + (app.isRetake && isTest(app.currentForm) ? ' — Retake' : '');
}

function submitScorePartial() {
  const pts = bankPoints(app.currentBank);
  const pct = pts ? Math.round((app.score / pts) * 100) : 0;
  fetch(SHEET_URL, {
    method: 'POST', mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action:    'submit',
      game:      gameKey(app.currentForm),
      // the same id as the finished row, so the Apps Script overwrites this progress row instead of leaving a second one
      sessionId: SESSION_ID + '-' + (app.currentForm || 'x') + '-A' + (app.currentAttemptNum || 1),
      name:      app.studentName || 'Unknown',
      form:      sheetFormName(),
      score:     app.score,
      total:     pts,
      percent:   pct,
      status:    `In Progress (Q${app.currentIndex + 1}/${app.currentBank.length})`,
      done:           false,
      elapsed:        app.timerSeconds,
      tabSwitches:    tabSwitchCount,
      wrongQuestions: (app.missedQuestions||[]).map(missEntry).join(' | '),
      missedSkills:   skillTally(app.missedQuestions),
      startedAt:      app.startedAt || '',
      finishedAt:     app.finishedAt || '',
      // where the student is now, for the dashboard's 📍 Right Now: the question of the student's own order; it rides at
      // the end of this row's copy of the log only (never in app.events), as on Inference Practice
      events:         JSON.stringify([...(app.events || []), { e: 'on', q: app.currentIndex + 1, of: app.currentBank.length }]),
      timestamp:      new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })
    })
  }).catch(() => {});
}

function submitScoreFinal() {
  const pts = bankPoints(app.currentBank);
  const pct = pts ? Math.round((app.score / pts) * 100) : 0;
  fetch(SHEET_URL, {
    method: 'POST', mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action:    'submit',
      game:      gameKey(app.currentForm),
      sessionId: SESSION_ID + '-' + (app.currentForm || 'x') + '-A' + (app.currentAttemptNum || 1),
      name:      app.studentName || 'Unknown',
      form:      sheetFormName(),
      attempt:   app.currentAttemptNum || 1,
      score:     app.score,
      total:     pts,
      percent:   pct,
      status:    'Complete',
      done:           true,
      elapsed:        app.timerSeconds,
      tabSwitches:    tabSwitchCount,
      wrongQuestions: (app.missedQuestions||[]).map(missEntry).join(' | '),
      missedSkills:   skillTally(app.missedQuestions),
      startedAt:      app.startedAt || '',
      finishedAt:     app.finishedAt || '',
      events:         JSON.stringify(app.events || []),
      timestamp:      new Date().toLocaleString('en-US', { timeZone: 'America/New_York' })
    })
  }).catch(() => {});
}

/* ── SIGN IN: FIRST AND LAST NAME (Mrs. Wright's copy) ──
   No class list on this public site (Mr. O's site picks from his roster). A student types a first and a last name,
   like her Base Ten site. The name is tidied — one space between words, the first letter of each part capital and
   the rest small ("maya  LOPEZ" → "Maya Lopez", "o'neal" → "O'Neal") — so the same child finds the same work on any
   computer, the same passages in the same order, and Mrs. Wright's Class Scores shows one row per child. Letters only
   (any language), with - ' . inside a name; her sheet refuses anything else, so no formula can reach it. */
const NAME_PART_OK = /^[\p{L}][\p{L}\p{M}.'’-]*$/u;
const NAME_MAX = 28;   // each box (first + space + last stays under the sheet's 60)
function tidyName(raw) {
  return String(raw || '').trim().replace(/\s+/g, ' ').split(' ')
    .map(w => w.split(/([-'’])/).map(p => (p && !/^[-'’]$/.test(p) ? p.charAt(0).toLocaleUpperCase() + p.slice(1).toLocaleLowerCase() : p)).join(''))
    .join(' ');
}
// '' = fine; else what is wrong with this box
function nameProblem(name, which) {
  if (!name) return `Type your ${which} name.`;
  if (!name.split(' ').every(w => NAME_PART_OK.test(w))) return `Use letters only in your ${which} name.`;
  return '';
}

/* ── THE TEACHER PIN, CHECKED BY HER SHEET ──
   Her PIN is not in this site's files: her sheet's script answers { ok:true } or 'Wrong PIN' (after 20 wrong PINs in 10
   minutes it answers 'Locked' for 10 minutes). → 'ok' · 'wrong' · 'locked' · 'offline' (no answer in 12 s). The guest
   view (share.js) sends nothing to a sheet, so a guest — Try it as a student — is never asked for a PIN. */
const PIN_WAIT_MS = 12000;
const TEACHER_PIN_KEY = 'ifwr_tpin';   // sessionStorage: the PIN she gave in this tab, for 📊 Class Scores (✕ Exit teacher clears it)
function checkTeacherPin(pin) {
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = setTimeout(() => { if (ctl) ctl.abort(); }, PIN_WAIT_MS);
  return fetch(SHEET_URL, { method: 'POST', body: JSON.stringify({ action: 'pin', pin }), signal: ctl ? ctl.signal : undefined })
    .then(r => r.json())
    .then(d => (d && d.ok === true ? 'ok' : d && d.error === 'Locked' ? 'locked' : d && d.error === 'Wrong PIN' ? 'wrong' : 'offline'))
    .catch(() => 'offline')
    .finally(() => clearTimeout(timer));
}
const PIN_SAYS = {
  wrong:   '❌ Incorrect PIN. Try again.',
  locked:  '🔒 Too many wrong PINs. Wait 10 minutes, then try again.',
  offline: "📶 Can't reach Mrs. Wright's Corner. Check the internet, then try again."
};
function rememberTeacherPin(pin) { try { sessionStorage.setItem(TEACHER_PIN_KEY, pin); } catch (e) {} }
function givenTeacherPin() { try { return sessionStorage.getItem(TEACHER_PIN_KEY) || ''; } catch (e) { return ''; } }

/* ── STATE ──────────────────────────────────────────── */
let loggedInName    = '';
let unlockedForms   = new Set();
let retakeFor       = '';      // the test ('A' or 'B') the Teacher PIN unlocked a retake of; cleared on sign-in and Sign Out
let pinModalCallback = null;
let pinModalBusy     = false;   // her sheet is checking a PIN
let activeSpeakBtn  = null;
let reviewMode      = false;
let reviewAutoRun   = false;

/* ── TEXT HELPERS ───────────────────────────────────
   Passage text is prose, not mathematics, so where the
   Place Value FIAB ran formatMathText() this site escapes
   instead — every choice here is real text out of a
   passage and must render exactly as written. */
/* Question text as Smarter Balanced writes it (Mr. O 11/18, "go with all recommended fixes"; the proctor: cue words in
   lowercase and bold, never CAPITALS): escaped like everything else, then **best** / **detail** / **sentence** in the
   data is shown in bold (and a *word* in italics). The read-aloud takes the words off the page, so the voice says "best"
   the same either way. plainCue() is the same text for the score sheet (no stars). */
function cue(raw) { return italic(esc(raw).replace(/\*\*([^*]+)\*\*/g, '<strong class="cue">$1</strong>')); }
function plainCue(raw) { return String(raw == null ? '' : raw).replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*\s][^*]*)\*/g, '$1'); }
/* Passage text as a publication shows it (the real test's dressing): a *word* in italics (the key term, a book title, a
   one-word sound paragraph); the ¹ mark drawn on its word by CSS (.fn-at::after), so the voice never says "one" and the
   word keeps the punctuation stuck to it, as the read-aloud splits it; a ". . ." cut as spaced dots that never break
   apart. Choices, Whys and the answer key use it too, so a quoted choice looks like the passage. */
const FN_MARKS = { '¹': 1, '²': 2, '³': 3, '⁴': 4 };
function italic(html) { return html.replace(/(^|[^*\w])\*([^*\s](?:[^*]*?[^*\s])?)\*(?![*\w])/g, '$1<em>$2</em>'); }
function rich(raw) {
  return italic(esc(raw))
    .replace(/([^\s<>]+?)((?:<\/em>)?)([¹²³⁴])([^\s<]*)/g, (all, word, close, mark, after) => (close
      ? `<span class="fn-at" data-fn="${FN_MARKS[mark]}">${word}</span>${close}${after}`
      : `<span class="fn-at" data-fn="${FN_MARKS[mark]}">${word}${after}</span>`))
    .replace(/\.( |&nbsp;)\.( |&nbsp;)\./g, '.&nbsp;.&nbsp;.');
}
/* The words alone (a title in a menu, the answer key's heading): no italic marks, no footnote marks */
function plainText(raw) { return String(raw == null ? '' : raw).replace(/\*/g, '').replace(/[¹²³⁴]/g, ''); }
function choiceHTML(raw) { return rich(raw); }

function esc(raw) {
  if (raw == null) return '';
  return String(raw)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/* What the voice should say. Quotation marks and dashes
   make some voices stumble or read punctuation aloud, so
   they become pauses instead; a ". . ." cut is a pause too. */
function spoken(raw) {
  return String(raw == null ? '' : raw)
    .replace(/[“”‘’"*]/g, '')
    .replace(/…/g, ', ')
    .replace(/(\s*\.){3,4}(?=\s|$)/g, ', ')
    .replace(/\s*[—–]\s*/g, ', ')
    // "Part A — Being confident…": the dash is not a word, so it never reaches here, and Ava said "Part A Being" as
    // "part a being" (11/16, Whisper twice); a comma keeps the letter a letter
    .replace(/\b(Part [AB]) (?!asks\b|and\b|is\b|answer\b)(?=[A-Za-z])/g, '$1, ')   // not "Part A asks…" / "Part A and Part B" / the Whys' "Part B is your Detail" · "your Part A answer"
    .replace(/ {2,}/g, ', ')
    .replace(/\s*,(\s*,)+/g, ',')   // pauses that meet are one pause
    .replace(/\s+/g, ' ')
    .trim();
}

/* "12 of 16" — a score the way the start screen says it */
function score70(score, total) { return `${score} of ${total}`; }

/* ── LETTER GRADE ───────────────────────────────────── */
function letterGrade(pct) {
  if (pct >= 97) return 'A+';
  if (pct >= 93) return 'A';
  if (pct >= 90) return 'A-';
  if (pct >= 87) return 'B+';
  if (pct >= 83) return 'B';
  if (pct >= 80) return 'B-';
  if (pct >= 77) return 'C+';
  if (pct >= 73) return 'C';
  if (pct >= 70) return 'C-';
  if (pct >= 67) return 'D+';
  if (pct >= 63) return 'D';
  if (pct >= 60) return 'D-';
  return 'F';
}

/* ── HELPERS ────────────────────────────────────────── */
/* Fisher–Yates: every order equally likely. rnd = the numbers to shuffle with (a student's own seeded generator; left
   out, Math.random). Never [].sort(() => Math.random() - 0.5): its lean changes with the browser (11/20, Chrome 157:
   the first of 4 choices landed in spots 1–4 33% / 33% / 22% / 13% of the time). */
function shuffle(arr, rnd = Math.random) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}
// A shuffled copy (the fair-shuffle fix, live Literary site 734e919): the list given is never changed
function shuffledCopy(arr, rnd = Math.random) {
  const out = [...arr];
  shuffle(out, rnd);
  return out;
}

function getFirstName(name) {
  if (!name) return 'Student';
  if (name.includes(' - ')) return name.split(' - ').pop().trim();
  const parts = name.split(',');
  return parts.length > 1 ? parts[1].trim().split(' ')[0] : name.split(' ')[0];
}

let hlTimer = null;
const liveUtterances = new Set();   // speech in progress, held so its events still arrive
function stopActiveSpeech() {
  clearTimeout(hlTimer);
  window.speechSynthesis.cancel();
  document.querySelectorAll('.wrd.hl').forEach(e => e.classList.remove('hl'));
  if (activeSpeakBtn) { activeSpeakBtn.textContent = '🔊'; activeSpeakBtn = null; }
}

/* ── HIGHLIGHT FALLBACK ─────────────────────────────
   Some voices (and some browsers) never fire word-boundary
   events, so the highlight would never move. If no boundary
   arrives shortly after speaking starts, step through the
   words on a timer paced by word length and speech rate. */
function addHighlightFallback(u, spans) {
  let fired = false, i = 0, ended = false;
  const prevB = u.onboundary, prevE = u.onend;
  u.onboundary = e => { if (e.name === 'word' && !fired) { fired = true; clearTimeout(hlTimer); } if (prevB) prevB(e); };
  // The end of the speech always stops the highlight, however the voice reports it:
  // a normal end, an error or cancel, or (some Chromebook voices) no event at all,
  // which the watch below catches by seeing the voice go quiet AFTER it started.
  // A voice that never starts is left alone: the page's own no-sound wait handles that.
  const finish = e => {
    if (ended) return;
    ended = true;
    clearInterval(watch);
    clearTimeout(hlTimer);
    spans.forEach(s => s.classList.remove('hl'));
    liveUtterances.delete(u);
    if (prevE) prevE(e || {});
  };
  u.onend = finish;
  u.onerror = finish;
  // Chrome can drop an utterance's events if nothing else holds on to it.
  liveUtterances.add(u);
  let started = false, quietTicks = 0;
  const prevS = u.onstart;
  u.onstart = e => { started = true; if (prevS) prevS(e); };
  const watch = setInterval(() => {
    const voice = window.speechSynthesis;
    if (voice.speaking) { started = true; quietTicks = 0; return; }
    quietTicks = started && !voice.pending ? quietTicks + 1 : 0;
    if (quietTicks >= 2) finish();
  }, 400);
  const step = () => {
    if (fired || ended) return;
    spans.forEach(s => s.classList.remove('hl'));
    if (i >= spans.length) return;
    const w = spans[i++];
    w.classList.add('hl');
    const len = (w.textContent || '').replace(/[^A-Za-z0-9]/g, '').length;
    hlTimer = setTimeout(step, Math.max(280, len * 70 + 120) / (u.rate || 1));
  };
  clearTimeout(hlTimer);
  hlTimer = setTimeout(step, 500);
}

/* One shared speak routine for anything that has words in
   it — paragraph, question, choice, excerpt, feedback. */
function speakSpans(btn, el, rate) {
  if (activeSpeakBtn === btn) { stopActiveSpeech(); return; }
  stopActiveSpeech();
  if (!el) return;
  if (!el.querySelector('.wrd')) el.innerHTML = wrapWords(el.innerHTML);
  const spans = Array.from(el.querySelectorAll('.wrd')).filter(s => /[A-Za-z0-9]/.test(s.textContent));
  if (!spans.length) return;

  activeSpeakBtn = btn;
  btn.textContent = '⏹';

  const u = new SpeechSynthesisUtterance(sayWords(spans));
  english(u); u.rate = rate || READ_RATE;
  u.onboundary = e => {
    if (e.name !== 'word') return;
    spans.forEach(s => s.classList.remove('hl'));
    lightAt(spans, u.text, e.charIndex);
  };
  u.onend = () => {
    spans.forEach(s => s.classList.remove('hl'));
    if (activeSpeakBtn === btn) { btn.textContent = '🔊'; activeSpeakBtn = null; }
  };
  addHighlightFallback(u, spans);
  window.speechSynthesis.speak(u);
}

/* ── ITEM-TYPE HELPERS ──────────────────────────────
   Points available in a bank. An EBSR is worth one point
   PER PART, so Part A (the inference) and Part B (the
   evidence) are scored and reported separately — that is
   what makes the wrong-answer report usable for
   reteaching, because the two halves fail for different
   reasons. Same rule the Place Value FIAB uses for grid
   rows. */
function bankPoints(bank) {
  return (bank || []).reduce((t, q) => t + (q.type === 'ebsr' ? 2 : 1), 0);
}

/* Group missed elements by skill, most-missed first.
   Returns [{ skill, count }] — the reteaching list. */
function skillBreakdown(missed) {
  const counts = {};
  (missed || []).forEach(m => {
    const k = m.skill || 'Unsorted';
    counts[k] = (counts[k] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill));
}

/* Flat "Theme x3, Supporting detail x1" for the Google
   Sheet, so the column is readable even without the
   dashboard. */
function skillTally(missed) {
  return skillBreakdown(missed).map(s => `${s.skill} x${s.count}`).join(', ');
}

/* Skill tag for a scored element. EBSRs carry one skill
   per part: index 0 = Part A, index 1 = Part B. */
function skillFor(q, partIdx) {
  const s = (window.IF2_SKILLS || {})[q.id];
  if (Array.isArray(s)) return s[partIdx] || s[0] || 'Unsorted';
  return s || 'Unsorted';
}

/* Every control a student can answer with — used by the
   read lock and by confirm to freeze the item. */
function answerControls() {
  return document.querySelectorAll('.answer-btn');
}

function lockControl(el, locked) {
  el.disabled = locked;
  el.classList.toggle('locked-choice', locked);
}

/* ── ATTEMPT TRACKING ───────────────────────────────── */
function getFormAttempts(name) {
  const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
  const counts = { W: 0, R: 0, A: 0, B: 0 };
  scores.filter(s => s.name === name && s.done).forEach(s => {
    if (counts[s.form] !== undefined) counts[s.form]++;
  });
  return counts;
}

/* Each test is one try. Once Test A (or B) is finished its button reads "Finished"; a retake needs the Teacher PIN
   every time. The Warm Up and the Review have no limit. */
function testDone(name, form) {
  return isTest(form) && (getFormAttempts(name)[form] || 0) > 0;
}

/* ── THE GATES (see PASS_PCT) ── */
/* This student's best finished try at a part, or null */
function bestScore(name, form) {
  const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
  return scores.filter(s => s.name === name && s.form === form && s.done && s.total > 0)
    .reduce((best, s) => (!best || s.score / s.total > best.score / best.total ? s : best), null);
}
function passed(name, form) {
  const best = bestScore(name, form);
  return !!best && best.score / best.total * 100 >= PASS_PCT;
}
/* The points a part is worth (a two-part question = 2) and how many it takes: 70% of 16 = 11.2 → 12, rounded up */
const pointsOf = form => bankPoints(setOf(form, 0).items);
function needFor(form) {
  return Math.ceil(PASS_PCT / 100 * pointsOf(form));
}
/* Why the Review is not open for this student yet ('' = it is open). A student who already passed the Review keeps it. */
function reviewWait(name) {
  if (ANY_ORDER || SHARE_MODE || passed(name, 'R')) return '';
  const a = getFormAttempts(name);
  if (!a.W) return 'Finish the Warm Up first';
  if (!passed(name, 'W')) return `Get ${needFor('W')} of ${pointsOf('W')} on the Warm Up first`;
  return '';
}
/* Why Test A is not open for this student yet ('' = it is open): 70% on the Review (best try counts) */
function testAWait(name) {
  if (ANY_ORDER || SHARE_MODE) return '';
  const a = getFormAttempts(name);
  if (a.R === 0) return 'Finish the Review first';
  if (!passed(name, 'R')) return `Get ${needFor('R')} of ${pointsOf('R')} on the Review first`;
  return '';
}
/* Why Test B is not open for this student yet ('' = it is open): Test A finished, any score */
function testBWait(name) {
  if (ANY_ORDER || SHARE_MODE) return '';
  return getFormAttempts(name).A === 0 ? 'Finish Test A first' : '';
}
function waitFor(form, name) {
  return form === 'R' ? reviewWait(name) : form === 'A' ? testAWait(name) : form === 'B' ? testBWait(name) : '';
}

/* A part that is not open shows a gray "Not open yet" (or "At school only") button. waiting = open but not earned yet:
   looks locked, still tappable so it can say why (the Teacher PIN lets the student past). done = a finished test:
   looks locked, still tappable so the teacher can give a retake. */
function setFormButton(form, label, sub, waiting, done) {
  const btn = document.getElementById('btn-form-' + form);
  if (!btn) return;
  const open = formOpen(form);
  btn.disabled = !open;
  btn.classList.toggle('locked', !open || !!waiting || !!done);
  const bare = label.replace(/^\S+\s/, '');
  btn.innerHTML = !open
    ? `🔒 ${esc(bare)}<span class="form-btn-sub">${schoolOnly(form) ? 'At school only' : 'Not open yet'}</span>`
    : waiting ? `🔒 ${esc(bare)}<span class="form-btn-sub">${esc(waiting)}</span>`
      : done ? `🔒 ${esc(bare)}<span class="form-btn-sub">${esc(done)}</span>`
        : `${esc(label)}<span class="form-btn-sub">${esc(sub)}</span>`;
}

/* The numbers the start screen and the directions say come from the data: <span data-points="W"></span> ·
   <span data-need="R"></span> */
function fillCounts() {
  document.querySelectorAll('[data-points]').forEach(el => { el.textContent = String(pointsOf(el.dataset.points)); });
  document.querySelectorAll('[data-need]').forEach(el => { el.textContent = String(needFor(el.dataset.need)); });
}

function applyFormLocks(name) {
  // Warm Up: no limit. After a try the button shows the best score and what opens the Review.
  const bestW = bestScore(name, 'W');
  setFormButton('W', '🔥 Warm Up',
    !bestW ? '3 passages · 10 questions · 💡 reminders read to you'
    : passed(name, 'W') ? `✅ Best: ${bestW.score} of ${bestW.total} · do it again any time`
    : `🔁 Best: ${bestW.score} of ${bestW.total} · get ${needFor('W')} to open the Review`, '');
  // Review: waits for 70% on the Warm Up; no limit. After a try the button shows the best score and what opens Test A.
  const bestR = bestScore(name, 'R');
  setFormButton('R', '📘 Review',
    !bestR ? '3 passages · 10 questions'
    : passed(name, 'R') ? `✅ Best: ${bestR.score} of ${bestR.total} · review again any time`
    : `🔁 Best: ${bestR.score} of ${bestR.total} · get ${needFor('R')} to open Test A`,
    reviewWait(name));
  // The tests: one try each; a finished one shows its best score and waits for the Teacher PIN (then reads "Retake")
  ['A', 'B'].forEach(form => {
    const done = testDone(name, form);
    const best = bestScore(name, form);   // the tests too (Marcos 12/2)
    const again = done && retakeFor === form;
    setFormButton(form, again ? `🔁 Retake ${FORM_NAMES[form]}` : `📝 ${FORM_NAMES[form]}`,
      again ? 'Unlocked by your teacher · 3 passages · 10 questions · one try' : '3 passages · 10 questions · one try',
      done ? '' : waitFor(form, name),
      !done || again ? ''
      : best ? `✅ Best: ${best.score} of ${best.total} · a retake needs your teacher`
      : '✅ Finished · a retake needs your teacher');
  });
}

/* ── SPEAK DIRECTIONS ───────────────────────────────── */
function speakDir(btn) {
  const p = btn.closest('.dir-section').querySelector('.dir-text');
  speakSpans(btn, p, READ_RATE);
}

/* ── SPEAK A PASSAGE PARAGRAPH (and the dek, the epigraph: each has its own 🔊) ── */
function speakParagraph(btn) {
  const host = btn.closest('.story-para, .story-dek, .story-epigraph');
  if (!host) return;
  speakSpans(btn, host.querySelector('.para-text'), READ_RATE);
}

/* ── READ-ALOUD INTRO SPEAKS ITSELF ─────────────────
   Marcos 10/6: the "Read Aloud is Available!" screen announces itself
   the moment it opens — no reading, no button. The click on "Let's Get
   Started!" is the user gesture the browser needs. The icons are said
   as words, and each word lights up as it is read. Leaving the screen
   (app.show) cancels the speech. */
const INTRO_SAY = { '🔊': 'the speaker button', '⏹': 'the stop button', '—': ',' };
const READ_RATE = 0.82;    // every read-aloud a student taps (Marcos 10/26: "I like the 0.82. It's clear and easy to listen to.")
/* THE SAME VOICE AS QPS (Marcos 10/28, on Parts of Speech HQ: "why can't this site talk like QPS" · "the reading
   speed also sounds different on QPS"; after the fix: "i like the sound and pacing of the read aloud"): every reading
   asks for English and uses the device's own default English voice, picked the way the QPS Literacy Hub picks it
   (qps-literacy-hub/readaloud.js). Asking only for "en-US" let the browser choose a different voice, which sounds
   different at the same 0.82. A device that lists no voices yet still gets English. */
let _enVoice = null;
function englishVoice() {
  if (_enVoice) return _enVoice;
  const all = (window.speechSynthesis && speechSynthesis.getVoices && speechSynthesis.getVoices()) || [];
  const isEn = v => /^en([-_]|$)/i.test((v && v.lang) || ''), us = v => /^en[-_]US$/i.test(v.lang || '');
  _enVoice = all.find(v => v.default && isEn(v)) || all.find(v => us(v) && v.localService) || all.find(us) || all.find(isEn) || null;
  return _enVoice;                         // null until the device lists its voices (Chrome lists them late): asked again next time
}
function english(u) {
  u.lang = 'en-US';
  const v = englishVoice();
  if (v) { try { u.voice = v; } catch (e) { /* a voice the browser won't take: en-US still asks for English */ } }
  return u;
}
const INTRO_RATE = 0.82;   // Marcos 10/6: 0.92 ran ahead of the highlight
let introToken = 0, introTimer = null;
let introMsPerChar = null, introMsPerWord = null;   // learned from this device's voice
function speakReadAloudIntro() {
  stopActiveSpeech();
  clearTimeout(introTimer);
  const screen = document.getElementById('readaloud-screen');
  const els = Array.from(screen.querySelectorAll('.ra-read'));
  els.forEach(el => { if (!el.querySelector('.wrd')) el.innerHTML = wrapWords(el.innerHTML); });
  // One piece per SENTENCE (Marcos 10/6: the end of a long sentence lost its
  // highlight). Each piece = the words to say + the on-screen word each one lights.
  const pieces = [];
  els.forEach(el => {
    let words = [], wordSpan = [];
    const flush = () => { if (words.length) pieces.push({ words, wordSpan }); words = []; wordSpan = []; };
    el.querySelectorAll('.wrd').forEach(sp => {
      const t = sp.textContent.replace(/\uFE0F/g, '').trim();
      const key = t.replace(/[.!?,]+$/, ''), punct = t.slice(key.length);   // "🔊." → icon + "."
      let say = INTRO_SAY[key] != null ? INTRO_SAY[key] + punct : (/[A-Za-z0-9]/.test(t) ? t : '');
      if (!say) return;
      if (say === ',') { if (words.length) words[words.length - 1] += ','; return; }
      if (/^the /.test(say) && /^(every|each)$/i.test(words[words.length - 1] || '')) say = say.slice(4);
      // past-tense "read" ("is read aloud") must sound like "red", not "reed" (Marcos 10/6)
      if (/^read[.!?,]?$/i.test(say) && /^(is|was|are|were|be|been|being)$/i.test(words[words.length - 1] || '')) say = say.replace(/^read/i, 'red');
      say.split(' ').forEach(w => { words.push(w); wordSpan.push(sp); });
      if (/[.!?]$/.test(say)) flush();
    });
    if (words.length && !/[.!?,]$/.test(words[words.length - 1])) words[words.length - 1] += '.';
    flush();
  });
  const factor = (typeof READ_SPEEDS !== 'undefined' && typeof readSpeed !== 'undefined' && READ_SPEEDS[readSpeed]) ? READ_SPEEDS[readSpeed].factor : 1;
  const rate = INTRO_RATE * factor;
  const token = ++introToken;
  const live = () => token === introToken && !screen.classList.contains('hidden');
  const sayPiece = k => {
    if (!live() || k >= pieces.length) return;
    const p = pieces[k];
    const text = p.words.join(' ');
    const starts = []; let pos = 0;
    p.words.forEach(w => { starts.push(pos); pos += w.length + 1; });
    const lit = new Set(p.wordSpan);
    let idx = -1, lastHeard = 0, startedAt = 0, viaVoice = false;
    const mark = j => {
      j = Math.max(0, Math.min(j, p.words.length - 1));
      if (j === idx) return;
      idx = j;
      lit.forEach(sp => sp.classList.remove('hl'));
      p.wordSpan[j].classList.add('hl');
    };
    // Watchdog: when the voice goes quiet about word positions (some voices
    // never report them, Chrome sometimes stops partway), step on at a
    // speaking pace — never past the last word, which stays lit until the end.
    // Pace comes from how long this voice really took on the sentences before
    // (first sentence: a guess), so the highlight keeps up on any voice.
    // (a hair quick on purpose: the last word stays lit until the voice ends, so early is safe, late is not)
    const wordMs = w => introMsPerChar ? 0.92 * (w.length + 1) * introMsPerChar : (120 + w.replace(/[^A-Za-z0-9]/g, '').length * 55) / rate;
    const tick = () => {
      if (!live()) return;
      // while the voice is reporting words it leads; step in only once it has gone quiet
      const base = wordMs(p.words[idx] || ''), quiet = Date.now() - lastHeard;
      const avg = Math.max(base, introMsPerWord || 0);   // a normal pause between reported words is never "quiet"
      if (idx >= 0 && viaVoice && quiet > avg * 1.8) {
        const n = Math.max(1, Math.floor(quiet / avg));   // catch up the words said while it was quiet
        viaVoice = false; mark(idx + n); lastHeard += n * avg;
      } else if (idx >= 0 && !viaVoice && quiet > base) {
        mark(idx + 1); lastHeard = Math.min(Date.now(), lastHeard + base);   // keep exact time between steps
      }
      introTimer = setTimeout(tick, 60);
    };
    const u = new SpeechSynthesisUtterance(text);
    english(u); u.rate = rate;
    u.onstart = () => { startedAt = lastHeard = Date.now(); mark(0); clearTimeout(introTimer); tick(); };
    u.onboundary = e => {
      if (e.name !== 'word') return;
      let j = 0;
      while (j + 1 < starts.length && starts[j + 1] <= e.charIndex) j++;
      mark(j); lastHeard = Date.now(); viaVoice = true;
    };
    u.onend = () => {
      clearTimeout(introTimer);
      const took = Date.now() - startedAt;
      if (startedAt && live() && took > 300) {   // learn the voice's real speed (skip cancelled/odd pieces)
        const perChar = took / (text.length + 1);
        introMsPerChar = introMsPerChar ? (introMsPerChar + perChar) / 2 : perChar;
        const perWord = took / p.words.length;
        introMsPerWord = introMsPerWord ? (introMsPerWord + perWord) / 2 : perWord;
      }
      lit.forEach(sp => sp.classList.remove('hl'));
      if (live()) introTimer = setTimeout(() => sayPiece(k + 1), 250);
    };
    window.speechSynthesis.speak(u);
  };
  sayPiece(0);
}

/* Light the word the voice is on. The voice says where it is in the text (charIndex); it does NOT signal every
   word — Samantha in Chrome gave no signal for "example:" after "For" (measured in Marcos's Chrome 10/28) — so
   moving one word per signal fell further behind with each skipped word ("the highlighting can't keep up").
   A text made by sayWords has its own list of where each word starts; any other spoken text has one token per
   span, joined by single spaces. Gives back the lit span. */
function lightAt(spans, text, charIndex) {
  const said = SAID_AT.get(spans);
  let j = 0, start = 0;
  if (said && said.text === text) said.starts.forEach((st, k) => { if (st <= charIndex) j = k; });
  else String(text).split(' ').forEach((tok, k) => { if (start <= charIndex) j = k; start += tok.length + 1; });
  spans.forEach(sp => sp && sp.classList.remove('hl'));
  if (spans[j]) spans[j].classList.add('hl');
  return spans[j];
}
/* What the voice is told for these spans. The words change on the way to the voice (quote marks are dropped,
   an en dash is said as a pause: "1–2" is said "1, 2"), so lightAt cannot count tokens in it: each word starts
   where the rest of the text, said from that word on, starts. That list is kept for lightAt. raw = the text as
   written; words = each span's word, as raw has it. */
const SAID_AT = new WeakMap();
function sayWords(spans, raw = spans.map(sp => sp.textContent).join(' '), words = spans.map(sp => sp.textContent)) {
  const text = spoken(raw);
  let from = 0;
  const starts = words.map(w => {
    const at = raw.indexOf(w, from);
    if (at < 0) return NaN;   // not in raw as written: never lit, the rest still line up
    from = at + w.length;
    return text.length - spoken(' ' + raw.slice(at)).length;
  });
  SAID_AT.set(spans, { text, starts });
  return text;
}
function wrapWords(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  let idx = 0;
  function walk(node) {
    if (node.nodeType === 3) {
      const text = node.textContent.replace(/—/g, ' — ').replace(/  +/g, ' ');
      const words = text.split(/(\s+)/);
      const frag = document.createDocumentFragment();
      words.forEach(part => {
        if (/\S/.test(part)) {
          const sp = document.createElement('span');
          sp.className = 'wrd'; sp.dataset.wi = idx++; sp.textContent = part;
          frag.appendChild(sp);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      node.parentNode.replaceChild(frag, node);
    } else {
      [...node.childNodes].forEach(walk);
    }
  }
  walk(tmp);
  return tmp.innerHTML;
}

/* ── PASSAGE MARKUP ─────────────────────────────────
   Shared by the full-screen passage and the side panel, so a paragraph is numbered the same in both places — a student
   who notes "paragraph 4" on the passage screen finds paragraph 4 in the panel.
   THE REAL TEST'S DRESSING (drafts/TARGETS.md), in the draft's own order (passage.layout):
     by    the byline                       dek   passage 2's bold line under the title (its own 🔊)
     head  a subhead / passage 3's section head
     epi   passage 3's epigraph in quotation marks, its "— Surname" line under it (its own 🔊)
     p     a numbered paragraph (italic words, a one-word italic paragraph, the ¹ mark, ". . ." cuts — rich())
     cut   a line that is only ". . ."
   then the footnotes under the passage, then "Written for this practice test." The byline and the dek right under the
   title sit with it on the passage screen's title card. */
function leadOf(passage) {
  const lay = passage.layout || [];
  let k = 0;
  while (k < lay.length && (lay[k].k === 'by' || lay[k].k === 'dek')) k += 1;
  return k;
}
function layoutHTML(passage, items) {
  return items.map(x => {
    if (x.k === 'by')   return `<p class="story-byline">${rich(x.t)}</p>`;
    if (x.k === 'dek')  return `<p class="story-dek"><button class="speak-btn para-speak-btn" onclick="speakParagraph(this)" title="Read this line aloud">🔊</button><strong class="para-text">${rich(x.t)}</strong></p>`;
    if (x.k === 'head') return `<h3 class="story-subhead">${rich(x.t)}</h3>`;
    if (x.k === 'cut')  return `<p class="story-cut" aria-label="Some words were left out here">.&nbsp;.&nbsp;.</p>`;
    if (x.k === 'epi')  return `<blockquote class="story-epigraph"><button class="speak-btn para-speak-btn" onclick="speakParagraph(this)" title="Read the quotation aloud">🔊</button>` +
      `<span class="para-text"><span class="epi-words">${rich(x.t)}</span>${x.by ? `<span class="epi-by">${rich(x.by)}</span>` : ''}</span></blockquote>`;
    if (x.k === 'p') {
      const i = x.i;
      return `<p class="story-para">
       <button class="speak-btn para-speak-btn" onclick="speakParagraph(this)" title="Read paragraph ${i + 1} aloud">🔊</button>
       <span class="para-num" aria-label="Paragraph ${i + 1}">${i + 1}</span>
       <span class="para-text">${rich(passage.paragraphs[i])}</span>
     </p>`;
    }
    return '';
  }).join('');
}
/* the title card: the title ("from *Book*": the book title in italics), the byline and the dek right under it */
function passageHeadHTML(passage) {
  return `<h2 class="passage-title">${rich(passage.title)}</h2>${layoutHTML(passage, (passage.layout || []).slice(0, leadOf(passage)))}`;
}
function passageBodyHTML(passage) {
  return layoutHTML(passage, (passage.layout || []).slice(leadOf(passage)));
}
/* "Written for this practice test." under every passage: the honest credit line (the proctor, 11/20) */
function storyCreditHTML(passage) {
  return passage.credit ? `<p class="story-credit"><em>${esc(passage.credit)}</em></p>` : '';
}
/* the footnotes under the passage: the same number as the mark on the word, the word, what it means */
function storyFootnotesHTML(passage) {
  if (!passage.footnotes || !passage.footnotes.length) return '';
  return `<div class="story-footnotes">
      ${passage.footnotes.map(f =>
        `<div class="footnote"><span class="fn-num">${f.n}</span><span class="fn-word">${rich(f.word)}</span>: <span class="fn-meaning">${rich(f.meaning)}</span></div>`
      ).join('')}
    </div>`;
}

/* Side panel that rides along beside every question: the whole passage, dressed the same */
function renderStoryPanel(passage) {
  const panel = document.getElementById('quiz-story-panel');
  if (!passage) { panel.innerHTML = ''; document.body.classList.remove('story-active'); return; }
  panel.innerHTML = `
    <div class="story-panel-header">
      <span>📖 ${rich(passage.title)}</span>
    </div>
    <div class="story-scroll">
      ${layoutHTML(passage, passage.layout || [])}
      ${storyFootnotesHTML(passage)}
      ${storyCreditHTML(passage)}
    </div>`;
  document.body.classList.add('story-active');
}

/* ══════════════════════════════════════════════════════
   APP OBJECT
══════════════════════════════════════════════════════ */
/* ── SESSION EVENT LOG ───────────────────────────────
   start · leave · return · resume · close · finish, each with the
   on-task clock. elapsed is time ON TASK: the timer pauses while the
   page is hidden and counts ticks, so a slept device cannot inflate it. */
/* 📍 RIGHT NOW (Marcos 11/18: "Labels + live updates"; asked earlier: "teacher should know kid is on question 5 of 17, with
   3 correct and 2 wrong"): each scored part is logged as answered, right or missed, under the number its miss uses
   (A02.A, A02.B, B06 …). The dashboard's 📍 Right Now draws one box from each; the written answer is scored by hand
   and gets none. */
function logAnswers(q, newMisses, picks) {
  const missed = new Set(newMisses.map(m => m.id));
  const ids = q.type === 'ebsr' ? [`${q.id}.A`, `${q.id}.B`] : [q.id];
  // pick = the choice's place in the DATA (0–3), never the letter on this student's screen (each student's order differs)
  ids.forEach(id => logEvent('answer', { id, ok: !missed.has(id), pick: picks[id] }));
}

function logEvent(kind, extra) {
  if (!app.events) app.events = [];
  app.events.push(Object.assign({
    at: new Date().toISOString(),
    e:  kind,
    q:  (app.currentIndex || 0) + 1,
    on: app.timerSeconds || 0
  }, extra || {}));
  if (app.events.length > 200) app.events.splice(0, app.events.length - 200);
}

/* ── PINNED FORM LABEL (form-label.js) ──────────────────
   A big colored label pinned to the top of the test screens naming
   the form or part this student is on, so Mr. O can read it from
   across the room (Marcos 10/20). show() calls syncFormLabel(). */
const PART_LABEL = { W: ['🔥', 'Step 1 · Warm Up', 'orange'], R: ['📘', 'Step 2 · Review', 'blue'], A: ['📝', 'Step 3 · Test A', 'purple'], B: ['📝', 'Step 4 · Test B', 'green'] };
const retakeTag = form => (app.isRetake && isTest(form) ? ' — Retake' : '');
function partLabel(form) { const p = PART_LABEL[form]; return p ? `${p[0]} ${p[1]}${retakeTag(form)}` : ''; }
function syncFormLabel(screenId) {
  if (!window.FormLabel) return;
  const f = app.currentForm;
  if (!f || !PART_LABEL[f] || !['passage-screen', 'quiz-screen', 'end-screen'].includes(screenId)) return FormLabel.hide();
  FormLabel.show(partLabel(f), PART_LABEL[f][2]);
}

const app = {

  /* ── state ── */
  studentName:       '',
  currentForm:       '',
  currentBank:       [],
  currentPassages:   [],
  currentIndex:      0,
  shownPassage:      -1,   // which passage screen the student has already read
  score:             0,
  streak:            0,
  missedQuestions:   [],
  currentAttemptNum: 1,
  version:           0,       // the take (0 = take 1) of the Warm Up / Review being answered
  isRetake:          false,   // a test taken again with the Teacher PIN
  selectedAnswer:    null,
  ebsrSelections:    null,
  questionLocked:    false,
  timerSeconds:      0,
  timerInterval:     null,
  timerOn:           false,
  instructInterval:  null,
  passageInterval:   null,
  readInterval:      null,
  nextInterval:      null,

  /* ── screens ── */
  show(id) {
    ['start-screen','readaloud-screen','directions-screen','passage-screen','quiz-screen','end-screen','scoreboard-screen','class-screen','key-screen','test-screen']
      .forEach(s => document.getElementById(s).classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
    document.body.classList.toggle('cs-page', id === 'class-screen');   // 📊 its own screen: no site title above it
    syncFormLabel(id);
    window.scrollTo(0, 0);   // every new screen starts at the top
    if (id !== 'quiz-screen') document.body.classList.remove('story-active');
    window.speechSynthesis.cancel();
  },

  /* ── INIT ── */
  init() {
    this.show('start-screen');
    document.getElementById('welcome-panel').classList.remove('hidden');
    document.getElementById('student-login-panel').classList.add('hidden');
  },

  /* ── READ ALOUD INTRO ── */
  showReadAloudIntro() {
    if (!ANY_OPEN && !SHARE_MODE) return;
    document.getElementById('welcome-panel').classList.add('hidden');
    this.show('readaloud-screen');
    introTimer = setTimeout(speakReadAloudIntro, 150);   // announces itself (show() just cancelled any speech; leaving first cancels this)
    const btn   = document.getElementById('readaloud-btn');
    const fill  = document.getElementById('readaloud-fill');
    const count = document.getElementById('readaloud-count');
    btn.disabled = true; btn.style.opacity = '0.45'; btn.style.cursor = 'not-allowed';
    count.textContent = 6;
    fill.style.transition = 'none';
    fill.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.transition = 'width 6s linear';
      fill.style.width = '0%';
    }));
    let remaining = 6;
    const iv = setInterval(() => {
      remaining--;
      count.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(iv);
        btn.disabled = false; btn.style.opacity = '1';
        btn.style.cursor = 'pointer'; btn.textContent = "✅ Got It — Show Me the Directions!";
      }
    }, 1000);
  },

  /* ── DIRECTIONS ── */
  showDirections() {
    this.show('directions-screen');
    this.startInstructionsTimer();
  },

  showLogin() {
    if (this.instructInterval) { clearInterval(this.instructInterval); this.instructInterval = null; }
    window.speechSynthesis.cancel();
    document.querySelectorAll('.dir-text .wrd.hl').forEach(e => e.classList.remove('hl'));
    this.studentName = '';
    loggedInName = '';
    document.getElementById('resume-container').classList.add('hidden');
    document.getElementById('form-select-section').classList.add('hidden');
    const loginCard = document.getElementById('login-step-card');
    if (loginCard) loginCard.classList.remove('hidden');
    this.show('start-screen');
    document.getElementById('welcome-panel').classList.add('hidden');
    document.getElementById('student-login-panel').classList.remove('hidden');
    if (SHARE_MODE) this._shareSignIn();
  },

  /* Shared preview: no roster, no student number — straight to the forms. */
  _shareSignIn() {
    loggedInName     = 'Guest';
    this.studentName = 'Guest';
    const loginCard = document.getElementById('login-step-card');
    if (loginCard) loginCard.classList.add('hidden');
    document.getElementById('form-select-section').classList.remove('hidden');
    retakeFor = '';
    applyFormLocks(this.studentName);
    this.checkResume();
  },

  /* ── LOGIN: first and last name (Mrs. Wright's copy — see tidyName) ── */
  attemptLogin() {
    const firstEl = document.getElementById('first-name'), lastEl = document.getElementById('last-name');
    const errEl  = document.getElementById('login-error');
    errEl.textContent = ''; errEl.style.color = '#c0392b';
    const first = tidyName(firstEl.value).slice(0, NAME_MAX), last = tidyName(lastEl.value).slice(0, NAME_MAX);
    const why = nameProblem(first, 'first') || nameProblem(last, 'last');
    if (why) {
      errEl.textContent = '⚠️ ' + why;
      (nameProblem(first, 'first') ? firstEl : lastEl).focus();
      return;
    }
    const displayName = first + ' ' + last;
    firstEl.value = ''; lastEl.value = '';
    loggedInName     = displayName;
    this.studentName = displayName;
    const loginCard = document.getElementById('login-step-card');
    if (loginCard) loginCard.classList.add('hidden');
    document.getElementById('form-select-section').classList.remove('hidden');
    retakeFor = '';           // a PIN unlock never carries over to the next student
    applyFormLocks(displayName);
    this.checkResume();
  },

  /* ── ATTEMPT START ── */
  attemptStart(form) {
    if (!this.studentName || !FORMS.includes(form) || !formOpen(form)) return;
    // A test is one try — a finished one needs the Teacher PIN; the PIN unlocks ONE retake (the button then reads
    // "🔁 Retake …" and the student taps it to start: the same form, a new session id, "— Retake" on the sheet)
    if (isTest(form) && testDone(this.studentName, form)) {
      if (retakeFor === form) { retakeFor = ''; this.startSession(form, { retake: true }); return; }
      this.requestRetake(form);
      return;
    }
    // The gates (Mrs. Wright's copy: in order, any score): the Review waits for a finished Warm Up; Test A waits for a
    // finished Review; Test B waits for a finished Test A. The Teacher PIN lets this one student past.
    const why = waitFor(form, this.studentName);
    if (why) {
      this.showPinModal(
        '📘 Not Yet',
        `${getFirstName(this.studentName)}: ${why.charAt(0).toLowerCase() + why.slice(1)}. ` +
        `Teachers: enter your PIN to let this student start ${form === 'R' ? 'the Review' : FORM_NAMES[form]} now.`,
        () => this.startSession(form)
      );
      return;
    }
    this.startSession(form);
  },

  /* ── RETAKE (Teacher PIN) ── */
  requestRetake(form) {
    if (!this.studentName || !isTest(form)) return;
    this.showPinModal(
      '🔑 Allow a Retake',
      `${getFirstName(this.studentName)} has finished ${FORM_NAMES[form]}. Enter Teacher PIN to let ${getFirstName(this.studentName)} take it again.`,
      () => { retakeFor = form; applyFormLocks(this.studentName); }
    );
  },

  /* ── TEACHER SCREEN (Marcos 11/8: "update the sbac reviews" — the Teacher screen of 10/28) ──
     Teacher Access → the Teacher PIN in the page → pick a part (and a take for the Warm Up and the Review) →
     👀 Try it as a student or ✅ Answer key. The PIN holds in this tab until ✕ Exit teacher. Nothing on the Teacher
     screen is saved or sent, and a student's saved place on this computer is never touched. No Slide Mode: a review
     has no lesson to put on the board, only scored questions (Marcos 10/30: Slide Mode is the teaching only). */
  promptTeacherReview() {
    if (teacherUnlocked()) { this.openTeacher(); return; }
    this.showPinModal('🧑‍🏫 Teacher', 'Enter the Teacher PIN.', pin => {
      try { sessionStorage.setItem(TEACHER_KEY, '1'); } catch (e) {}
      rememberTeacherPin(pin);
      this.openTeacher();
    });
  },

  _teacherPick() {
    let p = null;
    try { p = JSON.parse(sessionStorage.getItem(TEACHER_PICK_KEY) || 'null'); } catch (e) {}
    const form = p && FORMS.includes(p.form) ? p.form : 'W';   // the Warm Up first
    const version = p && p.version >= 1 && p.version <= versionCount(form) ? p.version : 1;
    return { form, version };
  },

  /* 🧑‍🏫 The teacher's one screen is 📊 Class Scores (Mrs. Wright's copy, as on her Base Ten site — Marcos 11/23, "push
     everything to the back and pull the class scores forward"): Teacher Access, every way back (the key, Print the test,
     a Try-it's bar, #teacher) and the teacher/admin guest card open it (class-scores.js). */
  openTeacher() {
    stopActiveSpeech();
    this.openClassScores();
  },

  /* A part, a take: one row of buttons each; the picked one is filled in. A new part keeps the take when it has one
     that high (a test has one). */
  teacherPick(change) {
    const t = Object.assign(this._teacherPick(), change);
    if (!(t.version >= 1 && t.version <= versionCount(t.form))) t.version = 1;
    this._renderTeacher(t);
  },

  // the part and take picked (Class Scores' 👀 / ✅ / 🖨️ box shows them): kept for this tab
  _renderTeacher(t) {
    try { sessionStorage.setItem(TEACHER_PICK_KEY, JSON.stringify(t)); } catch (e) {}
  },

  _teachLabel(form, version) {
    return `${FORM_NAMES[form]}${versionCount(form) > 1 ? ' · Take ' + version : ''}`;
  },

  /* 👀 Try it as a student: the guest view (share.js — nothing reaches the sheet, its own storage), started on this part
     and take */
  teacherTry() {
    const t = this._teacherPick();
    location.href = `${location.pathname}${window.SHARE_LINK}&teach=${t.form}.${t.version}`;
  },

  /* ✅ Answer key: each passage's title, then its questions in the data's order (a student gets the passages in their own
     order and the choices mixed), the right answer marked ✅ — Part A and Part B — and the Why of EVERY choice: the right
     one's and what each wrong one hears. Printed, its title is "SBAC Practice: Inferences (Informational) Answer Key —
     <part>". */
  teacherKey() {
    const t = this._teacherPick();
    const data = setOf(t.form, t.version - 1);
    const n = data.items.length;
    let k = 0;
    const label = this._teachLabel(t.form, t.version);
    this._keyLabel = label;
    document.getElementById('key-title').textContent = `✅ Answer key · ${label}`;
    document.getElementById('key-body').innerHTML =
      `<div class="key-print-head"><h1>${esc(KEY_TITLE)} — ${esc(label)}</h1>` +
      `<p>Smarter Balanced FIAB Practice · Reading Informational Text · ${STANDARD} · Mrs. Wright's 4th Grade · ${data.passages.length} passages · ${n} questions · ${bankPoints(data.items)} points · the right answer is marked ✅</p></div>` +
      data.passages.map((P, p) => `<h2 class="key-story">📖 Passage ${p + 1} of ${data.passages.length}: ${rich(P.title)}</h2>` +
        data.items.filter(q => q.p === p).map(q =>
          `<div class="key-q"><p class="key-where">Question ${++k} of ${n} · ${q.id}</p>${this._keyItemHTML(q)}</div>`).join('')).join('');
    this.show('key-screen');
  },

  _keyItemHTML(q) {
    // every choice with its Why: the right one ✅ and why it is right; a wrong one and what the student hears
    const list = part => `<ul class="key-choices">${part.choices.map((c, i) =>
      `<li class="${c === part.answer ? 'key-right' : ''}"><strong class="key-letter">${'ABCD'[i]}.</strong> ${choiceHTML(c)}${c === part.answer ? ' ✅' : ''}` +
      `${part.why && part.why[c] ? `<div class="key-why"><strong>Why:</strong> ${rich(part.why[c])}</div>` : ''}</li>`).join('')}</ul>`;
    const hint = q.hint ? `<p class="key-note">💡 Reminder: ${esc(q.hint)}</p>` : '';
    if (q.type === 'ebsr') {
      return `<p class="key-note">${esc(q.intro)}</p>` +
        `<p class="key-part">Part A</p><p class="key-ask">${cue(q.partA.q)}</p>${hint}${list(q.partA)}` +
        `<p class="key-part">Part B</p><p class="key-ask">${cue(q.partB.q)}</p>${list(q.partB)}`;
    }
    return `<p class="key-ask">${cue(q.q)}</p>${hint}${list(q)}`;
  },

  // printed, the page's own title is the key's (the name a saved PDF gets), then back
  printKey() {
    const was = document.title;
    document.title = `${KEY_TITLE} — ${this._keyLabel || ''}`;
    document.body.classList.add('key-printing');
    window.print();
    document.body.classList.remove('key-printing');
    document.title = was;
  },

  /* 🖨️ Print the test (12/2): the picked part and take on paper with nothing marked, to hand out and go over afterward —
     the passages dressed as on the site, the questions with the Answer key's numbers and letters. Only what a student
     reads goes to test-print.js: never an answer, a Why, a reminder or a skill. */
  teacherTest() {
    const t = this._teacherPick();
    const data = setOf(t.form, t.version - 1);
    const label = this._teachLabel(t.form, t.version);
    const list = d => d.choices.map(choiceHTML);
    document.getElementById('test-title').textContent = `🖨️ Print the test · ${label}`;
    this.show('test-screen');
    TestPrint.show(document.getElementById('test-body'), {
      title: `${esc(SITE_TITLE)} — ${esc(label)}`,
      sub: `Grade 4 · Reading Informational Text · ${data.passages.length} passages · ${data.items.length} questions`,
      passages: data.passages.map((P, p) => ({
        title: rich(P.title),
        lines: (P.layout || []).map(x => (x.k === 'p' ? { k: 'p', n: x.i + 1, html: rich(P.paragraphs[x.i]) }
          : x.k === 'dek' ? { k: 'by', html: `<b>${rich(x.t)}</b>` }
            : { k: x.k, html: rich(x.t || ''), by: x.by ? rich(x.by) : '' })),
        notes: (P.footnotes || []).map(f => `${f.n} <b>${rich(f.word)}</b>: ${rich(f.meaning)}`),
        credit: P.credit ? esc(P.credit) : '',
        items: data.items.filter(q => q.p === p).map(q => ({ n: q.n, parts: q.type === 'ebsr'
          ? [{ label: 'Part A', lead: [esc(q.intro)], ask: [cue(q.partA.q)], list: list(q.partA) }, { label: 'Part B', ask: [cue(q.partB.q)], list: list(q.partB) }]
          : [{ ask: [cue(q.q)], list: list(q) }] }))
      }))
    });
  },

  backToTeacher() {
    if (TEACH) { location.href = `${location.pathname}${window.SHARE_TEACHER ? window.SHARE_LINK : ''}#teacher`; return; }   // a teacher/admin guest keeps the guest link
    this.openTeacher();
  },

  exitTeacher() {
    try { sessionStorage.removeItem(TEACHER_KEY); sessionStorage.removeItem(TEACHER_PIN_KEY); } catch (e) {}
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    this.exitReviewMode();
  },

  /* A Try-it link: signed in as the guest (the guest's form menu behind it), one tap to start (the tap also lets
     the device speak) */
  _teachReady() {
    if (!TEACH) return;
    this._shareSignIn();
    document.getElementById('teach-bar').classList.remove('hidden');
    document.body.classList.add('teach-on');
    document.getElementById('welcome-panel').classList.add('hidden');
    document.getElementById('student-login-panel').classList.add('hidden');
    document.getElementById('teach-what').textContent = `${this._teachLabel(TEACH.form, TEACH.version)} · ${SITE_TITLE}`;
    document.getElementById('teach-ready').classList.remove('hidden');
  },

  teachStart() {
    document.getElementById('teach-ready').classList.add('hidden');
    this._teachVersion = TEACH.version;
    this.startSession(TEACH.form);
  },

  /* ⏩ Skip the wait: opens what a student is waiting on right now — the passage screen's lock, the read lock on the
     answers, the 8 s pause before Next, the score screen's lock. Stopping the voice also lets next-waits.js go. */
  teacherSkipWait() {
    stopActiveSpeech();
    if (this.passageInterval) {
      clearInterval(this.passageInterval);
      this.passageInterval = null;
      document.getElementById('passage-lock-bar').classList.add('hidden');
      const btn = document.getElementById('passage-btn');
      btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
      btn.textContent = "✅ I've read the passage — start the questions";
    }
    if (this.readInterval) {
      clearInterval(this.readInterval);
      this.readInterval = null;
      document.getElementById('reading-timer-bar').classList.add('hidden');
      answerControls().forEach(b => lockControl(b, false));
      if (!this.questionLocked) document.getElementById('confirm-btn').classList.remove('hidden');
    }
    if (this.nextInterval) {
      clearInterval(this.nextInterval);
      this.nextInterval = null;
      document.getElementById('next-timer-bar').classList.add('hidden');
      document.getElementById('next-btn').classList.remove('hidden');
    }
    if (this._scoreUnlock) this._scoreUnlock();
  },

  /* Go anywhere in the run (Marcos 10/28: "teacher mode should be able to go anywhere" · arrows beside the menu):
     each passage's own screen, then its questions in the order this run asks them (with the ids of the answer key).
     A question skipped is not scored; the end screen counts only what was answered. */
  _teachList() {
    const bank = this.currentBank || [];
    const out = [];
    bank.forEach((q, i) => {
      if (!i || bank[i - 1].p !== q.p) out.push({ kind: 'story', p: q.p, label: `📖 Passage ${q.p + 1}: ${plainText(this.currentPassages[q.p].title)}` });
      out.push({ kind: 'q', i, label: `❓ Question ${i + 1} of ${bank.length} · ${q.id}` });
    });
    return out;
  },

  _teachAt() {
    const onStory = !document.getElementById('passage-screen').classList.contains('hidden');
    return this._teachList().findIndex(it => onStory
      ? it.kind === 'story' && it.p === this.pendingPassage
      : it.kind === 'q' && it.i === this.currentIndex);
  },

  _teachSync() {
    const list = this._teachList();
    const jump = document.getElementById('teach-jump');
    document.getElementById('teach-bar').classList.add('started');
    if (jump.options.length !== list.length) jump.innerHTML = list.map((it, k) => `<option value="${k}">${esc(it.label)}</option>`).join('');
    const at = this._teachAt();
    jump.value = String(at);
    document.getElementById('teach-prev').disabled = at <= 0;
    document.getElementById('teach-next').disabled = at < 0 || at >= list.length - 1;
  },

  teachGo(k) {
    const it = this._teachList()[k];
    if (!it) return;
    stopActiveSpeech();
    ['passageInterval', 'readInterval', 'nextInterval'].forEach(t => { if (this[t]) { clearInterval(this[t]); this[t] = null; } });
    if (it.kind === 'story') {
      this.currentIndex = this.currentBank.findIndex(q => q.p === it.p);
      this.shownPassage = -1;                       // → the passage's own screen
    } else {
      this.currentIndex = it.i;
      this.shownPassage = this.currentBank[it.i].p;  // → the question, its passage in the side panel
    }
    this._enterQuestion();
  },

  teachStep(d) {
    let at = this._teachAt();
    if (at < 0 && this.currentIndex >= (this.currentBank || []).length) at = this._teachList().length;   // the end screen: ◀ = the last question
    if (at >= 0) this.teachGo(at + d);
  },

  exitReviewMode() {
    reviewMode    = false;
    reviewAutoRun = false;
    this.stopTimerEngine();
    const banner = document.getElementById('review-mode-banner');
    if (banner) banner.classList.add('hidden');
    this.show('start-screen');
    document.getElementById('welcome-panel').classList.remove('hidden');
    document.getElementById('student-login-panel').classList.add('hidden');
  },

  _autoAnswer() {
    const q = this.currentBank[this.currentIndex];
    if (q.type === 'ebsr') {
      ['A', 'B'].forEach(part => {
        const key = part === 'A' ? 'partA' : 'partB';
        document.querySelectorAll(`.answer-btn[data-part="${part}"]`).forEach(btn => {
          if (btn.dataset.answer === q[key].answer) this._selectPartChoice(part, q[key].answer, btn);
        });
      });
    } else {
      document.querySelectorAll('.answer-btn').forEach(btn => {
        if (btn.dataset.answer === q.answer) this._selectChoice(q.answer, btn);
      });
    }
    setTimeout(() => this.confirmAnswer(), 600);
  },

  /* ── START SESSION ── opts.retake = a test taken again with the Teacher PIN: the same form, a new session id */
  startSession(form, opts = {}) {
    if (!FORMS.includes(form)) return;
    this.events = []; this.startedAt = new Date().toISOString();
    this.finishedAt = '';
    // Confetti from a previous perfect score keeps animating unless it is stopped here (a resume and "Back to My
    // Menu" do not go through Home or Try Again).
    stopConfetti();
    localStorage.removeItem(STORAGE_KEY);
    this.isRetake = !!opts.retake && isTest(form);
    // a retake gets a new session id: the first try's rows on the sheet keep theirs, the retake's never land on them
    if (this.isRetake) SESSION_ID = newSessionId();
    localStorage.setItem(IF2_SESSION_ID_KEY, SESSION_ID);
    tabSwitchCount = 0;
    const warnBanner = document.getElementById('tab-warning-banner');
    if (warnBanner) warnBanner.classList.add('hidden');
    this.currentForm   = form;
    this.score         = 0;
    this.streak        = 0;
    this.missedQuestions = [];
    this.currentIndex  = 0;
    this.questionLocked = false;   // a finished form leaves it set
    this.shownPassage  = -1;
    this.timerSeconds  = 0;
    const triesDone = (reviewMode || SHARE_MODE) ? 0 : (getFormAttempts(this.studentName)[form] || 0);
    // Fixed up front so the progress row and the final row share one sessionId
    this.currentAttemptNum = reviewMode ? 1 : triesDone + 1;

    // NEW PASSAGES ON A RETRY (Marcos 10/16: "I don't want kids passing just because they remember the answers"): the
    // Warm Up and the Review have two takes (different passages, the same kinds of question at the same spots): try 1 →
    // take 1, try 2 → take 2, then they alternate. "Try" = this student's finished tries (they follow the student,
    // spot-sync.js). The take rides in the start event (v) and the save. The tests have one.
    const count = versionCount(form);
    this.version = count > 1 ? triesDone % count : 0;
    if (this._teachVersion) { this.version = Math.min(this._teachVersion, count) - 1; this._teachVersion = null; }   // 👀 Try it
    const formData = setOf(form, this.version);
    this.currentPassages = formData.passages;

    // Each student's own order, the same on any computer (studentBank: from the name and the set). The whole bank is
    // saved with the student's place too (and spot-sync copies it to the sheet), so a resume brings back exactly it.
    this.currentBank = reviewMode ? formData.items.map(q => ({ ...q })) : studentBank(this.studentName, form, this.version);
    this.picks = {};

    const banner = document.getElementById('review-mode-banner');
    if (banner) {
      banner.classList.toggle('hidden', !reviewMode);
      const label = banner.querySelector('span');
      if (label) label.textContent = reviewAutoRun
        ? '🔍 Teacher Review Mode — auto-run'
        : '🔍 Teacher Review Mode — tap Next to advance';
    }

    logEvent('start', Object.assign({ v: this.version + 1 }, this.isRetake ? { retake: true } : {}));
    this.startTimer();
    this._enterQuestion();
  },

  /* ── PASSAGE GATE ───────────────────────────────────
     Every item knows which passage it belongs to. Before
     the first item of a passage, the whole passage gets its
     own screen; after that the side panel carries it. */
  _enterQuestion() {
    const q = this.currentBank[this.currentIndex];
    if (!q) { this._finishSession(); return; }
    if (q.p !== this.shownPassage) {
      this.showPassage(q.p);
      return;
    }
    this.show('quiz-screen');
    renderStoryPanel(this.currentPassages[q.p]);
    this.renderQuestion();
  },

  showPassage(pIdx) {
    const passage = this.currentPassages[pIdx];
    this.pendingPassage = pIdx;
    this.show('passage-screen');
    if (TEACH) this._teachSync();

    const count = this.currentBank.filter(it => it.p === pIdx).length;
    document.getElementById('passage-progress').textContent =
      `Passage ${[...new Set(this.currentBank.map(it => it.p))].indexOf(pIdx) + 1} of ${this.currentPassages.length}`;
    document.getElementById('passage-qcount').textContent =
      `${count} question${count === 1 ? '' : 's'} coming up`;

    document.getElementById('passage-body').innerHTML = `
      <div class="passage-title-card">${passageHeadHTML(passage)}</div>
      <div class="passage-text">${passageBodyHTML(passage)}</div>
      ${storyFootnotesHTML(passage)}
      ${storyCreditHTML(passage)}`;

    this.startPassageTimer();
  },

  startPassageTimer() {
    if (this.passageInterval) { clearInterval(this.passageInterval); this.passageInterval = null; }
    const btn   = document.getElementById('passage-btn');
    const bar   = document.getElementById('passage-lock-bar');
    const fill  = document.getElementById('passage-lock-fill');
    const count = document.getElementById('passage-lock-count');

    if (reviewMode) {
      bar.classList.add('hidden');
      btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
      btn.textContent = "✅ I've read the passage — start the questions";
      if (reviewAutoRun) setTimeout(() => this.startPassageQuestions(), 600);
      return;
    }

    bar.classList.remove('hidden');
    btn.disabled = true; btn.style.opacity = '0.45'; btn.style.cursor = 'not-allowed';
    btn.textContent = '⏳ Read the passage first…';
    count.textContent = PASSAGE_SECS;
    fill.style.transition = 'none';
    fill.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.transition = `width ${PASSAGE_SECS}s linear`;
      fill.style.width = '0%';
    }));

    let remaining = PASSAGE_SECS;
    this.passageInterval = setInterval(() => {
      remaining--;
      count.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(this.passageInterval);
        this.passageInterval = null;
        bar.classList.add('hidden');
        btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
        btn.textContent = "✅ I've read the passage — start the questions";
      }
    }, 1000);
  },

  startPassageQuestions() {
    if (this.passageInterval) { clearInterval(this.passageInterval); this.passageInterval = null; }
    stopActiveSpeech();
    this.shownPassage = this.pendingPassage;
    this.saveProgress();
    this._enterQuestion();
  },

  /* ── RESUME ── */
  checkResume() {
    let saved = localStorage.getItem(STORAGE_KEY);
    // a try saved before the questions or passages changed starts over (Marcos 11/18) -- the teacher's Discard, done for him
    if (saved && !saveIsCurrent(saved)) { localStorage.removeItem(STORAGE_KEY); saved = null; }
    const rc = document.getElementById('resume-container');
    const formSelect = document.getElementById('form-select-section');
    if (saved && rc) {
      const data = JSON.parse(saved);
      if (this.studentName && data.studentName === this.studentName) {
        rc.classList.remove('hidden');
        document.getElementById('resume-detail').textContent =
          `${FORM_NAMES[data.currentForm]}${data.retake ? ' (Retake)' : ''} — Q${Math.min(data.currentIndex + 1, data.currentBank.length)} of ${data.currentBank.length}`;
        if (formSelect) formSelect.classList.add('hidden');
        markSchoolResume();   // a test outside the school day: Resume shut
      } else {
        rc.classList.add('hidden');
        if (formSelect && this.studentName) formSelect.classList.remove('hidden');
      }
    } else if (rc) {
      rc.classList.add('hidden');
      if (formSelect && this.studentName) formSelect.classList.remove('hidden');
    }
  },

  resumeSession() {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !saveIsCurrent(saved)) return;
    if (schoolOnly(saved.currentForm)) { markSchoolResume(); return; }   // a test started at school is finished at school
    this.studentName    = saved.studentName;
    this.currentForm    = saved.currentForm;
    this.version        = saved.version || 0;           // the saved questions are already that take's
    this.isRetake       = !!saved.retake && isTest(saved.currentForm);
    this.currentBank    = saved.currentBank;
    this.currentPassages = setOf(saved.currentForm, this.version).passages;
    this.currentIndex   = saved.currentIndex;
    this.questionLocked = false;
    // Re-show the passage screen on resume — a student coming back cold needs the passage again, and the gate makes that free.
    this.shownPassage   = -1;
    this.score          = saved.score;
    this.streak         = saved.streak || 0;
    this.missedQuestions = saved.missedQuestions || [];
    this.picks          = saved.picks || {};
    this.timerSeconds   = saved.timerSeconds || 0;
    this.currentAttemptNum = saved.currentAttemptNum || 1;
    this.events = saved.events || [];
    this.startedAt = saved.startedAt || new Date().toISOString();
    if (saved.sessionId) { SESSION_ID = saved.sessionId; localStorage.setItem(IF2_SESSION_ID_KEY, SESSION_ID); }   // the same try's rows
    logEvent('resume');
    this.startTimer();
    this._enterQuestion();
  },

  saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      studentName:     this.studentName,
      currentForm:     this.currentForm,
      currentBank:     this.currentBank,
      currentIndex:    this.questionLocked ? this.currentIndex + 1 : this.currentIndex, // answered → resume at the next one
      shownPassage:    this.shownPassage,
      score:           this.score,
      streak:          this.streak,
      missedQuestions: this.missedQuestions,
      picks:           this.picks || {},   // each answered part's pick: the choice's place in the DATA (0–3), never a letter
      timerSeconds:    this.timerSeconds,
      currentAttemptNum: this.currentAttemptNum,
      events: this.events,
      startedAt: this.startedAt,
      version:   this.version || 0,
      retake:    !!this.isRetake,
      sessionId: SESSION_ID,
      dataSig: sigOf(this.currentForm, this.version)   // the take's words when this try was saved (checkResume)
    }));
  },

  discardProgress() {
    this.showPinModal(
      '🗑️ Discard Progress',
      'Enter Teacher PIN to clear the current in-progress session. The student will start fresh.',
      () => {
        localStorage.removeItem(STORAGE_KEY);
        document.getElementById('resume-container').classList.add('hidden');
        applyFormLocks(this.studentName);
        this.checkResume();
      }
    );
  },

  /* ── OVERALL TIMER ── */
  startTimer() {
    this.stopTimerEngine();
    this.timerOn = true;
    this.timerInterval = setInterval(() => {
      this.timerSeconds++;
      this._tickTimer();
      if (this.timerSeconds % 30 === 0) this.saveProgress();
    }, 1000);
  },

  stopTimerEngine() {
    if (this.timerInterval) { clearInterval(this.timerInterval); this.timerInterval = null; }
    this.timerOn = false;
  },

  _tickTimer() {
    const m = String(Math.floor(this.timerSeconds / 60)).padStart(2, '0');
    const s = String(this.timerSeconds % 60).padStart(2, '0');
    const el = document.getElementById('timer-display');
    if (el) el.textContent = `${m}:${s}`;
  },

  /* ── INSTRUCTIONS LOCK (15s) ── */
  startInstructionsTimer() {
    if (this.instructInterval) { clearInterval(this.instructInterval); this.instructInterval = null; }
    const btn   = document.getElementById('ready-btn');
    const fill  = document.getElementById('instruct-fill');
    const count = document.getElementById('instruct-count');
    if (!btn) return;
    if (reviewMode) {
      btn.disabled = false; btn.style.opacity = '1'; btn.style.cursor = 'pointer';
      btn.textContent = "✅ Got It — Let's Begin!";
      return;
    }
    btn.disabled = true;
    btn.style.opacity = '0.45';
    btn.style.cursor  = 'not-allowed';
    if (count) count.textContent = INSTRUCT_SECS;
    if (fill) {
      fill.style.transition = 'none';
      fill.style.width = '100%';
      requestAnimationFrame(() => requestAnimationFrame(() => {
        fill.style.transition = `width ${INSTRUCT_SECS}s linear`;
        fill.style.width = '0%';
      }));
    }
    let remaining = INSTRUCT_SECS;
    this.instructInterval = setInterval(() => {
      remaining--;
      if (count) count.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(this.instructInterval);
        this.instructInterval = null;
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.style.cursor  = 'pointer';
        btn.textContent   = "✅ Got It — Let's Begin!";
      }
    }, 1000);
  },

  /* ── READING LOCK TIMER (15s) ── */
  startReadTimer() {
    if (this.readInterval) { clearInterval(this.readInterval); this.readInterval = null; }
    const bar   = document.getElementById('reading-timer-bar');
    const fill  = document.getElementById('reading-fill');
    const count = document.getElementById('reading-count');

    if (reviewMode) {
      bar.classList.add('hidden');
      answerControls().forEach(b => lockControl(b, false));
      setTimeout(() => this._autoAnswer(), 300);
      return;
    }

    bar.classList.remove('hidden');
    count.textContent = READ_SECS;

    // Single CSS transition — truly smooth over full duration
    fill.style.transition = 'none';
    fill.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.transition = `width ${READ_SECS}s linear`;
      fill.style.width = '0%';
    }));

    answerControls().forEach(b => lockControl(b, true));

    let remaining = READ_SECS;
    this.readInterval = setInterval(() => {
      remaining--;
      count.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(this.readInterval);
        this.readInterval = null;
        bar.classList.add('hidden');
        answerControls().forEach(b => lockControl(b, false));
        document.getElementById('confirm-btn').classList.remove('hidden');
      }
    }, 1000);
  },

  /* ── NEXT SOAK TIMER (8s) ── */
  startNextTimer() {
    if (this.nextInterval) { clearInterval(this.nextInterval); this.nextInterval = null; }
    const bar   = document.getElementById('next-timer-bar');
    const fill  = document.getElementById('next-fill');
    const count = document.getElementById('next-count');

    if (reviewMode) {
      bar.classList.add('hidden');
      if (reviewAutoRun) {
        setTimeout(() => this.nextQuestion(), 800);
      } else {
        document.getElementById('next-btn').classList.remove('hidden');
      }
      return;
    }

    bar.classList.remove('hidden');
    count.textContent = NEXT_SECS;

    // Single CSS transition — truly smooth over full duration
    fill.style.transition = 'none';
    fill.style.width = '100%';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fill.style.transition = `width ${NEXT_SECS}s linear`;
      fill.style.width = '0%';
    }));

    let remaining = NEXT_SECS;
    this.nextInterval = setInterval(() => {
      remaining--;
      count.textContent = remaining;
      if (remaining <= 0) {
        clearInterval(this.nextInterval);
        this.nextInterval = null;
        bar.classList.add('hidden');
        document.getElementById('next-btn').classList.remove('hidden');
      }
    }, 1000);
  },

  /* ── RENDER QUESTION ── */
  renderQuestion() {
    const q     = this.currentBank[this.currentIndex];
    const total = this.currentBank.length;

    document.getElementById('progress-text').textContent = `Question ${this.currentIndex + 1} of ${total}`;
    document.getElementById('score-text').textContent    = `${getFirstName(this.studentName)} · ${this.score}`;
    document.getElementById('progress-fill').style.width = `${(this.currentIndex / total) * 100}%`;
    if (TEACH) this._teachSync();   // the teacher's ◀ menu ▶ on a Try-it run

    this._renderStreak();

    // The question: the stem with its cue words bold; on a two-part question, the intro line exactly as the draft (and
    // the real test) has it — 3, 4, 6 "The following question has two parts. …", 7 "This question has two parts. …";
    // each part carries its own question in its block
    const qtEl = document.getElementById('question-text');
    qtEl.innerHTML = q.type === 'ebsr' ? esc(q.intro) : cue(q.q);

    // Reset feedback / buttons
    const fb = document.getElementById('feedback');
    fb.className = 'feedback-box';
    fb.style.display = 'none';
    fb.textContent = '';

    document.getElementById('confirm-btn').classList.add('hidden');
    document.getElementById('next-btn').classList.add('hidden');
    document.getElementById('next-timer-bar').classList.add('hidden');

    // Build the answer area — plain multiple choice or a two-part question
    this.selectedAnswer = null;
    this.ebsrSelections = null;
    this.questionLocked = false;
    const wrap = document.getElementById('answers');
    wrap.innerHTML = '';
    wrap.className = 'options-grid';
    const hintSlot = document.getElementById('hint-slot');
    hintSlot.innerHTML = '';

    let hint = null;
    if (q.type === 'ebsr') hint = this._renderEbsr(q, wrap);
    else {
      hint = this._hintEl(q);
      if (hint) hintSlot.appendChild(hint);
      this._renderChoices(q, wrap, q.choices, null, QUOTED_MC.has(q.n));
    }

    submitScorePartial();   // 📍 Right Now: a row at every question (Marcos 11/18), not every 5th
    this.saveProgress();
    this.startReadTimer();
    // 💡 THE REMINDER READS ITSELF (the Warm Up only): open on the screen and read aloud as the question appears
    if (hint) { const btn = hint.querySelector('.speak-btn'); setTimeout(() => { if (btn.isConnected && activeSpeakBtn !== btn) speakSpans(btn, hint.querySelector('.hint-text'), READ_RATE); }, 300); }
  },

  /* 💡 Reminder (Warm Up only): a box with its own 🔊, open from the start (never behind a button) */
  _hintEl(q) {
    if (!reminders(this.currentForm) || !q.hint) return null;
    const box = document.createElement('div');
    box.className = 'hint-box';
    box.innerHTML = `<button class="speak-btn" title="Read the reminder aloud">🔊</button><span class="hint-text"><span aria-hidden="true">💡</span> Reminder: ${esc(q.hint)}</span>`;
    const btn = box.querySelector('.speak-btn');
    btn.onclick = () => speakSpans(btn, box.querySelector('.hint-text'), READ_RATE);
    return box;
  },

  /* ── MULTIPLE CHOICE ────────────────────────────────
     `part` is null for a plain item, or 'A' / 'B' inside
     an EBSR so the two blocks select independently. A
     choice taken from the passage (longChoices) is set in
     the passage's type. Each button carries the choice's
     place in the DATA (data-idx), never its screen letter. */
  _renderChoices(q, wrap, choices, part, longChoices) {
    choices.forEach((text, i) => {
      const row = document.createElement('div');
      row.className = 'answer-row';

      const btn = document.createElement('button');
      btn.className = 'answer-btn' + (longChoices ? ' excerpt-choice' : '');
      btn.dataset.answer = text;
      btn.dataset.idx = String(dataIndexOf(this.currentForm, this.version, q.id, part, text));
      if (part) btn.dataset.part = part;
      btn.innerHTML = `<strong>${['A','B','C','D'][i]}.</strong>&nbsp;<span class="choice-text">${choiceHTML(text)}</span>`;
      btn.onclick = () => part ? this._selectPartChoice(part, text, btn) : this._selectChoice(text, btn);

      const speakBtn = document.createElement('button');
      speakBtn.className = 'choice-speak-btn';
      speakBtn.textContent = '🔊';
      speakBtn.title = 'Read this choice aloud';
      speakBtn.onclick = e => {
        e.stopPropagation();
        speakSpans(speakBtn, btn.querySelector('.choice-text'), READ_RATE);
      };

      // Speaker sits to the LEFT of the text it reads
      row.appendChild(speakBtn);
      row.appendChild(btn);
      wrap.appendChild(row);
    });
  },

  /* ── EBSR · PART A + PART B ──────────────────────────
     Both parts render on one screen, the way SBAC shows
     them, and both must be answered before confirm. Each
     part is scored and reported on its own, so a student
     who names the right inference but picks the wrong
     evidence still earns the point they earned (his choice).
     The 💡 reminder (Warm Up) sits under Part A's question.
     Part B's choices are the passage's own words. Returns
     the reminder. */
  _renderEbsr(q, wrap) {
    this.ebsrSelections = { A: null, B: null };
    wrap.className = 'options-grid ebsr-item';
    let hint = null;

    [['A', q.partA], ['B', q.partB]].forEach(([part, data]) => {
      const block = document.createElement('div');
      block.className = 'ebsr-part';
      block.dataset.part = part;

      const label = document.createElement('div');
      label.className = 'ebsr-label part-' + part;
      label.textContent = 'Part ' + part;
      block.appendChild(label);

      const qRow = document.createElement('div');
      qRow.className = 'ebsr-q-row';
      const qText = document.createElement('div');
      qText.className = 'ebsr-q';
      qText.innerHTML = cue(data.q);
      const qSpeak = document.createElement('button');
      qSpeak.className = 'speak-btn';
      qSpeak.textContent = '🔊';
      qSpeak.title = `Read Part ${part} aloud`;
      qSpeak.onclick = () => speakSpans(qSpeak, qText, READ_RATE);
      qRow.appendChild(qSpeak);
      qRow.appendChild(qText);
      block.appendChild(qRow);

      if (part === 'A') {
        hint = this._hintEl(q);
        if (hint) block.appendChild(hint);
      }

      const choiceWrap = document.createElement('div');
      choiceWrap.className = 'ebsr-choices';
      this._renderChoices(q, choiceWrap, data.choices, part, part === 'B');
      block.appendChild(choiceWrap);

      wrap.appendChild(block);
    });
    return hint;
  },

  _selectChoice(text, btn) {
    if (this.questionLocked) return;
    document.querySelectorAll('.answer-btn').forEach(b => b.classList.remove('selected'));
    this.selectedAnswer = text;
    btn.classList.add('selected');
  },

  _selectPartChoice(part, text, btn) {
    if (this.questionLocked) return;
    document.querySelectorAll(`.answer-btn[data-part="${part}"]`).forEach(b => b.classList.remove('selected'));
    this.ebsrSelections[part] = text;
    btn.classList.add('selected');
  },

  _renderStreak() {
    const el = document.getElementById('streak-bar');
    if (this.streak >= 3) {
      el.textContent = '🔥'.repeat(Math.min(this.streak, 8)) + ` ${this.streak} in a row!`;
    } else {
      el.textContent = '';
    }
  },

  /* ── CONFIRM ANSWER ── */
  _warn(msg) {
    let el = document.getElementById('answer-warning');
    if (!el) {
      el = document.createElement('div');
      el.id = 'answer-warning';
      el.className = 'answer-warning';
      document.getElementById('answers').appendChild(el);
    }
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(this._warnTimer);
    this._warnTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  },

  confirmAnswer() {
    const q = this.currentBank[this.currentIndex];
    if (this.questionLocked) return;
    const missBefore = this.missedQuestions.length;   // this question's misses come after (logAnswers)
    const whyOf = (data, pick) => (data.why && data.why[pick]) || '';
    const idxOf = (part, pick) => dataIndexOf(this.currentForm, this.version, q.id, part, pick);

    let correct, pointsEarned = 0, partsRight = 0;
    const picks = {};   // each scored part's pick: the choice's place in the data (0–3)

    if (q.type === 'ebsr') {
      if (!this.ebsrSelections || !this.ebsrSelections.A || !this.ebsrSelections.B) {
        this._warn('⚠️ Answer both Part A and Part B before you confirm.');
        return;
      }
      const rightA = this.ebsrSelections.A === q.partA.answer;
      const rightB = this.ebsrSelections.B === q.partB.answer;
      partsRight   = (rightA ? 1 : 0) + (rightB ? 1 : 0);
      pointsEarned = partsRight;
      correct      = partsRight === 2;
      picks[`${q.id}.A`] = idxOf('A', this.ebsrSelections.A);
      picks[`${q.id}.B`] = idxOf('B', this.ebsrSelections.B);

      [['A', q.partA, rightA, 0], ['B', q.partB, rightB, 1]].forEach(([part, data, right, idx]) => {
        if (right) return;
        this.missedQuestions.push({
          id: `${q.id}.${part}`,
          q: data.q,
          skill: skillFor(q, idx),
          yourAnswer: this.ebsrSelections[part],
          pick: picks[`${q.id}.${part}`],
          correct: data.answer,
          explanation: whyOf(data, this.ebsrSelections[part])
        });
      });
    } else {
      if (!this.selectedAnswer) return;
      correct = this.selectedAnswer === q.answer;
      pointsEarned = correct ? 1 : 0;
      picks[q.id] = idxOf('', this.selectedAnswer);
      if (!correct) {
        this.missedQuestions.push({
          id: q.id, q: q.q, skill: skillFor(q, 0),
          yourAnswer: this.selectedAnswer, pick: picks[q.id], correct: q.answer,
          explanation: whyOf(q, this.selectedAnswer)
        });
      }
    }

    this.questionLocked = true;
    this.score += pointsEarned;
    this.picks = Object.assign({}, this.picks, picks);   // saved with the student's place (saveProgress)
    logAnswers(q, this.missedQuestions.slice(missBefore), picks);   // 📍 Right Now: a box per scored part
    this.streak = correct ? this.streak + 1 : 0;

    /* FEEDBACK AFTER EVERY QUESTION (the rebuild, 11/20): ✅ or ❌, the right choice marked, the Why for the choice the
       student picked (the drafts give every choice one), and after a miss the right answer — then it reads itself aloud.
       A two-part question: Part A and Part B, each its own ✅ / ❌ and Why. On the tests: TEST_FEEDBACK (see CONFIG). */
    const kind   = feedbackKind(this.currentForm);   // 'why' | 'mark' | 'none'
    const whyOn  = kind === 'why';
    const markOn = kind !== 'none';

    // Freeze the item and mark it up: the right choice green ('why'); the student's pick green or red ('why', 'mark')
    answerControls().forEach(el => { el.disabled = true; });
    const markUp = (el, isRight, isPicked) => {
      if (whyOn && isRight) el.classList.add('correct');
      else if (markOn && isPicked) el.classList.add(isRight ? 'correct' : 'incorrect');
    };
    if (q.type === 'ebsr') {
      [['A', q.partA], ['B', q.partB]].forEach(([part, data]) => {
        document.querySelectorAll(`.answer-btn[data-part="${part}"]`).forEach(btn =>
          markUp(btn, btn.dataset.answer === data.answer, btn.dataset.answer === this.ebsrSelections[part]));
      });
    } else {
      document.querySelectorAll('.answer-btn').forEach(btn =>
        markUp(btn, btn.dataset.answer === q.answer, btn.dataset.answer === this.selectedAnswer));
    }

    const partial = q.type === 'ebsr' && partsRight === 1;
    const fb = document.getElementById('feedback');
    fb.className = 'feedback-box ' + (kind === 'none' ? 'saved' : correct ? 'correct' : partial ? 'partial' : 'incorrect');
    fb.style.display = 'block';
    const said = (data, pick, right, label) =>
      `<div class="fb-part${right ? ' fb-ok' : ' fb-miss'}"${label ? ` data-part="${label}"` : ''}>` +
      (label ? `<strong class="fb-label">Part ${label}:</strong> ${right ? '✅' : '❌'} ` : '') +
      (whyOn ? `<span class="fb-why">${rich(whyOf(data, pick))}</span>` : '') +
      (right || !whyOn ? '' : `<div class="fb-right">The right answer is: <strong>${choiceHTML(data.answer)}</strong></div>`) + `</div>`;
    let html;
    if (kind === 'none') {
      html = `<div class="fb-head">✔️ <strong>Your answer is saved.</strong></div>`;
    } else if (q.type === 'ebsr') {
      const head = correct
        ? `✅ <strong>Correct!</strong> You got both parts right.`
        : partial
          ? `⚠️ <strong>1 of 2 parts right.</strong> You earned 1 point.`
          : `❌ <strong>Not quite.</strong> Neither part was right.`;
      html = `<div class="fb-head">${head}</div>` +
        said(q.partA, this.ebsrSelections.A, this.ebsrSelections.A === q.partA.answer, 'A') +
        said(q.partB, this.ebsrSelections.B, this.ebsrSelections.B === q.partB.answer, 'B');
    } else {
      html = `<div class="fb-head">${correct ? '✅ <strong>Correct!</strong>' : '❌ <strong>Not quite.</strong>'}</div>` +
        (whyOn ? said(q, this.selectedAnswer, correct, '') : '');
    }

    // Feedback read-aloud button; the feedback reads itself (next-waits.js holds Next until the voice is done)
    const fbBody = document.createElement('div');
    fbBody.className = 'fb-body';
    fbBody.innerHTML = html;
    fb.innerHTML = '';
    let fbSpeakBtn = null;
    if (kind !== 'none') {
      fbSpeakBtn = document.createElement('button');
      fbSpeakBtn.className = 'speak-btn';
      fbSpeakBtn.id = 'fb-speak-btn';
      fbSpeakBtn.style.cssText = 'float:left;margin:0 10px 4px 0;';
      fbSpeakBtn.textContent = '🔊';
      fbSpeakBtn.title = 'Read this aloud';
      fbSpeakBtn.onclick = () => speakSpans(fbSpeakBtn, fbBody, READ_RATE);
      fb.appendChild(fbSpeakBtn);
    }
    fb.appendChild(fbBody);

    document.getElementById('confirm-btn').classList.add('hidden');
    document.getElementById('score-text').textContent = `${getFirstName(this.studentName)} · ${this.score}`;
    this._renderStreak();
    this.saveProgress();
    this.startNextTimer();
    if (fbSpeakBtn) { stopActiveSpeech(); speakSpans(fbSpeakBtn, fbBody, READ_RATE); }
  },

  /* ── NEXT QUESTION ── */
  nextQuestion() {
    stopActiveSpeech();
    this.currentIndex++;
    // The answered item is behind us now. Left set, a save during the next
    // passage screen (30-second tick, tab hidden, page closed) would record
    // currentIndex + 1 and the resume would skip that passage's first item.
    this.questionLocked = false;
    if (this.currentIndex >= this.currentBank.length) {
      this._finishSession();
    } else {
      this._enterQuestion();
    }
  },

  /* ── FINISH SESSION ── */
  _finishSession() {
    this.finishedAt = new Date().toISOString(); logEvent('finish');
    this.stopTimerEngine();
    localStorage.removeItem(STORAGE_KEY);

    const total = bankPoints(this.currentBank);
    const pct   = Math.round((this.score / total) * 100);
    const date  = new Date();

    const scores   = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
    const attemptNum = this.currentAttemptNum || 1;

    if (!reviewMode && !SHARE_MODE) {   // a visitor's score is never saved, so no attempt lock ever starts
      scores.push({
        name:    this.studentName,
        form:    this.currentForm,
        version: (this.version || 0) + 1,
        retake:  !!this.isRetake,
        attempt: attemptNum,
        score:   this.score,
        total,
        pct,
        elapsed: this.timerSeconds,
        date:    date.toLocaleDateString(),
        time:    date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        done:    true
      });
      localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
    }

    submitScoreFinal();

    let letter = 'F', msg = "Let's practice more! 📚";
    if (pct === 100) { letter = 'A+'; msg = "⭐ PERFECT SCORE! ⭐"; }
    else if (pct >= 90) { letter = 'A'; msg = "Outstanding Work! 🌟"; }
    else if (pct >= 80) { letter = 'B'; msg = "Great Job! 👏"; }
    else if (pct >= 70) { letter = 'C'; msg = "Good Effort! 💪"; }
    else if (pct >= 60) { letter = 'D'; msg = "Keep Practicing! 🔄"; }

    this.show('end-screen');

    const partName = `${FORM_NAMES[this.currentForm]}${retakeTag(this.currentForm)}`;
    document.getElementById('end-title').textContent = `🎉 ${partName} Complete!`;
    document.getElementById('final-score-sub').textContent = SHARE_MODE
      ? `${partName} · Guest view — this score was not saved`
      : `${partName} · Try ${attemptNum} · ${this.studentName}`;
    // what opens next (the gates): the Warm Up → the Review → Test A, at 70% of the points
    const nextNote = document.getElementById('final-next');
    const opens = { W: 'the Review', R: 'Test A' }[this.currentForm];
    nextNote.textContent = SHARE_MODE || !opens ? '' : pct >= PASS_PCT
      ? `🔓 ${score70(this.score, total)} — ${opens} is open!`
      : `Get ${Math.ceil(PASS_PCT / 100 * total)} of ${total} to open ${opens}. You can try again.`;
    nextNote.classList.toggle('hidden', !nextNote.textContent);
    document.getElementById('final-msg').textContent = msg;

    const pctEl = document.getElementById('final-percent');
    pctEl.innerHTML = `${this.score}/${total}<br><small style="font-size:0.5em;color:${pct>=70?'var(--correct)':'var(--danger)'};">${pct}% · ${letter}</small>`;
    setTimeout(() => pctEl.classList.add('revealed'), 50);

    // ── Skills to reteach — grouped, most-missed first ──
    const skillSec = document.getElementById('skill-section');
    if (skillSec) {
      const breakdown = skillBreakdown(this.missedQuestions);
      if (breakdown.length) {
        const worst = breakdown[0].count;
        skillSec.classList.remove('hidden');
        document.getElementById('skill-items').innerHTML = breakdown.map(s => {
          const pctWidth = Math.round((s.count / worst) * 100);
          return `<div class="skill-row">
            <div class="skill-name">${esc(s.skill)}</div>
            <div class="skill-bar-wrap"><div class="skill-bar" style="width:${pctWidth}%"></div></div>
            <div class="skill-count">${s.count} missed</div>
          </div>`;
        }).join('');
      } else {
        skillSec.classList.add('hidden');
      }
    }

    const missedSec = document.getElementById('missed-section');
    if (this.missedQuestions.length) {
      missedSec.classList.remove('hidden');
      document.getElementById('missed-items').innerHTML =
        this.missedQuestions.map(m =>
          `<div class="missed-item">
            <div class="mi-label">${esc(m.id)}${m.skill ? ` · <span class="mi-skill">${esc(m.skill)}</span>` : ''}</div>
            <div style="margin:3px 0;">${cue(m.q)}</div>
            <div>Your answer: <span style="color:var(--danger);">${choiceHTML(m.yourAnswer)}</span></div>
            <div>✅ Correct: <strong style="color:var(--correct);">${choiceHTML(m.correct)}</strong></div>
            ${m.explanation ? `<div style="margin-top:5px;font-size:0.85rem;color:#555;font-style:italic;">💡 ${esc(m.explanation)}</div>` : ''}
          </div>`
        ).join('');
    } else {
      missedSec.classList.add('hidden');
    }

    if (pct >= 70) startConfetti(pct);
  },

  /* ── SPEAK QUESTION ── */
  speakQuestion() {
    const qBtn = document.getElementById('speak-q-btn');
    speakSpans(qBtn, document.getElementById('question-text'), READ_RATE);
  },

  /* ── SCORES ── */
  showScores(autoShow = false) {
    this.show('scoreboard-screen');
    const teacherBtns = document.getElementById('teacher-score-btns');
    if (teacherBtns) teacherBtns.style.display = 'none';   // (Mr. O's site shows them to his own sign-in; this copy has no teacher sign-in)
    if (!reviewMode) this._startScoreLock(autoShow ? 60 : 0);

    const all    = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
    const listEl = document.getElementById('score-list');
    const noEl   = document.getElementById('no-scores-msg');

    if (!all.length) {
      listEl.innerHTML = '';
      noEl.style.display = 'block';
      return;
    }
    noEl.style.display = 'none';

    const forms = FORMS;
    // a student sees their own tries (Mrs. Wright's copy has no teacher sign-in; her class's scores are on 📊 Class Scores)
    const mine = all.filter(s => s.name === this.studentName);

    const summaryCards = forms.map(form => {
      const best = mine.filter(s => s.form === form && s.done)
        .reduce((b, r) => (!b || r.pct > b.pct) ? r : b, null);
      if (!best) {
        return `<div class="sb-summary-card">
          <div class="sb-summary-label">${FORM_NAMES[form]}</div>
          <div class="sb-summary-grade" style="color:#ccc;">—</div>
          <div class="sb-summary-score" style="color:#aaa;">Not yet completed</div>
        </div>`;
      }
      const grade = letterGrade(best.pct);
      const gc = best.pct>=90?'#27ae60':best.pct>=80?'#2980b9':best.pct>=70?'#f39c12':best.pct>=60?'#e67e22':'#e74c3c';
      return `<div class="sb-summary-card">
        <div class="sb-summary-label">${FORM_NAMES[form]}</div>
        <div class="sb-summary-grade" style="color:${gc};">${grade}</div>
        <div class="sb-summary-score">${best.score}/${best.total} · ${best.pct}%</div>
        <div class="sb-summary-attempt">Best of ${mine.filter(s=>s.form===form&&s.done).length} tr${mine.filter(s=>s.form===form&&s.done).length === 1 ? 'y' : 'ies'}</div>
      </div>`;
    }).join('');

    const details = forms.map(form => {
      const rows = mine.filter(s => s.form === form && s.done);
      if (!rows.length) return '';
      return `<h3 style="color:var(--primary);margin:22px 0 8px;border-bottom:2px solid #e0e0e0;padding-bottom:6px;">${FORM_NAMES[form]}</h3>
        <table class="scoreboard-table">
          <thead><tr><th>Try</th>${versionCount(form) > 1 ? '<th>Take</th>' : ''}<th>Score</th><th>%</th><th>Grade</th><th>Time</th><th>Date</th></tr></thead>
          <tbody>${rows.map(r => {
            const grade = letterGrade(r.pct);
            const cls   = r.pct>=90?'score-good':r.pct>=70?'score-ok':'score-bad';
            return `<tr>
              <td>${r.attempt || 1}${r.retake ? ' (Retake)' : ''}</td>
              ${versionCount(form) > 1 ? `<td>${r.version || 1}</td>` : ''}
              <td>${r.score}/${r.total}</td>
              <td class="${cls}">${r.pct}%</td>
              <td class="${cls}" style="font-weight:800;">${grade}</td>
              <td>${r.time||'—'}</td>
              <td>${r.date}</td>
            </tr>`;
          }).join('')}</tbody>
        </table>`;
    }).join('');

    listEl.innerHTML = `
      <div style="margin-bottom:6px;font-size:0.8rem;font-weight:700;color:#888;text-transform:uppercase;letter-spacing:1px;">Your Best Scores</div>
      <div class="sb-summary-row">${summaryCards}</div>
      <div style="margin-top:24px;">${details}</div>`;
  },

  _startScoreLock(secs) {
    const bar     = document.getElementById('sb-lock-bar');
    const fill    = document.getElementById('sb-lock-fill');
    const count   = document.getElementById('sb-lock-count');
    const buttons = document.querySelectorAll('#scoreboard-screen button:not(#sb-lock-bar button)');
    if (!secs || secs <= 0) { if (bar) bar.classList.add('hidden'); return; }
    bar.classList.remove('hidden');
    fill.style.width = '100%';
    count.textContent = secs;
    buttons.forEach(b => { b.disabled = true; b.style.opacity = '0.4'; });
    let remaining = secs;
    const iv = setInterval(() => {
      remaining--;
      count.textContent = remaining;
      fill.style.width = (remaining / secs * 100) + '%';
      if (remaining <= 0) unlock();
    }, 1000);
    const unlock = () => {   // the lock's end — and ⏩ Skip the wait on a Try-it run
      clearInterval(iv);
      if (this._scoreUnlock === unlock) this._scoreUnlock = null;
      bar.classList.add('hidden');
      buttons.forEach(b => { b.disabled = false; b.style.opacity = '1'; });
    };
    this._scoreUnlock = unlock;
  },

  clearScores() {
    const panel = document.getElementById('clear-confirm-panel');
    panel.classList.remove('hidden');
    document.getElementById('clear-pin-input').value = '';
    document.getElementById('clear-pin-error').textContent = '';
    setTimeout(() => document.getElementById('clear-pin-input').focus(), 80);
  },

  confirmClearScores() {
    const pin = document.getElementById('clear-pin-input').value.trim();
    if (!pin) return;
    document.getElementById('clear-pin-error').textContent = '⏳ Checking…';
    checkTeacherPin(pin).then(r => {
      if (r === 'ok') {
        localStorage.removeItem(SCORES_KEY);
        document.getElementById('clear-pin-error').textContent = '';
        document.getElementById('clear-confirm-panel').classList.add('hidden');
        this.showScores();
      } else {
        document.getElementById('clear-pin-error').textContent = PIN_SAYS[r];
        document.getElementById('clear-pin-input').value = '';
        document.getElementById('clear-pin-input').focus();
      }
    });
  },

  cancelClearScores() {
    document.getElementById('clear-confirm-panel').classList.add('hidden');
  },

  printResults() {
    const all = JSON.parse(localStorage.getItem(SCORES_KEY) || '[]');
    if (!all.length) { alert('No scores to print yet!'); return; }
    const rows = FORMS.flatMap(form =>
      all.filter(s => s.form === form).map(r => {
        const cc  = r.pct >= 80 ? 'good' : r.pct >= 60 ? 'ok' : 'bad';
        return `<tr>
          <td>${esc(r.name||'—')}</td>
          <td>${FORM_NAMES[form]}${r.retake ? ' — Retake' : ''}${versionCount(form) > 1 ? ' · Take ' + (r.version || 1) : ''}</td>
          <td>Try ${r.attempt || 1}</td>
          <td>${r.score}/${r.total}</td>
          <td class="${cc}">${r.pct}%</td>
          <td>${r.time||'—'}</td>
          <td>${r.date}</td>
        </tr>`;
      })
    ).join('');
    const html = `<html><head><title>${SITE_TITLE} · Score Report</title>
      <style>body{font-family:Arial;padding:20px;}h2{color:#6b21a8;}
      table{width:100%;border-collapse:collapse;margin-top:12px;}
      th,td{border:1px solid #ccc;padding:8px 12px;text-align:center;}
      th{background:#6b21a8;color:white;}
      .good{color:green;font-weight:bold;}.ok{color:orange;font-weight:bold;}.bad{color:red;font-weight:bold;}</style>
      </head><body>
      <h2>🔍 ${SITE_TITLE} · Score Report</h2>
      <p>Smarter Balanced FIAB Practice · Reading Informational Text · ${STANDARD} · Mrs. Wright's 4th Grade · Printed: ${new Date().toLocaleString()}</p>
      <table><tr><th>Name</th><th>Part</th><th>Try</th><th>Score</th><th>%</th><th>Time</th><th>Date</th></tr>${rows}</table>
      </body></html>`;
    const w = window.open('', '_blank');
    w.document.write(html); w.document.close(); w.print();
  },

  /* ── END SCREEN ACTIONS ── */
  tryAgain() {
    stopConfetti();
    this.timerSeconds = 0;
    this.show('start-screen');
    document.getElementById('welcome-panel').classList.add('hidden');
    document.getElementById('student-login-panel').classList.remove('hidden');
    applyFormLocks(this.studentName);
    this.checkResume();
  },

  /* Marcos 10/14: "Back to …" keeps a signed-in student signed in; only Sign Out starts over. */
  backToMenu() {
    if (!this.studentName) { this.restart(); return; }
    this.tryAgain();
  },

  restart() {
    stopConfetti();
    this.stopTimerEngine();
    this.timerSeconds   = 0;
    this.studentName    = '';
    loggedInName        = '';
    unlockedForms       = new Set();
    retakeFor           = '';
    document.getElementById('first-name').value = '';
    document.getElementById('last-name').value = '';
    document.getElementById('form-select-section').classList.add('hidden');
    document.getElementById('resume-container').classList.add('hidden');
    document.getElementById('login-error').textContent = '';
    const loginCard = document.getElementById('login-step-card');
    if (loginCard) loginCard.classList.remove('hidden');
    this.show('start-screen');
    document.getElementById('welcome-panel').classList.remove('hidden');
    document.getElementById('student-login-panel').classList.add('hidden');
  },

  /* ── GLOBAL PIN MODAL ── */
  showPinModal(title, msg, onSuccess) {
    if (SHARE_MODE) { if (onSuccess) onSuccess(''); return; }   // a guest view sends nothing to a sheet: no PIN to check
    pinModalCallback = onSuccess;
    pinModalBusy = false;
    document.getElementById('pin-modal-title').textContent = title;
    document.getElementById('pin-modal-msg').textContent   = msg;
    document.getElementById('pin-modal-input').value       = '';
    document.getElementById('pin-modal-error').textContent = '';
    document.getElementById('pin-modal').classList.remove('hidden');
    setTimeout(() => document.getElementById('pin-modal-input').focus(), 80);
  },

  confirmPinModal() {
    const input = document.getElementById('pin-modal-input'), err = document.getElementById('pin-modal-error');
    const pin = input.value.trim();
    if (!pin || pinModalBusy) return;
    pinModalBusy = true;
    const asked = pinModalCallback;
    err.style.color = '#555'; err.textContent = '⏳ Checking…';
    checkTeacherPin(pin).then(r => {
      pinModalBusy = false;
      if (pinModalCallback !== asked) return;             // cancelled (or another PIN box opened) meanwhile
      err.style.color = '';
      if (r === 'ok') {
        err.textContent = '';
        document.getElementById('pin-modal').classList.add('hidden');
        pinModalCallback = null;
        if (asked) asked(pin);
      } else {
        err.textContent = PIN_SAYS[r];
        input.value = '';
        input.focus();
      }
    });
  },

  cancelPinModal() {
    document.getElementById('pin-modal').classList.add('hidden');
    pinModalCallback = null;
    pinModalBusy = false;
  }
};

/* ── LEAVING ENDS THE READ-ALOUD ──────────────────────
   Marcos 10/23 (the QPS hub): "if I leave I still hear the read aloud". Another tab or leaving the
   site ends everything being read — the Read Aloud screen, a question, a Listen — for good, not
   just the sentence being said (the Read Aloud screen used to go on to its next sentence). */
function hushReadAloud() {
  introToken++; clearTimeout(introTimer);
  stopActiveSpeech();
}
window.addEventListener('pagehide', hushReadAloud);
document.addEventListener('visibilitychange', () => { if (document.hidden) hushReadAloud(); });

/* ── VISIBILITY / UNLOAD ─────────────────────────────── */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (!app.timerOn) return;
    tabSwitchCount++;
    logEvent('leave');
    app.stopTimerEngine();
    app.saveProgress();
    if (app.instructInterval) { clearInterval(app.instructInterval); }
    if (app.readInterval)     { clearInterval(app.readInterval); app.readInterval = null; app._readLockPaused = true; }
    app._wasTimerRunning = true;
  } else {
    if (!app._wasTimerRunning) return;
    app._wasTimerRunning = false;
    logEvent('return');
    const warnBanner = document.getElementById('tab-warning-banner');
    if (warnBanner) warnBanner.classList.remove('hidden');
    app.stopTimerEngine();
    app.timerInterval = setInterval(() => {
      app.timerSeconds++;
      app._tickTimer();
      if (app.timerSeconds % 30 === 0) app.saveProgress();
    }, 1000);
    app.timerOn = true;
    // The read lock stopped while the page was hidden; start it over so the
    // answers unlock again (left alone they stayed locked until a refresh).
    if (app._readLockPaused) { app._readLockPaused = false; app.startReadTimer(); }
  }
});

window.addEventListener('beforeunload', () => {
  if (app.timerOn) logEvent('close');
  if (app.timerOn) app.saveProgress();
});

/* ── CONFETTI ────────────────────────────────────────── */
const canvas = document.getElementById('confetti-canvas');
const ctx    = canvas.getContext('2d');
let particles = [], animId = null;

function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resize); resize();

function startConfetti(pct) {
  particles = [];
  let count, cols;
  if (pct === 100) {
    count = 300;
    cols = ['#FFD700','#FFA500','#FFFACD','#f39c12','#ffffff','#FFD700'];
  } else if (pct >= 90) {
    count = 220;
    cols = ['#6b21a8','#9b59b6','#2ecc71','#3498db','#e67e22','#e74c3c','#FFD700'];
  } else if (pct >= 80) {
    count = 160;
    cols = ['#6b21a8','#9b59b6','#2ecc71','#3498db','#e74c3c','#f39c12'];
  } else {
    count = 80;
    cols = ['#6b21a8','#9b59b6','#7f8c8d','#95a5a6','#bdc3c7'];
  }
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      c: cols[~~(Math.random() * cols.length)],
      s: Math.random() * 5 + 3,
      d: Math.random() * 5 + 2,
      r: Math.random() * Math.PI * 2
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r += 0.05);
    ctx.fillStyle = p.c; ctx.fillRect(-p.s/2, -p.s/2, p.s, p.s);
    ctx.restore();
    p.y += p.d; p.x += Math.sin(p.r) * 1.5;
    if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
  });
  animId = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  if (animId) cancelAnimationFrame(animId);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  animId = null;
}

/* ── BOOT ────────────────────────────────────────────── */
document.title = SITE_TITLE;
fillCounts();
app.init();
if (TEACH) app._teachReady();                                              // a Try-it link from the Teacher screen
// #teacher (back from a Try-it): Class Scores, once class-scores.js (loaded after this file) is in
else if (location.hash === '#teacher' && teacherUnlocked()) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => app.openTeacher());
  else app.openTeacher();
}

/* ── CLOSED-TO-STUDENTS LOCK ────────────────────────── */
(function applyReviewLock() {
  if (ANY_OPEN || SHARE_MODE) return;
  const btn = document.querySelector('.lgs-btn');
  if (!btn) return;
  btn.disabled = true;
  btn.classList.add('locked');
  btn.textContent = '🔒 Not Open Yet';
  const note = document.createElement('p');
  note.className = 'locked-note';
  note.textContent = "Mrs. Wright will let you know when this review is ready!";
  btn.insertAdjacentElement('afterend', note);
})();

/* ── A KEY ON A HIDDEN BUTTON DOES NOTHING (10/27/2026) ──
   After a tap the keyboard stays on that button, even once it is hidden, so Enter or Space pressed it
   again: a right answer counted twice (13 of 12 on Vocab Practice) and Next skipped a question.
   Enter and Space on a button that is hidden or turned off are now ignored. */
['keydown', 'keyup'].forEach(type => document.addEventListener(type, e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = document.activeElement;
  if (el && el.tagName === 'BUTTON' && (el.disabled || !el.getClientRects().length)) {
    e.preventDefault();
    e.stopPropagation();
  }
}, true));

/* ── PICK UP ON ANY COMPUTER (Marcos 11/12: "i want the kids to have the same experience that they have at home to be
   like they were logging on at school") — spot-sync.js (the same file on every site) keeps a copy of this site's save
   (STORAGE_KEY) on the sheet. At sign-in, checkResume waits for the sheet once (the menu held, "Looking for your saved
   work…") and the copy that is further along is the one "Welcome back! Resume Where I Left Off" shows. */
if (window.SpotSync) SpotSync.init({
  site: 'sbac-inferences-info-fiab-wright', key: STORAGE_KEY, url: SHEET_URL, app,   // her sheet allows only her sites
  who: () => loggedInName,
  skip: () => SHARE_MODE || reviewMode,
  // a save of these questions only: one from before the words changed is never brought back
  usable: s => Array.isArray(s.currentBank) && s.currentBank.length > 0 && saveIsCurrent(s),
  // finished parts follow the student too (Marcos 11/12: "Make finished parts and unlocks follow kids across computers next?" → "Yes, build it")
  records: [{ key: SCORES_KEY }],
  refresh: name => applyFormLocks(name)
});

/* ── TESTS ARE TAKEN AT SCHOOL (Marcos 11/12/2026: "allow the kids to do the reviews only and make all of those [tests]
   off limits" at home → "I like your time idea") ──
   school-clock.js (the same file on every test site) says whether it is the school day: Monday–Friday, 8:40 AM–3:10 PM
   (12:50 PM on early-dismissal days), by the clock of the site's own address, not the computer's. Outside it
   Test A and Test B (and their retakes) are shut — each button reads "At school only" — and a test started at
   school waits for the next school day (its Resume button is shut, with a note). The Warm Up and the Review stay open at
   home. A test already on the screen at 3:10 goes on. The guest view (?share=), Try it and Teacher Access are never shut. */
const SCHOOL_NOTE = 'You finish the test at school. It opens on school days from 8:40 to 3:10.';
function atSchoolNow() { return !window.SchoolClock || SchoolClock.atSchool(); }
function schoolOnly(form) { return !SHARE_MODE && isTest(form) && testFlag(form) && !atSchoolNow(); }
// The "Welcome back" box: a saved TEST outside the school day — Resume shut, a note under it
function markSchoolResume() {
  const rc = document.getElementById('resume-container');
  const btn = rc && rc.querySelector('.resume-btn');
  if (!btn) return;
  let data = null;
  try { data = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch (e) { data = null; }
  const shut = !!data && !rc.classList.contains('hidden') && schoolOnly(data.currentForm);
  btn.disabled = shut;
  btn.classList.toggle('locked', shut);
  let note = document.getElementById('resume-school-note');
  if (shut && !note) {
    note = document.createElement('p');
    note.id = 'resume-school-note';
    note.className = 'locked-note';
    note.textContent = '🏫 ' + SCHOOL_NOTE;
    btn.insertAdjacentElement('afterend', note);
  } else if (!shut && note) note.remove();
}
function applySchoolLock() {
  if (loggedInName && !SHARE_MODE) applyFormLocks(loggedInName);
  markSchoolResume();
}
if (window.SchoolClock) SchoolClock.whenKnown(applySchoolLock);
setInterval(applySchoolLock, 30000);

/* the teacher/admin guest link (share.js, Marcos 11/13): its 🧑‍🏫 Teacher / admin guest button opens Class Scores with
   invented students (class-scores.js), no PIN */
if (window.SHARE_TEACHER) window.SHARE_OPEN_TEACHER = () => app.openTeacher();
