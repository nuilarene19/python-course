/* ============================================================
   PyRuntime — thin wrapper around Pyodide (Python in WebAssembly)
   Loads lazily on first use. Docs: https://pyodide.org
   ============================================================ */
(function () {
  "use strict";

  const PYODIDE_VERSION = "0.26.4";
  const CDN_BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";

  const state = {
    pyodide: null,
    loading: null,
    replNS: null,
    status: "idle",
  };
  const listeners = [];

  function setStatus(status, message) {
    state.status = status;
    listeners.forEach(fn => { try { fn(status, message || ""); } catch (_) {} });
  }

  function onStatus(fn) { listeners.push(fn); }

  function injectScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("Could not download the Python runtime. Check your internet connection and reload."));
      document.head.appendChild(el);
    });
  }

  // Patches applied once at startup: input() works via browser prompt dialogs.
  const BOOTSTRAP = [
    "import builtins, sys",
    "def __course_input(prompt=''):",
    "    try:",
    "        from js import window",
    "        r = window.prompt(str(prompt))",
    "        return '' if r is None else str(r)",
    "    except Exception:",
    "        return ''",
    "builtins.input = __course_input",
  ].join("\n");

  async function ensureReady() {
    if (state.pyodide) return state.pyodide;
    if (state.loading) return state.loading;
    state.loading = (async () => {
      setStatus("loading", "Downloading Python runtime (one-time, ~10 MB)…");
      await injectScript(CDN_BASE + "pyodide.js");
      const py = await window.loadPyodide({ indexURL: CDN_BASE });
      py.runPython(BOOTSTRAP);
      state.pyodide = py;
      const version = py.runPython("import sys; sys.version.split()[0]");
      setStatus("ready", "Python " + version + " ready");
      return py;
    })();
    try {
      return await state.loading;
    } catch (err) {
      state.loading = null;
      setStatus("error", err.message);
      throw err;
    }
  }

  async function loadPackagesFor(code) {
    const py = state.pyodide;
    const notify = msg => setStatus("loading", String(msg));
    try {
      // Heavy scientific packages get an explicit heads-up.
      if (/\b(numpy|pandas|sklearn|scipy)\b/.test(code)) {
        setStatus("loading", "Fetching scientific packages (first use can take a minute)…");
      }
      if (/\bsklearn\b/.test(code)) {
        await py.loadPackage("scikit-learn", { messageCallback: notify });
      }
      await py.loadPackagesFromImports(code, { messageCallback: notify });
    } catch (_) {
      /* unresolved imports surface as Python errors, which is clearer */
    }
    setStatus("ready", "Python ready");
  }

  function formatPyError(err) {
    let msg = err && err.message ? String(err.message) : String(err);
    const lines = msg.replace(/\r/g, "").split("\n").filter(l => l.trim().length);
    let start = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].includes('File "<exec>"')) start = i;
    }
    if (start >= 0) {
      return ["Traceback (most recent call last):"].concat(lines.slice(start)).join("\n");
    }
    return lines.slice(-4).join("\n");
  }

  function captureOutput(py, onLine) {
    const lines = [];
    const push = s => { lines.push(s); if (onLine) onLine(s); };
    py.setStdout({ batched: push });
    py.setStderr({ batched: push });
    return lines;
  }

  /**
   * Run Python code. opts: { ns, onLine }
   * Returns { ok, output, value, error }
   */
  async function run(code, opts = {}) {
    const py = await ensureReady();
    const ns = opts.ns || py.globals.get("dict")();
    const ownNs = !opts.ns;
    const lines = captureOutput(py, opts.onLine);
    const result = { ok: true, output: "", value: null, error: "" };
    try {
      await loadPackagesFor(code);
      const value = await py.runPythonAsync(code, { globals: ns });
      if (value !== undefined && value !== null) {
        try { result.value = String(value); } catch (_) {}
      }
      if (value && typeof value.destroy === "function") {
        try { value.destroy(); } catch (_) {}
      }
    } catch (err) {
      result.ok = false;
      result.error = formatPyError(err);
    } finally {
      result.output = lines.join("\n");
      if (ownNs && ns && typeof ns.destroy === "function") {
        try { ns.destroy(); } catch (_) {}
      }
    }
    return result;
  }

  function assertionDetail(message) {
    const m = message.match(/AssertionError:?\s*(.*)/);
    if (m && m[1] && m[1].trim()) return m[1].trim();
    const lines = message.split("\n").filter(l => l.trim());
    return lines[lines.length - 1] || "assertion failed";
  }

  /**
   * Run user code in a fresh namespace, then run each test in that namespace.
   * Captured stdout is exposed to tests as __stdout__.
   * Returns { ranOk, runError, output, results: [{desc, status: pass|fail|error|blocked, detail}] }
   */
  async function checkExercise(code, tests) {
    const py = await ensureReady();
    const ns = py.globals.get("dict")();
    const lines = captureOutput(py, null);
    const out = { ranOk: true, runError: "", output: "", results: [] };
    try {
      await loadPackagesFor(code);
      try {
        await py.runPythonAsync(code, { globals: ns });
      } catch (err) {
        out.ranOk = false;
        out.runError = formatPyError(err);
        out.output = lines.join("\n");
        tests.forEach(t => out.results.push({ desc: t.desc, status: "blocked", detail: "your code raised an error before tests could run" }));
        return out;
      }
      out.output = lines.join("\n");
      ns.set("__stdout__", out.output);
      ns.set("__source__", code);
      for (const t of tests) {
        try {
          await py.runPythonAsync(t.code, { globals: ns });
          out.results.push({ desc: t.desc, status: "pass", detail: "" });
        } catch (err) {
          const msg = formatPyError(err);
          if (/AssertionError/.test(msg)) {
            out.results.push({ desc: t.desc, status: "fail", detail: assertionDetail(msg) });
          } else {
            const last = msg.split("\n").filter(l => l.trim()).pop() || "error";
            out.results.push({ desc: t.desc, status: "error", detail: last });
          }
        }
      }
    } finally {
      if (ns && typeof ns.destroy === "function") {
        try { ns.destroy(); } catch (_) {}
      }
    }
    return out;
  }

  async function getReplNS() {
    const py = await ensureReady();
    if (!state.replNS) {
      state.replNS = py.globals.get("dict")();
      // Make the REPL feel like a real one: preload nothing, but allow _ convention later if wanted.
    }
    return state.replNS;
  }

  function resetRepl() {
    if (state.replNS && typeof state.replNS.destroy === "function") {
      try { state.replNS.destroy(); } catch (_) {}
    }
    state.replNS = null;
  }

  window.PyRuntime = {
    ensureReady,
    run,
    checkExercise,
    onStatus,
    getReplNS,
    resetRepl,
    get status() { return state.status; },
  };
})();
