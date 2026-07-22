/* ============================================================
   PART IV — THE CRAFT (Modules 14–15)
   ============================================================ */

/* ---------------- MODULE 14 ---------------- */
COURSE.register({
  id: "m14", num: 14,
  title: "Algorithms & Problem Solving",
  tagline: "Big-O intuition, search, sort, recursion — and a repeatable method for problems you've never seen.",
  minutes: 90,
  goals: [
    "Reason about growth with Big-O and the complexity of Python's own operations",
    "Implement binary search and an elementary sort — and explain when NOT to",
    "Write recursive functions with confident base cases",
    "Attack unfamiliar problems with a 6-step method instead of panic",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>An algorithm is a recipe with guarantees</h3>",
    "<p>An algorithm is a finite, unambiguous procedure that turns input into output. You've written dozens already; this module makes you <em>analyze</em> them. The central question is never “does it work on my 10-row test file?” — it's <strong>“what happens when the input is 10 million?”</strong></p>",

    "<h3>Big-O: counting work as input grows</h3>",
    "<p>Big-O notation describes how running time scales with input size n, ignoring constants and small terms:</p>",
    "<table class='tbl'><tr><th>Class</th><th>Name</th><th>Feel (n = 1,000,000)</th><th>Example</th></tr>",
    "<tr><td><code>O(1)</code></td><td>constant</td><td>instant</td><td>dict/set lookup, list append</td></tr>",
    "<tr><td><code>O(log n)</code></td><td>logarithmic</td><td>~20 steps</td><td>binary search</td></tr>",
    "<tr><td><code>O(n)</code></td><td>linear</td><td>1M steps — fine</td><td>one loop; <code>x in list</code>; sum</td></tr>",
    "<tr><td><code>O(n log n)</code></td><td>linearithmic</td><td>~20M steps — fine</td><td>good sorting (Python's <code>sorted</code>)</td></tr>",
    "<tr><td><code>O(n&sup2;)</code></td><td>quadratic</td><td>10&sup1;&sup2; steps — minutes/hours</td><td>nested loops over the same data</td></tr></table>",
    "<p>The reasoning is delightfully crude: a loop over n items is O(n); a loop <em>inside</em> a loop is O(n&sup2;); halving the search space each step is O(log n). Constants don't matter because growth dwarfs them — at n = a million, the gap between O(n) and O(n&sup2;) isn't 2&times;, it's a million&times;.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>In Module 6 you learned <code>x in my_set</code> beats <code>x in my_list</code>. You're checking 10,000 usernames against 100,000 taken names. Estimate the work for list vs set. <details><summary>Reveal</summary>List: 10,000 &times; up-to-100,000 scans = up to 10&#8313; comparisons — seconds to minutes. Set: 10,000 &times; O(1) hashes = ~10&#8308; operations — microseconds. Same code shape, five orders of magnitude apart, chosen by one character of syntax. <em>Choosing the data structure IS choosing the algorithm.</em></details></div>",

    "<h3>Binary search: the log n superpower</h3>",
    "<p>Finding a name in an unsorted pile means checking every one — O(n), no way around it. But if the data is <strong>sorted</strong>, you can play the number-guessing game: probe the middle, discard the wrong half, repeat:</p>",
    "<pre class='code'><code>def binary_search(sorted_list, target):\n    low, high = 0, len(sorted_list) - 1\n    while low &lt;= high:                    <span class='cm'># &lt;= : a 1-element window still needs checking</span>\n        mid = (low + high) // 2\n        if sorted_list[mid] == target:\n            return mid\n        if sorted_list[mid] &lt; target:\n            low = mid + 1                  <span class='cm'># discard left half INCLUDING mid</span>\n        else:\n            high = mid - 1                 <span class='cm'># discard right half INCLUDING mid</span>\n    return -1                              <span class='cm'># window closed: not present</span></code></pre>",
    "<p>Each probe halves the field: a million sorted items need at most 20 probes; a billion need 30. The price of admission is sortedness — which is why databases maintain indexes. Off-by-one traps live in three places: <code>&lt;=</code> in the loop condition and the two <code>&plusmn;1</code> updates. Trace a 2-element list by hand and you'll own all three.</p>",

    "<h3>Sorting: learn one, then use Python's</h3>",
    "<p><strong>Insertion sort</strong> is how humans sort cards: take each new item, slide it left past everything bigger, drop it in place. Simple, O(n&sup2;) — fine for 50 items, fatal for a million. Real code calls <code>sorted()</code>, which is <strong>Timsort</strong>: an O(n log n) hybrid invented for Python (and adopted by Java) that exploits already-sorted runs in real data. You implement insertion sort below once, for the muscle memory; after that, reaching past <code>sorted()</code> needs a written justification.</p>",

    "<h3>Recursion: functions that call themselves</h3>",
    "<p>Some structures are <em>defined</em> self-referentially — a folder contains files and <em>folders</em>. Recursive code mirrors recursive structure:</p>",
    "<pre class='code'><code>def total_size(folder):\n    size = sum(folder[\"files\"])                       <span class='cm'># my own files</span>\n    for sub in folder[\"subfolders\"].values():\n        size += total_size(sub)                        <span class='cm'># trust the function to handle each child</span>\n    return size</code></pre>",
    "<p>Two non-negotiables: a <strong>base case</strong> that returns without recursing (here: a folder with no subfolders — the loop simply doesn't fire), and <strong>progress</strong> — every call works on a smaller piece. Miss either and you get <code>RecursionError</code> (Python caps the call stack at ~1000 frames). The mental trick that unlocks recursion: <em>don't trace the calls — trust the contract.</em> Assume <code>total_size</code> works for any subfolder, and just use it.</p>",

    "<h3>The problem-solving method</h3>",
    "<p>When you don't know where to start, the pros don't stare — they run a protocol:</p>",
    "<ol><li><strong>Restate</strong> the problem in your own words. (Half of all bugs are solving the wrong problem.)</li>",
    "<li><strong>Work an example by hand</strong> — small input, expected output, on paper. Include an edge case: empty input, one element, ties.</li>",
    "<li><strong>Brute force first.</strong> State the dumbest correct approach out loud. It's your baseline and often good enough.</li>",
    "<li><strong>Spot the waste.</strong> What does brute force recompute? What structure (set? sorted order? counter?) removes it?</li>",
    "<li><strong>Code it</strong> — translating your hand-worked example, not improvising.</li>",
    "<li><strong>Test the edges</strong>: empty, single, duplicates, boundaries. Then, only if needed, optimize.</li></ol>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Write the brute force, keep it until the better version passes the same tests. “Make it work, make it right, make it fast” — in that order, stopping when fast-enough. Premature optimization trades readability you definitely lose for speed you may never need.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex14a", title: "Binary search, by hand", difficulty: "medium",
      context: "Your product-lookup service scans a sorted SKU list linearly and ops says it's the slowest endpoint. The list is already sorted — that's a standing invitation for binary search. (Also: this is a top-5 interview question.)",
      task: "<p>Implement <code>binary_search(sorted_list, target)</code> returning the <strong>index</strong> of <code>target</code>, or <code>-1</code> if absent. Loop version (no recursion needed). Then trace it on paper for target 23 before running — which mids get probed?</p>",
      starter: "def binary_search(sorted_list, target):\n    \"\"\"Index of target in sorted_list, or -1. O(log n).\"\"\"\n    low, high = 0, len(sorted_list) - 1\n    # while the window is non-empty:\n    #   probe the middle; return, or discard half\n    return -1\n",
      hints: [
        "Window: while low <= high — the = matters for 1-element windows.",
        "mid = (low + high) // 2, then three cases: found / go right (low = mid + 1) / go left (high = mid - 1).",
        "Empty list: the while never runs, -1 falls through. Free correctness — if your loop condition is right.",
      ],
      tests: [
        { desc: "finds targets at middle and edges", code: "_sku = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nassert binary_search(_sku, 23) == 5 and binary_search(_sku, 2) == 0 and binary_search(_sku, 91) == 9" },
        { desc: "absent values give -1", code: "_sku = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]\nassert binary_search(_sku, 4) == -1 and binary_search(_sku, 100) == -1" },
        { desc: "edge cases: empty and single", code: "assert binary_search([], 7) == -1\nassert binary_search([7], 7) == 0 and binary_search([7], 3) == -1" },
      ],
    },
    {
      id: "ex14b", title: "Insertion sort (once in your life)", difficulty: "medium",
      context: "Rite of passage: implement one real sorting algorithm so 'O(n squared)' stops being abstract. After today, you call sorted() like everyone else — but you'll KNOW what it saved you from.",
      task: "<p>Implement <code>insertion_sort(values)</code> returning a <strong>new</strong> sorted list, leaving the input untouched (clean-code rule: don't mutate your arguments). Classic technique: copy the list; for each position from 1 on, slide the value left while its left neighbor is bigger.</p>",
      starter: "def insertion_sort(values):\n    \"\"\"Return a NEW list, sorted ascending. Input must not change.\"\"\"\n    result = list(values)   # defensive copy — mutate only the copy\n    # for i in range(1, len(result)):\n    #     j = i\n    #     while j > 0 and result[j - 1] > result[j]:\n    #         swap result[j-1], result[j];  j -= 1\n    return result\n",
      hints: [
        "Python swap, no temp var: result[j - 1], result[j] = result[j], result[j - 1]",
        "The while walks the new value LEFT until its neighbor is no longer bigger.",
        "Why is this O(n^2)? Worst case (reverse-sorted), element i slides i steps: 1+2+...+n is about n^2/2.",
      ],
      tests: [
        { desc: "sorts an unsorted list", code: "assert insertion_sort([5, 2, 9, 1, 7]) == [1, 2, 5, 7, 9]" },
        { desc: "handles sorted, empty, single, duplicates", code: "assert insertion_sort([1, 2, 3]) == [1, 2, 3]\nassert insertion_sort([]) == []\nassert insertion_sort([42]) == [42]\nassert insertion_sort([3, 1, 3, 1]) == [1, 1, 3, 3]" },
        { desc: "does NOT mutate the input", code: "_orig = [5, 2, 9]\n_ = insertion_sort(_orig)\nassert _orig == [5, 2, 9], \"the input list changed — sort a copy instead\"" },
      ],
    },
    {
      id: "ex14c", title: "Recursive folder size", difficulty: "medium",
      context: "Your backup tool needs the total size of a directory tree. Directories contain files AND directories — the data is recursive, so the cleanest code is too. (The same shape handles org charts, comment threads, menus, JSON…)",
      task: "<p>Write <code>total_size(folder)</code> for the nested-dict format in the starter: sum of this folder's file sizes plus the total of every subfolder, however deep. Expected for the sample: <strong>2608</strong>.</p>",
      starter: "project = {\n    \"files\": [120, 340],\n    \"subfolders\": {\n        \"img\":  {\"files\": [2048], \"subfolders\": {}},\n        \"docs\": {\"files\": [88, 12], \"subfolders\": {}},\n    },\n}\n\ndef total_size(folder):\n    # own files: sum(folder[\"files\"])\n    # plus total_size(sub) for each subfolder\n    pass\n",
      hints: [
        "size = sum(folder[\"files\"]) — then add the recursive calls in a loop over folder[\"subfolders\"].values().",
        "Where's the base case? A folder with empty subfolders: the loop body never runs, recursion stops naturally.",
        "Trust the contract: total_size handles ANY folder — including each subfolder. Don't trace; trust.",
      ],
      tests: [
        { desc: "sums the whole tree", code: "assert total_size(project) == 2608, f\"got {total_size(project)}\"" },
        { desc: "base case: empty folder", code: "assert total_size({\"files\": [], \"subfolders\": {}}) == 0" },
        { desc: "deep nesting works", code: "_deep = {\"files\": [1], \"subfolders\": {\"a\": {\"files\": [2], \"subfolders\": {\"b\": {\"files\": [4], \"subfolders\": {}}}}}}\nassert total_size(_deep) == 7, f\"got {total_size(_deep)}\"" },
      ],
    },
    {
      id: "ex14d", title: "Balanced brackets validator", difficulty: "hard",
      context: "Your config-file linter must reject files with mismatched brackets before the parser chokes downstream. This is THE classic stack problem — once you see the insight, a whole family of problems (undo systems, expression parsing, HTML validation) opens up.",
      task: "<p>Write <code>is_balanced(text)</code>: True when every <code>( [ {</code> closes in the right order with its partner, ignoring all other characters. Insight: a closing bracket must match the <em>most recent</em> unclosed opener — “most recent” is what a stack (a plain list with <code>append</code>/<code>pop</code>) remembers for you. Empty string: balanced.</p>",
      starter: "def is_balanced(text):\n    \"\"\"True if (), [] and {} all nest correctly. Other chars ignored.\"\"\"\n    pairs = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}\n    stack = []\n    # for ch in text:\n    #   opener -> push;  closer -> pop must match (careful: pop from empty?)\n    # balanced = stack ended empty\n    pass\n",
      hints: [
        "Opener (ch in \"([{\"): stack.append(ch). Closer (ch in pairs): if not stack or stack.pop() != pairs[ch]: return False.",
        "A closer with an empty stack means ')' before '(' — unbalanced, return False immediately.",
        "After the loop: return not stack — leftovers like '(((' mean unclosed openers.",
      ],
      tests: [
        { desc: "balanced nesting passes", code: "assert is_balanced(\"([]{})\") is True and is_balanced(\"\") is True" },
        { desc: "wrong order and wrong partner fail", code: "assert is_balanced(\"(]\") is False and is_balanced(\"([)]\") is False" },
        { desc: "leftovers fail; other chars ignored", code: "assert is_balanced(\"(((\") is False\nassert is_balanced(\"py(list[0]) is {'ok': 1}\") is True" },
      ],
    },
  ],
  references: [
    { type: "book", label: "Grokking Algorithms (Bhargava) — the friendliest algorithms book ever drawn · CLRS for the deep end, someday" },
    { type: "doc", label: "TimeComplexity of Python operations (python.org wiki)", url: "https://wiki.python.org/moin/TimeComplexity" },
    { type: "w3", label: "Python DSA tutorial", url: "https://www.w3schools.com/dsa/" },
  ],
});

/* ---------------- MODULE 15 ---------------- */
COURSE.register({
  id: "m15", num: 15,
  title: "Clean Code, Style & Testing",
  tagline: "Code is read 10x more than written — PEP 8, naming, refactoring, and tests as a safety net.",
  minutes: 70,
  goals: [
    "Apply the PEP 8 essentials without a linter shouting at you",
    "Name things so comments become unnecessary",
    "Refactor nested logic into guard-clause clarity — safely, behind tests",
    "Write real test cases with <code>assert</code>, edge cases first-class",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>The economics of readable code</h3>",
    "<p>Code is written once and read dozens of times — by reviewers, by teammates, by you-in-six-months who remembers nothing. So readability isn't aesthetics; it's the dominant term in the cost of software. The Zen of Python (run <code>import this</code>) opens with the thesis: <em>Beautiful is better than ugly. Explicit is better than implicit. Simple is better than complex. Readability counts.</em></p>",

    "<h3>PEP 8 in one minute</h3>",
    "<table class='tbl'><tr><th>Thing</th><th>Convention</th></tr>",
    "<tr><td>variables, functions</td><td><code>snake_case</code> — <code>unit_price</code>, <code>parse_order()</code></td></tr>",
    "<tr><td>classes</td><td><code>CapWords</code> — <code>BankAccount</code></td></tr>",
    "<tr><td>constants</td><td><code>SCREAMING_SNAKE</code> — <code>MAX_RETRIES</code></td></tr>",
    "<tr><td>indentation</td><td>4 spaces, never tabs</td></tr>",
    "<tr><td>spacing</td><td><code>x = a + b</code>, not <code>x=a+b</code> · after commas: <code>f(a, b)</code></td></tr>",
    "<tr><td>comparisons</td><td><code>if x:</code> not <code>if x == True:</code> · <code>if x is None:</code> for None</td></tr></table>",
    "<p>In real projects, tools enforce this automatically (<code>black</code> formats, <code>ruff</code> lints) — but they can't rename <code>tmp2</code> for you. The human part is naming.</p>",

    "<h3>Naming: the real skill</h3>",
    "<pre class='code'><code><span class='cm'># What the bad version costs — try to spot the bug:</span>\ndef f(d, l):\n    return [x for x in l if x[1] &gt; d]\n\n<span class='cm'># Same logic, named. The bug is now VISIBLE (is it &gt; or &gt;=?):</span>\ndef filter_orders_above(min_total, orders):\n    return [order for order in orders if order[1] &gt; min_total]</code></pre>",
    "<p>Rules that pay rent: names say <strong>what</strong>, not how (<code>active_users</code>, not <code>filtered_list2</code>); booleans read as questions (<code>is_valid</code>, <code>has_stock</code>); functions are verb phrases (<code>send_invoice</code>); no noise words (<code>data</code>, <code>info</code>, <code>thing</code>, <code>manager</code>); length proportional to scope — <code>i</code> is fine for a 2-line loop, criminal as a module global.</p>",

    "<h3>Code smells and their refactors</h3>",
    "<ul><li><strong>Magic numbers</strong> — <code>if age &gt;= 13</code> means what? &rarr; <code>MIN_SIGNUP_AGE = 13</code>.</li>",
    "<li><strong>Deep nesting</strong> &rarr; guard clauses (you know this one).</li>",
    "<li><strong>Duplication</strong> &rarr; extract a function. But: <em>rule of three</em> — abstract on the third occurrence, not the second; a wrong abstraction costs more than duplication.</li>",
    "<li><strong>Long function</strong> &rarr; split at the comment lines — each <code># now do X</code> is a function name begging to exist.</li>",
    "<li><strong>Boolean flag arguments</strong> — <code>render(data, True, False)</code> &rarr; keyword args or two functions.</li>",
    "<li><strong>Dead code</strong> — commented-out blocks “just in case” &rarr; delete; version control remembers.</li></ul>",

    "<h3>Tests: the safety net that makes refactoring possible</h3>",
    "<p>You've been <em>consuming</em> tests all course (every Check click). Writing them is the other half. The skeleton of every test is <strong>Arrange–Act–Assert</strong>:</p>",
    "<pre class='code'><code>def test_split_bill_with_tip():\n    result = split_bill(100, 2, tip_percent=20)   <span class='cm'># arrange + act</span>\n    assert result == 60.0                          <span class='cm'># assert: loud crash if wrong</span>\n\ndef test_split_bill_rejects_zero_people():\n    try:\n        split_bill(100, 0)\n        assert False, \"expected an error\"\n    except ZeroDivisionError:\n        pass</code></pre>",
    "<p>What to test, in priority order: the happy path; the <strong>edges</strong> (empty, zero, one, negative, huge, ties); the error paths (does it raise what it promises?). Real projects run thousands of these via <code>pytest</code> on every commit — that's what lets teams refactor on Friday afternoon without fear. The skill transfers exactly from what you'll do below.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A bug report arrives: <code>format_currency(0.5)</code> shows “$0.5”. You're about to fix it. What do you write FIRST, before touching the function? <details><summary>Reveal</summary>A failing test: <code>assert format_currency(0.5) == \"$0.50\"</code>. Run it, watch it fail (proving the test catches the bug), then fix, then watch it pass. Now that bug can never silently return — every future change re-runs the proof. Fix-without-test means the same bug can come back next quarter; test-first means it's dead forever.</details></div>",

    "<div class='callout clean'><span class='co-title'>The checklist</span>Before you call any piece of code done: names say what things are · no magic numbers · happy path flat, guards on top · functions do one thing · docstring on anything public · edge cases tested · no dead code. Seven items, thirty seconds, habit for life.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex15a", title: "Rename until it reads", difficulty: "easy",
      context: "This function ships real pricing logic and nobody dares touch it because nobody can read it. The behavior is correct — your job is purely to make it legible. (This is a real activity: it's called a 'rename refactor'.)",
      task: "<p>Reimplement <code>f(a, b, c)</code> as <code>total_price(price, tax_rate, discount)</code> — same math: price plus tax minus a flat discount. Give it a docstring and type hints. Keep a working <code>f</code>? No — replace it; the tests call only the new name.</p>",
      starter: "# BEFORE (works, unreadable — delete once you've decoded it):\n# def f(a, b, c):\n#     return a + a * b - c\n\n# AFTER:\n# def total_price(price: float, tax_rate: float, discount: float) -> float:\n#     \"\"\"...\"\"\"\n#     ...\n",
      hints: [
        "Decode first: a + a*b - c = price + price * tax_rate - discount.",
        "The docstring should say the UNITS: tax_rate as a fraction (0.13 = 13%), discount as an absolute amount.",
      ],
      tests: [
        { desc: "math preserved exactly", code: "assert abs(total_price(100, 0.13, 5) - 108.0) < 1e-9, f\"got {total_price(100, 0.13, 5)}\"" },
        { desc: "documented", code: "assert total_price.__doc__ and total_price.__doc__.strip(), \"add a docstring\"" },
        { desc: "type-hinted", code: "assert len(total_price.__annotations__) >= 2, \"annotate the parameters and/or return\"" },
      ],
    },
    {
      id: "ex15b", title: "Untangle the arrow code", difficulty: "medium",
      context: "The signup validator below was written one bugfix at a time and now leans 5 levels deep. New requirement coming next sprint — but first, someone (you) flattens it, with tests proving nothing broke.",
      task: "<p>Rewrite as <code>validate_signup(username, email, age)</code> returning a <strong>list of error strings</strong> — empty list means valid. Exact messages: <code>\"username too short\"</code> (under 3 chars), <code>\"invalid email\"</code> (no <code>\"@\"</code>), <code>\"must be 13 or older\"</code>. Flat structure: three independent checks appending to an errors list. All applicable errors must be reported at once (the nested original could only find one per attempt).</p>",
      starter: "# BEFORE — the arrow. Read it, wince, rewrite below:\n# def validate_signup(username, email, age):\n#     if len(username) >= 3:\n#         if \"@\" in email:\n#             if age >= 13:\n#                 return []\n#             else:\n#                 return [\"must be 13 or older\"]\n#         else:\n#             return [\"invalid email\"]\n#     else:\n#         return [\"username too short\"]\n\nMIN_USERNAME_LEN = 3\nMIN_AGE = 13\n\ndef validate_signup(username, email, age):\n    errors = []\n    # three flat checks, then: return errors\n    pass\n",
      hints: [
        "Each check stands alone: if len(username) < MIN_USERNAME_LEN: errors.append(\"username too short\")",
        "No else needed anywhere — that's the point.",
        "Note the inversion: the nested version checked validity (>= 3); the flat one checks for PROBLEMS (< 3).",
      ],
      tests: [
        { desc: "valid signup returns []", code: "assert validate_signup(\"ana\", \"ana@shop.com\", 22) == []" },
        { desc: "each error caught individually", code: "assert validate_signup(\"al\", \"a@b.com\", 20) == [\"username too short\"]\nassert validate_signup(\"ana\", \"nope\", 20) == [\"invalid email\"]\nassert validate_signup(\"ana\", \"a@b.com\", 11) == [\"must be 13 or older\"]" },
        { desc: "multiple problems reported together", code: "_errs = validate_signup(\"x\", \"nope\", 9)\nassert len(_errs) == 3, f\"got {_errs} — the flat version finds ALL problems in one pass\"" },
      ],
    },
    {
      id: "ex15c", title: "Test-first bug hunt", difficulty: "medium",
      context: "Support says receipts show '$1234.0' instead of '$1,234.00'. The offending function is below. House rule after last month's regression: no fix ships without a test that fails first.",
      task: "<p>1) Write at least <strong>three</strong> <code>assert</code> tests for <code>format_currency</code> covering: cents always two digits, thousands separators, a custom symbol. 2) Run — watch your asserts catch the bug. 3) Fix the function (one f-string does it: format spec <code>,.2f</code>). 4) Run again: silence = green.</p>",
      starter: "def format_currency(amount, symbol=\"$\"):\n    \"\"\"Format a money amount like $1,234.50\"\"\"\n    return symbol + str(round(amount, 2))   # BUG lives here\n\n# --- your tests (write BEFORE fixing!) ---\n# assert format_currency(1234.5) == \"$1,234.50\"\n# assert format_currency(...) == ...\n# assert format_currency(..., symbol=...) == ...\n",
      hints: [
        "round(0.5, 2) is 0.5 and str() shows '0.5' — that's the bug: no padding, no commas.",
        "The fix: f\"{amount:,.2f}\" — comma for thousands, .2f for cents — prefixed by symbol.",
        "Keep your asserts in the final code — they ARE the regression suite.",
      ],
      tests: [
        { desc: "cents are always two digits", code: "assert format_currency(0.5) == \"$0.50\", f\"got {format_currency(0.5)!r}\"" },
        { desc: "thousands separated", code: "assert format_currency(1234.5) == \"$1,234.50\" and format_currency(1000000) == \"$1,000,000.00\"" },
        { desc: "custom symbol honored", code: "assert format_currency(9.9, symbol=\"EUR \") == \"EUR 9.90\", f\"got {format_currency(9.9, symbol='EUR ')!r}\"" },
        { desc: "you wrote at least 3 asserts of your own", code: "assert __source__.count(\"assert \") >= 3, f\"found {__source__.count('assert ')} asserts in your code — the rule is: failing test first, then fix\"" },
      ],
    },
  ],
  references: [
    { type: "doc", label: "PEP 8 — the style guide · PEP 20 — the Zen of Python", url: "https://peps.python.org/pep-0008/" },
    { type: "book", label: "Clean Code (Martin) — ch. 2 (names), 3 (functions) · The Pragmatic Programmer · Refactoring (Fowler)" },
    { type: "w3", label: "Python PEP8 style", url: "https://www.w3schools.com/python/python_pep8.asp" },
  ],
});
