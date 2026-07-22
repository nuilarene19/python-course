/* Renders the solutions page. Solutions stay OUT of the main course page on purpose. */
(function () {
  "use strict";
  const root = document.getElementById("sol-root");

  COURSE.modules.forEach(m => {
    const section = document.createElement("section");
    section.className = "sol-module";
    const h = document.createElement("h2");
    h.textContent = m.num + ". " + m.title;
    section.appendChild(h);

    m.exercises.forEach(ex => {
      const sol = COURSE.solutions[ex.id];
      const det = document.createElement("details");
      det.className = "sol";

      const sum = document.createElement("summary");
      sum.textContent = ex.title + "  (" + ex.difficulty + ")";
      det.appendChild(sum);

      const body = document.createElement("div");
      body.className = "sol-body";

      if (!sol) {
        body.innerHTML = "<p><em>Solution not available.</em></p>";
      } else {
        const pre = document.createElement("pre");
        pre.className = "code";
        const code = document.createElement("code");
        code.textContent = sol.code;   // textContent: no HTML-escaping worries
        pre.appendChild(code);
        body.appendChild(pre);

        const why = document.createElement("div");
        why.className = "why";
        why.innerHTML = '<span class="co-title">Why this approach&nbsp;&middot;&nbsp;</span>' + sol.why;
        body.appendChild(why);
      }
      det.appendChild(body);
      section.appendChild(det);
    });
    root.appendChild(section);
  });
})();
