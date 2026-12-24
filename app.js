// English for Georgian speakers: lessons (theory + exercises), flashcards with spaced repetition, mistakes review.
// Everything is stored in this device's localStorage; works offline once loaded (sw.js).
(function () {
'use strict';
const $app = document.getElementById('app');
const KEY = 'eng-v1';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => new Date().toISOString().slice(0, 10);
const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:]/g, ' ').replace(/\s+/g, ' ').trim();
const BOX_DAYS = [0, 1, 3, 7, 14, 30];   // Leitner boxes: days until the card comes back

// ---------------------------------------------------------------- state
let S = { xp: 0, streak: { last: '', n: 0 }, lessons: {}, mistakes: [], cards: {}, talks: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* storage blocked */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage full or blocked */ } };
function touchStreak() {
  const t = today();
  if (S.streak.last === t) return;
  S.streak.n = S.streak.last && dayDiff(S.streak.last, t) === 1 ? S.streak.n + 1 : 1;
  S.streak.last = t;
}
const streakNow = () => (S.streak.last && dayDiff(S.streak.last, today()) <= 1 ? S.streak.n : 0);
const allWords = () => VOCAB.flatMap(t => t.words.map(w => ({ topic: t.id, en: w[0], ka: w[1], ex: w[2] })));
const dueCards = () => allWords().filter(w => { const c = S.cards[w.en]; return c && c.due <= today(); });

// ---------------------------------------------------------------- speech
function say(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/—.*$/, '').replace(/___/g, 'blank'));
  u.lang = 'en-US'; u.rate = 0.9;
  speechSynthesis.speak(u);
}
const sayBtn = t => `<button class="say" data-say="${esc(t)}" aria-label="მოსმენა">🔊</button>`;

// ---------------------------------------------------------------- navigation
let tab = 'home', view = null;   // view = an open screen (lesson, practice, cards) on top of a tab
function go(t) { tab = t; view = null; render(); window.scrollTo(0, 0); }
function open(v) { view = v; render(); window.scrollTo(0, 0); }

function render() {
  document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-current', b.dataset.tab === tab && !view));
  if (view) return view.render();
  ({ home, lessons: lessonsTab, talk: talkTab, words: wordsTab, review: reviewTab })[tab]();
}

// ---------------------------------------------------------------- tabs
function home() {
  const done = LESSONS.filter(l => S.lessons[l.id]?.done).length;
  const next = LESSONS.find(l => !S.lessons[l.id]?.done) || LESSONS[0];
  const due = dueCards().length + S.mistakes.length;
  const ua = navigator.userAgent, installed = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const iosBrowser = /iphone|ipad|ipod/i.test(ua) && !installed, androidBrowser = /android/i.test(ua) && !installed;
  $app.innerHTML = `
    <h1>Hello! 👋</h1>
    <div class="muted">ინგლისური ქართულად: გრამატიკა, დავალებები, სიტყვები</div>
    <div class="stats">
      <div class="stat"><b>🔥 ${streakNow()}</b><span>დღე ზედიზედ</span></div>
      <div class="stat"><b>⭐ ${S.xp}</b><span>ქულა (XP)</span></div>
      <div class="stat"><b>📘 ${done}/${LESSONS.length}</b><span>გაკვეთილი</span></div>
    </div>
    <h2>გააგრძელე</h2>
    <button class="item" data-lesson="${next.id}"><span class="ico">${next.icon}</span><span><span class="t">${esc(next.title)}</span><br><span class="s"><span class="lvl">${next.level}</span>${esc(next.sub)}</span></span><span class="end">▶</span></button>
    ${due ? `<h2>დღეს გასამეორებელი</h2><button class="item" data-go="review"><span class="ico">🔄</span><span><span class="t">${due} ელემენტი</span><br><span class="s">სიტყვები და შეცდომები</span></span><span class="end">▶</span></button>` : ''}
    <h2>ილაპარაკე</h2>
    <button class="item" data-go="talk"><span class="ico">💬</span><span><span class="t">საუბრები და გასაუბრება</span><br><span class="s">სამსახური, კაფე, ექიმი… შენ პასუხობ, აპი გისწორებს</span></span><span class="end">▶</span></button>
    <h2>პროგრესი</h2>
    <div class="card"><div class="bar"><i style="width:${Math.round(done / LESSONS.length * 100)}%"></i></div>
      <div class="muted" style="margin-top:8px;font-size:.9rem">ნასწავლი სიტყვები: ${Object.keys(S.cards).length} / ${allWords().length}</div></div>
    ${iosBrowser ? `<h2>📲 დააყენე აპლიკაციად</h2><div class="card install">Safari-ში:<ol><li>დააჭირე <b>Share</b> ღილაკს (კვადრატი ისრით ⬆️)</li><li>აირჩიე <b>„Add to Home Screen“</b></li><li>დააჭირე <b>Add</b> და აპი ეკრანზე გამოჩნდება</li></ol></div>` : ''}
    ${androidBrowser ? `<h2>📲 დააყენე აპლიკაციად</h2><div class="card install">${installEvt ? '<button class="btn" data-install style="margin-top:0">📥 აპის დაყენება</button>' : 'Chrome-ში:<ol><li>დააჭირე <b>⋮</b> მენიუს (ზედა მარჯვენა კუთხე)</li><li>აირჩიე <b>„Install app“</b> ან <b>„Add to Home screen“</b></li><li>დააჭირე <b>Install</b> და აპი ეკრანზე გამოჩნდება</li></ol>'}</div>` : ''}`;
}

function lessonsTab() {
  const lv = ['A1', 'A2', 'B1'];
  $app.innerHTML = `<h1>გაკვეთილები</h1><div class="muted">თითოეულში: წესი ქართულად, მაგალითები და დავალებები</div>` +
    lv.map(L => `<h2>დონე ${L}</h2><div class="list">${LESSONS.filter(l => l.level === L).map(l => {
      const r = S.lessons[l.id], st = r ? '★'.repeat(stars(r.best)) + '☆'.repeat(3 - stars(r.best)) : '';
      return `<button class="item" data-lesson="${l.id}"><span class="ico">${l.icon}</span><span><span class="t">${esc(l.title)}</span><br><span class="s">${esc(l.sub)}</span></span><span class="end">${st ? `<span class="stars">${st}</span>` : '▶'}</span></button>`;
    }).join('')}</div>`).join('');
}
const stars = p => (p >= 0.95 ? 3 : p >= 0.7 ? 2 : p > 0 ? 1 : 0);

function wordsTab() {
  $app.innerHTML = `<h1>სიტყვები</h1><div class="muted">ბარათები: ჯერ გამოიცანი, მერე გადააბრუნე</div><h2>თემები</h2><div class="list">${
    VOCAB.map(t => { const n = t.words.filter(w => S.cards[w[0]]).length;
      return `<button class="item" data-topic="${t.id}"><span class="ico">${t.icon}</span><span><span class="t">${esc(t.title)}</span><br><span class="s">${t.words.length} სიტყვა</span></span><span class="end">${n}/${t.words.length}</span></button>`; }).join('')}</div>`;
}

function reviewTab() {
  const due = dueCards(), m = S.mistakes.length;
  $app.innerHTML = `<h1>გამეორება</h1><div class="muted">რაც დაგავიწყდა ან შეგეშალა, აქ ბრუნდება</div>
    <h2>სიტყვები</h2>${due.length ? `<button class="item" data-review="cards"><span class="ico">🗂️</span><span><span class="t">${due.length} ბარათი დღეს</span><br><span class="s">ინტერვალური გამეორება: 1, 3, 7, 14, 30 დღე</span></span><span class="end">▶</span></button>` : '<div class="card muted">დღეს გასამეორებელი სიტყვა არ არის ✅</div>'}
    <h2>ჩემი შეცდომები</h2>${m ? `<button class="item" data-review="mistakes"><span class="ico">🎯</span><span><span class="t">${m} დავალება</span><br><span class="s">სწორად რომ უპასუხებ, სიიდან ქრება</span></span><span class="end">▶</span></button>` : '<div class="card muted">შეცდომები არ არის 🎉</div>'}`;
}

// ---------------------------------------------------------------- conversations: list, read/listen, role-play with correction
let talkCat = 'work';
function talkTab() {
  const list = DIALOGS.filter(d => d.cat === talkCat);
  $app.innerHTML = `<h1>საუბარი</h1><div class="muted">წაიკითხე და მოისმინე დიალოგი, მერე თვითონ უპასუხე. აპი შეგისწორებს</div>
    <div class="seg"><button data-cat="work" aria-pressed="${talkCat === 'work'}">💼 სამსახური</button><button data-cat="daily" aria-pressed="${talkCat === 'daily'}">🙂 ყოველდღიური</button></div>
    <div class="list">${list.map(d => { const r = S.talks?.[d.id];
      return `<button class="item" data-dialog="${d.id}"><span class="ico">${d.icon}</span><span><span class="t">${esc(d.title)}</span><br><span class="s">${esc(d.sub)}</span></span><span class="end">${r ? `<span class="stars">${'★'.repeat(stars(r))}${'☆'.repeat(3 - stars(r))}</span>` : '▶'}</span></button>`; }).join('')}</div>`;
}

function dialogView(id) {
  const D = DIALOGS.find(d => d.id === id);
  let showKa = true;
  return {
    render() {
      $app.innerHTML = `<div class="top"><button class="back" data-back>‹</button><b>${D.icon} ${esc(D.title)}</b></div>
        <div class="muted">${esc(D.sub)}</div>
        <div class="seg"><button data-playall>▶ მოსმენა ბოლომდე</button><button data-ka aria-pressed="${showKa}">🇬🇪 თარგმანი</button></div>
        <div class="chat">${D.lines.map(([who, en, ka], i) => `<div class="bub ${who === 'You' ? 'me' : 'them'}" data-line="${i}">${sayBtn(en)}<div class="who">${who === 'You' ? 'შენ' : esc(who)}</div><div class="en">${esc(en)}</div>${showKa ? `<div class="ka">${esc(ka)}</div>` : ''}</div>`).join('')}</div>
        <button class="btn" data-roleplay="${D.id}">🎤 ახლა შენ ილაპარაკე (${D.turns.length} პასუხი) →</button>`;
    },
    click(e) {
      if (e.target.closest('[data-ka]')) { showKa = !showKa; this.render(); return true; }
      if (e.target.closest('[data-playall]')) { sayAll(D.lines.map(l => l[1])); return true; }
      return false;
    },
  };
}
function sayAll(texts) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  texts.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = 0.9; u.pitch = i % 2 ? 1.15 : 0.9; speechSynthesis.speak(u); });
}

// how close a free answer is: exact → keys present → grammar slips → missing words
function judge(turn, text) {
  const v = norm(text);
  const has = alt => alt.split('|').some(k => v.includes(norm(k)));
  const slips = GRAMMAR_CHECKS.filter(([re]) => re.test(v)).map(([, why, fix]) => `${why} → ${fix}`);
  if (turn.a.some(a => norm(a) === v) && !slips.length) return { kind: 'ok', pts: 10 };
  const missing = turn.keys.filter(k => !has(k)).map(k => k.split('|')[0]);
  if (!missing.length && !slips.length) return { kind: 'good', pts: 8 };
  return { kind: 'fix', pts: missing.length ? 3 : 6, slips, missing };
}

function roleplayView(id) {
  const D = DIALOGS.find(d => d.id === id);
  let k = 0, pts = 0, log = [], listening = false, rec = null;
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  function bubble(m) {
    if (m.t === 'them') return `<div class="bub them">${sayBtn(m.text)}<div class="en">${esc(m.text)}</div></div>`;
    if (m.t === 'me') return `<div class="bub me"><div class="en">${esc(m.text)}</div></div>`;
    const j = m.j;
    if (j.kind === 'ok') return `<div class="bub note ok"><b>✅ შესანიშნავია!</b>ზუსტად ასე ამბობენ.</div>`;
    if (j.kind === 'good') return `<div class="bub note good"><b>👍 კარგია, გასაგებია!</b>ასეც შეიძლება: ${sayBtn(m.model)}<i>${esc(m.model)}</i></div>`;
    return `<div class="bub note fix"><b>✏️ ცოტა შესწორება</b>${j.slips.length || j.missing.length ? `<ul>${j.slips.map(s => `<li>${esc(s)}</li>`).join('')}${j.missing.length ? `<li>აკლია: <b style="display:inline">${esc(j.missing.join(', '))}</b></li>` : ''}</ul>` : ''}<div style="margin-top:6px">უმჯობესია: ${sayBtn(m.model)}<i>${esc(m.model)}</i></div></div>`;
  }
  function draw() {
    const done = k >= D.turns.length, t = D.turns[k];
    $app.innerHTML = `<div class="top"><button class="back" data-back>✕</button><div class="bar"><i style="width:${Math.round(k / D.turns.length * 100)}%"></i></div><span class="muted">${Math.min(k + 1, D.turns.length)}/${D.turns.length}</span></div>
      <div class="muted">${D.icon} ${esc(D.title)}: შენ თვითონ უპასუხე ინგლისურად</div>
      <div class="chat">${log.map(bubble).join('')}</div>
      ${done ? finishHtml() : `<div class="task">🇬🇪 ${esc(t.task)}</div>
      <div class="reply">${Rec ? `<button class="mic ${listening ? 'on' : ''}" data-mic aria-label="ხმით">🎤</button>` : ''}<input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="დაწერე პასუხი…"><button class="send" data-send aria-label="გაგზავნა">➤</button></div>
      <button class="btn ghost" data-hint style="margin-top:4px">💡 მაჩვენე პასუხი</button>`}`;
    const inp = document.getElementById('inp');
    if (inp) inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) send(inp.value); });
    window.scrollTo(0, document.body.scrollHeight);
  }
  function finishHtml() {
    const p = pts / (D.turns.length * 10);
    return `<div class="done"><div class="big">${p >= 0.9 ? '🏆' : p >= 0.6 ? '🎉' : '💪'}</div><h1>${p >= 0.9 ? 'Excellent!' : p >= 0.6 ? 'Good job!' : 'Keep practising!'}</h1>
      <div class="stars" style="font-size:2rem">${'★'.repeat(stars(p))}${'☆'.repeat(3 - stars(p))}</div><p class="muted">+${pts} XP · 🔥 ${streakNow()} დღე</p>
      <button class="btn ghost" data-roleplay="${D.id}">ხელახლა</button><button class="btn" data-back>დასრულება</button></div>`;
  }
  function next() { const t = D.turns[k]; if (t) { log.push({ t: 'them', text: t.bot }); setTimeout(() => say(t.bot.replace(/^\(.*\)$/, '')), 150); } }
  function send(text, hinted) {
    const t = D.turns[k];
    log.push({ t: 'me', text });
    const j = hinted ? { kind: 'fix', pts: 0, slips: [], missing: [] } : judge(t, text);
    log.push({ t: 'note', j, model: t.model });
    pts += j.pts; k++;
    if (k >= D.turns.length) {
      S.xp += pts; touchStreak();
      S.talks = S.talks || {}; S.talks[D.id] = Math.max(S.talks[D.id] || 0, pts / (D.turns.length * 10)); save();
    } else next();
    draw();
  }
  next();
  return {
    render: draw,
    click(e) {
      if (e.target.closest('[data-say]')) return false;
      if (e.target.closest('[data-send]')) { const v = document.getElementById('inp').value; if (v.trim()) send(v); return true; }
      if (e.target.closest('[data-hint]')) { send('—', true); return true; }
      if (e.target.closest('[data-mic]') && Rec) {
        if (listening && rec) { rec.stop(); return true; }
        rec = new Rec(); rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 1;
        rec.onresult = ev => { const txt = ev.results[0][0].transcript; const inp = document.getElementById('inp'); if (inp) inp.value = txt; };
        rec.onend = () => { listening = false; const b = document.querySelector('[data-mic]'); if (b) b.classList.remove('on'); };
        listening = true; e.target.closest('[data-mic]').classList.add('on'); rec.start();
        return true;
      }
      return false;
    },
  };
}

// ---------------------------------------------------------------- lesson theory
function lessonView(id) {
  const L = LESSONS.find(l => l.id === id);
  return { render() {
    $app.innerHTML = `<div class="top"><button class="back" data-back>‹</button><b>${esc(L.title)}</b></div>
      <div class="muted"><span class="lvl">${L.level}</span>${esc(L.sub)}</div>
      ${L.theory.map(b => `<div class="card th" style="margin-top:12px">${
        b.h ? `<h3>${esc(b.h)}</h3><p>${esc(b.p)}</p>` :
        b.table ? `<table>${b.cols ? `<tr>${b.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>` : ''}${b.table.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table>` :
        b.ex ? b.ex.map(([en, ka]) => `<div class="ex">${sayBtn(en)}<div><div class="en">${esc(en)}</div><div class="ka">${esc(ka)}</div></div></div>`).join('') :
        b.tip ? `<div class="tip">💡 ${esc(b.tip)}</div>` : ''}</div>`).join('')}
      <button class="btn" data-practice="${L.id}">დავალებების დაწყება (${L.tasks.length}) →</button>`;
  } };
}

// ---------------------------------------------------------------- practice (lesson tasks or mistakes)
function practiceView(items, opts) {
  // items: [{ lesson, i }] — pointers into LESSONS so mistakes survive content edits
  let k = 0, right = 0, answered = false, sel = null, built = [], typed = '';
  const task = () => { const it = items[k]; return LESSONS.find(l => l.id === it.lesson).tasks[it.i]; };
  const KIND = { choice: 'აირჩიე სწორი', fill: 'ჩაწერე გამოტოვებული', order: 'ააწყვე წინადადება', tr: 'თარგმნე ინგლისურად' };

  function check() {
    const t = task(); let ok = false, correct = '';
    if (t.t === 'choice') { ok = sel === t.a; correct = t.opts[t.a]; }
    const inpEl = document.getElementById('inp'); if (inpEl) typed = inpEl.value;
    if (t.t === 'fill') { const v = norm(typed); ok = t.a.some(a => norm(a) === v); correct = t.a[0]; }
    if (t.t === 'tr') { const v = norm(typed); ok = t.a.some(a => norm(a) === v); correct = t.a[0]; }
    if (t.t === 'order') { ok = norm(built.map(b => b.w).join(' ')) === norm(t.a); correct = t.a; }
    answered = true;
    const it = items[k], mi = S.mistakes.findIndex(m => m.lesson === it.lesson && m.i === it.i);
    if (ok) { right++; if (mi >= 0) S.mistakes.splice(mi, 1); } else if (mi < 0) S.mistakes.push({ lesson: it.lesson, i: it.i });
    save();
    draw({ ok, correct, why: t.why });
    say(t.t === 'choice' || t.t === 'fill' ? t.q.replace('___', correct).replace(/\(.*?\)/g, '') : correct);
  }

  function draw(fb) {
    const t = task();
    const head = `<div class="top"><button class="back" data-back>✕</button><div class="bar"><i style="width:${Math.round(k / items.length * 100)}%"></i></div><span class="muted">${k + 1}/${items.length}</span></div>
      <div class="kind">${KIND[t.t]}</div>`;
    let body = '';
    if (t.t === 'choice') body = `<div class="q">${esc(t.q)}</div><div class="opts">${t.opts.map((o, i) => `<button class="opt ${fb ? (i === t.a ? 'ok' : i === sel ? 'bad' : '') : i === sel ? 'sel' : ''}" data-opt="${i}" ${fb ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`;
    if (t.t === 'fill') body = `<div class="q">${esc(t.q)}</div><input id="inp" class="inp" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(t.hint ? 'მინიშნება: ' + t.hint : '')}" ${fb ? 'disabled' : ''}>`;
    if (t.t === 'tr') body = `<div class="q">${esc(t.ka)}</div><input id="inp" class="inp" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="დაწერე ინგლისურად…" ${fb ? 'disabled' : ''}>`;
    if (t.t === 'order') {
      if (!t._pool || t._k !== k) { t._pool = shuffle(t.words.map((w, i) => ({ w, i }))); t._k = k; }
      const used = new Set(built.map(b => b.i));
      body = `<div class="chips ans">${built.map((b, j) => `<button class="chip" data-unpick="${j}" ${fb ? 'disabled' : ''}>${esc(b.w)}</button>`).join('')}</div>
        <div class="chips">${t._pool.filter(p => !used.has(p.i)).map(p => `<button class="chip" data-pick="${p.i}" ${fb ? 'disabled' : ''}>${esc(p.w)}</button>`).join('')}</div>`;
    }
    const foot = fb
      ? `<div class="fb ${fb.ok ? 'ok' : 'bad'}"><b>${fb.ok ? '✅ სწორია!' : '❌ არასწორია'}</b>${fb.ok ? '' : `სწორი პასუხი: <b style="display:inline">${esc(fb.correct)}</b>`}${fb.why ? `<div>${esc(fb.why)}</div>` : ''}</div><button class="btn" data-next>გაგრძელება →</button>`
      : `<button class="btn" data-check>შემოწმება</button>`;
    $app.innerHTML = head + body + foot;
    const inp = document.getElementById('inp');
    if (inp) { if (fb) inp.value = typed; else inp.focus(); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !answered && inp.value.trim()) check(); }); }
  }

  function finish() {
    const p = right / items.length, xp = right * 10;
    S.xp += xp; touchStreak();
    if (opts.lesson) { const r = S.lessons[opts.lesson] || { best: 0 }; r.best = Math.max(r.best, p); r.done = r.done || p >= 0.6; S.lessons[opts.lesson] = r; }
    save();
    const st = stars(p);
    $app.innerHTML = `<div class="done"><div class="big">${p >= 0.95 ? '🏆' : p >= 0.6 ? '🎉' : '💪'}</div>
      <h1>${p >= 0.95 ? 'შესანიშნავია!' : p >= 0.6 ? 'კარგია!' : 'კიდევ სცადე!'}</h1>
      <div class="stars" style="font-size:2rem">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</div>
      <p class="muted">სწორი: ${right} / ${items.length} · +${xp} XP · 🔥 ${streakNow()} დღე</p>
      ${p < 0.6 && opts.lesson ? '<p class="muted">გაკვეთილი ჩაითვლება, როცა 60%-ზე მეტს უპასუხებ სწორად. შეცდომები „გამეორებაში“ დაგხვდება.</p>' : ''}
      ${opts.lesson ? `<button class="btn ghost" data-practice="${opts.lesson}">ხელახლა</button>` : ''}
      <button class="btn" data-back>დასრულება</button></div>`;
  }

  return {
    render() { draw(null); },
    click(e) {
      if (k >= items.length) return false;   // finished: let the done screen's buttons through
      const t = task();
      const o = e.target.closest('[data-opt]'); if (o && !answered) { sel = +o.dataset.opt; draw(null); return true; }
      const p = e.target.closest('[data-pick]'); if (p && !answered) { built.push(t.words.map((w, i) => ({ w, i }))[+p.dataset.pick]); draw(null); return true; }
      const u = e.target.closest('[data-unpick]'); if (u && !answered) { built.splice(+u.dataset.unpick, 1); draw(null); return true; }
      if (e.target.closest('[data-check]')) {
        const inp = document.getElementById('inp');
        if ((t.t === 'choice' && sel === null) || ((t.t === 'fill' || t.t === 'tr') && !inp.value.trim()) || (t.t === 'order' && !built.length)) return true;
        check(); return true;
      }
      if (e.target.closest('[data-next]')) { k++; answered = false; sel = null; built = []; typed = ''; if (k >= items.length) finish(); else draw(null); window.scrollTo(0, 0); return true; }
      return false;
    },
  };
}

// ---------------------------------------------------------------- flashcards (topic or due review)
function cardsView(words, title) {
  let k = 0, flipped = false, known = 0;
  words = shuffle(words);
  function grade(ok) {
    const w = words[k], c = S.cards[w.en] || { box: 0, due: today() };
    c.box = ok ? Math.min(c.box + 1, BOX_DAYS.length - 1) : 1;
    const d = new Date(); d.setDate(d.getDate() + BOX_DAYS[c.box]); c.due = d.toISOString().slice(0, 10);
    S.cards[w.en] = c; if (ok) known++;
    k++; flipped = false;
    if (k >= words.length) { S.xp += known * 2; touchStreak(); }
    save(); this.render();
  }
  return {
    render() {
      if (k >= words.length) {
        $app.innerHTML = `<div class="done"><div class="big">🗂️</div><h1>მზადაა!</h1><p class="muted">ვიცოდი: ${known} / ${words.length} · +${known * 2} XP</p><p class="muted">რაც არ იცოდი, ხვალ დაბრუნდება. რაც იცოდი, რამდენიმე დღეში.</p><button class="btn" data-back>დასრულება</button></div>`;
        return;
      }
      const w = words[k];
      $app.innerHTML = `<div class="top"><button class="back" data-back>✕</button><div class="bar"><i style="width:${Math.round(k / words.length * 100)}%"></i></div><span class="muted">${k + 1}/${words.length}</span></div>
        <div class="muted" style="margin-bottom:8px">${esc(title)}</div>
        <div class="card flash" data-flip>
          <div class="w">${esc(w.en)}</div>
          ${flipped ? `<div class="k">${esc(w.ka)}</div><div class="e">${esc(w.ex)}</div>` : '<div class="muted">დააჭირე, რომ ნახო თარგმანი</div>'}
          <div>${sayBtn(w.en)} ${flipped ? sayBtn(w.ex) : ''}</div>
        </div>
        ${flipped ? `<div class="row2"><button class="btn bad" data-grade="0">❌ არ ვიცოდი</button><button class="btn ok" data-grade="1">✅ ვიცოდი</button></div>` : '<button class="btn" data-flip>გადაბრუნება</button>'}`;
      if (!flipped) say(w.en);
    },
    click(e) {
      if (e.target.closest('[data-say]')) return false;
      if (e.target.closest('[data-flip]') && !flipped) { flipped = true; this.render(); return true; }
      const g = e.target.closest('[data-grade]'); if (g) { grade.call(this, g.dataset.grade === '1'); return true; }
      return false;
    },
  };
}

// ---------------------------------------------------------------- Android: Chrome's own install prompt
let installEvt = null;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (tab === 'home' && !view) render(); });

// ---------------------------------------------------------------- events
document.addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); return; }
  if (view && view.click && view.click(e)) return;
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.install !== undefined && installEvt) { installEvt.prompt(); installEvt = null; return; }
  if (d.tab) go(d.tab);
  else if (d.go) go(d.go);
  else if (d.back !== undefined) { view = null; render(); }
  else if (d.lesson) open(lessonView(d.lesson));
  else if (d.cat) { talkCat = d.cat; render(); }
  else if (d.dialog) open(dialogView(d.dialog));
  else if (d.roleplay) open(roleplayView(d.roleplay));
  else if (d.practice) { const L = LESSONS.find(l => l.id === d.practice); open(practiceView(L.tasks.map((_, i) => ({ lesson: L.id, i })), { lesson: L.id })); }
  else if (d.topic) { const t = VOCAB.find(v => v.id === d.topic); open(cardsView(t.words.map(w => ({ en: w[0], ka: w[1], ex: w[2] })), t.icon + ' ' + t.title)); }
  else if (d.review === 'cards') open(cardsView(dueCards(), '🔄 დღევანდელი გამეორება'));
  else if (d.review === 'mistakes') open(practiceView(shuffle(S.mistakes).slice(0, 15), {}));
});

render();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { /* offline mode unavailable */ });
})();
