/* ============================================================
   PART I — FOUNDATIONS (Modules 1–5)
   ============================================================ */

/* ---------------- MODULE 1 ---------------- */
COURSE.register({
  id: "m01", num: 1,
  title: "How Python Works",
  tagline: "What actually happens when you run a program — and why errors are your best teachers.",
  minutes: 40,
  goals: [
    "Explain what an interpreter does and how Python executes your code",
    "Use <code>print()</code>, comments, and the interactive console (REPL)",
    "Read an error message bottom-up and fix it calmly",
    "Adopt the two habits that make people learn fast: <em>predict before you run</em> and <em>change one thing at a time</em>",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Programming is precise communication</h3>",
    "<p>A program is a set of instructions for a machine that does <em>exactly</em> what you say — not what you mean. That gap between “what I said” and “what I meant” is where all bugs live, and learning to program is largely learning to close it. Python is one language for writing those instructions, famous for reading almost like English:</p>",
    "<pre class='code'><code>print(\"Hello, world!\")</code></pre>",
    "<p>Why Python? It is the most popular beginner language <em>and</em> the dominant language of data science, machine learning, and automation. The skills in this course are the same ones used in production at companies everywhere.</p>",

    "<h3>What happens when you press Run</h3>",
    "<p>Python is an <strong>interpreted</strong> language. When you run a program, the Python <em>interpreter</em>:</p>",
    "<ol><li><strong>Parses</strong> your text — checks the grammar. If the grammar is broken you get a <code>SyntaxError</code> and <em>nothing runs at all</em>.</li>",
    "<li><strong>Compiles</strong> it to <em>bytecode</em> — simple instructions for Python's virtual machine (not for your CPU directly).</li>",
    "<li><strong>Executes</strong> the bytecode line by line, top to bottom. Errors here (like dividing by zero) are <em>runtime errors</em>: everything before the error already happened.</li></ol>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A compiled language (like C) translates the whole program to machine code ahead of time; Python translates and runs as it goes. What does that trade-off buy you, and what does it cost? <details><summary>Reveal</summary>It buys <em>interactivity</em> (you can type one line and see the result instantly — the REPL below) and portability (the same code runs anywhere Python runs). It costs raw speed — which is why data science libraries like NumPy (Module 16) secretly run compiled C under a Python skin: you get both.</details></div>",

    "<h3>The REPL: your laboratory</h3>",
    "<p>Click <strong>&#9655; Console</strong> in the top bar. That is a <strong>REPL</strong> — Read, Evaluate, Print, Loop. You type one expression; Python reads it, evaluates it, prints the result, and waits for the next. Professionals use it constantly to test ideas before committing them to a program. Try these right now:</p>",
    "<pre class='code'><code>2 + 3 * 4\n7 / 2\n\"na\" * 4 + \" batman\"</code></pre>",
    "<p>Notice the REPL echoes the <em>value</em> of an expression automatically. Inside a saved program, nothing is shown unless you ask with <code>print()</code> — a classic beginner surprise.</p>",

    "<h3>print(), strings, and comments</h3>",
    "<pre class='code'><code><span class='cm'># Anything after a hash is a comment: notes for humans, invisible to Python.</span>\nprint(\"Open 7 days a week\")      <span class='cm'># text needs quotes — it's a *string*</span>\nprint(42)                         <span class='cm'># numbers don't take quotes</span>\nprint(\"Total:\", 19.99)           <span class='cm'># commas print several things, space-separated</span></code></pre>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Comments should explain <strong>why</strong>, never narrate <em>what</em> the code already says. <code># add 1 to count</code> above <code>count = count + 1</code> is noise. <code># retry once because the payment API drops ~1% of calls</code> is gold. Start the habit on day one.</div>",

    "<h3>Errors are feedback, not failure</h3>",
    "<p>You will see this a thousand times, so let's make friends with it:</p>",
    "<pre class='code'><code><span class='out'>Traceback (most recent call last):\n  File \"&lt;exec&gt;\", line 2, in &lt;module&gt;\nNameError: name 'prnt' is not defined</span></code></pre>",
    "<p>Read it <strong>bottom-up</strong>: the last line names the problem (<code>NameError</code>) and describes it (you used the name <code>prnt</code>, Python knows no such thing). The lines above tell you <em>where</em> (line 2). The three errors you will meet this week:</p>",
    "<table class='tbl'><tr><th>Error</th><th>Means</th><th>Usual cause</th></tr>",
    "<tr><td><code>SyntaxError</code></td><td>Python can't even parse it</td><td>missing quote, bracket, or colon</td></tr>",
    "<tr><td><code>NameError</code></td><td>unknown name</td><td>typo, or using a variable before creating it</td></tr>",
    "<tr><td><code>TypeError</code></td><td>valid grammar, nonsense operation</td><td>mixing types: <code>\"7\" + 1</code></td></tr></table>",
    "<div class='callout warn'><span class='co-title'>Common pitfall</span>Beginners read error messages like spam — eyes glaze, scroll past. Professionals read them like a doctor reads an X-ray. The message almost always contains the exact line number and the exact problem.</div>",

    "<h3>The method that makes you good</h3>",
    "<p>Before running <em>any</em> code — yours or this course's — say out loud what you expect to happen. Then run it. Three outcomes:</p>",
    "<ul><li><strong>Match</strong> — your mental model is right. Confidence earned.</li>",
    "<li><strong>Mismatch</strong> — gold! Find out why, and your model upgrades permanently.</li>",
    "<li><strong>Error</strong> — read it bottom-up, form a hypothesis, change <em>one</em> thing, run again.</li></ul>",
    "<p>This predict–run–compare loop is the whole secret. The exercises below are built around it.</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex01a", title: "Hello, point of sale", difficulty: "warmup",
      context: "Cafe Aroma just bought a tiny receipt printer. The vendor says: send it text, it prints text. Your first real program is the boot banner.",
      task: "<p>Make the program print <strong>exactly</strong> these three lines:</p><pre class='code'><code>Welcome to Cafe Aroma\nOrder #1001\nTotal: 4.50</code></pre>",
      starter: "# Print the three banner lines here.\n# One print() per line is perfectly fine.\n\n",
      hints: [
        "print(\"some text\") outputs one line.",
        "Text must be inside quotes: print(\"Welcome to Cafe Aroma\")",
        "Check capitalization and spaces character by character — printers (and tests) are exact.",
      ],
      tests: [
        { desc: "prints exactly 3 lines", code: "_lines = [l.rstrip() for l in __stdout__.strip().splitlines()]\nassert len(_lines) == 3, f\"expected 3 lines, got {len(_lines)}\"" },
        { desc: "line 1 is the welcome banner", code: "_lines = [l.rstrip() for l in __stdout__.strip().splitlines()]\nassert _lines[0] == \"Welcome to Cafe Aroma\", f\"line 1 was: {_lines[0]!r}\"" },
        { desc: "lines 2 and 3 match the order and total", code: "_lines = [l.rstrip() for l in __stdout__.strip().splitlines()]\nassert _lines[1] == \"Order #1001\", f\"line 2 was: {_lines[1]!r}\"\nassert _lines[2] == \"Total: 4.50\", f\"line 3 was: {_lines[2]!r}\"" },
      ],
    },
    {
      id: "ex01b", title: "Fix the broken script", difficulty: "easy",
      context: "A coworker wrote a meeting-reminder script before their vacation. It crashes. The fix is yours. (Debugging other people's code is half of every programming job.)",
      task: "<p>The script below has <strong>three separate bugs</strong>. Run it, read each error bottom-up, fix <em>one thing at a time</em>, and re-run until it prints all three lines.</p>",
      starter: "# This should print a 3-line reminder. It has THREE bugs.\n# Fix them one at a time - run after each fix and read the error.\n\nprnt(\"Staff meeting at 9:00\")\nprint(\"Bring your laptop\"\nprint(Location: Room 12)\n",
      hints: [
        "Bug 1 is a NameError — look at the spelling of the function name.",
        "Bug 2 is a SyntaxError — count the parentheses on the second line.",
        "Bug 3: text without quotes isn't text to Python. What's missing around Location: Room 12?",
      ],
      tests: [
        { desc: "prints the meeting line", code: "assert \"Staff meeting at 9:00\" in __stdout__, \"first line missing or changed\"" },
        { desc: "prints the laptop line", code: "assert \"Bring your laptop\" in __stdout__, \"second line missing or changed\"" },
        { desc: "prints the location line", code: "assert \"Location: Room 12\" in __stdout__, \"third line missing or changed\"" },
      ],
    },
    {
      id: "ex01c", title: "Receipt math, with names", difficulty: "easy",
      context: "Same cafe, real order: a latte (4.50), a sandwich (12.00) and a cookie (5.00). Tax is 10%. The owner wants the receipt to show subtotal, tax, and total.",
      task: "<p>Create three variables — <code>subtotal</code>, <code>tax</code>, and <code>total</code> — computed <em>from the item prices</em> (don't type 21.5 directly; make Python do the math). Tax is 10% of the subtotal. Then print one line: <code>Total: 23.65</code> using an f-string with 2 decimals: <code>f\"Total: {total:.2f}\"</code>.</p>",
      starter: "latte = 4.50\nsandwich = 12.00\ncookie = 5.00\nTAX_RATE = 0.10   # 10% - capitalized name = \"treat as constant\"\n\n# subtotal = ...\n# tax = ...\n# total = ...\n\n# print(f\"Total: {total:.2f}\")\n",
      hints: [
        "subtotal = latte + sandwich + cookie",
        "tax = subtotal * TAX_RATE — multiplying by 0.10 IS taking 10%.",
        "f\"...{total:.2f}\" formats a number with exactly 2 decimal places inside the text.",
      ],
      tests: [
        { desc: "subtotal is the sum of the items (21.50)", code: "assert abs(subtotal - 21.50) < 1e-9, f\"subtotal is {subtotal}\"" },
        { desc: "tax is 10% of subtotal (2.15)", code: "assert abs(tax - 2.15) < 1e-9, f\"tax is {tax}\"" },
        { desc: "total is 23.65 and gets printed", code: "assert abs(total - 23.65) < 1e-9, f\"total is {total}\"\nassert \"Total: 23.65\" in __stdout__, \"expected the line 'Total: 23.65' in the output\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Python Intro / Syntax / Comments", url: "https://www.w3schools.com/python/python_intro.asp" },
    { type: "doc", label: "Official tutorial — Using the Python interpreter", url: "https://docs.python.org/3/tutorial/interpreter.html" },
    { type: "book", label: "Python Crash Course (Matthes) — ch. 1–2 · Think Python (Downey) — ch. 1, free online" },
    { type: "book", label: "Automate the Boring Stuff (Sweigart) — ch. 0–1, free at automatetheboringstuff.com" },
  ],
});

/* ---------------- MODULE 2 ---------------- */
COURSE.register({
  id: "m02", num: 2,
  title: "Variables & Data Types",
  tagline: "Names, objects, and the four core types — plus why 0.1 + 0.2 isn't 0.3.",
  minutes: 50,
  goals: [
    "Create well-named variables and explain what assignment really does",
    "Use the core types — <code>int</code>, <code>float</code>, <code>str</code>, <code>bool</code>, <code>None</code> — and check them with <code>type()</code>",
    "Convert between types deliberately with <code>int()</code>, <code>float()</code>, <code>str()</code>",
    "Build strings with f-strings and format numbers properly",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>A variable is a name tag, not a box</h3>",
    "<p>Most books say a variable is “a box that stores a value.” Python works better with a different picture: <strong>values are objects floating in memory, and variables are name tags tied to them</strong>.</p>",
    "<pre class='code'><code>price = 19.99        <span class='cm'># create a float object 19.99; tie the tag 'price' to it</span>\ncost = price         <span class='cm'># tie a SECOND tag to the SAME object (nothing is copied)</span>\nprice = 24.99        <span class='cm'># move the 'price' tag to a NEW object; 'cost' still points at 19.99</span></code></pre>",
    "<p>For numbers and strings the difference is invisible. In Module 6, when values become <em>mutable</em> (lists, dicts), this name-tag model is the difference between you and a nasty class of bugs. Plant it now.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>After the three lines above, what does <code>cost</code> hold — 19.99 or 24.99? Why? <details><summary>Reveal</summary>19.99. Line 3 didn't change an object; it re-tied the <em>name</em> <code>price</code> to a new object. <code>cost</code> never moved. Assignment moves tags, never values.</details></div>",

    "<h3>Naming: the first clean-code skill</h3>",
    "<p>Rules: names use letters, digits, underscores; can't start with a digit; are case-sensitive. Convention (PEP 8, Python's style guide): <code>snake_case</code> for variables, <code>SCREAMING_SNAKE</code> for constants.</p>",
    "<pre class='code'><code><span class='cm'># Legal but cruel to your future self:</span>\nx = 86400\n<span class='cm'># Self-documenting:</span>\nseconds_per_day = 86400\nMAX_RETRIES = 3          <span class='cm'># constants: \"please don't reassign me\"</span></code></pre>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>A good name makes a comment unnecessary. <code>d</code> needs a comment; <code>days_until_renewal</code> doesn't. You will read code ten times more often than you write it — optimize for the reader.</div>",

    "<h3>The core types</h3>",
    "<table class='tbl'><tr><th>Type</th><th>Example</th><th>Used for</th></tr>",
    "<tr><td><code>int</code></td><td><code>42</code>, <code>-7</code>, <code>0</code></td><td>counting — unlimited size in Python!</td></tr>",
    "<tr><td><code>float</code></td><td><code>19.99</code>, <code>-0.5</code>, <code>2.0</code></td><td>measuring; approximate by nature</td></tr>",
    "<tr><td><code>str</code></td><td><code>\"hola\"</code>, <code>'x'</code>, <code>\"\"</code></td><td>text, even one character, even empty</td></tr>",
    "<tr><td><code>bool</code></td><td><code>True</code>, <code>False</code></td><td>decisions (note the capitals)</td></tr>",
    "<tr><td><code>NoneType</code></td><td><code>None</code></td><td>“no value here” — deliberate absence</td></tr></table>",
    "<p>Ask any value its type in the console: <code>type(3.14)</code>. Python is <strong>dynamically typed</strong>: the <em>object</em> has a type; the name tag doesn't. The same name may point at an int now and a string later — flexible, and also why typos bite at runtime instead of being caught early. (Type hints, in Module 8, restore some safety.)</p>",

    "<h3>Floats are approximations — by design</h3>",
    "<pre class='code'><code>0.1 + 0.2\n<span class='out'>0.30000000000000004</span></code></pre>",
    "<p>Not a Python bug: computers store numbers in binary, and 0.1 in binary is infinitely repeating (like 1/3 in decimal). The stored value is the nearest representable one. Consequences you must respect forever:</p>",
    "<ul><li>Never compare floats with <code>==</code>; check “close enough”: <code>abs(a - b) &lt; 1e-9</code>.</li>",
    "<li>Round only at the <em>display</em> step: <code>f\"{total:.2f}\"</code>.</li>",
    "<li>Real money systems count integer cents, or use the <code>decimal</code> module.</li></ul>",

    "<h3>Conversions: be deliberate</h3>",
    "<p>Data arrives as text constantly — web forms, files, user input. Convert it on purpose:</p>",
    "<pre class='code'><code>qty = int(\"3\")            <span class='cm'># \"3\"  -&gt; 3</span>\nprice = float(\"19.99\")    <span class='cm'># \"19.99\" -&gt; 19.99</span>\nlabel = str(404)          <span class='cm'># 404 -&gt; \"404\"</span>\nint(\"3.5\")                <span class='cm'># ValueError! int() won't guess; use int(float(\"3.5\"))</span>\n\"7\" + 1                   <span class='cm'># TypeError: Python REFUSES to guess (JavaScript says \"71\"...)</span></code></pre>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>Python could silently convert <code>\"7\" + 1</code> to <code>\"71\"</code> or <code>8</code>. It throws an error instead. What design value does that choice express? <details><summary>Reveal</summary>“Explicit is better than implicit” and “errors should never pass silently” — both literal lines from the Zen of Python (type <code>import this</code> in the console). A loud early error beats a quiet wrong answer that surfaces three weeks later in a report.</details></div>",

    "<h3>f-strings: how you'll build text from now on</h3>",
    "<pre class='code'><code>name, score = \"Ana\", 87.349\nprint(f\"{name} scored {score:.1f} points\")     <span class='cm'># Ana scored 87.3 points</span>\nprint(f\"{1234567:,}\")                          <span class='cm'># 1,234,567  (thousands separators)</span>\nprint(f\"{0.193:.0%}\")                          <span class='cm'># 19%       (percent formatting)</span></code></pre>",
    "<p>The <code>f</code> prefix means: anything inside <code>{ }</code> is live Python, evaluated and pasted in. After the optional <code>:</code> comes a format spec — <code>.2f</code> (2 decimals), <code>,</code> (thousands), <code>%</code> (percentage).</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex02a", title: "Employee badge generator", difficulty: "warmup",
      context: "HR onboards a new engineer and the badge printer needs one formatted line built from the database fields.",
      task: "<p>Using the given variables (don't retype their values), build a variable <code>badge_line</code> with an f-string so it equals exactly:</p><pre class='code'><code>Ada Lovelace | ID 1042 | Engineering</code></pre><p>Then print it.</p>",
      starter: "name = \"Ada Lovelace\"\nemployee_id = 1042\ndepartment = \"Engineering\"\n\n# badge_line = f\"...\"\n# print(badge_line)\n",
      hints: [
        "f\"{name} | ID {employee_id} | {department}\"",
        "Spaces around the | characters matter — compare character by character.",
      ],
      tests: [
        { desc: "badge_line is assembled correctly", code: "assert badge_line == \"Ada Lovelace | ID 1042 | Engineering\", f\"got: {badge_line!r}\"" },
        { desc: "it was built from the variables (change-proof)", code: "assert name in badge_line and str(employee_id) in badge_line and department in badge_line" },
        { desc: "the badge is printed", code: "assert \"Ada Lovelace | ID 1042 | Engineering\" in __stdout__" },
      ],
    },
    {
      id: "ex02b", title: "Web form cleanup", difficulty: "easy",
      context: "Your checkout form sends everything as text — that's how HTTP works. The order service needs real numbers and a real boolean before it can compute anything.",
      task: "<p>Convert the three raw form fields to proper types, keeping the same variable names: <code>qty</code> should become an <code>int</code>, <code>unit_price</code> a <code>float</code>, and <code>is_member</code> a <code>bool</code> (it's a member if the text is exactly <code>\"yes\"</code>). Then compute <code>order_total = qty * unit_price</code>, rounded to 2 decimals with <code>round()</code>.</p>",
      starter: "# Raw strings, exactly as the web form sent them:\nqty = \"3\"\nunit_price = \"19.99\"\nis_member = \"yes\"\n\n# Convert each one (reassign the same names):\n# qty = ...\n# unit_price = ...\n# is_member = ...   # hint: a comparison produces a bool\n\n# order_total = ...\n",
      hints: [
        "qty = int(qty) — reassigning the same name is normal and fine here.",
        "A comparison IS a boolean value: is_member = (is_member == \"yes\")",
        "round(number, 2) rounds to 2 decimal places.",
      ],
      tests: [
        { desc: "qty is the integer 3", code: "assert qty == 3 and isinstance(qty, int), f\"qty is {qty!r} of type {type(qty).__name__}\"" },
        { desc: "unit_price is the float 19.99", code: "assert isinstance(unit_price, float) and abs(unit_price - 19.99) < 1e-9" },
        { desc: "is_member is the boolean True", code: "assert is_member is True, f\"is_member is {is_member!r} — compare with == 'yes' to get a real bool\"" },
        { desc: "order_total is 59.97", code: "assert abs(order_total - 59.97) < 1e-9, f\"order_total is {order_total}\"" },
      ],
    },
    {
      id: "ex02c", title: "Server room thermostat", difficulty: "easy",
      context: "Your monitoring dashboard reads Celsius from the sensors, but the US facilities team thinks in Fahrenheit and the physics-minded SRE wants Kelvin. Also, two sensor labels got swapped during installation.",
      task: "<p>1) From <code>celsius</code>, compute <code>fahrenheit</code> (formula: C × 9/5 + 32) and <code>kelvin</code> (C + 273.15).<br>2) The readings of <code>rack_a</code> and <code>rack_b</code> were swapped at install time — swap them back <em>in one line</em> using tuple unpacking.<br>3) Print <code>Server room: 74.3 F</code> using <code>:.1f</code>.</p>",
      starter: "celsius = 23.5\n\n# fahrenheit = ...\n# kelvin = ...\n\nrack_a = 31.2   # this is actually rack B's reading\nrack_b = 18.9   # and this is rack A's\n# swap in ONE line:  a, b = b, a\n\n# print(f\"Server room: {fahrenheit:.1f} F\")\n",
      hints: [
        "fahrenheit = celsius * 9 / 5 + 32",
        "Python's famous swap: rack_a, rack_b = rack_b, rack_a — the right side is built first, then unpacked.",
        "23.5 C should give 74.3 F and 296.65 K. Predict before you run!",
      ],
      tests: [
        { desc: "fahrenheit is 74.3", code: "assert abs(fahrenheit - 74.3) < 1e-9, f\"fahrenheit is {fahrenheit}\"" },
        { desc: "kelvin is 296.65", code: "assert abs(kelvin - 296.65) < 1e-9, f\"kelvin is {kelvin}\"" },
        { desc: "rack readings are swapped back", code: "assert abs(rack_a - 18.9) < 1e-9 and abs(rack_b - 31.2) < 1e-9, \"rack_a should end as 18.9 and rack_b as 31.2\"" },
        { desc: "formatted line is printed", code: "assert \"Server room: 74.3 F\" in __stdout__" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Variables · Data Types · Casting", url: "https://www.w3schools.com/python/python_variables.asp" },
    { type: "doc", label: "Built-in types (official)", url: "https://docs.python.org/3/library/stdtypes.html" },
    { type: "book", label: "Python Crash Course — ch. 2 · Think Python — ch. 2 · Fluent Python — ch. 6 (the name-tag model, for later)" },
  ],
});

/* ---------------- MODULE 3 ---------------- */
COURSE.register({
  id: "m03", num: 3,
  title: "Operators, Expressions & Boolean Logic",
  tagline: "Arithmetic with intent, comparisons, and the boolean algebra behind every decision your code makes.",
  minutes: 55,
  goals: [
    "Choose the right arithmetic operator — including <code>//</code>, <code>%</code> and <code>**</code> — for real problems",
    "Build boolean expressions with <code>and</code> / <code>or</code> / <code>not</code> and predict them with truth tables",
    "Apply De Morgan's laws to simplify conditions",
    "Explain operator precedence and short-circuit evaluation",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Arithmetic beyond + and −</h3>",
    "<table class='tbl'><tr><th>Op</th><th>Name</th><th>Example</th><th>Real-world use</th></tr>",
    "<tr><td><code>/</code></td><td>true division</td><td><code>7 / 2 &rarr; 3.5</code></td><td>always returns a float, even <code>6 / 2 &rarr; 3.0</code></td></tr>",
    "<tr><td><code>//</code></td><td>floor division</td><td><code>7 // 2 &rarr; 3</code></td><td>“how many whole boxes fit?”</td></tr>",
    "<tr><td><code>%</code></td><td>modulo (remainder)</td><td><code>7 % 2 &rarr; 1</code></td><td>“what's left over?” — parity, cycles, change-making</td></tr>",
    "<tr><td><code>**</code></td><td>power</td><td><code>2 ** 10 &rarr; 1024</code></td><td>compound interest, areas, complexity math</td></tr></table>",
    "<p><code>//</code> and <code>%</code> are a power couple. 250 eggs, boxes of 12: <code>250 // 12 &rarr; 20</code> full boxes, <code>250 % 12 &rarr; 10</code> eggs left. Seconds to clock time: <code>3725 // 3600</code> hours, <code>3725 % 3600 // 60</code> minutes. Even/odd: <code>n % 2 == 0</code>.</p>",
    "<div class='callout warn'><span class='co-title'>Common pitfall</span><code>//</code> floors toward negative infinity: <code>-7 // 2</code> is <code>-4</code>, not <code>-3</code>. And <code>=</code> assigns while <code>==</code> compares — confusing them inside a condition is a syntax error in Python (thankfully).</div>",

    "<h3>Comparisons produce booleans</h3>",
    "<pre class='code'><code>cart_total = 287.40\ncart_total &gt;= 250          <span class='cm'># True — this IS a value you can store</span>\nqualifies = cart_total &gt;= 250\n0 &lt;= discount &lt;= 100        <span class='cm'># chaining! reads like math, means: both comparisons hold</span></code></pre>",
    "<p>That second line is the big idea of this module: <strong>a comparison is an expression with a value</strong> (<code>True</code> or <code>False</code>), so you can name it, combine it, return it. Code that does <code>if x &gt;= 250: qualifies = True</code> is taking the long way around.</p>",

    "<h3>Boolean algebra: and, or, not</h3>",
    "<table class='tbl'><tr><th><code>a</code></th><th><code>b</code></th><th><code>a and b</code></th><th><code>a or b</code></th></tr>",
    "<tr><td>True</td><td>True</td><td>True</td><td>True</td></tr>",
    "<tr><td>True</td><td>False</td><td>False</td><td>True</td></tr>",
    "<tr><td>False</td><td>True</td><td>False</td><td>True</td></tr>",
    "<tr><td>False</td><td>False</td><td>False</td><td>False</td></tr></table>",
    "<p>Two things trip people up. First: English “or” is often exclusive (“soup or salad” — pick one); Python's <code>or</code> is inclusive (both is fine). Second: <strong>short-circuiting</strong> — Python stops as soon as the answer is known. In <code>a and b</code>, if <code>a</code> is False, <code>b</code> is never evaluated. This is a feature you'll use deliberately: <code>user is not None and user.is_admin</code> is safe precisely because the second part is skipped when the first fails.</p>",

    "<h3>De Morgan's laws: flipping conditions without bugs</h3>",
    "<p>Negating a compound condition is a classic bug factory. The laws:</p>",
    "<pre class='code'><code>not (a and b)  ==  (not a) or  (not b)\nnot (a or b)   ==  (not a) and (not b)</code></pre>",
    "<p>Note the operator <em>flips</em> when the <code>not</code> moves inside. “NOT (adult AND has ticket)” = “minor OR ticketless.” When a condition reads badly — <code>not (x &gt;= 10 and status == \"open\")</code> — push the <code>not</code> through and it often becomes plain: <code>x &lt; 10 or status != \"open\"</code>.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A teammate writes: <code>not (is_weekend or is_holiday)</code>. Rewrite it without parentheses using De Morgan. When is the office open? <details><summary>Reveal</summary><code>(not is_weekend) and (not is_holiday)</code> — open only on non-weekend, non-holiday days. If you wrote <code>or</code> instead of <code>and</code>, the office would be open almost every day, including Saturdays that aren't holidays. This exact bug ships to production regularly.</details></div>",

    "<h3>Precedence: who goes first</h3>",
    "<p>From tightest to loosest: <code>**</code> &rarr; <code>* / // %</code> &rarr; <code>+ -</code> &rarr; comparisons &rarr; <code>not</code> &rarr; <code>and</code> &rarr; <code>or</code>. So <code>True or False and False</code> is <code>True</code> (the <code>and</code> binds first).</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Knowing precedence is for <em>reading</em> code. For <em>writing</em> it, add parentheses the moment an expression mixes <code>and</code>/<code>or</code>, and prefer naming the pieces: <code>is_eligible = has_id and (is_adult or is_vip)</code>. The name is documentation; the parentheses are insurance.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex03a", title: "Checkout flags", difficulty: "easy",
      context: "The e-commerce checkout needs three facts computed for every cart before it can render the page: free shipping? how many loyalty points? is this an even order (A/B test bucket)?",
      task: "<p>From the given variables compute, <strong>as expressions</strong> (no if statements — you don't know them yet, and you don't need them):</p><ul><li><code>free_shipping</code> — True when <code>cart_total</code> is at least 250</li><li><code>loyalty_points</code> — one point per whole 10 spent (an <code>int</code>: think floor division)</li><li><code>in_test_group</code> — True when <code>order_id</code> is even</li></ul>",
      starter: "cart_total = 287.40\norder_id = 90217\n\n# free_shipping = ...\n# loyalty_points = ...   # whole points only: 287.40 -> 28\n# in_test_group = ...    # even order ids only\n",
      hints: [
        "A comparison IS the value: free_shipping = cart_total >= 250",
        "Whole tens: int(cart_total // 10). The // gives 28.0 (a float, because cart_total is); int() finishes the job.",
        "Even check: order_id % 2 == 0",
      ],
      tests: [
        { desc: "free_shipping is True (and a real bool)", code: "assert free_shipping is True, f\"free_shipping is {free_shipping!r}\"" },
        { desc: "loyalty_points is the int 28", code: "assert loyalty_points == 28 and isinstance(loyalty_points, int), f\"got {loyalty_points!r}\"" },
        { desc: "in_test_group is False for order 90217", code: "assert in_test_group is False, f\"90217 is odd, so in_test_group should be False, got {in_test_group!r}\"" },
      ],
    },
    {
      id: "ex03b", title: "The leap year rule", difficulty: "medium",
      context: "Calendar code is famously full of edge cases. The Gregorian rule: a year is a leap year if it's divisible by 4 — EXCEPT century years (divisible by 100), which must be divisible by 400. So 2024: leap. 1900: not. 2000: leap.",
      task: "<p>For each given year, compute a boolean (<code>is_leap_a</code>, <code>is_leap_b</code>, <code>is_leap_c</code>) using <strong>one boolean expression per year</strong> built from <code>%</code>, <code>and</code>, <code>or</code> — no if statements. Yes, you'll write the same formula three times. Feel that pain: Module 8 (functions) is the cure.</p>",
      starter: "year_a = 1900   # century, NOT divisible by 400 -> not leap\nyear_b = 2000   # century, divisible by 400 -> leap\nyear_c = 2024   # ordinary leap year\n\n# is_leap_a = (year_a ... ) ...\n# is_leap_b = ...\n# is_leap_c = ...\n",
      hints: [
        "Translate the rule literally: (divisible by 4 AND not by 100) OR divisible by 400.",
        "(year % 4 == 0 and year % 100 != 0) or year % 400 == 0",
        "Test your formula mentally on all three years before checking.",
      ],
      tests: [
        { desc: "1900 is not a leap year", code: "assert is_leap_a is False, \"1900 is a century year not divisible by 400\"" },
        { desc: "2000 is a leap year", code: "assert is_leap_b is True, \"2000 is divisible by 400\"" },
        { desc: "2024 is a leap year", code: "assert is_leap_c is True, \"2024 is divisible by 4 and is not a century\"" },
      ],
    },
    {
      id: "ex03c", title: "Bouncer logic, two ways", difficulty: "medium",
      context: "A venue's entry policy: you need a valid ID, AND you must be either 21+, a VIP, or accompanied by a member. The door tablet shows ENTER or DENY — and legal wants to double-check the DENY logic is the exact mirror of the ENTER logic.",
      task: "<p>1) Compute <code>can_enter</code> from the four variables, translating the policy directly.<br>2) Compute <code>must_deny</code> <strong>without using <code>can_enter</code> and without wrapping everything in one big <code>not(...)</code></strong> — push the negation inside with De Morgan's laws.<br>3) Compute <code>logic_consistent = (can_enter != must_deny)</code> — it must come out True.</p>",
      starter: "age = 20\nhas_id = True\nis_vip = False\nwith_member = True\n\n# can_enter = has_id and ( ... or ... or ... )\n# must_deny = (not has_id) or ( ... and ... and ... )   # De Morgan!\n# logic_consistent = can_enter != must_deny\n",
      hints: [
        "can_enter = has_id and (age >= 21 or is_vip or with_member)",
        "De Morgan twice: not (A and B) -> (not A) or (not B); not (X or Y or Z) -> (not X) and (not Y) and (not Z).",
        "So: must_deny = (not has_id) or (age < 21 and not is_vip and not with_member)",
      ],
      tests: [
        { desc: "this guest gets in (ID + accompanied)", code: "assert can_enter is True, f\"can_enter is {can_enter!r} — has ID and is with a member\"" },
        { desc: "must_deny mirrors it as False", code: "assert must_deny is False, f\"must_deny is {must_deny!r}\"" },
        { desc: "the two rules are perfect mirrors", code: "assert logic_consistent is True, \"can_enter and must_deny should always disagree\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Operators · Booleans", url: "https://www.w3schools.com/python/python_operators.asp" },
    { type: "doc", label: "Expressions & precedence (official)", url: "https://docs.python.org/3/reference/expressions.html#operator-precedence" },
    { type: "book", label: "Think Python — ch. 5 · Python Crash Course — ch. 5 (first half)" },
  ],
});

/* ---------------- MODULE 4 ---------------- */
COURSE.register({
  id: "m04", num: 4,
  title: "Control Flow: Making Decisions",
  tagline: "if, elif, else — plus truthiness, guard clauses, and why flat beats nested.",
  minutes: 50,
  goals: [
    "Branch with <code>if</code>/<code>elif</code>/<code>else</code> and explain why order matters",
    "Use truthiness idiomatically (<code>if items:</code> instead of <code>if len(items) &gt; 0:</code>)",
    "Flatten nested conditionals with guard clauses",
    "Use conditional expressions for simple either/or values",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>The shape of a decision</h3>",
    "<pre class='code'><code>if cart_total &gt;= 250:\n    shipping = 0.0          <span class='cm'># runs only when the condition is True</span>\nelif cart_total &gt;= 100:\n    shipping = 4.99         <span class='cm'># checked only if the first was False</span>\nelse:\n    shipping = 9.99         <span class='cm'># everything else</span></code></pre>",
    "<p>Three structural facts: the colon ends every condition line; <strong>indentation (4 spaces) is the syntax</strong> — it's how Python knows what belongs to the branch (most languages use braces; Python makes the visual structure the real structure, so code can't look different from what it does); and exactly <strong>one</strong> branch of an if/elif/else chain runs — the <em>first</em> true one.</p>",
    "<div class='callout warn'><span class='co-title'>Common pitfall: order matters</span>Write the conditions from most specific to least. If you check <code>cart_total &gt;= 100</code> first, a 300 cart matches it, takes 4.99 shipping, and the free-shipping branch becomes unreachable — no error, just silently wrong prices. Overlapping ranges are the #1 beginner logic bug. <em>Test the boundaries:</em> what happens at exactly 250? At 249.99?</div>",

    "<h3>Truthiness: every value has an opinion</h3>",
    "<p>An <code>if</code> doesn't require a boolean — it asks any value “are you truthy?” Falsy values: <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, <code>\"\"</code>, and empty containers (<code>[]</code>, <code>{}</code>, <code>set()</code>). Everything else is truthy.</p>",
    "<pre class='code'><code><span class='cm'># Pythonic:</span>\nif unread_messages:           <span class='cm'># non-empty list -&gt; truthy</span>\n    notify_user()\nif not username:              <span class='cm'># catches both \"\" and None</span>\n    ask_for_name()</code></pre>",
    "<div class='callout think'><span class='co-title'>Think deeper</span><code>if x:</code> and <code>if x == True:</code> and <code>if x is not None:</code> are three different questions. For <code>x = 0</code> — which ones pass? When would the difference corrupt real data? <details><summary>Reveal</summary><code>if x:</code> fails (0 is falsy), <code>x == True</code> fails, <code>x is not None</code> passes. Imagine a temperature sensor reading 0&deg;: <code>if reading:</code> would treat a real, valid measurement as “no data.” When 0 or \"\" are legitimate values, test explicitly: <code>if reading is not None:</code>.</details></div>",

    "<h3>Guard clauses: the flat style of professionals</h3>",
    "<p>Compare two versions of the same logic:</p>",
    "<pre class='code'><code><span class='cm'># Arrow code: every rule adds a level of nesting</span>\nif user is not None:\n    if user.has_id:\n        if user.age &gt;= 18:\n            grant_access()\n\n<span class='cm'># Guard clauses: handle disqualifiers first, exit early, stay flat</span>\nif user is None:\n    return\nif not user.has_id:\n    return\nif user.age &lt; 18:\n    return\ngrant_access()</code></pre>",
    "<p>Same behavior, but the second reads like a checklist and stays readable when rule #7 arrives. The Zen of Python says it directly: <em>“Flat is better than nested.”</em> (Guards use <code>return</code>, which belongs to functions — Module 8. The mindset starts now: <strong>eliminate the impossible early, then handle the happy path with full attention.</strong>)</p>",

    "<h3>Conditional expressions (the one-line if)</h3>",
    "<pre class='code'><code>status = \"open\" if hour &lt; 22 else \"closed\"\nlabel = f\"{count} item\" + (\"\" if count == 1 else \"s\")</code></pre>",
    "<p>Use it when a <em>value</em> depends on a condition. The moment it nests or stops reading like a sentence, use a real if block. Python 3.10+ also offers <code>match/case</code> for many-branch dispatch on structured values — worth knowing it exists; if/elif covers everything in this course.</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex04a", title: "Shipping cost tiers", difficulty: "easy",
      context: "The logistics API prices a parcel from its weight and destination. Domestic: under 1 kg costs 5; up to 5 kg costs 9; above that 20. International: under 1 kg costs 15; up to 5 kg costs 25; above that 50.",
      task: "<p>Compute <code>cost_1</code> for parcel 1 and <code>cost_2</code> for parcel 2 using if/elif/else (yes, similar code twice — functions are coming). Mind the boundaries: “up to 5 kg” includes exactly 5.0.</p>",
      starter: "# Parcel 1\nweight_1 = 3.2\ndestination_1 = \"international\"\n# cost_1 = ...\n\n# Parcel 2\nweight_2 = 0.4\ndestination_2 = \"domestic\"\n# cost_2 = ...\n",
      hints: [
        "Branch on destination first, then on weight inside — or compute a base table per destination.",
        "if weight_1 < 1: ... elif weight_1 <= 5: ... else: ...",
        "Parcel 1: international, 3.2 kg -> 25. Parcel 2: domestic, 0.4 kg -> 5. Predict, then check.",
      ],
      tests: [
        { desc: "3.2 kg international costs 25", code: "assert cost_1 == 25, f\"cost_1 is {cost_1}\"" },
        { desc: "0.4 kg domestic costs 5", code: "assert cost_2 == 5, f\"cost_2 is {cost_2}\"" },
      ],
    },
    {
      id: "ex04b", title: "Password gatekeeper", difficulty: "medium",
      context: "Signup-form rules from the security team: anything on the common-passwords blocklist is rejected outright. Otherwise: shorter than 8 is weak, shorter than 12 is ok, 12+ is strong.",
      task: "<p>For each of the two given passwords, produce a verdict string (<code>verdict_1</code>, <code>verdict_2</code>): exactly one of <code>\"rejected\"</code>, <code>\"weak\"</code>, <code>\"ok\"</code>, <code>\"strong\"</code>. Use the <code>in</code> operator against the blocklist, and <code>len()</code> for length. Think about <em>what to check first</em>.</p>",
      starter: "BLOCKLIST = [\"password\", \"123456\", \"qwerty\", \"password123\"]\n\npassword_1 = \"Tr0ub4dor\"     # 9 chars, not blocklisted\npassword_2 = \"qwerty\"        # blocklisted\n\n# verdict_1 = ...\n# verdict_2 = ...\n",
      hints: [
        "password_1 in BLOCKLIST is a boolean — perfect for the first if.",
        "Order matters: check the blocklist BEFORE the length tiers (qwerty has 6 chars — without the early check it would be 'weak', not 'rejected').",
        "if pw in BLOCKLIST: ... elif len(pw) < 8: ... elif len(pw) < 12: ... else: ...",
      ],
      tests: [
        { desc: "a 9-char honest password rates 'ok'", code: "assert verdict_1 == \"ok\", f\"verdict_1 is {verdict_1!r}\"" },
        { desc: "a blocklisted password is 'rejected' (not 'weak'!)", code: "assert verdict_2 == \"rejected\", f\"verdict_2 is {verdict_2!r} — is your blocklist check first?\"" },
      ],
    },
    {
      id: "ex04c", title: "Support ticket triage", difficulty: "medium",
      context: "Your helpdesk auto-prioritizes incoming tickets. Policy, in order: any outage is P1. Anything affecting 1000+ users is P1. VIP customers, or anything affecting 100+ users, is P2. The rest is P3.",
      task: "<p>Compute <code>priority_1</code> and <code>priority_2</code> (strings <code>\"P1\"</code>, <code>\"P2\"</code> or <code>\"P3\"</code>) for the two tickets. Write the chain in policy order and let elif do the work — no nested ifs needed.</p>",
      starter: "# Ticket 1: database outage reported by monitoring\nis_outage_1 = True\naffected_users_1 = 1200\nis_vip_1 = False\n# priority_1 = ...\n\n# Ticket 2: VIP customer, broken export button\nis_outage_2 = False\naffected_users_2 = 42\nis_vip_2 = True\n# priority_2 = ...\n",
      hints: [
        "The policy is already an if/elif chain — translate line by line.",
        "if is_outage_1 or affected_users_1 >= 1000: \"P1\"  /  elif is_vip_1 or affected_users_1 >= 100: \"P2\"  /  else: \"P3\"",
      ],
      tests: [
        { desc: "outage with 1200 users is P1", code: "assert priority_1 == \"P1\", f\"priority_1 is {priority_1!r}\"" },
        { desc: "VIP with small impact is P2", code: "assert priority_2 == \"P2\", f\"priority_2 is {priority_2!r}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "If ... Else · Match", url: "https://www.w3schools.com/python/python_conditions.asp" },
    { type: "doc", label: "More control flow tools (official tutorial)", url: "https://docs.python.org/3/tutorial/controlflow.html" },
    { type: "book", label: "Python Crash Course — ch. 5 · Clean Code — ch. 17 on guard-style thinking (G28: encapsulate conditionals)" },
  ],
});

/* ---------------- MODULE 5 ---------------- */
COURSE.register({
  id: "m05", num: 5,
  title: "Loops & Iteration",
  tagline: "for, while, range, enumerate — and the accumulator pattern that powers half of all programs.",
  minutes: 60,
  goals: [
    "Choose between <code>for</code> (known collection) and <code>while</code> (unknown count)",
    "Use <code>range</code>, <code>enumerate</code>, <code>break</code>, <code>continue</code> — and Python's unusual loop-<code>else</code>",
    "Build totals, counts, minima and maxima with the accumulator pattern",
    "Spot off-by-one errors before they happen",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>for: one visit per item</h3>",
    "<pre class='code'><code>for item in [\"espresso\", \"latte\", \"mocha\"]:\n    print(f\"Restocking {item}\")</code></pre>",
    "<p>Read it as English: <em>for each item in the list…</em> The loop variable <code>item</code> is assigned each element in turn; the indented body runs once per element. Strings work too (<code>for ch in \"abc\"</code>), as does anything <em>iterable</em> — a concept we'll formalize in Module 12.</p>",
    "<p>Need numbers instead of a collection? <code>range(stop)</code> yields 0 up to <em>but not including</em> stop; <code>range(start, stop, step)</code> customizes. <code>range(5)</code> &rarr; 0,1,2,3,4. Why exclude the end? So <code>range(len(items))</code> lines up perfectly with valid indexes, and <code>range(a, b)</code> contains exactly <code>b - a</code> numbers — a convention that quietly prevents off-by-one bugs.</p>",

    "<h3>Counting positions: enumerate, not range(len(...))</h3>",
    "<pre class='code'><code><span class='cm'># C-style (works, but Python frowns):</span>\nfor i in range(len(items)):\n    print(i + 1, items[i])\n\n<span class='cm'># Pythonic — enumerate hands you both at once:</span>\nfor position, item in enumerate(items, start=1):\n    print(position, item)</code></pre>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Iterate over <em>things</em>, not indexes. Reach for <code>enumerate</code> only when you genuinely need the position, and <code>zip(list_a, list_b)</code> to walk two lists in lockstep. Index juggling is where off-by-one bugs breed.</div>",

    "<h3>while: loop until something changes</h3>",
    "<pre class='code'><code>balance = 1000.0\nyears = 0\nwhile balance &lt; 2000.0:      <span class='cm'># we don't know how many laps — that's WHY it's a while</span>\n    balance = balance * 1.07\n    years = years + 1</code></pre>",
    "<p>Rule of thumb: <strong>for</strong> when you can name what you're iterating over; <strong>while</strong> when you only know the <em>stopping condition</em>. Every while needs something in its body that moves it toward stopping — forget that and you've written an infinite loop.</p>",
    "<div class='callout warn'><span class='co-title'>This tab is the computer</span>In this course an infinite loop freezes the browser tab (the Python runtime shares it). If Run never finishes: reload the page. Your code is saved automatically. Before running any while loop, ask: <em>what line makes the condition eventually false?</em></div>",

    "<h3>break, continue — and Python's secret loop-else</h3>",
    "<pre class='code'><code>for guess in guesses:\n    if guess == correct_pin:\n        print(\"Access granted\")\n        break                 <span class='cm'># leave the loop immediately</span>\nelse:                         <span class='cm'># yes, else on a FOR — runs only if no break happened</span>\n    print(\"Card locked\")</code></pre>",
    "<p><code>break</code> exits the loop; <code>continue</code> skips to the next lap. The <code>else</code> clause on a loop is rare in other languages and weirdly useful: it answers “did the search finish <em>without</em> finding anything?” — no flag variable needed.</p>",

    "<h3>The accumulator pattern</h3>",
    "<p>Half of all real loops are this shape: <strong>start with an empty result, fold each item in, report at the end.</strong></p>",
    "<pre class='code'><code>total = 0.0                  <span class='cm'># 1. initialize BEFORE the loop</span>\nfor price in prices:\n    total = total + price    <span class='cm'># 2. update once per item (or: total += price)</span>\nprint(total)                 <span class='cm'># 3. use AFTER the loop</span></code></pre>",
    "<p>Totals, counts, minimum, maximum, “build a new list” — all the same skeleton with a different update line. Python's built-ins <code>sum()</code>, <code>min()</code>, <code>max()</code>, <code>len()</code> exist because the pattern is so common; you'll implement them once by hand below to own the pattern, then use the built-ins forever after.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>For finding the minimum: why is <code>smallest = 0</code> a broken initialization? What should it be? <details><summary>Reveal</summary>If all readings are above zero — say temperatures 17&ndash;22&deg; — the answer would stay 0, which isn't even in the data. Initialize with the <em>first element</em> (or infinity). Initializing accumulators wrong is a classic interview trap and production bug.</details></div>",

    "<h3>Nested loops: power and price</h3>",
    "<pre class='code'><code>for size in [\"S\", \"M\", \"L\"]:\n    for color in [\"black\", \"navy\"]:\n        print(size, color)        <span class='cm'># 3 x 2 = 6 combinations</span></code></pre>",
    "<p>The body runs <em>rows &times; columns</em> times. Nest two loops over 10,000 items each and that's 100 million laps — your first taste of algorithmic complexity, the subject of Module 14.</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex05a", title: "Invoice line items", difficulty: "easy",
      context: "The billing service renders plain-text invoices for email. Each line needs a position number, and accounting insists on a final TOTAL row.",
      task: "<p>Loop over <code>items</code> (a list of <code>(name, price)</code> tuples) and print each as <code>1. Coffee beans - 12.5</code> (position, dot, space, name, space-dash-space, price). After the loop, print <code>TOTAL: 30.49</code> — accumulate the total <em>inside the same loop</em>. Use <code>enumerate(items, start=1)</code> and tuple unpacking.</p>",
      starter: "items = [\n    (\"Coffee beans\", 12.50),\n    (\"Filter pack\", 4.99),\n    (\"Mug\", 13.00),\n]\n\ntotal = 0.0\n# for position, (name, price) in enumerate(items, start=1):\n#     print(...)\n#     total ...\n# print(f\"TOTAL: {total}\")\n",
      hints: [
        "for position, (name, price) in enumerate(items, start=1): — the inner parentheses unpack the tuple.",
        "print(f\"{position}. {name} - {price}\")",
        "Accumulate with total += price inside the loop; print the total AFTER it (unindented).",
      ],
      tests: [
        { desc: "first line is numbered and formatted", code: "_lines = [l.rstrip() for l in __stdout__.strip().splitlines()]\nassert _lines[0] == \"1. Coffee beans - 12.5\", f\"first line: {_lines[0]!r}\"" },
        { desc: "one line per item plus a total row", code: "_lines = [l for l in __stdout__.strip().splitlines() if l.strip()]\nassert len(_lines) == 4, f\"expected 4 lines, got {len(_lines)}\"" },
        { desc: "total row is correct", code: "assert \"TOTAL: 30.49\" in __stdout__, \"expected 'TOTAL: 30.49'\"\nassert abs(total - 30.49) < 1e-9" },
      ],
    },
    {
      id: "ex05b", title: "ATM PIN attempts", difficulty: "medium",
      context: "An ATM allows up to 3 PIN attempts; success stops the checking immediately (you don't keep validating after letting someone in), and 3 failures lock the card.",
      task: "<p>Two recorded sessions are given. For each, loop through the guesses comparing against <code>correct_pin</code>, stopping early on success. Produce:</p><ul><li><code>granted_1</code>, <code>attempts_1</code> — session 1 (should come out <code>True</code>, <code>2</code>)</li><li><code>granted_2</code>, <code>attempts_2</code> — session 2 (<code>False</code>, <code>3</code>)</li></ul><p>Use <code>break</code> on success — and try the loop-<code>else</code> for the lockout case.</p>",
      starter: "correct_pin = \"4821\"\n\nsession_1 = [\"1111\", \"4821\", \"9999\"]   # correct on attempt 2: the \"9999\" never happens\nsession_2 = [\"0000\", \"1234\", \"5555\"]   # three failures -> locked\n\n# attempts_1 = 0\n# granted_1 = ...\n# for guess in session_1:\n#     ...\n\n# ... same idea for session_2 ...\n",
      hints: [
        "Count every attempt first thing in the loop body: attempts_1 += 1.",
        "if guess == correct_pin: granted_1 = True; break — the break models 'the ATM stops asking'.",
        "Loop-else version: the else block (no break happened) is where granted = False belongs.",
      ],
      tests: [
        { desc: "session 1 gets in on attempt 2", code: "assert granted_1 is True and attempts_1 == 2, f\"got granted={granted_1}, attempts={attempts_1} — did you break on success?\"" },
        { desc: "session 2 is locked out after 3", code: "assert granted_2 is False and attempts_2 == 3, f\"got granted={granted_2}, attempts={attempts_2}\"" },
      ],
    },
    {
      id: "ex05c", title: "Warehouse audit tags (FizzBuzz in disguise)", difficulty: "medium",
      context: "Warehouse policy: every 3rd item id gets a manual AUDIT, every 5th triggers a RESTOCK check, ids divisible by both get the dreaded AUDIT+RESTOCK. This is the classic FizzBuzz interview question wearing a safety vest.",
      task: "<p>For item ids 1 through 20, build a list <code>labels</code> where each element is <code>\"AUDIT\"</code> (divisible by 3), <code>\"RESTOCK\"</code> (by 5), <code>\"AUDIT+RESTOCK\"</code> (by both), or the id itself <em>as a string</em>, e.g. <code>\"7\"</code>. Order of checks matters — think about which condition must come first.</p>",
      starter: "labels = []\nfor item_id in range(1, 21):\n    # append exactly one string per id\n    pass\n",
      hints: [
        "Check 'divisible by both' FIRST — if you check 3 first, 15 becomes plain AUDIT.",
        "Divisible by both 3 and 5 = divisible by 15 = (item_id % 15 == 0).",
        "The plain case is str(item_id), not item_id — tests check the type.",
      ],
      tests: [
        { desc: "plain ids are strings of digits", code: "assert labels[0] == \"1\" and labels[6] == \"7\", f\"labels[0] is {labels[0]!r}\"" },
        { desc: "multiples of 3 and of 5 are tagged", code: "assert labels[2] == \"AUDIT\" and labels[4] == \"RESTOCK\", f\"id 3 -> {labels[2]!r}, id 5 -> {labels[4]!r}\"" },
        { desc: "15 gets the combined tag (check order!)", code: "assert labels[14] == \"AUDIT+RESTOCK\", f\"id 15 -> {labels[14]!r} — is the combined check first?\"" },
        { desc: "exactly 20 labels", code: "assert len(labels) == 20, f\"got {len(labels)} labels — check your range\"" },
      ],
    },
    {
      id: "ex05d", title: "Sensor stats from scratch", difficulty: "medium",
      context: "Your IoT gateway is a tiny device with a stripped-down Python — pretend sum(), min(), max() and len() don't exist. (Really: this is the accumulator pattern bootcamp. You'll use the built-ins forever after today.)",
      task: "<p>From <code>readings</code>, using <strong>one or more plain for loops and no built-in aggregation functions</strong>, compute: <code>total</code>, <code>count</code>, <code>average</code>, <code>minimum</code>, <code>maximum</code>.</p>",
      starter: "readings = [18.4, 21.0, 19.6, 22.3, 17.8, 20.1]\n\n# total = ...\n# count = ...\n# average = ...\n# minimum = ...   # careful how you initialize this one!\n# maximum = ...\n",
      hints: [
        "total starts at 0.0 and grows by each reading; count starts at 0 and grows by 1.",
        "Initialize minimum and maximum to readings[0] — NOT to 0 (re-read the Think Deeper box).",
        "average = total / count, computed after the loop.",
      ],
      tests: [
        { desc: "total and count", code: "assert abs(total - 119.2) < 1e-9, f\"total is {total}\"\nassert count == 6, f\"count is {count}\"" },
        { desc: "average", code: "assert abs(average - 19.866666666666667) < 1e-6, f\"average is {average}\"" },
        { desc: "minimum and maximum (watch the initialization)", code: "assert abs(minimum - 17.8) < 1e-9, f\"minimum is {minimum} — initialized to 0?\"\nassert abs(maximum - 22.3) < 1e-9, f\"maximum is {maximum}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "For Loops · While Loops", url: "https://www.w3schools.com/python/python_for_loops.asp" },
    { type: "doc", label: "range, enumerate, zip (official)", url: "https://docs.python.org/3/library/functions.html" },
    { type: "book", label: "Python Crash Course — ch. 4 & 7 · Automate the Boring Stuff — ch. 2" },
  ],
});
