/* ═══════════════════════════════════════════════════════
   📊 CLASS SCORES — Mrs. Wright's copy of the Grade 4 Inferences (Informational) FIAB site (12/7/2026)
   Marcos: "Yes, build it" — her own copy of his site, made the way her copy of his Base Ten site was. This is her Base
   Ten copy's Class Scores (sbac-base-ten-iab-wright/class-scores.js), for this site's four parts and its questions:
   - Working now: who is in the middle of a part, the question they are on (their own order), the points right so far,
     how long ago (the site saves after every answer); a box per question (tap one: that student's question, pick and
     right answer) and the misses so far, one question a line;
   - Scores: one row per student; each part = 1st try → latest try, how many tries, the best (a test retake is a try);
   - Question heat map: a part · 1st try or latest try; one row per student who finished it, one column per question
     (1–10, the real FIAB's order); ✓ right, ✗ missed; the bottom row = % of those students who got it right. A TWO-PART
     question (3, 4, 6, 7) counts right only when BOTH parts are right; the score column is the site's own score (each
     part its own point: 14 points). Colors: green ≥ 80 · yellow ≥ 60 · orange ≥ 40 · red below (the G3/G5/G6 Inferences
     sites' lines — no real report exists for this FIAB, so it has no real color lines);
   - ⭐ Top 3 / 🔁 Bottom 3: the questions the most / the fewest students got right (a tie goes to the earlier question).
   - 🔎 WHAT EACH STUDENT PICKED: every ✓ / ✗ and every question number is a button. A ✗ opens that student's own
     question (a Warm Up or Review take has its own passages), what they picked in each part they missed, the Why they
     heard for that pick, and the right answer. A question number opens what everyone picked: who got it right, each
     wrong answer (Part A / Part B) with how many picked it and who (the most picked is marked when 2 or more picked it).
   - ✏️ FIX A NAME: a student who typed their name wrong shows up as another student; with her PIN, her sheet moves
     every row of that name to the right name (her sheet's 'rename').
   - 🔄 updates by itself every 20 seconds while it shows; 📐 a standards heat map (RI.4.1 / RI.4.2, from each part's
     skill in data/if2_skills.js — the same skill → standard map as Mr. O's dashboard); ⏱ each try's time and how many
     times the student left the page.
   Read from Mrs. Wright's Corner with her PIN ('scores'). Only ✏️ Fix a name writes, and only the Student column.
   A miss is saved per part ("[W03.A] …"); the columns follow the question numbers, whatever order a student met the
   passages in, and whichever take of a Warm Up or Review they had (every take asks the same kind of question at each
   number, from its own passage).
   Uses script.js: app, SHEET_URL, FORMS, FORM_NAMES, gameKey, setOf, takesOf, versionCount, skillFor, missText,
   missEntry, plainCue, cue, rich, choiceHTML, tidyName, nameProblem, formOpen, SHARE_MODE, givenTeacherPin /
   rememberTeacherPin / TEACHER_PIN_KEY, stopActiveSpeech.
═══════════════════════════════════════════════════════ */
(function () {
  const SCORES_WAIT_MS = 25000;
  const AUTO_MS = 20000;        // 🔄 Class Scores asks her sheet again this often while it is showing
  const NOW_SLACK_MS = 60000;   // a try's last "in progress" save can reach the sheet just after its finish
  let autoTimer = null;
  const PART_OF = {};
  FORMS.forEach(f => { PART_OF[gameKey(f)] = f; });
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = id => document.getElementById(id);

  let classList = [];
  let heatPart = 'W';
  let heatMode = 'latest';
  // the rows' order: 'name' A–Z, or by score. Tap Score: highest first, tap again: lowest first; tap Student: back to
  // A–Z. Kept through the 20-second updates and the part tabs.
  let heatSort = 'name';
  const SORTS = { 'score-down': (a, b) => b.t.pct - a.t.pct, 'score-up': (a, b) => a.t.pct - b.t.pct };
  let loadToken = 0;
  let heatDone = [];    // the showing heat map's students: { name, t } (t = the try shown, with its misses)
  let heatStats = [];   // the showing heat map's per-question numbers

  const atOf = r => Date.parse(r.at || '') || 0;                          // when her sheet got the row
  const finishOf = r => Date.parse(r.finishedAt || '') || atOf(r);        // when the student finished
  const keyOf = name => String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
  // a part's questions in the real FIAB's order (take 1: the ids and the question shown); every take has the same ids
  const spotsOf = part => setOf(part, 0).items.slice().sort((a, b) => a.n - b.n);
  const versionsOf = part => takesOf(part).map(t => t.items || []);
  // the scored parts of a question: a two-part question has Part A and Part B (each its own point), the rest one
  const partsOf = q => (q.type === 'ebsr'
    ? [{ id: `${q.id}.A`, key: 'A', d: q.partA, idx: 0 }, { id: `${q.id}.B`, key: 'B', d: q.partB, idx: 1 }]
    : [{ id: q.id, key: '', d: q, idx: 0 }]);
  const takeWord = part => (versionsOf(part).length > 1 ? 'Take 1 of this question' : 'The question');
  /* 🟩🟨🟧🟥 no real report exists for this FIAB (Marcos 11/30: "we didn't do the Inferences Informational FIAB last
     year"), so these are the G3/G5/G6 Inferences (Informational) sites' lines: green ≥ 80, yellow ≥ 60, orange ≥ 40. */
  const heatClass = pct => (pct >= 80 ? 'h-hi' : pct >= 60 ? 'h-mid' : pct >= 40 ? 'h-low' : 'h-bad');

  // "[W03.A] (Skill) … (picked: …) (right: …) | [W01] …" → the PARTS missed: { W03.A, W01 }
  function missedPartsOf(wrongQuestions) {
    return new Set(String(wrongQuestions || '').split(' | ')
      .map(e => (/^\[([A-Z]\d+(?:\.[AB])?)\]/.exec(e.trim()) || [])[1])
      .filter(Boolean));
  }
  // → the QUESTIONS missed: a two-part question with either part missed is missed (right only when both are right)
  function missedOf(wrongQuestions) {
    return new Set([...missedPartsOf(wrongQuestions)].map(id => id.replace(/\.[AB]$/, '')));
  }
  /* Each miss in words: "[W03.A] (Skill) question (picked: …) (right: …)" → { id: 'W03', part: 'A', q, picked, right }.
     One with nothing picked has no "(picked: …)". */
  function parseMisses(wrongQuestions) {
    return String(wrongQuestions || '').split(' | ').map(entry => {
      const m = /^\[([A-Z]\d+)(?:\.([AB]))?\]\s*(?:\([^)]*\)\s*)?([\s\S]*)$/.exec(entry.trim());
      if (!m) return null;
      let rest = m[3], picked = '', right = '';
      const r = /\s?\(right: ([\s\S]*)\)$/.exec(rest);
      if (r) { right = r[1]; rest = rest.slice(0, r.index); }
      const p = /\s?\(picked: ([\s\S]*)\)$/.exec(rest);
      if (p) { picked = p[1]; rest = rest.slice(0, p.index); }
      return { id: m[1], part: m[2] || '', q: rest.trim(), picked, right };
    }).filter(Boolean);
  }
  const partData = (q, key) => (key ? q['part' + key] : (q.type === 'ebsr' ? null : q));
  /* The question a miss was on: the take whose words match what the student saw — the question, and the pick among its
     choices (a Review's two takes can ask in the same words, from different passages). { q, v (1–2), d: the part }, or
     null when no take matches (the site's questions changed since). */
  function questionOf(part, e) {
    const vs = versionsOf(part);
    let byWords = null;
    for (let v = 0; v < vs.length; v++) {
      const q = (vs[v] || []).find(x => x.id === e.id);
      const d = q && partData(q, e.part);
      if (!d || missText(plainCue(d.q)) !== e.q) continue;
      const hit = { q, v: v + 1, d };
      if (!e.picked || d.choices.some(c => missText(c) === e.picked)) return hit;
      if (!byWords) byWords = hit;
    }
    return byWords;
  }
  // What the student heard for this pick: the Why the site read after it (each choice has its own)
  function whyHeard(found, e) {
    const d = found && found.d;
    if (!d || !d.why || !e.picked) return '';
    const c = d.choices.find(x => missText(x) === e.picked);
    return c != null && d.why[c] ? d.why[c] : '';
  }
  // The right answer to a miss: saved with it, else the matching take's
  function rightOf(found, e) {
    if (e.right) return e.right;
    return found ? missText(found.d.answer) : '';
  }

  /* One entry per student (names matched without case or extra spaces); per part: every finished try (oldest first),
     the first, the latest and the best, and "now" = a try still going (unless one was finished after it). */
  function groupStudents(rowsByPart) {
    const students = {};
    FORMS.forEach(part => (rowsByPart[part] || []).forEach(r => {
      const k = keyOf(r.name);
      if (!k) return;
      const st = students[k] || (students[k] = { name: tidyName(r.name), parts: {} });   // shown the way the site writes a name
      const c = st.parts[part] || (st.parts[part] = { bySession: {}, tries: [], now: null });
      if (r.done) {
        if (Number(r.total) > 0) c.bySession[r.sessionId || ('row' + Object.keys(c.bySession).length)] = r;   // a save sent twice counts once
      } else if (!c.now || atOf(r) > atOf(c.now)) c.now = r;
    }));
    Object.keys(students).forEach(k => {
      const st = students[k];
      Object.keys(st.parts).forEach(part => {
        const c = st.parts[part];
        c.tries = Object.keys(c.bySession).map(id => {
          const r = c.bySession[id];
          return Object.assign({}, r, { pct: Math.round(Number(r.score) / Number(r.total) * 100), missed: missedOf(r.wrongQuestions),
            missedParts: missedPartsOf(r.wrongQuestions), misses: parseMisses(r.wrongQuestions), retake: /Retake/.test(r.form || '') });
        }).sort((a, b) => finishOf(a) - finishOf(b));
        c.first = c.tries[0] || null;
        c.latest = c.tries[c.tries.length - 1] || null;
        c.best = c.tries.reduce((b, t) => (!b || t.pct > b.pct ? t : b), null);
        const lastSaved = c.tries.reduce((m, t) => Math.max(m, atOf(t)), 0);
        if (c.now && c.tries.length && atOf(c.now) <= lastSaved + NOW_SLACK_MS) c.now = null;
        if (!c.tries.length && !c.now) delete st.parts[part];
      });
      if (!Object.keys(st.parts).length) delete students[k];
    });
    return Object.values(students).sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  }

  function ago(ms) {
    const mins = Math.round((Date.now() - ms) / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins} min ago`;
    if (mins < 24 * 60) return `${Math.round(mins / 60)} hr ago`;
    return new Date(ms).toLocaleDateString();
  }
  const when = ms => `${new Date(ms).toLocaleDateString()} at ${new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`;
  const pctHTML = t => `<span class="cs-pct ${heatClass(t.pct)}">${t.pct}%</span>`;
  /* Where a student is: "on question 7 of 10" — the question of the student's own order (each student meets the passages
     in their own order), as the student's screen says it. Numbers only: a row's "on" comes from a student's computer. */
  const onText = r => {
    const q = Math.floor(Number(r.on && r.on.q)), of = Math.floor(Number(r.on && r.on.of));
    if (!(q > 0 && of > 0)) return 'just started';
    return `on question ${Math.min(q, of)} of ${of}`;
  };
  const tryWord = () => (heatMode === 'first' ? '1st try' : 'latest try');
  // ⏱ a try's seconds on the site's own clock (it runs while the student is on that part) → words. Numbers only:
  // a row comes from a student's computer. Her sheet keeps a missing time as 0, and no finished try takes 0 seconds → "—".
  const blank = v => v === '' || v == null;
  const timeText = s => {
    const n = Math.floor(Number(s));
    if (blank(s) || !isFinite(n) || n <= 0) return '—';
    if (n < 60) return 'under 1 min';
    const m = Math.round(n / 60);
    return m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr ${m % 60} min`;
  };
  const leftText = v => {
    const n = Math.floor(Number(v));
    return blank(v) || !isFinite(n) || n < 0 ? '—' : String(n);
  };

  /* 📍 RIGHT NOW: for a student in the middle of a part — a ✓ / ✗ box per question in the FIAB's order (her sheet hands
     over each part's answer so far), the questions missed so far in the words the student saw, the points right so far. */
  function liveAnswers(r) {
    const out = {};
    (Array.isArray(r.answers) ? r.answers : []).forEach(a => { if (Array.isArray(a) && a[0]) out[String(a[0])] = Number(a[1]) ? 1 : 0; });
    missedPartsOf(r.wrongQuestions).forEach(id => { out[id] = 0; });   // a miss is a miss
    return out;
  }
  // one question: 1 = every part right, 0 = a part missed, null = not answered yet
  function qMark(answers, q) {
    const xs = partsOf(q).map(p => answers[p.id]);
    if (xs.every(x => x == null)) return null;
    return xs.every(x => x === 1) ? 1 : 0;
  }
  const partsRight = (answers, q) => partsOf(q).filter(p => answers[p.id] === 1).length;
  /* 📊 SCORE SO FAR: the points right ÷ the points answered so far (never ÷ all 14). The site adds 1 to the score for each
     part right and saves each part missed, so answered = score + parts missed. The list's order uses the same share. */
  function liveScore(r) {
    const right = Math.max(0, Math.floor(Number(r.score)) || 0);
    return { right, answered: right + missedPartsOf(r.wrongQuestions).size };
  }
  function liveShare(r) {
    const s = liveScore(r);
    return s.answered ? s.right / s.answered : 1;
  }
  function soFarHTML(r) {
    const s = liveScore(r);
    if (!s.answered) return 'no answers yet';
    const pct = Math.round(s.right / s.answered * 100);
    return `${s.right} of ${s.answered} points right so far <span class="cs-pct ${heatClass(pct)}" title="Points right out of the points answered so far">${pct}%</span>`;
  }
  /* 🔎 TAP A BOX: every box is a button. It opens a box right under that student's row, like the heat map's ✓ / ✗ do
     for a finished try: a ✗ = the question the student saw, what they picked, the Why they heard, the right answer;
     a ✓ = got it right (both parts of a two-part question); an empty box = not answered yet. */
  const liveKey = w => `${keyOf(w.name)}|${w.part}`;
  let workingList = [];   // the Working now list on the screen: { name, part, r }
  let liveOpen = null;    // the open box: { key, q } (q = 0-based question)
  function liveStrip(w) {
    const a = liveAnswers(w.r), k = esc(liveKey(w));
    return `<span class="cs-strip" role="group" aria-label="${esc(w.name)}: each question so far. Tap one to see it.">${spotsOf(w.part).map((q, i) => {
      const x = qMark(a, q);
      const half = x === 0 && partsRight(a, q) > 0 ? ' (1 of 2 parts right)' : '';
      return `<button type="button" class="cs-sq ${x == null ? 'sq-wait' : x ? 'sq-ok' : 'sq-miss'}" data-live="${k}" data-q="${i}" aria-expanded="false" title="${esc(w.name)} · question ${i + 1}: ${x == null ? 'not answered yet' : x ? 'right' : 'wrong' + half}"><i>${i + 1}</i>${x == null ? '' : x ? '✓' : '✗'}</button>`;
    }).join('')}</span><div class="cs-qbox cs-livebox" data-live-box="${k}" hidden></div>`;
  }
  // The question as a box shows it: its passage, its words (both parts), every choice with the right one ✅
  function askHTML(part, q) {
    const P = setOf(part, 0).passages[q.p];
    const list = d => `<ul class="key-choices">${d.choices.map(c => `<li class="${c === d.answer ? 'key-right' : ''}">${choiceHTML(c)}${c === d.answer ? ' ✅' : ''}</li>`).join('')}</ul>`;
    const body = q.type === 'ebsr'
      ? `<p class="key-note">${esc(q.intro)}</p><p class="key-ask"><span class="cs-part-tag">Part A</span> ${cue(q.partA.q)}</p>${list(q.partA)}` +
        `<p class="key-ask"><span class="cs-part-tag">Part B</span> ${cue(q.partB.q)}</p>${list(q.partB)}`
      : `<p class="key-ask">${cue(q.q)}</p>${list(q)}`;
    return `<div class="cs-qbox-ask"><p class="cs-qbox-label">${takeWord(part)}</p>${P ? `<p class="cs-qbox-passage">📖 ${rich(P.title)}</p>` : ''}${body}</div>`;
  }
  // The box for question i (0-based) of one student working now
  function liveBoxHTML(w, i) {
    const q = spotsOf(w.part)[i];
    const a = liveAnswers(w.r);
    const x = qMark(a, q);
    const first = String(w.name).split(' ')[0];
    const mine = parseMisses(w.r.wrongQuestions).filter(e => e.id === q.id);
    const half = q.type === 'ebsr' && x === 0 && partsRight(a, q) > 0 ? ' · 1 of 2 parts right' : '';
    const who = x === 0
      ? (mine.some(e => e.picked)
        ? `<div class="cs-student no"><p><b>${esc(w.name)}</b> ✗ missed it <span>(working now)</span>${half}</p>${mine.map(e => missHTML(w.part, e, first)).join('')}</div>`
        : `<div class="cs-student no"><p><b>${esc(w.name)}</b> ✗ missed it <span>(working now)</span>${half} · no answer saved for this question.</p></div>`)
      : x === 1
        ? `<div class="cs-student ok"><p><b>${esc(w.name)}</b> ✓ got it right <span>(working now)</span></p></div>`
        : `<div class="cs-student wait"><p><b>${esc(w.name)}</b> has not answered it yet.</p></div>`;
    return `<div class="cs-qbox-head"><b>Question ${i + 1}</b><span class="cs-qbox-skill">${esc(skillLine(q))}</span>
        <button type="button" class="cs-qbox-x" data-live-close aria-label="Close question ${i + 1}">✕</button></div>
      ${who}
      ${askHTML(w.part, q)}`;
  }
  // a question's skill (a two-part question: Part A's · Part B's)
  const skillLine = q => partsOf(q).map(p => skillFor(q, p.idx)).filter((s, k, all) => s && all.indexOf(s) === k).join(' · ');
  // Open the box for one student's question i, or close it when that one is already open
  function toggleLive(key, i) {
    liveOpen = liveOpen && liveOpen.key === key && liveOpen.q === i ? null : { key, q: i };
    drawLive();
  }
  // Show the open box (if its student is still working now) under that student; mark its button
  function drawLive() {
    const w = liveOpen ? workingList.find(x => liveKey(x) === liveOpen.key) : null;
    if (!w || !spotsOf(w.part)[liveOpen.q]) liveOpen = null;
    document.querySelectorAll('#class-screen .cs-livebox').forEach(box => {
      const on = !!liveOpen && box.dataset.liveBox === liveOpen.key;
      box.innerHTML = on ? liveBoxHTML(w, liveOpen.q) : '';
      box.hidden = !on;
    });
    document.querySelectorAll('#class-screen .cs-sq[data-live]').forEach(b => {
      const on = !!liveOpen && b.dataset.live === liveOpen.key && b.dataset.q === String(liveOpen.q);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
  }
  /* The misses so far, easy to read: one question a line, in the FIAB's order; each part missed on its own line
     ("Part A: …"); what the student picked and the right answer after each. */
  function liveMissed(w) {
    const spots = spotsOf(w.part).map(q => q.id);
    const byId = {};
    parseMisses(w.r.wrongQuestions).forEach(e => { (byId[e.id] = byId[e.id] || []).push(e); });
    const ids = Object.keys(byId).sort((x, y) => spots.indexOf(x) - spots.indexOf(y));
    if (!ids.length) return '';
    const says = e => {
      const right = rightOf(questionOf(w.part, e), e);
      return `${e.part ? `<span class="lm-row">Part ${e.part}:</span> ` : ''}<span class="lm-q">${esc(e.q)}</span>`
        + `${e.picked ? ` <span class="lm-pick">✗ picked <b>${esc(e.picked)}</b></span>` : ''}`
        + `${right ? ` <span class="lm-right">✓ right answer <b>${esc(right)}</b></span>` : ''}`;
    };
    return `<div class="cs-live-miss"><p class="lm-h">Missed so far:</p><ol class="lm-list">${ids.map(id => `<li><b class="lm-n">${spots.indexOf(id) + 1}.</b><span class="lm-lines">${byId[id].map(e => `<span class="lm-line">${says(e)}</span>`).join('')}</span></li>`).join('')}</ol></div>`;
  }

  function cellHTML(c) {
    if (!c) return '<span class="cs-none">—</span>';
    const n = c.tries.length;
    const done = !n ? ''
      : n === 1 ? `<b>${pctHTML(c.first)}</b><span>1 try${c.first.retake ? ' (retake)' : ''}</span>`
      : `<b>${pctHTML(c.first)} → ${pctHTML(c.latest)}</b><span>${n} tries · best ${c.best.pct}%</span>`;
    const now = c.now ? `<span class="cs-now">▶ ${onText(c.now)}</span>` : '';
    return done + now;
  }

  /* 🔎 A STUDENT'S SCORE: a score is a button; it opens a box right under that student's row: each try of that part,
     1st try first (its %, points right out of 14, when, how long) with a ✓ / ✗ box per question (tap one: what the
     student picked, the Why, the right answer, the question), and a try being worked on now with its boxes so far. One
     box at a time; tap the score again (or ✕) to close it. The 20-second update keeps it open. */
  let scOpen = null;   // { key: keyOf(name), part, take: a try's index or null, q: a question or null }
  function scCellHTML(st, part, inner) {
    if (!st.parts[part]) return `<td>${inner}</td>`;
    return `<td><button type="button" class="cs-cell" data-sc="${esc(keyOf(st.name))}" data-scset="${part}" aria-expanded="false" title="${esc(st.name)} · ${esc(FORM_NAMES[part])}: tap to see each try">${inner}</button></td>`;
  }
  const scTries = c => c.tries.concat(c.now ? [c.now] : []);   // groupStudents keeps the tries in finish order
  // ✓ / ✗ / not yet for one question of one try: a finished try's misses; a try going on now: what it saved so far
  function scMark(r, q, now) {
    if (!now) return r.missed.has(q.id) ? 'miss' : 'ok';
    const x = qMark(liveAnswers(r), q);
    return x == null ? 'wait' : x ? 'ok' : 'miss';
  }
  const scTryName = k => (k === 0 ? '1st try' : `Try ${k + 1}`);
  function scBoxHTML(st, part) {
    const c = st.parts[part];
    const tries = scTries(c).map((r, k) => {
      const now = r === c.now;
      const line = now
        ? `<b>▶ Working on it now</b> · ${onText(r)} · ${soFarHTML(r)}`
        : `<b>${scTryName(k)}</b>${r.retake ? ' (retake)' : ''} · ${pctHTML(r)} · ${Number(r.score) || 0} of ${Number(r.total) || bankPoints(spotsOf(part))} points · ${when(finishOf(r))} · ${timeText(r.elapsed)}`;
      const strip = spotsOf(part).map((q, i) => {
        const m = scMark(r, q, now);
        return `<button type="button" class="cs-sq sc-qb sq-${m}" data-sctake="${k}" data-q="${i}" aria-expanded="false" title="Question ${i + 1}: ${m === 'ok' ? 'right' : m === 'miss' ? 'wrong' : 'not answered yet'}"><i>${i + 1}</i>${m === 'ok' ? '✓' : m === 'miss' ? '✗' : ''}</button>`;
      }).join('');
      return `<div class="sc-take${now ? ' sc-now' : ''}"><p class="sc-line">${line}</p>
        <span class="cs-strip" role="group" aria-label="${esc(st.name)}: each question. Tap one to see it.">${strip}</span>
        <div class="cs-qbox sc-q" data-sc-q="${k}" hidden></div></div>`;
    }).join('');
    return `<div class="cs-qbox-head"><b>${esc(st.name)}</b><span class="cs-qbox-skill">${esc(FORM_NAMES[part])}</span>
        <button type="button" class="cs-qbox-x" data-scclose aria-label="Close ${esc(st.name)}'s ${esc(FORM_NAMES[part])}">✕</button></div>${tries}`;
  }
  // the box for question i of one try: the heat map's answer box (the pick, the Why, the right answer) and the question;
  // a try going on now: the Working-now box itself
  function scQHTML(st, part, r, k, i, now) {
    if (now) return liveBoxHTML({ name: st.name, part, r }, i).replace('data-live-close', 'data-scqclose');
    const q = spotsOf(part)[i];
    return `<div class="cs-qbox-head"><b>Question ${i + 1}</b><span class="cs-qbox-skill">${esc(skillLine(q))}</span>
        <button type="button" class="cs-qbox-x" data-scqclose aria-label="Close question ${i + 1}">✕</button></div>
      ${studentHTML(part, q, { name: st.name, t: r }).split(`<span>(${tryWord()})</span>`).join(`<span>(${scTryName(k).toLowerCase()})</span>`)}${askHTML(part, q)}`;
  }
  function drawSc() {
    const st = scOpen ? classList.find(x => keyOf(x.name) === scOpen.key) : null;
    const c = st ? st.parts[scOpen.part] : null;
    if (!c) scOpen = null;
    const tries = scOpen ? scTries(c) : [];
    if (scOpen && scOpen.take != null && !(tries[scOpen.take] && spotsOf(scOpen.part)[scOpen.q])) scOpen = { ...scOpen, take: null, q: null };
    // the box is a row of its own right under the student's row, there only while it is open (the table keeps one row per student)
    document.querySelectorAll('#cs-body .cs-sc-row').forEach(row => row.remove());
    const under = scOpen ? [...document.querySelectorAll('#cs-body .cs-cell')].find(b => b.dataset.sc === scOpen.key) : null;
    const tr = under ? under.closest('tr') : null;
    if (tr) {
      const row = document.createElement('tr');
      row.className = 'cs-sc-row';
      row.dataset.scRow = scOpen.key;
      row.innerHTML = `<td colspan="${tr.children.length}"><div class="cs-qbox cs-scbox" role="region" aria-live="polite">${scBoxHTML(st, scOpen.part)}</div></td>`;
      tr.after(row);
    }
    document.querySelectorAll('#cs-body .cs-cell').forEach(b => {
      const on = Boolean(scOpen) && b.dataset.sc === scOpen.key && b.dataset.scset === scOpen.part;
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    if (!scOpen || scOpen.take == null) return;
    const box = document.querySelector(`#cs-body .sc-q[data-sc-q="${scOpen.take}"]`);
    if (box) { box.innerHTML = scQHTML(st, scOpen.part, tries[scOpen.take], scOpen.take, scOpen.q, tries[scOpen.take] === c.now); box.hidden = false; }
    document.querySelectorAll('#cs-body .sc-qb').forEach(b => {
      const on = b.dataset.sctake === String(scOpen.take) && b.dataset.q === String(scOpen.q);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
  }
  function toggleSc(key, part) {
    scOpen = scOpen && scOpen.key === key && scOpen.part === part ? null : { key, part, take: null, q: null };
    drawSc();
  }
  function toggleScQ(take, q) {
    if (!scOpen) return;
    const same = scOpen.take === take && scOpen.q === q;
    scOpen = { ...scOpen, take: same ? null : take, q: same ? null : q };
    drawSc();
  }

  function classHTML() {
    const working = [];
    let finished = 0, last = 0;
    classList.forEach(st => FORMS.forEach(part => {
      const c = st.parts[part];
      if (!c) return;
      finished += c.tries.length;
      c.tries.forEach(t => { last = Math.max(last, finishOf(t)); });
      if (c.now) working.push({ name: st.name, part, r: c.now });
    }));
    working.sort((a, b) => liveShare(a.r) - liveShare(b.r) || atOf(b.r) - atOf(a.r));   // 📍 the lowest share right first
    workingList = working;
    const sum = `<p class="cs-sum"><b>${classList.length}</b> ${classList.length === 1 ? 'student' : 'students'} · <b>${finished}</b> finished ${finished === 1 ? 'try' : 'tries'} · <b>${working.length}</b> working now${last ? ` · last finished ${when(last)}` : ''}</p>`;
    const workingHTML = working.length ? `<h3 class="cs-h">Working now <span>saved after every answer · lowest share right first · updates by itself every 20 seconds</span></h3>
      <p class="cs-hint">🔎 Tap a numbered box to see that question: what the student picked and the right answer.</p>
      <ul class="cs-working">${working.map(w => `<li><b>${esc(w.name)}</b> · ${FORM_NAMES[w.part]} · ${onText(w.r)} · ${soFarHTML(w.r)} <span class="cs-ago">${ago(atOf(w.r))}</span>${liveStrip(w)}${liveMissed(w)}</li>`).join('')}</ul>` : '';
    const table = `<div class="cs-wrap"><table class="cs-table"><thead><tr><th scope="col">Student</th>${FORMS.map(f => `<th scope="col">${FORM_NAMES[f]}</th>`).join('')}</tr></thead>
      <tbody>${classList.map(st => `<tr><th scope="row">${esc(st.name)}</th>${FORMS.map(f => scCellHTML(st, f, cellHTML(st.parts[f]))).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `${sum}${workingHTML}
      <h3 class="cs-h">Scores <span>1st try → latest try · ▶ = working on it now</span></h3>
      ${table}
      <h3 class="cs-h">Question heat map</h3>
      <div class="cs-tabs" role="group" aria-label="Which try">
        <button type="button" class="cs-tab" data-mode="first">1st try</button>
        <button type="button" class="cs-tab" data-mode="latest">Latest try</button>
      </div>
      <div class="cs-tabs" role="group" aria-label="Which part">${FORMS.map(f => `<button type="button" class="cs-tab" data-heat="${f}">${FORM_NAMES[f]}</button>`).join('')}</div>
      <div id="cs-heat"></div>`;
  }

  function heatHTML(part) {
    const spots = spotsOf(part);
    const done = classList.filter(st => st.parts[part] && st.parts[part].tries.length).map(st => {
      const t = heatMode === 'first' ? st.parts[part].first : st.parts[part].latest;
      return { name: st.name, t };
    });
    if (SORTS[heatSort]) done.sort(SORTS[heatSort]);   // a new list (classList stays A–Z); equal scores stay A–Z
    heatDone = done;
    if (!done.length) { heatStats = []; return `<p class="cs-msg">No one has finished ${FORM_NAMES[part]} yet.</p>`; }
    const stats = spots.map((q, i) => {
      const right = done.filter(d => !d.t.missed.has(q.id)).length;
      return { q, i, right, pct: Math.round(right / done.length * 100) };
    });
    heatStats = stats;
    const heads = spots.map((q, i) => `<th scope="col"><button type="button" class="h-qbtn" data-q="${i}" aria-expanded="false" title="What everyone picked on question ${i + 1}${q.type === 'ebsr' ? ' (two parts)' : ''}">${i + 1}</button></th>`).join('');
    const body = done.map((d, si) => `<tr><th scope="row">${esc(d.name)}${d.t.retake ? ' <span class="cs-tag">retake</span>' : ''}</th>${spots.map((q, i) => {
      const miss = d.t.missed.has(q.id);
      const half = miss && q.type === 'ebsr' && partsOf(q).some(p => !d.t.missedParts.has(p.id)) ? ' (1 of 2 parts right)' : '';
      return `<td class="${miss ? 'h-miss' : 'h-ok'}"><button type="button" class="h-cell" data-s="${si}" data-q="${i}" aria-expanded="false" title="${esc(d.name)} · question ${i + 1}: ${miss ? 'missed' + half : 'right'}">${miss ? '✗' : '✓'}</button></td>`;
    }).join('')}<td class="h-score">${pctHTML(d.t)}</td><td class="h-time">${timeText(d.t.elapsed)}</td><td class="h-left">${leftText(d.t.tabSwitches)}</td></tr>`).join('');
    // the bottom row's % opens the same box as the question number at the top
    const foot = `<tr><th scope="row">% right</th>${stats.map(s => `<td class="${heatClass(s.pct)}"><button type="button" class="h-pbtn" data-q="${s.i}" aria-expanded="false" aria-label="Question ${s.i + 1}: ${s.pct}% right. Show what everyone picked." title="Question ${s.i + 1} · ${s.right} of ${done.length} right · tap to see what everyone picked">${s.pct}</button></td>`).join('')}<td></td><td></td><td></td></tr>`;
    // Student and Score are buttons that set the rows' order; aria-sort says which order is on
    const sortHead = (key, label, on) => `<th scope="col" class="h-sorth"${on ? ` aria-sort="${on}"` : ''}><button type="button" class="h-sort${on ? ' on' : ''}" data-sort="${key}" title="${key === 'name' ? 'Sort by name, A to Z' : 'Sort by score (tap again to flip)'}">${label}<span class="h-arrow" aria-hidden="true">${on === 'descending' ? ' ▼' : on === 'ascending' ? ' ▲' : key === 'name' ? '' : ' ↕'}</span></button></th>`;
    const scoreOn = heatSort === 'score-down' ? 'descending' : heatSort === 'score-up' ? 'ascending' : null;
    // most right first for the top 3, fewest right first for the bottom 3; a tie goes to the earlier question
    const top = stats.slice().sort((a, b) => b.right - a.right || a.i - b.i).slice(0, 3);
    const bottom = stats.slice().sort((a, b) => a.right - b.right || a.i - b.i).slice(0, 3);
    const stem = q => (q.type === 'ebsr' ? `Part A: ${cue(q.partA.q)}` : cue(q.q));
    const rankHTML = list => `<ol class="cs-rank">${list.map(s => `<li><button type="button" class="cs-rank-btn h-qbtn" data-q="${s.i}" aria-expanded="false" aria-controls="cs-qbox" title="Question ${s.i + 1} · tap to see what students picked"><span class="cs-rank-head"><b>Question ${s.i + 1}</b>
      <span class="cs-pill ${heatClass(s.pct)}">${s.right} of ${done.length} right · ${s.pct}%</span></span>
      <span class="cs-q"><i>${esc(skillLine(s.q))}:</i> ${stem(s.q)}</span>
      <span class="cs-rank-more">🔎 What students picked</span></button></li>`).join('')}</ol>`;
    const takes = versionsOf(part).length > 1;
    return `<p class="cs-legend">${FORM_NAMES[part]} · each student's <b>${heatMode === 'first' ? '1st try' : 'latest try'}</b> · <span class="h-ok">✓</span> right · <span class="h-miss">✗</span> missed (a two-part question is right only when both parts are) · bottom row = % of the ${done.length} ${done.length === 1 ? 'student' : 'students'} who got it right</p>
      <p class="cs-hint">🔎 Tap a ✓ or ✗ to see what that student picked. Tap a question number or its % to see what everyone picked. Tap Score to sort by score (again to flip; tap Student for A–Z).</p>
      <div class="cs-wrap"><table class="cs-heat"><thead><tr>${sortHead('name', 'Student', heatSort === 'name' ? 'ascending' : null)}${heads}${sortHead('score', 'Score', scoreOn)}<th scope="col">Time</th><th scope="col">Left the page</th></tr></thead>
      <tbody>${body}</tbody><tfoot>${foot}</tfoot></table></div>
      <p class="cs-note">Score = the site's own score: each part of a two-part question is its own point (14 points). ⏱ Time = minutes on the site's clock for that try. Left the page = how many times the student switched to another tab or window during it.</p>
      <div id="cs-qbox" class="cs-qbox" hidden></div>
      <div class="cs-rank-grid">
        <div class="cs-rank-box"><h4>⭐ Top 3 questions <span>most students right</span></h4>${rankHTML(top)}</div>
        <div class="cs-rank-box"><h4>🔁 Bottom 3 questions <span>reteach these first</span></h4>${rankHTML(bottom)}</div>
      </div>
      ${standardsHTML(part, done, spots)}
      ${takes ? `<p class="cs-note">Each take of the ${FORM_NAMES[part]} asks the same kind of question at each number, from its own passages. The questions shown are from take 1; a student's own question shows with each miss.</p>`
        : `<p class="cs-note">Each student meets the passages of ${FORM_NAMES[part]} in their own order. The columns follow the question numbers.</p>`}`;
  }

  /* ── 📐 STANDARDS HEAT MAP ── one column per standard, each student's points right out of that standard's points on
     the try shown (a two-part question's Part A and Part B can belong to different standards: Part B, the proof, is
     RI.4.1); the bottom row = % right of all those answers. The skill → standard map is Mr. O's dashboard's (11/30):
     inference and evidence RI.4.1, main idea and main problem RI.4.2. */
  const STD_OF = {
    'Evidence for a claim': 'RI.4.1', 'Supporting detail': 'RI.4.1', 'Inference about a person': 'RI.4.1',
    'Inference about the animal': 'RI.4.1', "Author's point of view": 'RI.4.1',
    'Main idea': 'RI.4.2', 'Main problem': 'RI.4.2'
  };
  const STD_INFO = {
    'RI.4.1': ['Details, examples and inferences', 'Refer to details and examples in a text when explaining what the text says explicitly and when drawing inferences from the text.'],
    'RI.4.2': ['Main idea and key details', 'Determine the main idea of a text and explain how it is supported by key details; summarize the text.']
  };
  // every scored part of the part's questions: { q, n, key, id, skill, std, label: "3A" }
  const unitsOf = spots => spots.flatMap(q => partsOf(q).map(p => {
    const skill = skillFor(q, p.idx);
    return { q, n: q.n, key: p.key, id: p.id, skill, std: STD_OF[skill] || '', label: `${q.n}${p.key}` };
  }));
  const unitRight = (d, u) => !d.t.missedParts.has(u.id);
  function standardsHTML(part, done, spots) {
    const units = unitsOf(spots);
    const cols = [...new Set(units.map(u => u.std).filter(Boolean))].sort().map(std => {
      const mine = units.filter(u => u.std === std);
      return {
        std,
        name: (STD_INFO[std] || [])[0] || '',
        words: (STD_INFO[std] || [])[1] || '',
        skills: [...new Set(mine.map(u => u.skill))],
        units: mine,
        ns: [...new Set(mine.map(u => u.n))]
      };
    });
    stdCols = cols;
    if (!cols.length) return '';
    // every box, every standard and every % is a button: it opens the box under this map
    const body = done.map((d, si) => `<tr><th scope="row">${esc(d.name)}</th>${cols.map((c, ci) => {
      const s = stdScore(d, c);
      const what = `${esc(d.name)} · ${esc(c.std)}: ${s.right} of ${s.of} right`;
      return `<td class="${heatClass(s.pct)}"><button type="button" class="sk-cell" data-c="${ci}" data-s="${si}" aria-expanded="false" aria-controls="cs-stdbox" aria-label="${what}. Show the answers." title="${what} · tap to see the answers">${s.right}/${s.of}</button></td>`;
    }).join('')}</tr>`).join('');
    const foot = cols.map((c, ci) => {
      const pct = Math.round(done.reduce((n, d) => n + stdScore(d, c).right, 0) / (done.length * c.units.length) * 100);
      return `<td class="${heatClass(pct)}"><button type="button" class="sk-pbtn" data-c="${ci}" aria-expanded="false" aria-controls="cs-stdbox" aria-label="${esc(c.std)}: ${pct}% right. Show its questions." title="${esc(c.std)} · tap to see its questions">${pct}</button></td>`;
    }).join('');
    return `<h3 class="cs-h cs-std-h">📐 Standards heat map <span>${FORM_NAMES[part]} · each student's ${tryWord()} · points right out of that standard's points</span></h3>
      <p class="cs-hint">🔎 Tap a box to see that student's answers in that standard. Tap a standard or its % to see its questions.</p>
      <div class="cs-wrap"><table class="cs-stdmap"><thead><tr><th scope="col">Student</th>${cols.map((c, ci) => `<th scope="col" title="${esc(c.words)}"><button type="button" class="sk-head" data-c="${ci}" aria-expanded="false" aria-controls="cs-stdbox">${esc(c.std)}<span class="cs-std-name">${esc(c.name)}</span><span class="cs-std-q">Q${c.units.map(u => u.label).join(', ')}</span></button></th>`).join('')}</tr></thead>
      <tbody>${body}</tbody><tfoot><tr><th scope="row">% right</th>${foot}</tr></tfoot></table></div>
      <div id="cs-stdbox" class="cs-qbox cs-stdbox" role="region" aria-live="polite" hidden></div>
      <ul class="cs-std-list">${cols.map(c => `<li><b>${esc(c.std)} · ${esc(c.name)}</b> <span class="cs-std-qs">(questions ${c.units.map(u => u.label).join(', ')}: A / B = the part of a two-part question)</span>
        <span class="cs-std-words">${esc(c.words)}</span>
        <span class="cs-std-skills">Skills: ${c.skills.map(esc).join(' · ')}</span></li>`).join('')}</ul>`;
  }

  /* The standards map's box. A student's box → that student's answer on each question of that standard (the question,
     the right answer, what they picked). A standard or its % → its questions, each part with its % right and its
     most-picked wrong answer; a question's number opens its box under the heat map (what everyone picked). One box at a
     time; tap the same thing again to close it. Kept through the 20-second updates and the sort. */
  let stdCols = [];     // the map's columns as drawn: { std, name, words, skills, units, ns: question numbers }
  let stdOpen = null;   // the open box: { c: column, who: a student's name, or '' for the whole standard }
  function stdScore(d, c) { const right = c.units.filter(u => unitRight(d, u)).length; return { right, of: c.units.length, pct: Math.round(right / c.units.length * 100) }; }
  const stdGroup = c => { const right = heatDone.reduce((n, d) => n + stdScore(d, c).right, 0), of = heatDone.length * c.units.length; return { right, of, pct: Math.round(right / of * 100) }; };
  function stdBoxHTML(c, d) {
    const col = stdCols[c];
    const title = `<span class="cs-qbox-skill">${esc(col.std)}${col.name ? ` · ${esc(col.name)}` : ''}</span>`;
    const x = '<button type="button" class="cs-qbox-x" data-stdclose aria-label="Close">✕</button>';
    if (d) {
      const s = stdScore(d, col);
      return `<div class="cs-qbox-head"><b>${esc(d.name)}</b>${title}<span class="cs-pill ${heatClass(s.pct)}">${s.right} of ${s.of} right · ${s.pct}%</span>${x}</div>
        ${col.ns.filter(n => heatStats[n - 1]).map(n => {
          const q = heatStats[n - 1].q;
          const parts = col.units.filter(u => u.n === n).map(u => u.key).filter(Boolean);
          return `<div class="cs-std-q1"><h5>Question ${n}${parts.length ? ` · Part ${parts.join(' and ')} here` : ''}</h5>${studentHTML(heatPart, q, d)}${askHTML(heatPart, q)}</div>`;
        }).join('')}`;
    }
    const g = stdGroup(col);
    const line = u => {
      const s = heatStats[u.n - 1];
      if (!s) return '';
      const right = heatDone.filter(dd => unitRight(dd, u)).length, pct = Math.round(right / heatDone.length * 100);
      const { list, most } = wrongPicks(heatPart, s.q, u.key);
      const tops = most >= 2 ? list.filter(w => w.names.length === most) : [];
      return `<li class="sk-line"><button type="button" class="cs-std-openq" data-q="${u.n - 1}" aria-controls="cs-qbox" title="Question ${u.n}: tap to see what everyone picked">${u.n}</button>
        <div class="sk-line-body"><span class="cs-pill ${heatClass(pct)}">${u.key ? `Part ${u.key} · ` : ''}${right} of ${heatDone.length} right · ${pct}%</span>
        <span class="sk-sum"><i>${esc(u.skill || '')}:</i> ${cue((u.key ? s.q['part' + u.key] : s.q).q)}</span>
        <span class="sk-top">${tops.length ? `<b>Most-picked wrong answer:</b> ${tops.map(w => esc(w.e.picked)).join(' <i>or</i> ')} <span class="sk-n">(${most} students${tops.length > 1 ? ' each' : ''})</span>` : 'No wrong answer was picked by 2 or more students.'}</span></div></li>`;
    };
    return `<div class="cs-qbox-head"><b>Standard</b>${title}<span class="cs-pill ${heatClass(g.pct)}">${g.right} of ${g.of} answers right · ${g.pct}%</span>${x}</div>
      <p class="cs-note sk-hint">Tap a question's number to see what everyone picked.</p>
      <ul class="sk-lines">${col.units.map(line).join('')}</ul>`;
  }
  // draw the box for stdOpen (or close it), and mark what is open
  function drawStd() {
    const box = $('cs-stdbox');
    if (!box) return;
    const d = stdOpen && stdOpen.who ? heatDone.find(x => x.name === stdOpen.who) : null;
    if (stdOpen && (!stdCols[stdOpen.c] || (stdOpen.who && !d))) stdOpen = null;   // that column or student is not on the map now
    document.querySelectorAll('#cs-heat .sk-cell, #cs-heat .sk-head, #cs-heat .sk-pbtn').forEach(b => {
      const cell = b.classList.contains('sk-cell');
      const on = Boolean(stdOpen) && Number(b.dataset.c) === stdOpen.c && (cell ? Boolean(d) && heatDone[Number(b.dataset.s)] === d : !stdOpen.who);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    box.innerHTML = stdOpen ? stdBoxHTML(stdOpen.c, d) : '';
    box.hidden = !stdOpen;
  }
  // a box (si = a student's row) or a standard / % (si = null): open it, or close it when that one is open
  function toggleStd(c, si) {
    const who = si == null ? '' : heatDone[si].name;
    stdOpen = stdOpen && stdOpen.c === c && stdOpen.who === who ? null : { c, who };
    drawStd();
  }
  // a question's number in the standards box: open that question's box under the heat map (never close it) and go there
  function openQ(i) {
    const box = $('cs-qbox');
    if (!box || !heatStats[i]) return;
    if (box.hidden || box.dataset.q !== String(i) || box.dataset.s) toggleQ(i, null);
    box.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  /* ── 🔎 WHAT EACH STUDENT PICKED ── */
  // One miss: the student's own question (a take of its own), the part, the pick, the Why they heard, the right answer
  function missHTML(part, e, first) {
    const found = questionOf(part, e);
    const takes = versionsOf(part).length > 1;
    const right = rightOf(found, e);
    const why = whyHeard(found, e);
    const where = `${e.part ? `Part ${e.part}` : ''}${takes ? `${e.part ? ' · ' : ''}the question ${esc(first)} saw${found ? ` (take ${found.v})` : ''}` : ''}`;
    return `<div class="cs-miss">
      ${where ? `<p class="cs-miss-q"><span>${where}:</span> ${esc(e.q)}</p>` : ''}
      <p class="cs-miss-pick">✗ Picked: <b>${e.picked ? esc(e.picked) : '(nothing saved)'}</b></p>
      ${why ? `<p class="cs-miss-why">What ${esc(first)} heard: ${rich(why)}</p>` : ''}
      ${right ? `<p class="cs-miss-right">✓ Right answer: <b>${esc(right)}</b></p>` : ''}</div>`;
  }
  // One student's answer to the question in the box
  function studentHTML(part, q, d) {
    const first = String(d.name).split(' ')[0];
    if (!d.t.missed.has(q.id)) return `<div class="cs-student ok"><p><b>${esc(d.name)}</b> ✓ got it right <span>(${tryWord()})</span>${q.type === 'ebsr' ? ' · both parts' : ''}</p></div>`;
    const half = q.type === 'ebsr' && partsOf(q).some(p => !d.t.missedParts.has(p.id)) ? ' · 1 of 2 parts right' : '';
    const mine = d.t.misses.filter(e => e.id === q.id);
    if (!mine.some(e => e.picked)) return `<div class="cs-student no"><p><b>${esc(d.name)}</b> ✗ missed it <span>(${tryWord()})</span>${half} · no answer saved for this question.</p></div>`;
    return `<div class="cs-student no"><p><b>${esc(d.name)}</b> ✗ missed it <span>(${tryWord()})</span>${half}</p>${mine.map(e => missHTML(part, e, first)).join('')}</div>`;
  }
  // Everyone: who got it right (both parts), each wrong answer (its part, how many, who), who missed it with no answer
  // saved. onlyPart = 'A' / 'B' / '' (a one-part question) for the standards box; null = every part.
  function wrongPicks(part, q, onlyPart = null) {
    const right = [], blank = [], groups = {};
    heatDone.forEach(d => {
      if (onlyPart == null ? !d.t.missed.has(q.id) : !d.t.missedParts.has(onlyPart ? `${q.id}.${onlyPart}` : q.id)) { right.push(d.name); return; }
      const mine = d.t.misses.filter(e => e.id === q.id && e.picked && (onlyPart == null || e.part === onlyPart));
      if (!mine.length) { blank.push(d.name); return; }
      mine.forEach(e => {
        const key = `${e.part}|${e.picked}`;   // each take has its own choices, so the words tell the takes apart too
        const g = groups[key] || (groups[key] = { e, names: [] });
        if (!g.names.includes(d.name)) g.names.push(d.name);
      });
    });
    const list = Object.values(groups).sort((a, b) => b.names.length - a.names.length || a.e.part.localeCompare(b.e.part));
    const most = list.length ? list[0].names.length : 0;
    return { right, blank, list, most };
  }
  function picksHTML(part, q) {
    const { right, blank, list, most } = wrongPicks(part, q);
    const isTop = g => most >= 2 && g.names.length === most;
    const tied = list.filter(isTop).length > 1;
    const n = heatDone.length;
    const takes = versionsOf(part).length > 1;
    const row = g => {
      const found = questionOf(part, g.e);
      return `<li class="pk-row${isTop(g) ? ' pk-top' : ''}"><div class="pk-label">✗ ${g.e.part ? `Part ${g.e.part}: ` : ''}picked <b>${esc(g.e.picked)}</b>${isTop(g) ? ` <em>${tied ? 'tied for most-picked wrong answer' : 'most-picked wrong answer'}</em>` : ''}
          ${takes && found ? `<div class="pk-q">Take ${found.v}: ${esc(g.e.q)}</div>` : ''}</div>
        <span class="pk-bar" aria-hidden="true"><i style="width:${Math.round(g.names.length / n * 100)}%"></i></span><b class="pk-n">${g.names.length}</b>
        <div class="pk-names">${g.names.map(esc).join(', ')}</div></li>`;
    };
    return `<div class="cs-picks"><h5>What students picked <span>(${n} ${n === 1 ? 'student' : 'students'}, ${tryWord()})</span></h5>
      <p class="pk-right">✓ Right${q.type === 'ebsr' ? ' (both parts)' : ''}: <b>${right.length}</b>${right.length ? ` · ${right.map(esc).join(', ')}` : ''}</p>
      ${list.length ? `<ul class="pk-list">${list.map(row).join('')}</ul>` : ''}
      ${blank.length ? `<p class="pk-blank">✗ Missed, no answer saved: ${blank.map(esc).join(', ')}</p>` : ''}</div>`;
  }
  // The box under the heat map: question i (0-based) of the showing part; si = the student whose ✓ / ✗ was tapped
  function qBoxHTML(i, si) {
    const s = heatStats[i], q = s.q;
    const d = si == null ? null : heatDone[si];
    return `<div class="cs-qbox-head"><b>Question ${i + 1}</b><span class="cs-qbox-skill">${esc(skillLine(q))}</span>
        <span class="cs-pill ${heatClass(s.pct)}">${s.right} of ${heatDone.length} right · ${s.pct}%</span>
        <button type="button" class="cs-qbox-x" data-qclose aria-label="Close question ${i + 1}">✕</button></div>
      ${d ? studentHTML(heatPart, q, d) : ''}
      ${askHTML(heatPart, q)}
      ${picksHTML(heatPart, q)}`;
  }
  // Open the box for question i (and student si), or close it when that one is already open
  function toggleQ(i, si) {
    const box = $('cs-qbox');
    if (!box || !heatStats[i]) return;
    const who = si == null ? '' : String(si);
    const same = !box.hidden && box.dataset.q === String(i) && (box.dataset.s || '') === who;
    if (same) { closeQ(); return; }
    document.querySelectorAll('#cs-heat .h-qbtn, #cs-heat .h-pbtn, #cs-heat .h-cell').forEach(b => {   // the number and its % open the same box
      const on = b.dataset.q === String(i) && (b.classList.contains('h-cell') ? b.dataset.s === who : !who);
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', String(on));
    });
    box.innerHTML = qBoxHTML(i, si);
    box.dataset.q = String(i);
    box.dataset.s = who;
    box.hidden = false;
  }
  function closeQ() {
    const box = $('cs-qbox');
    if (!box) return;
    box.hidden = true;
    box.dataset.q = '';
    box.dataset.s = '';
    document.querySelectorAll('#cs-heat .h-qbtn, #cs-heat .h-pbtn, #cs-heat .h-cell').forEach(b => { b.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); });
  }

  // keepBox: the box to open again after drawing (undefined = the one open now, when the part stays the same)
  function showHeat(part, keepBox) {
    const keep = keepBox !== undefined ? keepBox : (part === heatPart ? openBox() : null);
    if (part !== heatPart) stdOpen = null;   // another part: other questions
    heatPart = part;
    document.querySelectorAll('#class-screen [data-heat]').forEach(b => { const on = b.dataset.heat === part; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    document.querySelectorAll('#class-screen [data-mode]').forEach(b => { const on = b.dataset.mode === heatMode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('cs-heat').innerHTML = heatHTML(part);
    drawStd();
    reopenQ(keep);
  }
  function reopenQ(keep) {   // a question's box again; a student's box only while that student is still on the map
    if (!keep || !heatStats[keep.q]) return;
    if (keep.name == null) { toggleQ(keep.q, null); return; }
    const row = heatDone.findIndex(x => x.name === keep.name);
    if (row >= 0) toggleQ(keep.q, row);
  }

  /* ── ✏️ FIX A NAME ── the class's names in a list; the right first and last name (the sign-in's rules: tidied, letters
     only, both needed); her sheet checks her PIN again and moves every row of that name. The panel sits outside the part
     ↻ Refresh redraws, so what she typed stays. */
  function fillFix() {
    const box = $('cs-fix'), sel = $('cs-fix-from');
    if (!box || !sel) return;
    const keep = sel.value;
    sel.innerHTML = `<option value="">Pick a name</option>${classList.map(st => `<option>${esc(st.name)}</option>`).join('')}`;
    if (classList.some(st => st.name === keep)) sel.value = keep;
    box.hidden = csWaiting || !classList.length;
  }
  function fixName() {
    if (SHARE_MODE) return;   // a guest view writes nothing to her sheet
    const go = $('cs-fix-go');
    const msg = text => { $('cs-fix-msg').textContent = text; };
    const from = $('cs-fix-from').value;
    const first = tidyName($('cs-fix-first').value), last = tidyName($('cs-fix-last').value);
    if (!from) { msg('Pick the name to fix.'); return; }
    const why = nameProblem(first, 'first') || nameProblem(last, 'last');
    if (why) { msg(why.replace('your', 'the right')); return; }
    const to = `${first} ${last}`;
    if (keyOf(to) === keyOf(from)) { msg('That is the same name.'); return; }
    if (!window.confirm(`Move all of ${from}'s work to ${to}?`)) return;
    const pin = givenTeacherPin();
    if (!pin) { msg('Press ↻ Refresh and type your PIN again.'); return; }
    msg('Moving…');
    go.disabled = true;
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, SCORES_WAIT_MS);
    fetch(SHEET_URL, { method: 'POST', body: JSON.stringify({ action: 'rename', pin, from, to }), signal: ctl ? ctl.signal : undefined })
      .then(r => r.json())
      .then(d => {
        if (!d || d.ok !== true) {
          if (d && (d.error === 'Wrong PIN' || d.error === 'Locked')) { try { sessionStorage.removeItem(TEACHER_PIN_KEY); } catch (e) {} }
          msg(d && d.error === 'Locked' ? '🔒 Too many wrong PINs. Wait 10 minutes, then press ↻ Refresh.'
            : d && d.error === 'Wrong PIN' ? '❌ The score sheet did not take your PIN. Press ↻ Refresh to type it again.'
            : d && d.error === 'Bad name' ? 'The score sheet did not take that name. Use letters only, first and last name.'
            : 'The score sheet sent back something unexpected. Nothing was moved.');
          return;
        }
        msg(`Moved ${d.moved} ${d.moved === 1 ? 'row' : 'rows'} from ${from} to ${to}.`);
        $('cs-fix-first').value = '';
        $('cs-fix-last').value = '';
        load(pin);
      })
      .catch(() => msg("📶 Couldn't reach Mrs. Wright's Corner. Check the internet, then try again."))
      .finally(() => { clearTimeout(timer); go.disabled = false; });
  }

  /* 🔄 SELF-UPDATING: while Class Scores shows, her sheet is asked again every 20 seconds; a tab in the background
     waits; leaving Class Scores stops it. */
  function autoNext(pin) {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      const screen = $('class-screen');
      if (!screen || screen.classList.contains('hidden')) return;   // she left Class Scores: it stops
      if (document.hidden) { autoNext(pin); return; }               // the tab is in the background: wait
      load(pin, true);
    }, AUTO_MS);
  }
  // The question box that is open (and whose ✓ / ✗ opened it), so an update can open it again
  function openBox() {
    const box = $('cs-qbox');
    if (!box || box.hidden) return null;
    const s = box.dataset.s;
    return { q: Number(box.dataset.q), name: s === '' ? null : (heatDone[Number(s)] || {}).name };
  }

  // quiet = the 20-second update: no "Loading…", the open box, the part, the try and the scroll place stay
  function load(pin, quiet) {
    clearTimeout(autoTimer);
    const body = $('cs-body'), token = ++loadToken;
    if (!quiet) {
      $('cs-when').textContent = '';
      body.innerHTML = '<p class="cs-msg">⏳ Loading class scores…</p>';
    }
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = setTimeout(() => { if (ctl) ctl.abort(); }, SCORES_WAIT_MS);
    fetch(SHEET_URL, { method: 'POST', body: JSON.stringify({ action: 'scores', pin }), signal: ctl ? ctl.signal : undefined })
      .then(r => r.json())
      .then(d => {
        if (token !== loadToken) return;
        if (!d || d.ok !== true) {
          if (d && (d.error === 'Wrong PIN' || d.error === 'Locked')) { try { sessionStorage.removeItem(TEACHER_PIN_KEY); } catch (e) {} }
          body.innerHTML = `<p class="cs-msg cs-err">${d && d.error === 'Locked' ? '🔒 Too many wrong PINs. Wait 10 minutes, then press ↻ Refresh.'
            : d && d.error === 'Wrong PIN' ? '❌ The score sheet did not take that PIN. Press ↻ Refresh to type it again.'
            : "The score sheet sent back something unexpected. Press ↻ Refresh."}</p>`;
          return;
        }
        const keep = quiet ? openBox() : null, y = window.scrollY;
        const rowsByPart = {};
        Object.keys(d.games || {}).forEach(k => { if (PART_OF[k]) rowsByPart[PART_OF[k]] = d.games[k] || []; });   // this site's four parts only
        classList = groupStudents(rowsByPart);
        csWaiting = !classList.length;
        if (csWaiting) {
          Object.entries(sampleGames()).forEach(([k, rows]) => { if (PART_OF[k]) rowsByPart[PART_OF[k]] = rows; });
          classList = groupStudents(rowsByPart);
        }
        $('cs-sample').hidden = !csWaiting;
        $('cs-sample').textContent = csWaiting ? WAIT_NOTE : SAMPLE_NOTE;
        fillFix();
        $('cs-when').textContent = `From Mrs. Wright's Corner (Google Sheets) · updated ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' })} · updates by itself every 20 seconds`;
        autoNext(pin);
        if (!classList.length) {
          body.innerHTML = '<p class="cs-msg">No work yet. Scores show up here as soon as students start answering.</p>';
          return;
        }
        if (!quiet) { liveOpen = null; stdOpen = null; }   // ↻ Refresh or a new visit starts closed; the 20-second update keeps the open boxes
        if (!quiet) scOpen = null;   // a score's box too: ↻ Refresh starts closed; the 20-second update keeps it
        body.innerHTML = classHTML();
        drawLive();
        drawSc();
        const hasFinished = p => classList.some(st => st.parts[p] && st.parts[p].tries.length);
        if (!hasFinished(heatPart)) { heatPart = FORMS.find(hasFinished) || heatPart; stdOpen = null; }
        showHeat(heatPart);
        if (keep && heatStats[keep.q]) {
          const si = keep.name == null ? null : heatDone.findIndex(x => x.name === keep.name);
          if (si == null || si >= 0) toggleQ(keep.q, si);
        }
        if (quiet) window.scrollTo(0, y);
      })
      .catch(() => {
        if (token !== loadToken) return;
        if (quiet) {   // the screen stays as it was; the next update tries again
          $('cs-when').textContent = "📶 Couldn't update just now. Trying again in 20 seconds.";
          autoNext(pin);
          return;
        }
        body.innerHTML = "<p class=\"cs-msg cs-err\">📶 Couldn't reach Mrs. Wright's Corner. Check the internet, then press ↻ Refresh.</p>";
      })
      .finally(() => clearTimeout(timer));
  }

  /* 📊 Class Scores, the teacher's one screen: her PIN (given at Teacher Access in this tab, or asked now), then the
     sheet. The teacher/admin guest (share.js) gets the same screen with invented students: nothing is read from her
     sheet or sent to it; a student guest gets no teacher screen. */
  app.openClassScores = function () {
    if (SHARE_MODE) {
      if (!window.SHARE_TEACHER) return;
      stopActiveSpeech();
      this.show('class-screen');
      pickFor = null;
      drawPick();
      showSample();
      return;
    }
    const pin = givenTeacherPin();
    if (!pin) {
      this.showPinModal('📊 Class Scores', 'Enter the Teacher PIN.', p => { rememberTeacherPin(p); this.openClassScores(); });
      return;
    }
    stopActiveSpeech();
    this.show('class-screen');
    pickFor = null;
    drawPick();
    load(pin);
  };

  /* 👀 TRY IT · ✅ ANSWER KEY · 🖨️ PRINT THE TEST on Class Scores: a box under the bar — a part, a take, then go. The
     pick is the teacher's own (one pick for all three). Every way back says "← Class Scores" and comes here. */
  let pickFor = null;   // 'try' | 'key' | 'test' | null (the box shut)
  const PICK_SAYS = { try: ['👀 Try it as a student', '👀 Try it'], key: ['✅ Answer key', '✅ Open the key'], test: ['🖨️ Print the test', '🖨️ Open the test'] };
  function drawPick() {
    const box = $('cs-pick');
    if (!box) return;
    Object.keys(PICK_SAYS).forEach(w => {
      const b = $('cs-' + w);
      if (b) { b.setAttribute('aria-expanded', String(pickFor === w)); b.classList.toggle('on', pickFor === w); }
    });
    box.hidden = !pickFor;
    if (!pickFor) { box.innerHTML = ''; return; }
    const t = app._teacherPick(), count = versionCount(t.form), label = esc(app._teachLabel(t.form, t.version));
    const btn = (on, text, data) => `<button type="button" class="t-pick${on ? ' on' : ''}" ${data} aria-pressed="${on}">${text}</button>`;
    box.innerHTML = `<p class="cs-pick-h"><b>${PICK_SAYS[pickFor][0]}:</b> pick a part${count > 1 ? ' and a take' : ''}.</p>
      <div class="t-row" role="group" aria-label="Part">${FORMS.map(f => btn(f === t.form, `${formOpen(f) ? '' : '🔒 '}${FORM_NAMES[f]}`, `data-cs-part="${f}"`)).join('')}</div>
      ${count > 1 ? `<div class="t-row" role="group" aria-label="Take">${Array.from({ length: count }, (_, i) => i + 1).map(v => btn(v === t.version, `Take ${v}`, `data-cs-ver="${v}"`)).join('')}</div>` : ''}
      <p class="cs-pick-now" id="cs-picked">${label} · ${formOpen(t.form) ? 'open to students' : '🔒 closed to students'}</p>
      <button type="button" class="cs-pick-go" data-cs-go>${PICK_SAYS[pickFor][1]}: ${label}</button>`;
  }
  app.csPick = function (what) { pickFor = pickFor === what ? null : what; drawPick(); };


  document.addEventListener('click', e => {
    const screen = $('class-screen');
    if (!screen || !screen.contains(e.target)) return;
    const part = e.target.closest('[data-cs-part]');
    if (part) { app.teacherPick({ form: part.dataset.csPart }); drawPick(); return; }
    const ver = e.target.closest('[data-cs-ver]');
    if (ver) { app.teacherPick({ version: Number(ver.dataset.csVer) }); drawPick(); return; }
    if (e.target.closest('[data-cs-go]')) {
      const go = pickFor;
      pickFor = null;
      drawPick();
      if (go === 'key') app.teacherKey(); else if (go === 'test') app.teacherTest(); else app.teacherTry();
      return;
    }
    // a student's score: its box of tries; a ✓ / ✗ in it opens that question; ✕ closes
    const scb = e.target.closest('.cs-cell');
    if (scb) { toggleSc(scb.dataset.sc, scb.dataset.scset); return; }
    const scq = e.target.closest('.sc-qb');
    if (scq) { toggleScQ(Number(scq.dataset.sctake), Number(scq.dataset.q)); return; }
    if (e.target.closest('[data-scqclose]')) { scOpen = scOpen && { ...scOpen, take: null, q: null }; drawSc(); return; }
    if (e.target.closest('[data-scclose]')) { scOpen = null; drawSc(); return; }
    const sq = e.target.closest('.cs-sq[data-live]');
    if (sq) { toggleLive(sq.dataset.live, Number(sq.dataset.q)); return; }
    if (e.target.closest('[data-live-close]')) { liveOpen = null; drawLive(); return; }
    const h = e.target.closest('[data-heat]');
    if (h) { showHeat(h.dataset.heat); return; }
    const m = e.target.closest('[data-mode]');
    if (m) { heatMode = m.dataset.mode; showHeat(heatPart); return; }
    const so = e.target.closest('#cs-heat [data-sort]');
    if (so) {   // Score: highest first, then lowest first, then highest again; Student: A–Z. The open boxes stay open.
      heatSort = so.dataset.sort === 'name' ? 'name' : heatSort === 'score-down' ? 'score-up' : 'score-down';
      showHeat(heatPart);
      return;
    }
    // the standards map: a box, a standard or its % opens its box; a question's number in it opens that question
    if (e.target.closest('[data-stdclose]')) { stdOpen = null; drawStd(); return; }
    const sk = e.target.closest('.sk-cell, .sk-head, .sk-pbtn');
    if (sk) { toggleStd(Number(sk.dataset.c), sk.classList.contains('sk-cell') ? Number(sk.dataset.s) : null); return; }
    const oq = e.target.closest('.cs-std-openq');
    if (oq) { openQ(Number(oq.dataset.q)); return; }
    const cell = e.target.closest('.h-cell');
    if (cell) { toggleQ(Number(cell.dataset.q), Number(cell.dataset.s)); return; }
    const qb = e.target.closest('.h-qbtn, .h-pbtn');
    if (qb) {
      toggleQ(Number(qb.dataset.q), null);
      if (qb.classList.contains('cs-rank-btn') && !$('cs-qbox').hidden) $('cs-qbox').scrollIntoView({ block: 'nearest' });   // a Top 3 / Bottom 3 question
      return;
    }
    if (e.target.closest('[data-qclose]')) { closeQ(); return; }
    if (e.target.closest('#cs-fix-go')) fixName();
  });

  /* 👀 The teacher/admin guest's Class Scores: invented students ("… Sample"), the same on every visit, from take 1's own
     questions — each miss picks a wrong choice of that part, so the tap boxes and the heat map show real picks and Whys.
     Built here; never read from her sheet or sent to it. No ✏️ Fix a name (it writes to her sheet). */
  // her own class with no work yet: the same sample class with its bar, until her students' first saved answer comes in
  // on an update; then her real class, and the sample is gone
  let csWaiting = false;
  const SAMPLE_NOTE = ($('cs-sample') || {}).textContent || '';
  const WAIT_NOTE = "Sample data · Your class has no scores yet, so these are made-up students to show you what this page will look like. They disappear as soon as your students' scores start showing up.";
  const SAMPLE_NAMES = ['Ava', 'Ben', 'Cara', 'Dev', 'Eli', 'Fay', 'Gus', 'Hana'].map(n => `${n} Sample`);
  function sampleGames() {
    const now = Date.now(), min = 60000, stamp = ms => new Date(ms).toISOString();
    const wrongOf = d => (d.choices || []).find(c => c !== d.answer);
    const miss = u => { const d = u.key ? u.q['part' + u.key] : u.q; return missEntry({ id: u.id, skill: u.skill, q: d.q, yourAnswer: wrongOf(d), correct: d.answer }); };
    const missesFor = (part, i, n) => { const us = unitsOf(spotsOf(part)); return Array.from({ length: n }, (_, k) => us[(i * 3 + k * 5) % us.length]).filter((u, k, a) => a.indexOf(u) === k); };
    const pointsOf = part => unitsOf(spotsOf(part)).length;
    const row = (part, i, x) => Object.assign({ name: SAMPLE_NAMES[i], form: FORM_NAMES[part], total: pointsOf(part), tabSwitches: i % 3 }, x);
    const done = (part, i, n, minsAgo, secs) => {
      const us = missesFor(part, i, n), tot = pointsOf(part), end = now - minsAgo * min;
      return row(part, i, { sessionId: `S-${part}-${i}-${minsAgo}`, score: tot - us.length, percent: Math.round((tot - us.length) / tot * 100), done: true,
        wrongQuestions: us.map(miss).join(' | '), elapsed: secs, startedAt: stamp(end - secs * 1000), finishedAt: stamp(end), at: stamp(end), on: null, answers: null });
    };
    // working now: the first `answered` questions (in the FIAB's order), `wrong` of their parts missed
    const going = (part, i, answered, wrong, minsAgo) => {
      const asked = unitsOf(spotsOf(part).slice(0, answered));
      const missed = new Set(asked.filter((u, k) => k % 2 === 1).slice(0, wrong).map(u => u.id));
      return row(part, i, { sessionId: `S-${part}-${i}-now`, score: asked.filter(u => !missed.has(u.id)).length, percent: 0, done: false,
        wrongQuestions: asked.filter(u => missed.has(u.id)).map(miss).join(' | '), elapsed: 0, startedAt: stamp(now - (minsAgo + 12) * min), finishedAt: '',
        at: stamp(now - minsAgo * min), on: { q: answered + 1, of: spotsOf(part).length },
        answers: asked.map(u => [u.id, missed.has(u.id) ? 0 : 1]) });
    };
    const games = {}, put = (part, r) => { (games[gameKey(part)] = games[gameKey(part)] || []).push(r); };
    const wMiss = [5, 7, 3, 9, 4, 6, 2, 8], wMiss2 = [2, 3, null, 4, null, 2, null, null];
    SAMPLE_NAMES.forEach((_, i) => {
      put('W', done('W', i, wMiss[i], 60 * 24 * 3 + i * 7, 1500 + i * 60));
      if (wMiss2[i] != null) put('W', done('W', i, wMiss2[i], 60 * 24 * 2 + i * 5, 1300 + i * 40));
      if (i < 6) put('R', done('R', i, [3, 5, 1, 6, 2, 4][i], 60 * 24 + i * 9, 1400 + i * 50));
      if (i < 4) put('A', done('A', i, [2, 4, 1, 3][i], 90 + i * 11, 1700 + i * 70));
    });
    put('R', going('R', 6, 6, 2, 1));   // Gus: on question 7 of 10 in the Review
    put('W', going('W', 7, 4, 1, 2));   // Hana: on question 5 of 10 in the Warm Up
    return games;
  }
  function showSample() {
    clearTimeout(autoTimer);
    ++loadToken;                       // nothing from her sheet can land here
    $('cs-sample').hidden = false;
    $('cs-fix').hidden = true;
    $('cs-when').textContent = 'Sample data · nothing is read from or sent to her sheet';
    const games = sampleGames(), rowsByPart = {};
    Object.keys(games).forEach(k => { if (PART_OF[k]) rowsByPart[PART_OF[k]] = games[k]; });
    classList = groupStudents(rowsByPart);
    liveOpen = null;
    $('cs-body').innerHTML = classHTML();
    drawLive();
    drawSc();
    const hasFinished = p => classList.some(st => st.parts[p] && st.parts[p].tries.length);
    if (!hasFinished(heatPart)) heatPart = FORMS.find(hasFinished) || heatPart;
    showHeat(heatPart);
  }
  // the teacher/admin guest card says what the teacher's screen holds (share.js draws it)
  if (SHARE_MODE) {
    window.SHARE_CARDS = Object.assign({}, window.SHARE_CARDS, { teacher: [
      ['📊', 'Class scores', 'Sample students: who is working now, each pick, the heat map.'],
      ['👀', 'Try it as a student', 'Any part and take, start to score. ⏩ skips the waits.'],
      ['✅', 'Answer key', 'Every question, the right answer and why. Printable.'],
      ['🖨️', 'Print the test', 'Any part on paper, no answers marked. Its letters match the key.']
    ] });
  }

  window.ClassScores = { groupStudents, missedOf, missedPartsOf, parseMisses, questionOf, sampleGames };   // for site-tests
})();
