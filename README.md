# Python: Zero to Data Science — Interactive Course

A complete, self-contained Python course as a local web app: deep theory, 64 real-world
exercises with auto-checking tests, a live Python console (real CPython via WebAssembly),
progress tracking with grading, and a separate solutions page with explanations. 
#### Built with Claude Code Fable 5

## Quick start

1. Open `index.html` in any modern browser (double-click works).
2. Internet is required the first time you press **Run** — the Python runtime (~10 MB)
   loads from a CDN. NumPy / pandas / scikit-learn download on first import (bigger; one time).
3. Everything else — progress, your code — is saved locally in your browser (localStorage).

## What's inside

| Part | Modules | Topics |
|------|---------|--------|
| I — Foundations | 1–5 | how Python executes, variables & types, operators & boolean logic, control flow, loops |
| II — Core Skills | 6–9 | data structures, strings, functions, exceptions |
| III — Applied | 10–13 | files/CSV/JSON, OOP, generators & functional tools, scripting & stdlib |
| IV — The Craft | 14–15 | algorithms & Big-O, clean code (PEP 8) & testing |
| V — Data Science | 16–17 | NumPy, pandas |
| VI — ML & Capstones | 18–19 | scikit-learn fundamentals, 3 capstone projects |

## How to use it

- **Read the theory** — including the purple *Think deeper* boxes (answer before expanding).
- **Run** (Ctrl+Enter) to experiment; **Check** to run the hidden tests for an exercise.
- **Console** button opens a real Python REPL (playground) — variables persist per session.
- **Evaluate** grades you from tests passed and recommends modules to revisit.
- **Solutions** live on `solutions.html` — separate on purpose. Struggle first (15 honest
  minutes), then read the *why*, close it, and re-write from memory.

## Files

```
python-course/
├── index.html            main app
├── solutions.html        solutions & explanations (separate page)
├── css/styles.css
└── js/
    ├── registry.js       course data registry
    ├── pyconsole.js      Pyodide runtime wrapper (run/check/REPL)
    ├── app.js            UI: routing, exercises, progress, grading
    ├── solutions-page.js renderer for solutions.html
    └── content/
        ├── part1-foundations.js  … part6-ml.js   (modules 1–19)
        └── solutions-a.js / solutions-b.js
```

## Troubleshooting

- **Tab frozen?** You probably ran an infinite `while` loop — the Python runtime shares
  the tab. Reload; your code is auto-saved.
- **First Run in modules 16–18 is slow** — that's the one-time scientific package download.
- **"Could not download the Python runtime"** — check your internet connection; the
  runtime comes from cdn.jsdelivr.net.
- **Reset everything**: Evaluate page → "Reset ALL progress".

## References woven through the course

W3Schools Python tutorial (quick reference per module) · official docs.python.org ·
*Python Crash Course* (Matthes) · *Automate the Boring Stuff* (Sweigart) · *Think Python*
(Downey) · *Fluent Python* (Ramalho) · *Grokking Algorithms* (Bhargava) · *Clean Code*
(Martin) · *Python for Data Analysis* (McKinney) · *Hands-On Machine Learning* (Géron).
