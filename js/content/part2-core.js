/* ============================================================
   PART II — CORE SKILLS (Modules 6–9)
   ============================================================ */

/* ---------------- MODULE 6 ---------------- */
COURSE.register({
  id: "m06", num: 6,
  title: "Data Structures: Lists, Tuples, Sets & Dicts",
  tagline: "Choosing the right container is half of every program — plus the aliasing trap and comprehensions.",
  minutes: 75,
  goals: [
    "Pick the right container for the job and justify the choice",
    "Use the core operations of lists, tuples, sets and dictionaries fluently",
    "Explain mutability and dodge the aliasing trap (<code>b = a</code> does NOT copy)",
    "Transform data with list/dict/set comprehensions",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>The four containers, and when each wins</h3>",
    "<table class='tbl'><tr><th>Container</th><th>Syntax</th><th>Ordered?</th><th>Mutable?</th><th>Superpower</th></tr>",
    "<tr><td><strong>list</strong></td><td><code>[1, 2, 3]</code></td><td>yes</td><td>yes</td><td>sequence you can grow &amp; reorder</td></tr>",
    "<tr><td><strong>tuple</strong></td><td><code>(lat, lon)</code></td><td>yes</td><td><strong>no</strong></td><td>fixed record; usable as dict key</td></tr>",
    "<tr><td><strong>set</strong></td><td><code>{1, 2, 3}</code></td><td>no</td><td>yes</td><td>uniqueness + instant membership tests</td></tr>",
    "<tr><td><strong>dict</strong></td><td><code>{\"key\": val}</code></td><td>insertion order</td><td>yes</td><td>instant lookup by meaningful key</td></tr></table>",
    "<p>Decision habit: <em>Do items have names?</em> &rarr; dict. <em>Do I only care about which unique things exist?</em> &rarr; set. <em>Is it a fixed-shape record (point, RGB, row)?</em> &rarr; tuple. <em>Otherwise, an ordered bunch of things</em> &rarr; list.</p>",

    "<h3>Lists: the workhorse</h3>",
    "<pre class='code'><code>queue = [\"ana\", \"leo\"]\nqueue.append(\"rio\")          <span class='cm'># add at end (fast)</span>\nfirst = queue[0]              <span class='cm'># index from 0;  queue[-1] is the last</span>\nqueue[1] = \"luna\"            <span class='cm'># replace in place</span>\nserved = queue.pop(0)         <span class='cm'># remove+return by index (front removal is slow — O(n))</span>\nqueue.remove(\"luna\")         <span class='cm'># remove by value (first match)</span>\npart = queue[0:2]             <span class='cm'># slice: NEW list, end excluded</span>\nqueue.sort()                  <span class='cm'># in place;  sorted(queue) returns a new one instead</span></code></pre>",

    "<h3>Mutability and the aliasing trap</h3>",
    "<p>Remember Module 2: variables are name tags. Now the objects themselves can change, and the model pays off:</p>",
    "<pre class='code'><code>a = [1, 2, 3]\nb = a                 <span class='cm'># SECOND TAG, SAME LIST — not a copy!</span>\nb.append(4)\nprint(a)              <span class='cm'># [1, 2, 3, 4]  — \"a changed too\" (no: there is only one list)</span>\nc = a.copy()          <span class='cm'># real (shallow) copy — also: list(a) or a[:]</span></code></pre>",
    "<div class='callout warn'><span class='co-title'>The #1 intermediate bug</span>Passing a list to three places and mutating it in one silently changes it everywhere — “spooky action at a distance.” When you need independence, copy explicitly (<code>.copy()</code>; nested structures need <code>copy.deepcopy</code>). Tuples sidestep the whole issue by refusing to change — that's <em>why</em> immutability is a feature, not a limitation.</div>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>Why must dict keys be immutable (strings, numbers, tuples — never lists)? <details><summary>Reveal</summary>Dicts find keys by <em>hash</em> — a number computed from the value that says which “bucket” it lives in. If a key could mutate after filing, its hash would change and the dict would look in the wrong bucket: the entry still exists but is unfindable. Immutability makes the hash a promise.</details></div>",

    "<h3>Dicts: lookup by meaning</h3>",
    "<pre class='code'><code>stock = {\"espresso\": 12, \"latte\": 4}\nstock[\"mocha\"] = 7                  <span class='cm'># add or overwrite</span>\nstock[\"latte\"] += 1                 <span class='cm'># update in place</span>\nstock.get(\"chai\", 0)                <span class='cm'># safe lookup with default (no KeyError)</span>\ndel stock[\"espresso\"]               <span class='cm'># remove a key</span>\nfor name, qty in stock.items():     <span class='cm'># .keys() / .values() / .items()</span>\n    print(name, qty)\n\"latte\" in stock                    <span class='cm'># membership checks KEYS</span></code></pre>",

    "<h3>Sets: uniqueness as a data type</h3>",
    "<pre class='code'><code>monday = {\"ana@x.com\", \"leo@x.com\", \"rio@x.com\"}\ntuesday = {\"leo@x.com\", \"zoe@x.com\"}\nmonday &amp; tuesday        <span class='cm'># intersection: came both days</span>\nmonday | tuesday        <span class='cm'># union: came at all</span>\ntuesday - monday        <span class='cm'># difference: new on tuesday</span>\nset([1, 2, 2, 3, 2])    <span class='cm'># {1, 2, 3} — instant dedupe of a list</span></code></pre>",
    "<p>Membership speed is the hidden superpower: <code>x in big_list</code> scans every element (O(n)); <code>x in big_set</code> hashes straight to the bucket (O(1)). With a million elements, that is literally a million times less work — your first algorithmic optimization, available by just choosing a different bracket. More in Module 14.</p>",

    "<h3>Comprehensions: transformation in one readable line</h3>",
    "<pre class='code'><code>prices = [4.50, 12.00, 5.00]\nwith_tax = [p * 1.10 for p in prices]                <span class='cm'># map every element</span>\nbig = [p for p in prices if p &gt; 5]                   <span class='cm'># filter</span>\nnames = {e.lower() for e in emails}                   <span class='cm'># set comprehension (dedupes!)</span>\navg = {name: sum(s) / len(s) for name, s in grades.items()}   <span class='cm'># dict comprehension</span></code></pre>",
    "<p>Grammar: <code>[expression for item in iterable if condition]</code>. It's the accumulator pattern (init/loop/append) compressed into the shape of the <em>result</em> rather than the <em>process</em>.</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>A comprehension should read aloud as one sentence. Nested twists like <code>[x for y in z for x in y if x]</code> belong back in honest for-loops. Readable &gt; clever, every time someone else (or future-you) reads it.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex06a", title: "Inventory day shift", difficulty: "easy",
      context: "You run the stockroom system for a cafe. This morning: 3 espressos sold, a new muffin line arrives, scones are discontinued, and the manager wants the low-stock report (below 5 units).",
      task: "<p>Apply the four events to <code>inventory</code> <em>by mutating it</em> (no rebuilding from scratch): sell 3 espresso; add <code>\"muffin\"</code> with 10 units; remove <code>\"scone\"</code> entirely. Then compute <code>total_units</code> (sum of all quantities) and <code>low_stock</code> — a <strong>sorted list</strong> of product names with fewer than 5 units, via a comprehension.</p>",
      starter: "inventory = {\"espresso\": 12, \"latte\": 4, \"mocha\": 7, \"scone\": 2}\n\n# 1) sell 3 espressos (subtract from its count)\n# 2) add \"muffin\": 10\n# 3) remove \"scone\"   (hint: del)\n\n# total_units = ...           # sum of the .values()\n# low_stock = sorted(...)     # names with qty < 5\n",
      hints: [
        "inventory[\"espresso\"] -= 3 mutates in place.",
        "del inventory[\"scone\"] removes the pair.",
        "low_stock = sorted([name for name, qty in inventory.items() if qty < 5])",
      ],
      tests: [
        { desc: "all four events applied", code: "assert inventory == {\"espresso\": 9, \"latte\": 4, \"mocha\": 7, \"muffin\": 10}, f\"inventory is {inventory}\"" },
        { desc: "total_units is 30", code: "assert total_units == 30, f\"total_units is {total_units}\"" },
        { desc: "low_stock lists only latte", code: "assert low_stock == [\"latte\"], f\"low_stock is {low_stock}\"" },
      ],
    },
    {
      id: "ex06b", title: "Visitor overlap analysis", difficulty: "easy",
      context: "Marketing wants to know how sticky the new landing page is: who visited on both days, and who is brand new on Tuesday? The raw logs have duplicates and inconsistent capitalization — classic.",
      task: "<p>Build <code>unique_monday</code> and <code>unique_tuesday</code> as <strong>sets of lowercased emails</strong> (set comprehensions are perfect). Then compute <code>both_days</code> (visited both) and <code>only_tuesday</code> (Tuesday newcomers) using set operators — no loops.</p>",
      starter: "monday = [\"Ana@shop.com\", \"ana@shop.com\", \"leo@shop.com\", \"rio@shop.com\"]\ntuesday = [\"leo@shop.com\", \"zoe@shop.com\", \"RIO@shop.com\"]\n\n# unique_monday = { ... for ... }\n# unique_tuesday = ...\n# both_days = ...\n# only_tuesday = ...\n",
      hints: [
        "unique_monday = {e.lower() for e in monday} — the set silently swallows the duplicate.",
        "Intersection: both_days = unique_monday & unique_tuesday",
        "Difference is directional: unique_tuesday - unique_monday (Tuesday minus the old-timers).",
      ],
      tests: [
        { desc: "monday dedupes to 3 visitors", code: "assert unique_monday == {\"ana@shop.com\", \"leo@shop.com\", \"rio@shop.com\"}, f\"got {unique_monday}\"" },
        { desc: "both_days has leo and rio", code: "assert both_days == {\"leo@shop.com\", \"rio@shop.com\"}, f\"got {both_days}\"" },
        { desc: "only zoe is new on tuesday", code: "assert only_tuesday == {\"zoe@shop.com\"}, f\"got {only_tuesday}\"" },
      ],
    },
    {
      id: "ex06c", title: "Gradebook analytics", difficulty: "medium",
      context: "A teacher's spreadsheet export landed in your lap as a dict of score lists. She needs per-student averages, the honor roll (average 90+), and the class-wide average across every individual score.",
      task: "<p>Compute:</p><ul><li><code>averages</code> — dict mapping each name to their average, via a <strong>dict comprehension</strong></li><li><code>honor_roll</code> — sorted list of names with average &ge; 90</li><li><code>class_avg</code> — the average of <em>all 9 individual scores pooled together</em> (not the average of averages!)</li></ul>",
      starter: "grades = {\n    \"ana\": [88, 92, 79],\n    \"leo\": [95, 100, 98],\n    \"rio\": [60, 72, 68],\n}\n\n# averages = { ... }\n# honor_roll = sorted(...)\n# class_avg = ...   # pool ALL scores; sum of sums / count of all\n",
      hints: [
        "averages = {name: sum(scores) / len(scores) for name, scores in grades.items()}",
        "honor_roll filters the averages dict: [n for n, avg in averages.items() if avg >= 90]",
        "Pool scores: all_scores = [s for scores in grades.values() for s in scores] — or sum the sums and divide by the total count.",
      ],
      tests: [
        { desc: "averages computed per student", code: "assert abs(averages[\"ana\"] - 86.33333333) < 1e-4 and abs(averages[\"leo\"] - 97.66666666) < 1e-4, f\"got {averages}\"" },
        { desc: "honor roll is exactly leo", code: "assert honor_roll == [\"leo\"], f\"got {honor_roll}\"" },
        { desc: "class average pools all 9 scores", code: "assert abs(class_avg - 83.55555555) < 1e-4, f\"got {class_avg} — average of averages is a different (wrong) number here\"" },
      ],
    },
    {
      id: "ex06d", title: "Review word counter", difficulty: "medium",
      context: "Product wants a quick read on customer reviews: which words come up most? This is the counting pattern — the gateway to all text analytics (and the literal job interview question 'count word frequencies').",
      task: "<p>From <code>review</code>: lowercase it, strip the punctuation characters <code>.,!?</code> (replace with nothing), split into words, and build <code>counts</code> — a dict mapping each word to how many times it appears. Then set <code>most_common</code> to the word with the highest count. Use <code>.get(word, 0)</code> for the counting and <code>max(counts, key=counts.get)</code> for the winner.</p>",
      starter: "review = \"Great coffee, great vibe. The coffee is strong and the staff is great!\"\n\ncounts = {}\n# 1) normalize: lowercase, remove . , ! ?\n# 2) loop over .split() and count with counts.get(word, 0) + 1\n# most_common = ...\n",
      hints: [
        "for ch in \".,!?\": review = review.replace(ch, \"\") — small loop, four replacements.",
        "counts[word] = counts.get(word, 0) + 1 — get's default solves 'first time seeing this word'.",
        "max(counts, key=counts.get) returns the KEY whose value is largest.",
      ],
      tests: [
        { desc: "'great' counted 3 times", code: "assert counts.get(\"great\") == 3, f\"counts['great'] is {counts.get('great')} — lowercased? punctuation stripped?\"" },
        { desc: "'coffee' counted twice", code: "assert counts.get(\"coffee\") == 2, f\"got {counts.get('coffee')}\"" },
        { desc: "most_common is 'great'", code: "assert most_common == \"great\", f\"got {most_common!r}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Lists · Tuples · Sets · Dictionaries", url: "https://www.w3schools.com/python/python_lists.asp" },
    { type: "doc", label: "Data structures (official tutorial)", url: "https://docs.python.org/3/tutorial/datastructures.html" },
    { type: "book", label: "Python Crash Course — ch. 3, 4, 6 · Fluent Python — ch. 2–3 (when you're ready to go deep)" },
  ],
});

/* ---------------- MODULE 7 ---------------- */
COURSE.register({
  id: "m07", num: 7,
  title: "Strings & Text Processing",
  tagline: "Slicing, the method toolbox, and f-string mastery — text is 80% of real-world data.",
  minutes: 55,
  goals: [
    "Slice strings precisely with <code>[start:stop:step]</code>",
    "Clean and transform text with the core method toolbox",
    "Split text apart and join it back — the parse/build cycle",
    "Explain immutability and its consequences",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Strings are immutable sequences</h3>",
    "<p>A string is a sequence of characters, so sequence tools work: <code>len(s)</code>, <code>s[0]</code>, <code>s[-1]</code>, <code>for ch in s</code>, <code>\"@\" in s</code>. But strings <strong>cannot be changed in place</strong> — <code>s[0] = \"X\"</code> is a TypeError. Every “modification” builds a <em>new</em> string:</p>",
    "<pre class='code'><code>name = \"ada\"\nshout = name.upper()     <span class='cm'># new string \"ADA\"...</span>\nprint(name)              <span class='cm'># \"ada\" — original untouched. Methods RETURN, they don't modify.</span></code></pre>",
    "<div class='callout warn'><span class='co-title'>Common pitfall</span><code>text.strip()</code> on its own line does nothing useful — the cleaned string is created and instantly discarded. You must catch it: <code>text = text.strip()</code>. This single misunderstanding causes a remarkable share of beginner bugs.</div>",

    "<h3>Slicing: surgical extraction</h3>",
    "<pre class='code'><code>s = \"ORD-77310-MX\"\ns[0:3]      <span class='cm'># \"ORD\"      start included, stop excluded</span>\ns[4:9]      <span class='cm'># \"77310\"</span>\ns[-2:]      <span class='cm'># \"MX\"       omitted stop = to the end</span>\ns[::-1]     <span class='cm'># reversed — step -1 walks backwards</span></code></pre>",
    "<p>Why stop-excluded? Same convention as <code>range</code>: <code>s[:n]</code> is exactly n characters, and <code>s[:i] + s[i:]</code> reassembles perfectly — the seams always match.</p>",

    "<h3>The method toolbox</h3>",
    "<table class='tbl'><tr><th>Job</th><th>Methods</th></tr>",
    "<tr><td>Normalize case</td><td><code>.lower()</code> <code>.upper()</code> <code>.title()</code></td></tr>",
    "<tr><td>Trim whitespace</td><td><code>.strip()</code> <code>.lstrip()</code> <code>.rstrip()</code></td></tr>",
    "<tr><td>Find &amp; replace</td><td><code>.replace(old, new)</code> <code>.find(sub)</code> (-1 if absent), <code>in</code></td></tr>",
    "<tr><td>Inspect</td><td><code>.startswith(x)</code> <code>.endswith(x)</code> <code>.isdigit()</code> <code>.isalpha()</code></td></tr>",
    "<tr><td>Split &amp; join</td><td><code>.split(sep)</code> <code>.splitlines()</code> <code>\", \".join(items)</code> <code>.partition(sep)</code></td></tr></table>",
    "<p>The <strong>parse/build cycle</strong> is daily bread: split incoming text into parts &rarr; work on the parts &rarr; join back. Note the join direction — it's a method of the <em>separator</em>: <code>\"-\".join([\"a\", \"b\", \"c\"])</code> &rarr; <code>\"a-b-c\"</code>. Odd at first, but it means join works on any iterable of strings.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span><code>\"a,b\".split(\",\")</code> gives <code>['a', 'b']</code>. What does <code>\"  a   b  \".split()</code> give — and how does it differ from <code>.split(\" \")</code>? <details><summary>Reveal</summary>No-argument <code>split()</code> splits on <em>runs</em> of any whitespace and ignores edges: <code>['a', 'b']</code>. <code>.split(\" \")</code> is literal: every single space is a cut point, so you get empty strings in the result: <code>['', '', 'a', '', '', 'b', '', '']</code>. For messy human input, no-argument split is almost always what you want.</details></div>",

    "<h3>f-strings, the full power</h3>",
    "<pre class='code'><code>product, qty, price = \"Beans\", 2, 13.95\nf\"{product} x{qty} = {qty * price:.2f}\"   <span class='cm'># expressions allowed: 'Beans x2 = 27.90'</span>\nf\"{product:&gt;10}|\"                          <span class='cm'># '     Beans|' right-aligned to width 10</span>\nf\"{product:&lt;10}|\"                          <span class='cm'># 'Beans     |' left-aligned — table layouts!</span>\nf\"{0.0725:.1%}\"                            <span class='cm'># '7.2%'</span>\nf\"{name=}\"                                 <span class='cm'># \"name='ada'\" — debug shorthand</span></code></pre>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Build text with f-strings, not <code>+</code> chains. <code>\"x\" + str(n) + \"!\"</code> has three seams to get wrong; <code>f\"x{n}!\"</code> has none. And join a list of pieces instead of <code>+=</code> in a loop — each <code>+=</code> copies the whole string (it's immutable!), turning a linear job quadratic.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex07a", title: "Username factory", difficulty: "easy",
      context: "IT provisions accounts from HR's spreadsheet, which arrives with stray spaces and random capitalization. Policy: first letter of first name + full last name, all lowercase.",
      task: "<p>From <code>full_name</code>, derive <code>username</code> (policy above — for <code>\" Grace Brewster Hopper \"</code> that's <code>\"ghopper\"</code>: first letter + <em>last</em> name, middle names ignored) and <code>email</code> as <code>username@example.com</code>. Must survive the messy spacing.</p>",
      starter: "full_name = \"  Grace Brewster Hopper \"\n\n# parts = ...        # clean first, then split\n# username = ...     # first letter of parts[0] + the LAST element\n# email = ...\n",
      hints: [
        "Chain: full_name.strip().split() — strip the edges, then split on whitespace.",
        "Last element by negative index: parts[-1] — works for 2-part and 3-part names alike.",
        "username = (parts[0][0] + parts[-1]).lower()",
      ],
      tests: [
        { desc: "username follows policy", code: "assert username == \"ghopper\", f\"got {username!r}\"" },
        { desc: "email is assembled", code: "assert email == \"ghopper@example.com\", f\"got {email!r}\"" },
        { desc: "no stray spaces survived", code: "assert \" \" not in username and \" \" not in email" },
      ],
    },
    {
      id: "ex07b", title: "Order line parser", difficulty: "medium",
      context: "The legacy ordering system exports semicolon-separated lines — you'll meet this format (or its cousin CSV) at every company on earth. Parse one line into typed fields and a human summary.",
      task: "<p>Split <code>raw</code> on <code>\";\"</code> into four variables: <code>order_id</code> (str), <code>product</code> (str), <code>qty</code> (int!), <code>unit_price</code> (float!). Compute <code>line_total</code> rounded to 2 decimals, and build <code>summary</code> exactly like: <code>Espresso Beans 1kg x2 = 27.90</code> (use <code>:.2f</code>).</p>",
      starter: "raw = \"ORD-7731;Espresso Beans 1kg;2;13.95\"\n\n# parts = ...\n# order_id, product = ...\n# qty = ...          # int!\n# unit_price = ...   # float!\n# line_total = ...\n# summary = f\"...\"\n",
      hints: [
        "parts = raw.split(\";\") gives a 4-element list. Unpack in one line: a, b, c, d = parts",
        "The numbers arrive as text — convert: qty = int(parts[2]), unit_price = float(parts[3]).",
        "summary = f\"{product} x{qty} = {line_total:.2f}\"",
      ],
      tests: [
        { desc: "fields parsed with correct types", code: "assert order_id == \"ORD-7731\" and product == \"Espresso Beans 1kg\"\nassert qty == 2 and isinstance(qty, int)\nassert abs(unit_price - 13.95) < 1e-9 and isinstance(unit_price, float)" },
        { desc: "line_total is 27.90", code: "assert abs(line_total - 27.9) < 1e-9, f\"got {line_total}\"" },
        { desc: "summary formatted exactly", code: "assert summary == \"Espresso Beans 1kg x2 = 27.90\", f\"got {summary!r}\"" },
      ],
    },
    {
      id: "ex07c", title: "Privacy redactor", difficulty: "medium",
      context: "Legal flagged your team for pasting support messages with customer emails into the public wiki. Before anything gets shared, emails must be masked: keep the first letter, hide the rest of the local part.",
      task: "<p>Build <code>redacted</code> from <code>message</code>: every word containing <code>\"@\"</code> becomes first letter + <code>\"***@\"</code> + domain (so <code>ana.diaz@mail.com</code> &rarr; <code>a***@mail.com</code>). Other words pass through untouched. Strategy: split into words, transform, join back with spaces.</p>",
      starter: "message = \"Contact ana.diaz@mail.com or leo@shop.io for details\"\n\nwords = message.split()\nmasked_words = []\n# for w in words:\n#     if \"@\" in w: ...partition and mask...\n#     else: ...keep as is...\n# redacted = \" \".join(masked_words)\n",
      hints: [
        "local, _, domain = w.partition(\"@\") — partition splits into exactly 3 parts (before, sep, after).",
        "masked = local[0] + \"***@\" + domain",
        "Don't forget to append the untouched words too, or the sentence collapses.",
      ],
      tests: [
        { desc: "no full address survives", code: "assert \"ana.diaz@\" not in redacted and \"leo@\" not in redacted, f\"got {redacted!r}\"" },
        { desc: "both emails masked, domains kept", code: "assert \"a***@mail.com\" in redacted and \"l***@shop.io\" in redacted, f\"got {redacted!r}\"" },
        { desc: "the rest of the sentence is intact", code: "assert redacted.startswith(\"Contact \") and redacted.endswith(\" for details\") and \" or \" in redacted" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Strings · String Methods · String Formatting", url: "https://www.w3schools.com/python/python_strings.asp" },
    { type: "doc", label: "String methods (official, the full list)", url: "https://docs.python.org/3/library/stdtypes.html#string-methods" },
    { type: "book", label: "Automate the Boring Stuff — ch. 6 · Python Crash Course — ch. 2 (strings section)" },
  ],
});

/* ---------------- MODULE 8 ---------------- */
COURSE.register({
  id: "m08", num: 8,
  title: "Functions: Designing Reusable Logic",
  tagline: "Decomposition, parameters, scope, docstrings — the moment you start designing software instead of typing scripts.",
  minutes: 75,
  goals: [
    "Define functions with positional, keyword and default parameters",
    "Explain return vs print and never confuse them again",
    "Predict scope behavior with the LEGB rule",
    "Write docstrings and type hints; prefer pure functions where possible",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Why functions change everything</h3>",
    "<p>You felt the pain on purpose: the leap-year formula three times, shipping logic twice. A function turns repeated logic into a <strong>named, reusable, testable unit</strong>:</p>",
    "<pre class='code'><code>def is_leap(year):\n    \"\"\"True for Gregorian leap years.\"\"\"\n    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0\n\nis_leap(2024)        <span class='cm'># True — write once, call forever</span></code></pre>",
    "<p>Three wins at once: <em>reuse</em> (no copy-paste), <em>naming</em> (the call site reads like prose), and <em>testability</em> (you can verify it in isolation — exactly what this course's Check button does). Decomposing a problem into well-named functions IS program design.</p>",

    "<h3>return is the value; print is a side effect</h3>",
    "<pre class='code'><code>def add_print(a, b):\n    print(a + b)          <span class='cm'># shows 7, returns None</span>\n\ndef add_return(a, b):\n    return a + b          <span class='cm'># hands 7 back to the caller</span>\n\nx = add_print(3, 4)       <span class='cm'># x is None! the 7 went to the screen, not to x</span>\ny = add_return(3, 4) * 10 <span class='cm'># 70 — returned values compose</span></code></pre>",
    "<p>A function without an explicit <code>return</code> returns <code>None</code>. Rule of design: <strong>compute and return; let the caller decide about printing.</strong> Returned values can be stored, compared, tested, passed on. Printed text is gone. (Notice all exercises from here on test <em>returned</em> values.)</p>",

    "<h3>Parameters: the function's contract</h3>",
    "<pre class='code'><code>def split_bill(total, people, tip_percent=10):    <span class='cm'># default value</span>\n    ...\n\nsplit_bill(100, 4)                     <span class='cm'># positional; tip defaults to 10</span>\nsplit_bill(100, 4, tip_percent=20)     <span class='cm'># keyword arg — self-documenting at the call site</span>\nsplit_bill(people=4, total=100)        <span class='cm'># keywords may reorder</span></code></pre>",
    "<p>Defaults make common cases easy; keyword arguments make call sites readable. Two flexible collectors handle “any number of arguments”: <code>def f(*args)</code> packs extra positionals into a tuple; <code>def f(**kwargs)</code> packs extra keyword args into a dict. You've used them all along — <code>print(\"a\", \"b\", \"c\")</code> is a <code>*args</code> function.</p>",
    "<div class='callout warn'><span class='co-title'>The mutable default trap</span>Never write <code>def add_item(item, basket=[])</code>. Defaults are evaluated <strong>once at definition time</strong>, so every call shares the same list — items from different calls pile together. Idiom: default to <code>None</code>, create inside: <code>if basket is None: basket = []</code>. This is a famous interview question because it catches real engineers.</div>",

    "<h3>Scope: who sees what (LEGB)</h3>",
    "<p>Names are looked up in order: <strong>L</strong>ocal (inside the function) &rarr; <strong>E</strong>nclosing (outer function, if nested) &rarr; <strong>G</strong>lobal (module top level) &rarr; <strong>B</strong>uilt-ins (<code>len</code>, <code>print</code>…). First hit wins.</p>",
    "<pre class='code'><code>greeting = \"hola\"            <span class='cm'># global</span>\ndef shout():\n    greeting = \"HOLA\"        <span class='cm'># NEW local name that shadows the global</span>\n    return greeting\nshout()                       <span class='cm'># \"HOLA\"</span>\nprint(greeting)               <span class='cm'># \"hola\" — global untouched</span></code></pre>",
    "<p>Assignment inside a function creates a <em>local</em>; reading falls through to outer scopes. (A <code>global</code> keyword exists to force writing to the module level — treat it as a design smell: functions that communicate through hidden globals are untestable spaghetti. Pass parameters in, return results out.)</p>",

    "<h3>Pure functions, docstrings, type hints</h3>",
    "<p>A <strong>pure function</strong> depends only on its inputs and changes nothing outside itself — same inputs, same output, forever. Pure functions are trivially testable and composable; isolate side effects (printing, file writes) at the edges of your program.</p>",
    "<pre class='code'><code>def c_to_f(celsius: float) -&gt; float:\n    \"\"\"Convert Celsius to Fahrenheit.\n\n    The formula: multiply by 9/5, add 32.\n    \"\"\"\n    return round(celsius * 9 / 5 + 32, 2)</code></pre>",
    "<p>The triple-quoted <strong>docstring</strong> is live documentation — <code>help(c_to_f)</code> prints it. <strong>Type hints</strong> (<code>: float</code>, <code>-&gt; float</code>) don't change runtime behavior, but they document intent and let tools catch type bugs before running. Professional Python uses both.</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>A function should do <strong>one thing</strong>, be small (most fit on one screen), and have a verb-phrase name: <code>parse_order</code>, <code>send_invoice</code>. If you need “and” to describe it — <code>validate_and_save_and_email</code> — it's three functions in a trench coat. Few parameters beat many; if five values travel together, they probably want to be a dict or a class (Module 11).</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex08a", title: "Bill splitter, finally a function", difficulty: "easy",
      context: "Friday team lunch, the eternal question: 'ok so how much does each person owe?' You're done re-deriving it — time to write it once, correctly, with the tip configurable.",
      task: "<p>Define <code>split_bill(total, people, tip_percent=10)</code> that <strong>returns</strong> (never prints) the per-person amount: total plus tip, divided evenly, rounded to 2 decimals.</p>",
      starter: "def split_bill(total, people, tip_percent=10):\n    \"\"\"Return each person's share of a bill, tip included.\"\"\"\n    # 1) grand total: total * (1 + tip_percent / 100)\n    # 2) divide by people\n    # 3) round(..., 2) and RETURN it\n    pass\n",
      hints: [
        "tip_percent / 100 converts 10 into 0.10; multiply total by (1 + that).",
        "return round(total * (1 + tip_percent / 100) / people, 2)",
        "Default parameter means split_bill(100, 2) must work without passing a tip.",
      ],
      tests: [
        { desc: "uses the 10% default: split_bill(100, 2) == 55.0", code: "assert split_bill(100, 2) == 55.0, f\"got {split_bill(100, 2)}\"" },
        { desc: "explicit tip: split_bill(89.5, 3, tip_percent=20) == 35.8", code: "assert abs(split_bill(89.5, 3, tip_percent=20) - 35.8) < 1e-9, f\"got {split_bill(89.5, 3, tip_percent=20)}\"" },
        { desc: "zero tip works: split_bill(50, 1, 0) == 50.0", code: "assert split_bill(50, 1, 0) == 50.0" },
        { desc: "RETURNS a number (prints nothing)", code: "_r = split_bill(10, 2)\nassert isinstance(_r, float), \"must return a float — is there a print where a return should be?\"" },
      ],
    },
    {
      id: "ex08b", title: "Flexible stats reporter", difficulty: "medium",
      context: "Different dashboards send your metrics service anywhere from zero to hundreds of numbers per call. The API must accept any number of arguments gracefully — this is exactly what *args exists for.",
      task: "<p>Define <code>describe(*values, precision=2)</code> returning a dict with keys <code>\"count\"</code>, <code>\"total\"</code>, <code>\"mean\"</code>, <code>\"min\"</code>, <code>\"max\"</code> — total and mean rounded to <code>precision</code> decimals. Called with <em>no</em> values, it must return <code>None</code> (a stats report on nothing is meaningless — refuse politely).</p>",
      starter: "def describe(*values, precision=2):\n    \"\"\"Summarize any number of numeric arguments.\"\"\"\n    # if not values: ...\n    # build and return the dict\n    pass\n",
      hints: [
        "Inside the function, values is a plain tuple — len(), sum(), min(), max() all work.",
        "Empty check first: if not values: return None — a guard clause!",
        "return {\"count\": len(values), \"total\": round(sum(values), precision), \"mean\": round(sum(values) / len(values), precision), \"min\": min(values), \"max\": max(values)}",
      ],
      tests: [
        { desc: "describe(2, 4, 6) summarizes correctly", code: "_d = describe(2, 4, 6)\nassert _d == {\"count\": 3, \"total\": 12, \"mean\": 4.0, \"min\": 2, \"max\": 6}, f\"got {_d}\"" },
        { desc: "empty call returns None", code: "assert describe() is None, \"no values -> None (guard clause first)\"" },
        { desc: "precision keyword is honored", code: "_d = describe(1.234, 5.678, precision=1)\nassert _d[\"mean\"] == 3.5 and _d[\"total\"] == 6.9, f\"got {_d}\"" },
      ],
    },
    {
      id: "ex08c", title: "Refactor the copy-paste mess", difficulty: "medium",
      context: "You inherit a weather-station script where someone pasted the same conversion three times (you know the feeling from Module 3). Your job: extract the function, document it, and keep the behavior identical.",
      task: "<p>Replace the repeated blocks with one function <code>convert_c_to_f(celsius)</code> that has a <strong>docstring</strong>, at least one <strong>type hint</strong>, and returns the Fahrenheit value rounded to 2 decimals. Then rebuild <code>results</code> by calling it for the three temperatures.</p>",
      starter: "# --- BEFORE (do not keep this!) ---\n# f1 = 0 * 9 / 5 + 32\n# f2 = 100 * 9 / 5 + 32\n# f3 = 36.6 * 9 / 5 + 32\n# results = [round(f1, 2), round(f2, 2), round(f3, 2)]\n\n# --- AFTER ---\n# def convert_c_to_f(celsius: float) -> float:\n#     \"\"\"...\"\"\"\n#     ...\n\n# results = [convert_c_to_f(t) for t in (0, 100, 36.6)]\n",
      hints: [
        "The docstring is the first statement inside the function, in triple quotes.",
        "Type hints: def convert_c_to_f(celsius: float) -> float:",
        "A comprehension rebuilds results in one line — or three explicit calls; both fine.",
      ],
      tests: [
        { desc: "conversion is correct", code: "assert convert_c_to_f(0) == 32.0 and convert_c_to_f(100) == 212.0, \"check the formula\"" },
        { desc: "has a docstring", code: "assert convert_c_to_f.__doc__ and convert_c_to_f.__doc__.strip(), \"add a \\\"\\\"\\\"docstring\\\"\\\"\\\" as the first line of the body\"" },
        { desc: "has type hints", code: "assert len(convert_c_to_f.__annotations__) >= 1, \"annotate at least the parameter or the return type\"" },
        { desc: "results rebuilt via the function", code: "assert results == [32.0, 212.0, 97.88], f\"got {results}\"" },
      ],
    },
    {
      id: "ex08d", title: "Scope detective", difficulty: "warmup",
      context: "A code review goes sideways: two engineers disagree about what this snippet prints. Settle it the scientific way — predict first, then run.",
      task: "<p>Read the snippet in the starter <em>without running it</em>. Set <code>predicted_shout</code> and <code>predicted_global</code> to the two strings you believe will result. <strong>Then</strong> run and compare. (The test checks your predictions against reality — guessing after running is cheating yourself, not the test.)</p>",
      starter: "# --- read this, predict, THEN run ---\ngreeting = \"hola\"\n\ndef shout():\n    greeting = \"HOLA\"      # does this change the outer greeting?\n    return greeting\n\nresult_of_shout = shout()\nglobal_after = greeting\n\n# your predictions (fill BEFORE running):\npredicted_shout = \"?\"      # what does shout() return?\npredicted_global = \"?\"     # what is greeting after calling shout()?\n",
      hints: [
        "Assignment inside a function creates a LOCAL name — L beats G in LEGB.",
        "The global greeting is shadowed inside shout(), never modified.",
      ],
      tests: [
        { desc: "predicted what shout() returns", code: "assert predicted_shout == result_of_shout, f\"you predicted {predicted_shout!r}, reality: {result_of_shout!r}\"" },
        { desc: "predicted the global's fate", code: "assert predicted_global == global_after, f\"you predicted {predicted_global!r}, reality: {global_after!r}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Functions · Lambda · *args/**kwargs", url: "https://www.w3schools.com/python/python_functions.asp" },
    { type: "doc", label: "Defining functions (official tutorial)", url: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions" },
    { type: "book", label: "Python Crash Course — ch. 8 · Clean Code — ch. 3 (Functions) · Think Python — ch. 3 & 6" },
  ],
});

/* ---------------- MODULE 9 ---------------- */
COURSE.register({
  id: "m09", num: 9,
  title: "Errors & Exceptions",
  tagline: "try/except done right: fail loud, recover deliberately, and never silence a bug.",
  minutes: 55,
  goals: [
    "Handle predictable failures with <code>try/except/else/finally</code>",
    "Catch <em>specific</em> exceptions and explain why bare <code>except:</code> is dangerous",
    "Raise exceptions (and re-raise better ones) with <code>raise</code>",
    "Choose between EAFP and LBYL styles deliberately",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Exceptions are structured panic</h3>",
    "<p>When Python hits an impossible operation it doesn't limp on with garbage — it <em>raises an exception</em>: a signal that unwinds up through your callers until something catches it, or it reaches the top and prints the traceback you know well. This is a feature. The alternative (returning fake values like -1 or empty strings) lets corruption travel silently through the program until it explodes somewhere far from the cause.</p>",

    "<h3>try / except: the controlled catch</h3>",
    "<pre class='code'><code>try:\n    qty = int(raw_input_field)        <span class='cm'># the risky line</span>\nexcept ValueError:                     <span class='cm'># catch ONLY this failure</span>\n    qty = 0                            <span class='cm'># the deliberate recovery</span></code></pre>",
    "<p>Mechanics: Python runs the <code>try</code> block; if the named exception occurs, control jumps to <code>except</code> and the program <em>continues</em>. Two optional clauses complete the family: <code>else:</code> runs only if nothing was raised (keeps the happy path out of the danger zone), and <code>finally:</code> runs <strong>always</strong> — error or not — for cleanup that must happen (closing files, releasing locks).</p>",

    "<h3>Catch specifically — bare except is a bug silencer</h3>",
    "<pre class='code'><code><span class='cm'># EVIL — catches EVERYTHING, including your own typos:</span>\ntry:\n    total = compute_invoice(order)\nexcept:                                <span class='cm'># NameError? KeyboardInterrupt? all eaten silently</span>\n    total = 0\n\n<span class='cm'># Honest — handle what you expected, let surprises crash loudly:</span>\ntry:\n    total = compute_invoice(order)\nexcept KeyError:\n    total = 0                          <span class='cm'># missing product: a case we planned for</span></code></pre>",
    "<div class='callout warn'><span class='co-title'>The cardinal sin</span>A bare <code>except:</code> (or <code>except Exception:</code> with an empty body) converts every future bug in that block into silent wrong answers. If you misspell a variable inside <code>compute_invoice</code>, version one above reports every invoice as 0 — forever, without a single error message. “Errors should never pass silently” — the Zen again.</div>",

    "<h3>raise: refusing bad input</h3>",
    "<p>Exceptions are also how <em>your</em> functions defend themselves:</p>",
    "<pre class='code'><code>def withdraw(balance, amount):\n    if amount &lt;= 0:\n        raise ValueError(f\"amount must be positive, got {amount}\")\n    ...</code></pre>",
    "<p>This is <strong>fail fast</strong>: the error fires at the exact moment and place the bad value appears, with a message naming it — not three functions later as a mysterious wrong number. You can also translate low-level errors into meaningful ones: catch a <code>TypeError</code> deep inside and <code>raise ValueError(\"order file is corrupt\")</code> so callers hear domain language. Custom exception types are one line — <code>class InsufficientFunds(Exception): pass</code> — using class syntax you'll formally meet in Module 11; the preview won't hurt.</p>",

    "<h3>EAFP vs LBYL: two philosophies</h3>",
    "<pre class='code'><code><span class='cm'># LBYL — Look Before You Leap:</span>\nif \"price\" in row and row[\"price\"].replace(\".\", \"\").isdigit():\n    price = float(row[\"price\"])\n\n<span class='cm'># EAFP — Easier to Ask Forgiveness than Permission (pythonic):</span>\ntry:\n    price = float(row[\"price\"])\nexcept (KeyError, ValueError):\n    price = 0.0</code></pre>",
    "<p>Python culture leans EAFP: just try the operation and handle failure. It's usually shorter, and it has no time gap between “check” and “use” for reality to change in. The pre-checking LBYL version above is also subtly incomplete (negative numbers? \"1.2.3\"?) — pre-validating means re-implementing the parser badly.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>Your function can't open a file it was asked to read. Should it (a) return <code>None</code>, (b) return <code>\"\"</code>, or (c) let the exception fly to the caller? <details><summary>Reveal</summary>Usually (c). The function doesn't know whether a missing file is fatal or fine — <em>the caller does</em>. Returning None or \"\" forces every caller to remember a special check (and silently corrupts data when they forget). Exceptions are precisely the mechanism for sending the decision up to whoever has the context. Catch where you can <em>act</em>, not where the error happens.</details></div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex09a", title: "Bulletproof divider", difficulty: "easy",
      context: "Your analytics dashboard divides constantly — revenue per visit, errors per request — and live data is hostile: zeros and non-numbers arrive daily. One unhandled crash takes the whole dashboard down.",
      task: "<p>Write <code>safe_divide(a, b)</code>: normally returns <code>a / b</code>. Division by zero returns <code>None</code> (a missing data point, not a crash). Non-numeric input must raise <code>ValueError</code> with a helpful message — translate the <code>TypeError</code> you'd otherwise get (catch it and raise the better error).</p>",
      starter: "def safe_divide(a, b):\n    \"\"\"a / b, but: None when b is zero; ValueError for non-numbers.\"\"\"\n    # try:\n    #     ...\n    # except ZeroDivisionError:\n    #     ...\n    # except TypeError:\n    #     raise ValueError(...)\n    pass\n",
      hints: [
        "One try block, two except clauses — each handling its own failure differently.",
        "except ZeroDivisionError: return None",
        "except TypeError: raise ValueError(f\"safe_divide needs numbers, got {a!r} and {b!r}\")",
      ],
      tests: [
        { desc: "normal division works", code: "assert safe_divide(10, 4) == 2.5" },
        { desc: "zero denominator returns None", code: "assert safe_divide(5, 0) is None, \"ZeroDivisionError should become None\"" },
        { desc: "text input raises ValueError (not TypeError)", code: "try:\n    safe_divide(\"x\", 2)\n    assert False, \"expected ValueError to be raised\"\nexcept ValueError:\n    pass" },
      ],
    },
    {
      id: "ex09b", title: "Spreadsheet number rescue", difficulty: "medium",
      context: "Finance exports arrive with numbers like '1,234.50', ' 42 ', 'N/A', and blank cells. Your ETL job must turn each cell into a float — and must NOT die at row 80,412 of 80,413 because someone typed 'pending'.",
      task: "<p>Write <code>parse_amount(cell, default=0.0)</code>: convert <code>cell</code> to <code>float</code>, tolerating thousands-commas and surrounding spaces. <em>Anything</em> unparseable returns <code>default</code>. Real numbers (int/float) pass straight through as floats. EAFP style: try the conversion, catch the failure.</p>",
      starter: "def parse_amount(cell, default=0.0):\n    \"\"\"Float from a messy spreadsheet cell; default when hopeless.\"\"\"\n    # try: clean it up (str, strip, remove commas) and float() it\n    # except ValueError: return default\n    pass\n",
      hints: [
        "Normalize first: text = str(cell).strip().replace(\",\", \"\") — str() makes 42 and 42.0 safe too.",
        "float(\"\") and float(\"N/A\") raise ValueError — exactly what your except catches.",
        "return float(text) inside try; return default inside except.",
      ],
      tests: [
        { desc: "handles thousands separators", code: "assert parse_amount(\"1,234.50\") == 1234.5, f\"got {parse_amount('1,234.50')}\"" },
        { desc: "blank and N/A fall back to default", code: "assert parse_amount(\"\") == 0.0 and parse_amount(\"N/A\", default=-1) == -1" },
        { desc: "real numbers pass through", code: "assert parse_amount(42) == 42.0 and parse_amount(\" 19.99 \") == 19.99" },
      ],
    },
    {
      id: "ex09c", title: "ATM core with a custom exception", difficulty: "medium",
      context: "Banking code distinguishes failure kinds precisely: a malformed request (negative amount) is a programming error upstream; insufficient funds is normal business reality the UI must explain nicely. Different exceptions let callers react differently.",
      task: "<p>The custom exception class is given. Write <code>withdraw(balance, amount)</code>: non-positive <code>amount</code> raises <code>ValueError</code>; <code>amount &gt; balance</code> raises <code>InsufficientFunds</code> with a message that includes the shortfall formatted to 2 decimals (e.g. <code>\"short 30.00\"</code>); otherwise return the new balance.</p>",
      starter: "class InsufficientFunds(Exception):\n    \"\"\"Raised when a withdrawal exceeds the balance.\"\"\"\n    pass\n\ndef withdraw(balance, amount):\n    # guard 1: amount <= 0 -> ValueError\n    # guard 2: amount > balance -> InsufficientFunds(f\"short {amount - balance:.2f}\")\n    # happy path: return balance - amount\n    pass\n",
      hints: [
        "Guard clauses in order, happy path last — Module 4's pattern, now with raises.",
        "raise InsufficientFunds(f\"short {amount - balance:.2f}\")",
        "Tests read the message: str(the_exception) gives it back.",
      ],
      tests: [
        { desc: "normal withdrawal returns new balance", code: "assert withdraw(100, 30) == 70" },
        { desc: "negative amount raises ValueError", code: "try:\n    withdraw(100, -5)\n    assert False, \"expected ValueError\"\nexcept ValueError:\n    pass" },
        { desc: "overdraw raises InsufficientFunds with the shortfall", code: "try:\n    withdraw(50, 80)\n    assert False, \"expected InsufficientFunds\"\nexcept InsufficientFunds as e:\n    assert \"30.00\" in str(e), f\"message should include the 30.00 shortfall, got: {e}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Try ... Except", url: "https://www.w3schools.com/python/python_try_except.asp" },
    { type: "doc", label: "Errors & exceptions (official tutorial) · built-in exception hierarchy", url: "https://docs.python.org/3/tutorial/errors.html" },
    { type: "book", label: "Python Crash Course — ch. 10 (second half) · Automate the Boring Stuff — ch. 3 (end)" },
  ],
});
