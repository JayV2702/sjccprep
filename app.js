/* =========================================================
   THE COMMERCE QUEST – app logic (you don't need to edit this)
   ========================================================= */

const STORE_KEY = "commerceQuest_v1";
let activeTimer = null;

/* ---------- Saving & loading progress ---------- */
function defaultState() {
  return { topics: {}, points: 0, quizBest: {}, mockBest: null, plan: {}, docs: {}, players: ["Player 1", "Player 2"] };
}
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    return migrateTopicKeys(Object.assign(defaultState(), saved || {}));
  } catch (e) {
    return defaultState();
  }
}
function saveState(s) { localStorage.setItem(STORE_KEY, JSON.stringify(s)); }

/* ---------- Topic progress is saved by topic name, so adding new topics never mixes up saved progress ---------- */
function topicKey(key, t) { return key + "::" + t.n; }

/* The Accounting topic list as it was before the new topics were added (used once to move old saved progress) */
const OLD_ACCOUNTING_TOPICS = [
  "Introduction to Accounting", "Accounting Principles", "Accounting Equation", "Debit and Credit",
  "Journal Entries", "Ledger", "Trial Balance", "Cash Book", "Bank Reconciliation", "Depreciation",
  "Inventory", "Final Accounts", "Bills of Exchange", "Partnership Accounts"
];

/* Converts progress saved the old way (by position number) to the new way (by topic name) */
function migrateTopicKeys(s) {
  Object.keys(s.topics).forEach(oldKey => {
    const m = oldKey.match(/^(\w+)::(\d+)$/);
    if (!m) return;
    const subject = m[1], i = Number(m[2]);
    let name = null;
    if (subject === "accounting") name = OLD_ACCOUNTING_TOPICS[i];
    else if (SUBJECTS[subject] && SUBJECTS[subject].topics[i]) name = SUBJECTS[subject].topics[i].n;
    if (name && s.topics[subject + "::" + name] == null) s.topics[subject + "::" + name] = s.topics[oldKey];
    delete s.topics[oldKey];
  });
  return s;
}

/* ---------- Helpers ---------- */
function esc(text) {
  return String(text).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const letter = j => String.fromCharCode(65 + j);

/* ---------- Dates & countdown ---------- */
function parseDay(str) {
  const p = str.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2]);
}
function startOfToday() {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}
function daysFromToday(str) {
  return Math.round((parseDay(str) - startOfToday()) / 86400000);
}
function fmtDay(d) {
  return d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}
function examCountdown() {
  const diff = new Date(EXAM.examStart) - new Date();
  if (diff <= 0) return "✅ SMAT is done. Best of luck with the next rounds!";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  return "⏳ " + days + " day" + (days === 1 ? "" : "s") + " " + hours + " hour" + (hours === 1 ? "" : "s") + " until SMAT (Thu 10 Dec, 2:00 pm)";
}

function masteredCount(s) { return Object.values(s.topics).filter(v => v === "mastered").length; }
function totalPoints(s) { return s.points + masteredCount(s) * 20; }
function addPoints(n) {
  const s = loadState();
  s.points += n;
  saveState(s);
  refreshPoints();
}
function refreshPoints() {
  const el = document.getElementById("navPoints");
  if (el) el.textContent = "⭐ " + totalPoints(loadState()) + " pts";
}
function subjectStats(key, s) {
  const topics = SUBJECTS[key].topics;
  let mastered = 0, high = 0, highDone = 0;
  topics.forEach(t => {
    const st = s.topics[topicKey(key, t)];
    if (st === "mastered") mastered++;
    if (t.p === "HIGH") {
      high++;
      if (st === "mastered") highDone++;
    }
  });
  return { total: topics.length, mastered, high, highDone, complete: high > 0 && highDone === high };
}

/* ---------- Navigation bar ---------- */
function renderNav(active) {
  const nav = document.getElementById("nav");
  if (!nav) return;
  const links = [["index.html", "🏠 Dashboard", "dashboard"]];
  Object.keys(SUBJECTS).forEach(k => links.push([k + ".html", SUBJECTS[k].icon + " " + SUBJECTS[k].short, k]));
  links.push(["mock.html", "⏱️ Mock Test", "mock"]);
  links.push(["interview.html", "🗣️ Interviews", "interview"]);
  nav.innerHTML = `
    <div class="brand">🧭 The Commerce Quest</div>
    <div class="links">${links.map(l => `<a href="${l[0]}" class="${l[2] === active ? "active" : ""}">${l[1]}</a>`).join("")}</div>
    <div class="pts" id="navPoints"></div>`;
  refreshPoints();
}

/* ---------- DASHBOARD (index.html) ---------- */
function renderDashboard() {
  const s = loadState();
  const keys = Object.keys(SUBJECTS);
  let total = 0, mastered = 0, complete = 0;
  keys.forEach(k => {
    const st = subjectStats(k, s);
    total += st.total;
    mastered += st.mastered;
    if (st.complete) complete++;
  });

  const cards = keys.map(k => {
    const sub = SUBJECTS[k], st = subjectStats(k, s);
    const pct = Math.round(st.mastered / st.total * 100);
    const best = s.quizBest[k] != null ? s.quizBest[k] + " / " + Math.min(15, sub.mcqs.length) : "not taken";
    return `<a class="subject-card" href="${k}.html" style="--c:${sub.color}">
      <div class="icon">${sub.icon}</div>
      <h3>${sub.name} ${st.complete ? '<span class="badge done">Complete</span>' : ""}</h3>
      <p>${sub.tagline} · Section ${sub.section}</p>
      <div class="progress"><div class="bar" style="width:${pct}%"></div></div>
      <small>${st.mastered} / ${st.total} topics mastered · Best quiz: ${best}</small>
    </a>`;
  }).join("");

  const pattern = keys.map(k => `<tr><td>Section ${SUBJECTS[k].section}</td><td>${SUBJECTS[k].icon} ${SUBJECTS[k].name}</td><td>15</td><td>15</td></tr>`).join("");

  const dl = daysFromToday(EXAM.applicationDeadline);
  const alertHtml = dl >= 0 ? `<div class="alert">📝 <b>Application closes ${dl === 0 ? "TODAY" : "in " + dl + " day" + (dl === 1 ? "" : "s")}</b> (Sunday, 6 December 2026). Submit it early, print the filled-in form (you need it for Round 3) and download the e-admit card from Tuesday, 8 December.</div>` : "";

  const timeline = EXAM.timeline.map(t => {
    const d = daysFromToday(t.date);
    const when = d < 0 ? "Over" : d === 0 ? "Today" : d === 1 ? "Tomorrow" : "In " + d + " days";
    return `<li class="${d < 0 ? "done" : d === 0 ? "today" : ""}">
      <span class="ticon">${t.icon}</span>
      <div><b>${t.label}</b><br><span class="hint">${t.time}</span></div>
      <span class="when">${when}</span>
    </li>`;
  }).join("");

  const today = startOfToday().getTime();
  const plan = STUDY_PLAN.map((p, i) => {
    const d = parseDay(p.date);
    const isToday = d.getTime() === today;
    return `<label class="${isToday ? "today" : ""}"><input type="checkbox" data-i="${i}" ${s.plan[i] ? "checked" : ""}><span><b>${fmtDay(d)}${isToday ? " · TODAY" : ""}:</b> ${p.task}</span></label>`;
  }).join("");

  document.getElementById("app").innerHTML = `
    <section class="hero">
      <p class="eyebrow">Study mode · SJCC SMAT preparation</p>
      <h1>Your CA Foundation adventure</h1>
      <p>Four subjects. Multiple challenges. One team.</p>
      <div class="players">👥 Team: <input id="p1" maxlength="20"> &amp; <input id="p2" maxlength="20"></div>
      <div class="countdown">${examCountdown()}</div>
    </section>

    <section class="stats">
      <div class="stat"><div class="big">⭐ ${totalPoints(s)}</div><div class="label">Team points</div></div>
      <div class="stat"><div class="big">${complete} / ${keys.length}</div><div class="label">Subjects completed</div></div>
      <div class="stat"><div class="big">${mastered} / ${total}</div><div class="label">Topics mastered</div></div>
      <div class="stat"><div class="big">${s.mockBest != null ? s.mockBest + " / 60" : "—"}</div><div class="label">Best mock test score</div></div>
    </section>

    ${alertHtml}

    <h2>📅 Admission timeline (Phase 1)</h2>
    <div class="card"><ul class="timeline">${timeline}</ul></div>

    <h2>Choose a subject</h2>
    <section class="grid">${cards}</section>
    <p class="hint">A subject counts as complete when all of its HIGH-priority topics are marked ✅ Mastered in its Progress tab.</p>

    <a class="mock-banner" href="mock.html">
      <div><h3>⏱️ Full Mock Test</h3><p>60 questions · 60 minutes · No negative marking · Official section split</p></div>
      <span class="btn ghost">Start →</span>
    </a>

    <a class="mock-banner" href="interview.html" style="background: linear-gradient(135deg, #18b5a4, #2b3170)">
      <div><h3>🗣️ Interview Prep (Rounds 2 &amp; 3)</h3><p>Practise speaking answers · Class 11–12 Maths &amp; Statistics · Document checklist</p></div>
      <span class="btn ghost">Open →</span>
    </a>

    <h2>📋 SMAT exam pattern</h2>
    <div class="card">
      <table>
        <thead><tr><th>Section</th><th>Subject</th><th>Questions</th><th>Marks</th></tr></thead>
        <tbody>${pattern}<tr><td></td><td><b>Total</b></td><td><b>60</b></td><td><b>60</b></td></tr></tbody>
      </table>
      <p class="hint">One hour, offline (pen and paper), MCQ format. All questions are compulsory and there is no negative marking. Questions test fundamental CA Foundation-level concepts. Only candidates shortlisted for Round 2 are notified by email.</p>
    </div>

    <h2>🗓️ Day-by-day plan to exam day</h2>
    <p class="hint">Today's task is highlighted. Tick each day off when it's done.</p>
    <div class="plan">${plan}</div>

    <h2>🤝 How to study together</h2>
    <div class="card">
      <ul class="tips">
        <li><b>📖 Learn:</b> read the short lesson together and try each worked example before revealing the solution.</li>
        <li><b>🤝 Solve Together:</b> start the 60-second timer, discuss, then click the answer you agree on.</li>
        <li><b>⏱️ Quiz:</b> 15 timed questions per subject, with explanations at the end.</li>
        <li><b>🕵️ Case Mode:</b> real-life scenarios to reason through as a team.</li>
        <li><b>🃏 Flashcards:</b> quick recall practice. Click a card to flip it.</li>
        <li><b>✅ Progress:</b> mark each topic as Not started, Learning or Mastered (+20 points per mastered topic).</li>
        <li><b>🗣️ Interviews:</b> one person plays the interviewer, the other answers out loud, then compare with the model answer.</li>
        <li><b>💻 Studying on two laptops?</b> One person opens the site and shares their screen on Discord. Progress is saved in the browser of the computer you use.</li>
      </ul>
    </div>

    <div class="row"><button class="btn danger" id="resetBtn">Reset all progress</button></div>
  `;

  const p1 = document.getElementById("p1"), p2 = document.getElementById("p2");
  p1.value = s.players[0];
  p2.value = s.players[1];
  [p1, p2].forEach((inp, idx) => inp.addEventListener("change", () => {
    const st = loadState();
    st.players[idx] = inp.value.trim() || ("Player " + (idx + 1));
    saveState(st);
  }));

  document.querySelectorAll(".plan input").forEach(cb => cb.addEventListener("change", () => {
    const st = loadState();
    st.plan[cb.dataset.i] = cb.checked;
    saveState(st);
  }));

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (confirm("This will erase all points, scores and topic progress. Are you sure?")) {
      localStorage.removeItem(STORE_KEY);
      location.reload();
    }
  });
}

/* ---------- SUBJECT PAGES ---------- */
const TABS = [
  ["learn", "📖 Learn"],
  ["solve", "🤝 Solve Together"],
  ["quiz", "⏱️ Quiz"],
  ["cases", "🕵️ Case Mode"],
  ["flash", "🃏 Flashcards"],
  ["progress", "✅ Progress"]
];

function renderSubject(key) {
  const sub = SUBJECTS[key];
  document.documentElement.style.setProperty("--accent", sub.color);
  document.getElementById("app").innerHTML = `
    <section class="hero small">
      <p class="eyebrow">SMAT Section ${sub.section} · 15 questions · 15 marks</p>
      <h1>${sub.icon} ${sub.name}</h1>
      <p>${sub.tagline}</p>
    </section>
    <div class="tabs">${TABS.map(t => `<button class="tab" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
    <div id="panel"></div>`;
  document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => showTab(key, btn.dataset.tab)));
  showTab(key, "learn");
}

function showTab(key, tab) {
  clearInterval(activeTimer);
  document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  const sub = SUBJECTS[key];
  const panel = document.getElementById("panel");
  if (tab === "learn") renderLearn(sub, panel);
  if (tab === "solve") renderSolve(sub, panel);
  if (tab === "quiz") renderQuizStart(key, sub, panel);
  if (tab === "cases") renderCases(sub, panel);
  if (tab === "flash") renderFlash(sub, panel);
  if (tab === "progress") renderProgress(key, sub, panel);
}

/* Learn */
function renderLearn(sub, panel) {
  panel.innerHTML = `<p class="hint">Open a lesson, read the idea together, then try each worked example before revealing the solution.</p>` +
    sub.lessons.map((l, i) => `
      <details class="card lesson" ${i === 0 ? "open" : ""}>
        <summary><span class="num">${i + 1}</span> ${l.title}</summary>
        <p>${l.explain}</p>
        <div class="formula"><strong>🔑 Key terms &amp; formulas</strong><ul>${l.terms.map(t => `<li>${t}</li>`).join("")}</ul></div>
        ${l.examples.map((ex, j) => `
          <div class="example"><strong>Worked example ${j + 1}:</strong> ${ex.q}
            <details><summary>Show solution</summary><p>${ex.a}</p></details>
          </div>`).join("")}
      </details>`).join("");
}

/* Solve together */
function renderSolve(sub, panel) {
  const qs = sub.mcqs;
  const attempted = new Set();
  const s = loadState();
  let i = 0;

  function draw() {
    clearInterval(activeTimer);
    const q = qs[i];
    panel.innerHTML = `<div class="card">
      <div class="row between">
        <span class="tag">Question ${i + 1} of ${qs.length}</span>
        <button class="btn ghost" id="discussBtn">⏳ Start 60-second discussion</button>
      </div>
      <p class="hint">${esc(s.players[0])} &amp; ${esc(s.players[1])}: discuss your reasoning, then click the answer you both agree on.</p>
      <h3>${q.q}</h3>
      <div class="options">${q.options.map((o, j) => `<button class="opt" data-j="${j}">${letter(j)}. ${o}</button>`).join("")}</div>
      <div id="feedback"></div>
      <div class="row between">
        <button class="btn ghost" id="prevBtn" ${i === 0 ? "disabled" : ""}>← Previous</button>
        <button class="btn" id="nextBtn" ${i === qs.length - 1 ? "disabled" : ""}>Next →</button>
      </div>
    </div>`;

    const discussBtn = panel.querySelector("#discussBtn");
    discussBtn.addEventListener("click", () => {
      clearInterval(activeTimer);
      let t = 60;
      discussBtn.textContent = "⏳ " + t + "s left";
      activeTimer = setInterval(() => {
        t--;
        discussBtn.textContent = t > 0 ? "⏳ " + t + "s left" : "⏰ Time to decide!";
        if (t <= 0) clearInterval(activeTimer);
      }, 1000);
    });

    let answered = false;
    panel.querySelectorAll(".opt").forEach(btn => btn.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      clearInterval(activeTimer);
      const j = Number(btn.dataset.j);
      const ok = j === q.answer;
      panel.querySelectorAll(".opt")[q.answer].classList.add("correct");
      if (!ok) btn.classList.add("incorrect");
      let msg = ok ? "✅ Correct!" : "❌ Not quite. The answer is " + letter(q.answer) + ".";
      if (!attempted.has(i)) {
        attempted.add(i);
        if (ok) { addPoints(10); msg += " +10 team points"; }
      }
      panel.querySelector("#feedback").innerHTML = `<div class="feedback ${ok ? "good" : "bad"}"><b>${msg}</b><br>${q.explain}</div>`;
    }));

    panel.querySelector("#prevBtn").addEventListener("click", () => { if (i > 0) { i--; draw(); } });
    panel.querySelector("#nextBtn").addEventListener("click", () => { if (i < qs.length - 1) { i++; draw(); } });
  }
  draw();
}

/* Quiz (15 random questions per attempt, like one SMAT section) */
function renderQuizStart(key, sub, panel) {
  const s = loadState();
  const size = Math.min(15, sub.mcqs.length);
  const best = s.quizBest[key] != null ? s.quizBest[key] + " / " + size : "not taken yet";
  panel.innerHTML = `<div class="card">
    <h3>⏱️ ${sub.name} Quiz</h3>
    <p>${size} questions picked at random from ${sub.mcqs.length} · ${size} minutes · No negative marking · +10 points per correct answer</p>
    <p class="hint">Your best score: ${best}</p>
    <button class="btn" id="startQuiz">Start quiz</button>
  </div>`;
  panel.querySelector("#startQuiz").addEventListener("click", () => {
    runTest(panel, shuffle(sub.mcqs).slice(0, size), size, (score) => {
      addPoints(score * 10);
      const st = loadState();
      if (st.quizBest[key] == null || score > st.quizBest[key]) {
        st.quizBest[key] = score;
        saveState(st);
      }
    }, () => renderQuizStart(key, sub, panel));
  });
}

/* Shared test engine (used by Quiz and Mock Test) */
function runTest(container, questions, minutes, onFinish, onRestart) {
  clearInterval(activeTimer);
  let html = `<div id="resultBox"></div>
    <div class="test-bar">
      <span id="clock"></span>
      <span id="answeredCount">0 / ${questions.length} answered</span>
      <button class="btn" id="submitTest">Submit answers</button>
    </div>`;
  let lastSection = null;
  questions.forEach((q, i) => {
    if (q.section && q.section !== lastSection) {
      html += `<h2 class="section-title">${q.section}</h2>`;
      lastSection = q.section;
    }
    html += `<div class="card q" id="q${i}">
      <p><strong>Q${i + 1}.</strong> ${q.q}</p>
      ${q.options.map((o, j) => `<label class="radio"><input type="radio" name="q${i}" value="${j}"> ${letter(j)}. ${o}</label>`).join("")}
      <div class="explain hidden"></div>
    </div>`;
  });
  container.innerHTML = html;

  let remaining = minutes * 60;
  let finished = false;
  const clock = container.querySelector("#clock");

  function tick() {
    const m = Math.floor(remaining / 60), sec = remaining % 60;
    clock.textContent = "⏱️ " + m + ":" + String(sec).padStart(2, "0");
    if (remaining <= 60) clock.classList.add("warn");
    if (remaining <= 0) { finish(true); return; }
    remaining--;
  }
  tick();
  activeTimer = setInterval(tick, 1000);

  const countAnswered = () => container.querySelectorAll('input[type="radio"]:checked').length;
  container.querySelectorAll('input[type="radio"]').forEach(r => r.addEventListener("change", () => {
    container.querySelector("#answeredCount").textContent = countAnswered() + " / " + questions.length + " answered";
  }));

  container.querySelector("#submitTest").addEventListener("click", () => {
    const n = countAnswered();
    if (n < questions.length && !confirm("You have answered " + n + " of " + questions.length + " questions. All questions are compulsory and there is no negative marking, so make your best guess on every one. Submit anyway?")) return;
    finish(false);
  });

  function finish(timeUp) {
    if (finished) return;
    finished = true;
    clearInterval(activeTimer);
    let score = 0;
    const bySection = {};

    questions.forEach((q, i) => {
      const sel = container.querySelector(`input[name="q${i}"]:checked`);
      const chosen = sel ? Number(sel.value) : null;
      const ok = chosen === q.answer;
      if (ok) score++;
      if (q.section) {
        bySection[q.section] = bySection[q.section] || { score: 0, total: 0 };
        bySection[q.section].total++;
        if (ok) bySection[q.section].score++;
      }
      const card = container.querySelector("#q" + i);
      card.classList.add(ok ? "right" : "wrong");
      card.querySelectorAll("input").forEach(inp => inp.disabled = true);
      card.querySelectorAll("label.radio")[q.answer].classList.add("is-correct");
      const ex = card.querySelector(".explain");
      ex.classList.remove("hidden");
      ex.innerHTML = `${ok ? "✅ Correct" : "❌ " + (chosen === null ? "Not answered" : "Incorrect")}. Answer: <strong>${letter(q.answer)}. ${q.options[q.answer]}</strong><br>${q.explain}`;
    });

    container.querySelector("#submitTest").disabled = true;
    const pct = Math.round(score / questions.length * 100);
    const rows = Object.keys(bySection).map(sec => `<tr><td>${sec}</td><td>${bySection[sec].score} / ${bySection[sec].total}</td></tr>`).join("");

    container.querySelector("#resultBox").innerHTML = `<div class="card result">
      <h2>${timeUp ? "⏰ Time's up!" : "🎉 Test submitted!"}</h2>
      <p class="big-score">${score} / ${questions.length} (${pct}%)</p>
      <p>+${score * 10} team points earned. Scroll down to see the explanation under every question.</p>
      ${rows ? `<table><thead><tr><th>Section</th><th>Score</th></tr></thead><tbody>${rows}</tbody></table>` : ""}
      ${onRestart ? '<div class="row"><button class="btn ghost" id="restartBtn">🔁 Try again</button></div>' : ""}
    </div>`;
    if (onRestart) container.querySelector("#restartBtn").addEventListener("click", onRestart);
    window.scrollTo({ top: 0, behavior: "smooth" });
    onFinish(score, questions.length);
  }
}

/* Case mode */
function renderCases(sub, panel) {
  panel.innerHTML = `<p class="hint">Read the scenario together, answer each question out loud, then reveal the reasoning.</p>` +
    sub.cases.map((c, i) => `
      <div class="card case">
        <span class="tag">Case ${i + 1}</span>
        <h3>${c.title}</h3>
        <div>${c.scenario}</div>
        <p><b>Your questions:</b></p>
        <ol>${c.questions.map(x => `<li>${x}</li>`).join("")}</ol>
        <details><summary class="btn">🔍 Reveal the reasoning</summary><div class="reveal">${c.answer}</div></details>
      </div>`).join("");
}

/* Flashcards */
function renderFlash(sub, panel) {
  let cards = sub.flashcards.slice();
  let i = 0;
  function draw() {
    const c = cards[i];
    panel.innerHTML = `<div class="flash-wrap">
      <div class="flashcard" id="fc">
        <div class="face front"><span class="tag">Question</span><p>${c.q}</p><small>Click the card to flip</small></div>
        <div class="face back"><span class="tag">Answer</span><p>${c.a}</p></div>
      </div>
      <div class="row center">
        <button class="btn ghost" id="fPrev">←</button>
        <span>${i + 1} / ${cards.length}</span>
        <button class="btn ghost" id="fNext">→</button>
        <button class="btn" id="fShuffle">🔀 Shuffle</button>
      </div>
    </div>`;
    panel.querySelector("#fc").addEventListener("click", e => e.currentTarget.classList.toggle("flipped"));
    panel.querySelector("#fPrev").addEventListener("click", () => { i = (i - 1 + cards.length) % cards.length; draw(); });
    panel.querySelector("#fNext").addEventListener("click", () => { i = (i + 1) % cards.length; draw(); });
    panel.querySelector("#fShuffle").addEventListener("click", () => { cards = shuffle(cards); i = 0; draw(); });
  }
  draw();
}

/* Progress tracker */
function renderProgress(key, sub, panel) {
  const s = loadState();
  let lastGroup = null;
  const rows = sub.topics.map((t, i) => {
    let groupRow = "";
    if (t.g && t.g !== lastGroup) {
      groupRow = `<tr class="group"><td colspan="4">${t.g}</td></tr>`;
      lastGroup = t.g;
    }
    const st = s.topics[topicKey(key, t)] || "not";
    return groupRow + `<tr>
      <td><b>${t.n}</b></td>
      <td>${t.d}</td>
      <td><span class="pri ${t.p}">${t.p}</span></td>
      <td><select class="status ${st}" data-i="${i}">
        <option value="not" ${st === "not" ? "selected" : ""}>⬜ Not started</option>
        <option value="learning" ${st === "learning" ? "selected" : ""}>🟡 Learning</option>
        <option value="mastered" ${st === "mastered" ? "selected" : ""}>✅ Mastered</option>
      </select></td>
    </tr>`;
  }).join("");

  panel.innerHTML = `<div class="card" style="--c:${sub.color}">
    <div class="row between"><h3 style="margin:0">Topic checklist</h3><span id="progSummary"></span></div>
    <div class="progress"><div class="bar" id="progBar"></div></div>
    <p class="hint">HIGH = cover properly · MEDIUM = understand the fundamentals · EXTRA = useful if time permits. Each mastered topic earns 20 team points.</p>
    <table class="topics">
      <thead><tr><th>Topic</th><th>What to include</th><th>Priority</th><th>Status</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </div>`;

  function updateSummary() {
    const st = subjectStats(key, loadState());
    panel.querySelector("#progSummary").textContent = st.mastered + " / " + st.total + " mastered · HIGH: " + st.highDone + " / " + st.high + (st.complete ? " 🏆 Complete!" : "");
    panel.querySelector("#progBar").style.width = Math.round(st.mastered / st.total * 100) + "%";
  }
  updateSummary();

  panel.querySelectorAll("select.status").forEach(sel => sel.addEventListener("change", () => {
    const st = loadState();
    st.topics[topicKey(key, sub.topics[sel.dataset.i])] = sel.value;
    saveState(st);
    sel.className = "status " + sel.value;
    updateSummary();
    refreshPoints();
  }));
}

/* ---------- MOCK TEST (mock.html) ---------- */
function renderMock() {
  const app = document.getElementById("app");
  const s = loadState();
  const keys = Object.keys(SUBJECTS);
  app.innerHTML = `
    <section class="hero small">
      <p class="eyebrow">Full-length practice</p>
      <h1>⏱️ SMAT Mock Test</h1>
      <p>60 questions · 60 minutes · All compulsory · No negative marking</p>
    </section>
    <div id="mockArea">
      <div class="card">
        <h3>Before you start</h3>
        <table>
          <thead><tr><th>Section</th><th>Subject</th><th>Questions</th></tr></thead>
          <tbody>${keys.map(k => `<tr><td>${SUBJECTS[k].section}</td><td>${SUBJECTS[k].icon} ${SUBJECTS[k].name}</td><td>${Math.min(15, SUBJECTS[k].mcqs.length)}</td></tr>`).join("")}</tbody>
        </table>
        <ul class="tips">
          <li>The timer starts as soon as you click Start and the test submits automatically when time runs out.</li>
          <li>All questions are compulsory and there is no negative marking, so answer every question.</li>
          <li>Aim for about 1 minute per question. Skip tricky ones and come back to them later.</li>
          <li>The real SMAT is offline (pen and paper). Keep a blank sheet next to you for rough working, just like in the exam hall.</li>
        </ul>
        <p class="hint">Best score so far: ${s.mockBest != null ? s.mockBest + " / 60" : "not taken yet"}</p>
        <button class="btn" id="startMock">Start mock test</button>
      </div>
    </div>`;

  document.getElementById("startMock").addEventListener("click", startMock);

  function startMock() {
    let questions = [];
    keys.forEach(k => {
      const sub = SUBJECTS[k];
      const label = "Section " + sub.section + ": " + sub.name;
      shuffle(sub.mcqs).slice(0, 15).forEach(q => questions.push(Object.assign({}, q, { section: label })));
    });
    runTest(document.getElementById("mockArea"), questions, 60, (score) => {
      addPoints(score * 10);
      const st = loadState();
      if (st.mockBest == null || score > st.mockBest) {
        st.mockBest = score;
        saveState(st);
      }
    }, renderMock);
  }
}

/* ---------- INTERVIEW PREP (interview.html) ---------- */
function renderInterview() {
  const s = loadState();
  const all = [];
  INTERVIEW.round2.forEach(g => g.prompts.forEach(p => all.push(Object.assign({ subject: g.icon + " " + g.subject }, p))));

  const groups = INTERVIEW.round2.map((g, gi) => `
    <details class="card lesson" ${gi === 0 ? "open" : ""}>
      <summary><span class="num">${gi + 1}</span> ${g.icon} ${g.subject}</summary>
      ${g.prompts.map((p, j) => `
        <div class="example"><strong>Q${j + 1}.</strong> ${p.q}
          <details><summary>Show model answer</summary><p>${p.a}</p></details>
        </div>`).join("")}
    </details>`).join("");

  const docs = INTERVIEW.documents.map((d, i) => `<label><input type="checkbox" data-i="${i}" ${s.docs[i] ? "checked" : ""}><span>${d}</span></label>`).join("");

  const personal = INTERVIEW.round3Questions.map((p, j) => `
    <div class="example"><strong>Q${j + 1}.</strong> ${p.q}
      <details><summary>Show tip</summary><p>${p.tip}</p></details>
    </div>`).join("");

  document.getElementById("app").innerHTML = `
    <section class="hero small">
      <p class="eyebrow">Rounds 2 and 3</p>
      <h1>🗣️ Interview Prep</h1>
      <p>Round 2: Friday, 11 December, 2:00–4:00 pm · Round 3: Saturday, 12 December, 2:00–4:00 pm</p>
    </section>

    <div class="alert">⚠️ Round 2 is the day after the exam, so start practising these before 10 December. Don't wait for the shortlist email.</div>

    <div class="card">
      <h3>🎲 Interview simulator</h3>
      <p class="hint">One person plays the interviewer and reads the question aloud. The other answers in their own words for about a minute, using an example where possible. Then reveal the model answer and compare.</p>
      <div id="randomQ"></div>
      <div class="row"><button class="btn" id="randomBtn">🎲 Ask me a random question</button></div>
    </div>

    <h2>Round 2: Subject knowledge interview</h2>
    <p class="hint">Covers Accounting, Business Economics, Business Law, Mathematics and Statistics (Class 11–12 portions and CA Foundation basics). Explain in simple words with your own example; that shows real understanding.</p>
    ${groups}

    <h2>Round 3: Personal interview &amp; document verification</h2>
    <div class="card">
      <h3>📌 Important reminders</h3>
      <ul class="tips">${INTERVIEW.reminders.map(r => `<li>${r}</li>`).join("")}</ul>
    </div>

    <div class="card">
      <div class="row between"><h3 style="margin:0">📂 Document checklist</h3><span id="docCount"></span></div>
      <p class="hint">Tick each document once you have the original and a photocopy in your folder.</p>
      <div class="plan" id="docList">${docs}</div>
    </div>

    <div class="card">
      <h3>🤵 Likely personal interview questions</h3>
      <p class="hint">Practise these out loud. Parents attend this round too, so discuss the CA Foundation question together beforehand.</p>
      ${personal}
    </div>
  `;

  let last = -1;
  document.getElementById("randomBtn").addEventListener("click", () => {
    let k;
    do { k = Math.floor(Math.random() * all.length); } while (all.length > 1 && k === last);
    last = k;
    const p = all[k];
    document.getElementById("randomQ").innerHTML = `<div class="example"><span class="tag">${p.subject}</span><h3>${p.q}</h3><details><summary>Show model answer</summary><p>${p.a}</p></details></div>`;
  });

  function updateDocs() {
    const st = loadState();
    const n = INTERVIEW.documents.filter((d, i) => st.docs[i]).length;
    document.getElementById("docCount").textContent = n + " / " + INTERVIEW.documents.length + " ready" + (n === INTERVIEW.documents.length ? " ✅" : "");
  }
  updateDocs();

  document.querySelectorAll("#docList input").forEach(cb => cb.addEventListener("change", () => {
    const st = loadState();
    st.docs[cb.dataset.i] = cb.checked;
    saveState(st);
    updateDocs();
  }));
}

/* ---------- Start-up ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const subject = document.body.dataset.subject;
  renderNav(page === "subject" ? subject : page);
  if (page === "dashboard") renderDashboard();
  else if (page === "subject") renderSubject(subject);
  else if (page === "mock") renderMock();
  else if (page === "interview") renderInterview();
});
