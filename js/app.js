/* ============================================================
   App — navigation, rendering, exercise checking, evaluation
   ============================================================ */
(function () {
  "use strict";

  const $ = sel => document.querySelector(sel);
  const esc = s => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const PARTS = [
    { label: "Part I — Foundations", ids: ["m01", "m02", "m03", "m04", "m05"] },
    { label: "Part II — Core Skills", ids: ["m06", "m07", "m08", "m09"] },
    { label: "Part III — Applied Python", ids: ["m10", "m11", "m12", "m13"] },
    { label: "Part IV — The Craft", ids: ["m14", "m15"] },
    { label: "Part V — Data Science", ids: ["m16", "m17"] },
    { label: "Part VI — ML & Capstones", ids: ["m18", "m19"] },
  ];

  /* ---------------- persistence ---------------- */
  const PKEY = "pycourse-progress-v1";
  const CKEY = "pycourse-code-v1";

  function loadStore(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; }
    catch (_) { return {}; }
  }
  let progress = loadStore(PKEY);   // exId -> {passed, total, done, attempts}
  let savedCode = loadStore(CKEY);  // exId -> source

  const saveProgress = () => localStorage.setItem(PKEY, JSON.stringify(progress));
  let codeTimer = null;
  function saveCodeDebounced() {
    clearTimeout(codeTimer);
    codeTimer = setTimeout(() => localStorage.setItem(CKEY, JSON.stringify(savedCode)), 400);
  }

  /* ---------------- lookup tables ---------------- */
  const EX_INDEX = {};
  COURSE.modules.forEach(m => m.exercises.forEach(ex => { EX_INDEX[ex.id] = { ex, mod: m }; }));

  function exStatus(exId) {
    const p = progress[exId];
    if (!p || !p.attempts) return "todo";
    if (p.total > 0 && p.passed === p.total) return "done";
    return "partial";
  }

  function moduleStats(m) {
    let done = 0, attempted = 0, passed = 0, total = 0;
    m.exercises.forEach(ex => {
      const st = exStatus(ex.id);
      if (st === "done") done++;
      if (st !== "todo") attempted++;
      const p = progress[ex.id];
      const t = ex.tests.length;
      total += t;
      passed += p ? Math.min(p.passed || 0, t) : 0;
    });
    return { done, attempted, passed, total, count: m.exercises.length };
  }

  function globalStats() {
    let done = 0, count = 0, passed = 0, total = 0;
    COURSE.modules.forEach(m => {
      const s = moduleStats(m);
      done += s.done; count += s.count; passed += s.passed; total += s.total;
    });
    return { done, count, passed, total };
  }

  /* ---------------- top bar ---------------- */
  function refreshTopBar() {
    const s = globalStats();
    const pct = s.count ? Math.round((s.done / s.count) * 100) : 0;
    $("#global-bar").style.width = pct + "%";
    $("#global-pct").textContent = pct + "%";
  }

  PyRuntime.onStatus((status, msg) => {
    const el = $("#py-status");
    el.className = "pystatus " + status;
    el.textContent = msg || ("Python: " + status);
    el.title = msg;
  });

  /* ---------------- sidebar ---------------- */
  function renderSidebar() {
    const side = $("#sidebar");
    let html = "";
    PARTS.forEach(part => {
      html += '<div class="part-label">' + esc(part.label) + "</div>";
      part.ids.forEach(id => {
        const m = COURSE.getModule(id);
        if (!m) return;
        const s = moduleStats(m);
        let badge = "";
        if (s.done === s.count && s.count > 0) badge = '<span class="done-badge full">&#10003;</span>';
        else if (s.attempted > 0) badge = '<span class="done-badge part">' + s.done + "/" + s.count + "</span>";
        html += '<a class="mod-link" data-mod="' + m.id + '" href="#' + m.id + '">' +
          '<span class="mod-num">' + m.num + "</span><span>" + esc(m.title) + "</span>" + badge + "</a>";
      });
    });
    side.innerHTML = html;
    markActiveLink();
  }

  function markActiveLink() {
    const route = currentRoute();
    document.querySelectorAll(".mod-link").forEach(a => {
      a.classList.toggle("active", a.dataset.mod === route);
    });
  }

  /* ---------------- routing ---------------- */
  function currentRoute() {
    return (location.hash || "#home").slice(1);
  }

  function render() {
    const route = currentRoute();
    const view = $("#view");
    if (route === "home") view.innerHTML = homeHTML();
    else if (route === "evaluate") view.innerHTML = evaluateHTML();
    else {
      const m = COURSE.getModule(route);
      view.innerHTML = m ? moduleHTML(m) : homeHTML();
    }
    markActiveLink();
    window.scrollTo(0, 0);
    bindEditors();
  }

  /* ---------------- home view ---------------- */
  function homeHTML() {
    const s = globalStats();
    let cards = "";
    PARTS.forEach(part => {
      part.ids.forEach(id => {
        const m = COURSE.getModule(id);
        if (!m) return;
        const st = moduleStats(m);
        const pct = st.count ? Math.round((st.done / st.count) * 100) : 0;
        cards += '<a class="card" href="#' + m.id + '"><h4>' + m.num + ". " + esc(m.title) + "</h4>" +
          '<div class="card-sub">' + esc(m.tagline) + "</div>" +
          '<div class="card-sub" style="margin-top:8px">&#9201; ~' + m.minutes + " min &middot; " +
          m.exercises.length + ' exercises</div><div class="mini-bar"><div style="width:' + pct + '%"></div></div></a>';
      });
    });
    return [
      '<div class="hero">',
      '<h1><span class="pyword">Python</span>: Zero to Data Science</h1>',
      '<p class="lede">A complete, hands-on course: deep theory, real-world exercises, algorithms, clean code, scripting, data science and machine learning — with a live Python console running right here in your browser.</p>',
      '<div class="cta-row"><a class="btn run big" href="#m01">Start Module 1 &rarr;</a>',
      '<button class="btn ghost big" id="open-console-cta">Open the Python console</button>',
      '<a class="btn ghost big" href="solutions.html" target="_blank">Solutions (try first!)</a></div>',
      "</div>",

      "<h2>How this course works</h2>",
      "<ol>",
      "<li><strong>Read the theory.</strong> Every module goes deeper than syntax — it explains <em>why</em> things work the way they do. Watch for the purple <strong>Think deeper</strong> boxes: answer them in your head <em>before</em> expanding.</li>",
      "<li><strong>Predict, then run.</strong> Before you run any code sample, predict the output. Being wrong is the fastest way to learn — it means your mental model just got corrected.</li>",
      "<li><strong>Do every exercise.</strong> They are based on real problems: receipts, logs, inventories, sensors, sales data. Click <strong>Run</strong> to experiment freely, <strong>Check</strong> to run the hidden tests.</li>",
      "<li><strong>Struggle before peeking.</strong> Solutions live on a <a href='solutions.html' target='_blank'>separate page</a> with full explanations. Give every exercise an honest 15 minutes first — the struggle is the workout.</li>",
      "<li><strong>Evaluate yourself.</strong> The <a href='#evaluate'>Evaluate</a> page grades your progress and tells you which modules to revisit.</li>",
      "</ol>",

      '<div class="callout note"><span class="co-title">About the in-browser Python</span>',
      "This site runs real CPython " + "3.12 compiled to WebAssembly (Pyodide). The runtime (~10&nbsp;MB) downloads on first Run; NumPy, pandas and scikit-learn download on first import (bigger — be patient once). Files you write go to a temporary in-browser filesystem that resets on reload. One warning: an infinite loop (<code>while True</code> with no <code>break</code>) will freeze this tab — if that happens, just reload the page.</div>",

      "<h2>Curriculum</h2>",
      '<div class="cards">' + cards + "</div>",

      "<h2>Recommended companions</h2>",
      "<p>The curriculum is aligned with the <a href='https://www.w3schools.com/python/' target='_blank'>W3Schools Python tutorial</a> (great for quick reference) and these books (great for depth):</p>",
      "<ul>",
      "<li><strong>Python Crash Course</strong> — Eric Matthes. Best structured beginner book; Modules 1–11 map closely to it.</li>",
      "<li><strong>Automate the Boring Stuff with Python</strong> — Al Sweigart (free at <a href='https://automatetheboringstuff.com' target='_blank'>automatetheboringstuff.com</a>). The scripting mindset; Modules 10 and 13.</li>",
      "<li><strong>Think Python</strong> — Allen B. Downey (free online). The computer-science way of thinking; Modules 1–8 and 14.</li>",
      "<li><strong>Fluent Python</strong> — Luciano Ramalho. Read after this course; turns you from user into expert. Modules 6, 11, 12.</li>",
      "<li><strong>Grokking Algorithms</strong> — Aditya Bhargava. Friendly, illustrated algorithms; Module 14.</li>",
      "<li><strong>Clean Code</strong> — Robert C. Martin, and <strong>The Pragmatic Programmer</strong> — Hunt &amp; Thomas. Craft; Module 15.</li>",
      "<li><strong>Python for Data Analysis</strong> — Wes McKinney (pandas author). Modules 16–17.</li>",
      "<li><strong>Hands-On Machine Learning</strong> — Aur&eacute;lien G&eacute;ron. Module 18 and far beyond.</li>",
      "</ul>",
      '<p class="footer-note">Progress is saved in your browser (localStorage). Your code, your pace — nothing leaves your machine except CDN downloads of the Python runtime.</p>',
    ].join("");
  }

  /* ---------------- module view ---------------- */
  function moduleHTML(m) {
    const idx = COURSE.modules.indexOf(m);
    const prev = COURSE.modules[idx - 1];
    const next = COURSE.modules[idx + 1];
    let html = [
      '<div class="mod-head">',
      '<div class="crumbs">Module ' + m.num + " of " + COURSE.modules.length + "</div>",
      "<h1>" + esc(m.title) + "</h1>",
      '<p class="lede">' + esc(m.tagline) + "</p>",
      '<div class="mod-meta"><span>&#9201; ~' + m.minutes + " min</span><span>&#9998; " + m.exercises.length + " exercises</span></div>",
      "</div>",
      '<div class="goals"><h4>After this module you can&hellip;</h4><ul>' +
        m.goals.map(g => "<li>" + g + "</li>").join("") + "</ul></div>",
      m.theory,
      "<h2>Exercises</h2>",
      '<p class="lede">Write your code, <strong>Run</strong> to experiment (Ctrl+Enter), then <strong>Check</strong> to run the tests. Stuck for 15+ minutes? Open a hint. Solutions are on the <a href="solutions.html" target="_blank">solutions page</a>.</p>',
    ];
    m.exercises.forEach(ex => html.push(exerciseHTML(ex)));
    if (m.references && m.references.length) {
      html.push('<div class="refs"><h3>Go deeper</h3><ul>');
      m.references.forEach(r => {
        const tag = '<span class="ref-tag ' + r.type + '">' + (r.type === "w3" ? "W3Schools" : r.type === "book" ? "Book" : "Docs") + "</span>";
        html.push("<li>" + tag + (r.url ? '<a href="' + r.url + '" target="_blank">' + esc(r.label) + "</a>" : esc(r.label)) + "</li>");
      });
      html.push("</ul></div>");
    }
    html.push('<div class="mod-nav">');
    html.push(prev ? '<a class="card" href="#' + prev.id + '">&larr; ' + prev.num + ". " + esc(prev.title) + "</a>" : "<span></span>");
    html.push(next ? '<a class="card" style="text-align:right" href="#' + next.id + '">' + next.num + ". " + esc(next.title) + " &rarr;</a>" : "<span></span>");
    html.push("</div>");
    return html.join("");
  }

  function statusChip(exId) {
    const st = exStatus(exId);
    const p = progress[exId];
    if (st === "done") return '<span class="chip pass" id="chip-' + exId + '">&#10003; Completed</span>';
    if (st === "partial") return '<span class="chip partial" id="chip-' + exId + '">' + p.passed + "/" + p.total + " tests</span>";
    return '<span class="chip" id="chip-' + exId + '">Not started</span>';
  }

  function exerciseHTML(ex) {
    const code = savedCode[ex.id] !== undefined ? savedCode[ex.id] : ex.starter;
    return [
      '<article class="exercise" data-ex="' + ex.id + '">',
      "<header>",
      '<span class="diff ' + ex.difficulty + '">' + ex.difficulty + "</span>",
      "<h4>" + esc(ex.title) + "</h4>",
      statusChip(ex.id),
      "</header>",
      '<p class="ex-context">' + ex.context + "</p>",
      '<div class="ex-task">' + ex.task + "</div>",
      '<div class="editor-wrap"><textarea class="editor" spellcheck="false" data-ex="' + ex.id + '"></textarea></div>',
      '<div class="ex-actions">',
      '<button class="btn run" data-act="run">&#9654; Run</button>',
      '<button class="btn check" data-act="check">&#10003; Check (' + ex.tests.length + " tests)</button>",
      '<button class="btn ghost" data-act="reset">Reset code</button>',
      (ex.hints && ex.hints.length
        ? '<details class="hints"><summary>Hints (' + ex.hints.length + ")</summary><ol>" +
          ex.hints.map(h => "<li>" + h + "</li>").join("") + "</ol></details>"
        : ""),
      '<span class="kbd-hint">Ctrl+Enter = Run</span>',
      "</div>",
      '<pre class="ex-output"></pre>',
      '<div class="test-results"></div>',
      "</article>",
    ].join("");
  }

  function bindEditors() {
    document.querySelectorAll("textarea.editor").forEach(ta => {
      const exId = ta.dataset.ex;
      ta.value = savedCode[exId] !== undefined ? savedCode[exId] : EX_INDEX[exId].ex.starter;
      autosize(ta);
      ta.addEventListener("input", () => {
        savedCode[exId] = ta.value;
        saveCodeDebounced();
        autosize(ta);
      });
      ta.addEventListener("keydown", e => {
        if (e.key === "Tab") {
          e.preventDefault();
          const s = ta.selectionStart, epos = ta.selectionEnd;
          ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(epos);
          ta.selectionStart = ta.selectionEnd = s + 4;
          savedCode[exId] = ta.value;
          saveCodeDebounced();
        } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
          e.preventDefault();
          runExercise(exId);
        }
      });
    });
  }

  function autosize(ta) {
    ta.style.height = "auto";
    ta.style.height = Math.min(Math.max(ta.scrollHeight + 4, 150), 560) + "px";
  }

  /* ---------------- run & check ---------------- */
  function cardOf(exId) {
    return document.querySelector('.exercise[data-ex="' + exId + '"]');
  }

  async function runExercise(exId) {
    const card = cardOf(exId);
    const out = card.querySelector(".ex-output");
    const btns = card.querySelectorAll("button");
    btns.forEach(b => b.disabled = true);
    out.textContent = "Running…";
    try {
      const code = card.querySelector("textarea.editor").value;
      const res = await PyRuntime.run(code);
      let html = "";
      if (res.output) html += esc(res.output);
      if (res.value !== null && res.value !== undefined && res.value !== "") {
        html += (html ? "\n" : "") + '<span class="val">&rarr; ' + esc(res.value) + "</span>";
      }
      if (res.error) html += (html ? "\n" : "") + '<span class="err">' + esc(res.error) + "</span>";
      out.innerHTML = html || '<span class="val">(no output — did you forget to print?)</span>';
    } catch (err) {
      out.innerHTML = '<span class="err">' + esc(err.message) + "</span>";
    } finally {
      btns.forEach(b => b.disabled = false);
    }
  }

  async function checkExercise(exId) {
    const card = cardOf(exId);
    const { ex } = EX_INDEX[exId];
    const out = card.querySelector(".ex-output");
    const resBox = card.querySelector(".test-results");
    const btns = card.querySelectorAll("button");
    btns.forEach(b => b.disabled = true);
    resBox.innerHTML = '<div class="loading-overlay">Checking against ' + ex.tests.length + " tests…</div>";
    try {
      const code = card.querySelector("textarea.editor").value;
      const res = await PyRuntime.checkExercise(code, ex.tests);
      if (res.output) out.innerHTML = esc(res.output);
      else out.textContent = "";
      if (!res.ranOk) {
        out.innerHTML += (out.innerHTML ? "\n" : "") + '<span class="err">' + esc(res.runError) + "</span>";
      }
      const marks = { pass: "&#10003;", fail: "&#10007;", error: "&#9888;", blocked: "&#9203;" };
      let html = "";
      let passed = 0;
      res.results.forEach(r => {
        if (r.status === "pass") passed++;
        html += '<div class="tr-item ' + r.status + '"><span class="mark">' + marks[r.status] + "</span><span>" +
          esc(r.desc) + (r.detail ? ' <span class="detail">— ' + esc(r.detail) + "</span>" : "") + "</span></div>";
      });
      const all = passed === ex.tests.length;
      html += '<div class="tr-summary' + (all ? " allpass" : "") + '">' +
        (all ? "&#127881; All " + passed + " tests passed — exercise complete!"
             : passed + " / " + ex.tests.length + " tests passed. Read the failures, adjust, check again.") + "</div>";
      resBox.innerHTML = html;

      const prevBest = progress[exId] ? progress[exId].passed : 0;
      progress[exId] = {
        passed: Math.max(passed, prevBest),
        total: ex.tests.length,
        done: all || (progress[exId] && progress[exId].done) || false,
        attempts: (progress[exId] ? progress[exId].attempts || 0 : 0) + 1,
      };
      saveProgress();
      const chip = $("#chip-" + exId);
      if (chip) chip.outerHTML = statusChip(exId);
      refreshTopBar();
      renderSidebar();
    } catch (err) {
      resBox.innerHTML = '<div class="tr-item error"><span class="mark">&#9888;</span><span>' + esc(err.message) + "</span></div>";
    } finally {
      btns.forEach(b => b.disabled = false);
    }
  }

  document.addEventListener("click", e => {
    const btn = e.target.closest("button[data-act]");
    if (btn) {
      const card = btn.closest(".exercise");
      const exId = card.dataset.ex;
      if (btn.dataset.act === "run") runExercise(exId);
      if (btn.dataset.act === "check") checkExercise(exId);
      if (btn.dataset.act === "reset") {
        if (confirm("Replace your code with the original starter code?")) {
          const ta = card.querySelector("textarea.editor");
          ta.value = EX_INDEX[exId].ex.starter;
          delete savedCode[exId];
          saveCodeDebounced();
          autosize(ta);
        }
      }
      return;
    }
    if (e.target.id === "open-console-cta") toggleConsole(true);
  });

  /* ---------------- evaluate view ---------------- */
  function gradeFor(pct) {
    if (pct >= 90) return { letter: "A", cls: "gA", msg: "Outstanding. You are not just writing Python — you are thinking in it. Consider going deeper with Fluent Python or building a personal project." };
    if (pct >= 80) return { letter: "B", cls: "gB", msg: "Strong work. Revisit the weak modules below, and re-do their exercises from scratch without looking at your old code." };
    if (pct >= 70) return { letter: "C", cls: "gC", msg: "Solid foundation with gaps. Slow down: for each weak module, re-read the theory and explain it aloud to an imaginary colleague before retrying the exercises." };
    if (pct >= 50) return { letter: "D", cls: "gD", msg: "You are getting there, but the foundations need reinforcement. Go back to the earliest weak module — later topics build directly on it." };
    return { letter: "F", cls: "gF", msg: "Just getting started — that is fine! Work through the modules in order, and remember: predict before you run, struggle before you peek." };
  }

  function evaluateHTML() {
    const g = globalStats();
    const pct = g.total ? Math.round((g.passed / g.total) * 100) : 0;
    const grade = gradeFor(pct);
    const attemptedAny = COURSE.modules.some(m => moduleStats(m).attempted > 0);
    let rows = "";
    const weak = [], untouched = [];
    COURSE.modules.forEach(m => {
      const s = moduleStats(m);
      const mpct = s.total ? Math.round((s.passed / s.total) * 100) : 0;
      const cls = mpct >= 80 ? "hi" : mpct >= 50 ? "mid" : "lo";
      rows += '<div class="eval-row"><span class="lbl">' + m.num + ". " + esc(m.title) + "</span>" +
        '<div class="bar"><div class="' + cls + '" style="width:' + mpct + '%"></div></div>' +
        '<span class="pct">' + mpct + "% &middot; " + s.done + "/" + s.count + "</span></div>";
      if (s.attempted > 0 && mpct < 70) weak.push(m);
      if (s.attempted === 0) untouched.push(m);
    });
    let recs = "";
    if (!attemptedAny) {
      recs = "<p>No exercises checked yet. Head to <a href='#m01'>Module 1</a> and start — your grade will appear here.</p>";
    } else {
      recs = "<ul>";
      if (weak.length) recs += "<li><strong>Revisit:</strong> " + weak.map(m => '<a href="#' + m.id + '">' + esc(m.title) + "</a>").join(", ") + " — score below 70%.</li>";
      if (untouched.length) recs += "<li><strong>Not started:</strong> " + untouched.slice(0, 5).map(m => '<a href="#' + m.id + '">' + esc(m.title) + "</a>").join(", ") + (untouched.length > 5 ? " &hellip;" : "") + "</li>";
      recs += "<li><strong>Retention trick:</strong> re-do one old exercise per day from a blank editor. If you cannot, the knowledge was in the solution, not in you — yet.</li></ul>";
    }
    return [
      "<h1>Your evaluation</h1>",
      '<p class="lede">Score = tests passed across all exercises. Completing exercises moves the grade; reading theory alone does not (on purpose).</p>',
      '<div class="grade-banner"><div class="grade-letter ' + grade.cls + '">' + grade.letter + "</div>",
      "<div><p><strong>" + pct + "% overall</strong> — " + g.passed + " of " + g.total + " tests passed, " +
      g.done + " of " + g.count + " exercises completed.</p><p>" + grade.msg + "</p></div></div>",
      "<h2>By module</h2>", rows,
      "<h2>Recommendations</h2>", recs,
      '<p style="margin-top:40px"><button class="btn danger" id="reset-progress">Reset ALL progress and saved code</button></p>',
    ].join("");
  }

  document.addEventListener("click", e => {
    if (e.target.id === "reset-progress") {
      if (confirm("This erases all progress and saved code in this browser. Are you sure?")) {
        progress = {}; savedCode = {};
        localStorage.removeItem(PKEY); localStorage.removeItem(CKEY);
        render(); renderSidebar(); refreshTopBar();
      }
    }
  });

  /* ---------------- playground console ---------------- */
  const history = [];
  let histPos = -1;

  function toggleConsole(show) {
    const drawer = $("#console-drawer");
    const want = show !== undefined ? show : drawer.hidden;
    drawer.hidden = !want;
    if (want) {
      $("#repl-in").focus();
      if (!drawer.dataset.booted) {
        drawer.dataset.booted = "1";
        replPrint("Python playground — a real Python session. Try: 2 ** 10, then name = \"you\", then f\"hi {name}\"", "sys");
        replPrint("Variables persist between commands. Shift+Enter for multi-line. Up/Down for history.", "sys");
        PyRuntime.ensureReady().catch(err => replPrint(err.message, "err"));
      }
    }
  }

  function replPrint(text, cls) {
    const out = $("#repl-out");
    const span = document.createElement("span");
    if (cls) span.className = cls;
    span.textContent = text + "\n";
    out.appendChild(span);
    out.scrollTop = out.scrollHeight;
  }

  async function replRun() {
    const input = $("#repl-in");
    const code = input.value;
    if (!code.trim()) return;
    history.push(code);
    histPos = history.length;
    input.value = "";
    input.style.height = "auto";
    replPrint(code.split("\n").map((l, i) => (i === 0 ? ">>> " : "... ") + l).join("\n"), "in");
    try {
      const ns = await PyRuntime.getReplNS();
      const res = await PyRuntime.run(code, { ns });
      if (res.output) replPrint(res.output);
      if (res.value !== null && res.value !== undefined && res.value !== "" && res.value !== "None") replPrint(res.value, "val");
      if (res.error) replPrint(res.error, "err");
    } catch (err) {
      replPrint(err.message, "err");
    }
    input.focus();
  }

  function wireConsole() {
    $("#toggle-console").addEventListener("click", () => toggleConsole());
    $("#repl-close").addEventListener("click", () => toggleConsole(false));
    $("#repl-run").addEventListener("click", replRun);
    $("#repl-clear").addEventListener("click", () => { $("#repl-out").innerHTML = ""; });
    $("#repl-reset").addEventListener("click", () => {
      PyRuntime.resetRepl();
      replPrint("— session reset: all variables forgotten —", "sys");
    });
    const input = $("#repl-in");
    input.addEventListener("keydown", e => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        replRun();
      } else if (e.key === "ArrowUp" && !input.value.includes("\n") && histPos > 0) {
        e.preventDefault();
        histPos--;
        input.value = history[histPos];
      } else if (e.key === "ArrowDown" && !input.value.includes("\n") && histPos < history.length) {
        e.preventDefault();
        histPos++;
        input.value = history[histPos] || "";
      }
    });
    input.addEventListener("input", () => {
      input.style.height = "auto";
      input.style.height = Math.min(input.scrollHeight, 140) + "px";
    });
  }

  /* ---------------- boot ---------------- */
  window.addEventListener("hashchange", render);
  renderSidebar();
  refreshTopBar();
  render();
  wireConsole();
})();
