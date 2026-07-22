/* ============================================================
   SOLUTIONS A — Modules 1–10
   Loaded ONLY by solutions.html (kept away from the exercises).
   ============================================================ */
COURSE.addSolutions({

  /* ---------- Module 1 ---------- */
  ex01a: {
    code: 'print("Welcome to Cafe Aroma")\nprint("Order #1001")\nprint("Total: 4.50")',
    why: "Three statements, three lines — <code>print()</code> always ends with a newline. The real lesson is precision: programs (and printers, and tests) compare text character by character, so <em>exactly</em> means exactly. If a test failed, diff your line against the spec one character at a time.",
  },
  ex01b: {
    code: '# Bug 1: prnt -> print (NameError told us the unknown name)\nprint("Staff meeting at 9:00")\n# Bug 2: the closing parenthesis was missing (SyntaxError)\nprint("Bring your laptop")\n# Bug 3: text needs quotes (SyntaxError pointing at Location)\nprint("Location: Room 12")',
    why: "The method matters more than the fixes: run, read the error <em>bottom-up</em>, fix only that one thing, run again. Notice you couldn't see bug 2 until bug 1 was gone — Python stops at the first problem it can't parse past. One change at a time keeps cause and effect connected.",
  },
  ex01c: {
    code: 'latte = 4.50\nsandwich = 12.00\ncookie = 5.00\nTAX_RATE = 0.10\n\nsubtotal = latte + sandwich + cookie\ntax = subtotal * TAX_RATE\ntotal = subtotal + tax\n\nprint(f"Total: {total:.2f}")',
    why: "Every value is <em>derived</em> from the ones above it — change the latte's price and everything downstream updates. That's why we never hardcode 23.65: numbers typed by hand go stale silently. The <code>:.2f</code> matters too: floats sometimes carry a tail like 23.650000000000002 (Module 2 explains why); formatting controls the display.",
  },

  /* ---------- Module 2 ---------- */
  ex02a: {
    code: 'name = "Ada Lovelace"\nemployee_id = 1042\ndepartment = "Engineering"\n\nbadge_line = f"{name} | ID {employee_id} | {department}"\nprint(badge_line)',
    why: "The f-string interpolates any expression — including the int <code>employee_id</code>, which it converts to text automatically. Building from variables (not retyping values) means the badge stays correct when HR's data changes: code should have exactly one source of truth per fact.",
  },
  ex02b: {
    code: 'qty = "3"\nunit_price = "19.99"\nis_member = "yes"\n\nqty = int(qty)\nunit_price = float(unit_price)\nis_member = is_member == "yes"\n\norder_total = round(qty * unit_price, 2)',
    why: "Each conversion is explicit and deliberate — Python won't guess for you (try <code>\"3\" * \"19.99\"</code>). The elegant line is the third: a comparison <em>is</em> a boolean value, so you assign it directly — no <code>if/else</code> needed to 'make' a True. And <code>round(..., 2)</code> tames the float artifact in 3 &times; 19.99.",
  },
  ex02c: {
    code: 'celsius = 23.5\n\nfahrenheit = celsius * 9 / 5 + 32\nkelvin = celsius + 273.15\n\nrack_a = 31.2\nrack_b = 18.9\nrack_a, rack_b = rack_b, rack_a\n\nprint(f"Server room: {fahrenheit:.1f} F")',
    why: "The swap line is pure Python idiom: the right side builds a tuple <code>(18.9, 31.2)</code> <em>first</em>, then unpacks it into the two names — no temporary variable, no chance of the classic 'overwrote one before saving it' bug that plagues three-line swaps in other languages.",
  },

  /* ---------- Module 3 ---------- */
  ex03a: {
    code: 'cart_total = 287.40\norder_id = 90217\n\nfree_shipping = cart_total >= 250\nloyalty_points = int(cart_total // 10)\nin_test_group = order_id % 2 == 0',
    why: "Three facts, three expressions, zero ifs. <code>//</code> answers 'how many whole tens fit?' (28.0 — float because cart_total is), and <code>int()</code> finishes the type. <code>% 2 == 0</code> is THE parity idiom. Naming boolean expressions (<code>free_shipping</code>, not a buried comparison) makes later code read like English.",
  },
  ex03b: {
    code: 'year_a = 1900\nyear_b = 2000\nyear_c = 2024\n\nis_leap_a = (year_a % 4 == 0 and year_a % 100 != 0) or year_a % 400 == 0\nis_leap_b = (year_b % 4 == 0 and year_b % 100 != 0) or year_b % 400 == 0\nis_leap_c = (year_c % 4 == 0 and year_c % 100 != 0) or year_c % 400 == 0',
    why: "The parentheses encode the rule's structure: (4-rule AND century-exception) OR 400-override. 1900 fails because it hits the century exception; 2000 survives via the 400 clause. And yes — typing this three times was awful. That ache is the entire motivation for functions (Module 8): <code>is_leap(year)</code>, written once.",
  },
  ex03c: {
    code: 'age = 20\nhas_id = True\nis_vip = False\nwith_member = True\n\ncan_enter = has_id and (age >= 21 or is_vip or with_member)\nmust_deny = (not has_id) or (age < 21 and not is_vip and not with_member)\nlogic_consistent = can_enter != must_deny',
    why: "<code>must_deny</code> is De Morgan applied twice: the outer <code>not(A and B)</code> became <code>not A or not B</code>, and the inner <code>not(X or Y or Z)</code> became three negated ANDs — note every operator flipped. The consistency check is a mini <em>property test</em>: rather than testing one case, it asserts a relationship that must hold for ALL cases. Real test suites use this trick constantly.",
  },

  /* ---------- Module 4 ---------- */
  ex04a: {
    code: 'weight_1 = 3.2\ndestination_1 = "international"\nif destination_1 == "domestic":\n    if weight_1 < 1:\n        cost_1 = 5\n    elif weight_1 <= 5:\n        cost_1 = 9\n    else:\n        cost_1 = 20\nelse:\n    if weight_1 < 1:\n        cost_1 = 15\n    elif weight_1 <= 5:\n        cost_1 = 25\n    else:\n        cost_1 = 50\n\nweight_2 = 0.4\ndestination_2 = "domestic"\nif destination_2 == "domestic":\n    if weight_2 < 1:\n        cost_2 = 5\n    elif weight_2 <= 5:\n        cost_2 = 9\n    else:\n        cost_2 = 20\nelse:\n    if weight_2 < 1:\n        cost_2 = 15\n    elif weight_2 <= 5:\n        cost_2 = 25\n    else:\n        cost_2 = 50',
    why: "Branch on destination first (two clean worlds), then tier by weight inside each — mirroring how the policy is written keeps the code auditable against the spec. Boundaries deserve paranoia: 5.0 kg must take the <code>&lt;= 5</code> branch, so the elif uses <code>&lt;=</code>, not <code>&lt;</code>. The duplication between parcels (and between the two weight ladders) is screaming for a function — Module 8 answers.",
  },
  ex04b: {
    code: 'BLOCKLIST = ["password", "123456", "qwerty", "password123"]\n\npassword_1 = "Tr0ub4dor"\nif password_1 in BLOCKLIST:\n    verdict_1 = "rejected"\nelif len(password_1) < 8:\n    verdict_1 = "weak"\nelif len(password_1) < 12:\n    verdict_1 = "ok"\nelse:\n    verdict_1 = "strong"\n\npassword_2 = "qwerty"\nif password_2 in BLOCKLIST:\n    verdict_2 = "rejected"\nelif len(password_2) < 8:\n    verdict_2 = "weak"\nelif len(password_2) < 12:\n    verdict_2 = "ok"\nelse:\n    verdict_2 = "strong"',
    why: "Order is the whole exercise: the blocklist check is a <em>disqualifier</em> and must run before any quality grading — 'qwerty' is 6 characters, so with the checks reversed it would be rated 'weak' (a quality judgment) instead of 'rejected' (a policy decision). In an elif chain, each line silently assumes all the lines above it failed; design with that in mind.",
  },
  ex04c: {
    code: '# Ticket 1\nis_outage_1 = True\naffected_users_1 = 1200\nis_vip_1 = False\nif is_outage_1 or affected_users_1 >= 1000:\n    priority_1 = "P1"\nelif is_vip_1 or affected_users_1 >= 100:\n    priority_1 = "P2"\nelse:\n    priority_1 = "P3"\n\n# Ticket 2\nis_outage_2 = False\naffected_users_2 = 42\nis_vip_2 = True\nif is_outage_2 or affected_users_2 >= 1000:\n    priority_2 = "P1"\nelif is_vip_2 or affected_users_2 >= 100:\n    priority_2 = "P2"\nelse:\n    priority_2 = "P3"',
    why: "The policy collapses into one flat chain because elif already encodes 'otherwise': by the time the P2 line runs, P1 has been ruled out — no nesting required. Combining the two P1 triggers with <code>or</code> keeps each priority level on one line, readable against the policy doc line by line.",
  },

  /* ---------- Module 5 ---------- */
  ex05a: {
    code: 'items = [\n    ("Coffee beans", 12.50),\n    ("Filter pack", 4.99),\n    ("Mug", 13.00),\n]\n\ntotal = 0.0\nfor position, (name, price) in enumerate(items, start=1):\n    print(f"{position}. {name} - {price}")\n    total += price\nprint(f"TOTAL: {round(total, 2)}")',
    why: "Two patterns in one loop: <code>enumerate(..., start=1)</code> supplies human-friendly numbering without index arithmetic, and the nested <code>(name, price)</code> unpacks each tuple right in the for line. The total accumulates <em>inside</em> the loop but prints <em>after</em> it — indentation is meaning. <code>round(total, 2)</code> guards against float dust like 30.490000000000002.",
  },
  ex05b: {
    code: 'correct_pin = "4821"\n\nsession_1 = ["1111", "4821", "9999"]\nattempts_1 = 0\nfor guess in session_1:\n    attempts_1 += 1\n    if guess == correct_pin:\n        granted_1 = True\n        break\nelse:\n    granted_1 = False\n\nsession_2 = ["0000", "1234", "5555"]\nattempts_2 = 0\nfor guess in session_2:\n    attempts_2 += 1\n    if guess == correct_pin:\n        granted_2 = True\n        break\nelse:\n    granted_2 = False',
    why: "<code>break</code> models the real ATM: once access is granted, later guesses never happen — that's why attempts_1 is 2, not 3. The loop-<code>else</code> reads as 'if the loop finished <em>without</em> breaking': the lockout case, with no flag variable juggling. This search-with-early-exit shape appears everywhere from login flows to file scanning.",
  },
  ex05c: {
    code: 'labels = []\nfor item_id in range(1, 21):\n    if item_id % 15 == 0:\n        labels.append("AUDIT+RESTOCK")\n    elif item_id % 3 == 0:\n        labels.append("AUDIT")\n    elif item_id % 5 == 0:\n        labels.append("RESTOCK")\n    else:\n        labels.append(str(item_id))',
    why: "The combined case must come first: 15 is divisible by 3, so an <code>% 3</code> check earlier would capture it and the AUDIT+RESTOCK branch would be unreachable — the classic elif-ordering bug from Module 4, now inside a loop. <code>% 15</code> works because divisible-by-both means divisible-by-LCM. FizzBuzz filters real interviews precisely on this ordering insight.",
  },
  ex05d: {
    code: 'readings = [18.4, 21.0, 19.6, 22.3, 17.8, 20.1]\n\ntotal = 0.0\ncount = 0\nminimum = readings[0]\nmaximum = readings[0]\nfor r in readings:\n    total += r\n    count += 1\n    if r < minimum:\n        minimum = r\n    if r > maximum:\n        maximum = r\naverage = total / count',
    why: "All five stats are one accumulator pattern with different update rules. The load-bearing detail: <code>minimum</code> starts at <code>readings[0]</code> — a value from the data — never 0. With all-positive temperatures, a 0-initialized minimum would 'win' against every real reading and report a temperature that never happened. (With empty input, <code>readings[0]</code> raises — which is honest; an average of nothing is undefined anyway.)",
  },

  /* ---------- Module 6 ---------- */
  ex06a: {
    code: 'inventory = {"espresso": 12, "latte": 4, "mocha": 7, "scone": 2}\n\ninventory["espresso"] -= 3\ninventory["muffin"] = 10\ndel inventory["scone"]\n\ntotal_units = sum(inventory.values())\nlow_stock = sorted([name for name, qty in inventory.items() if qty < 5])',
    why: "Each event maps to one dict operation: arithmetic update, key insertion, key deletion — mutating in place, since this dict IS the system's state. The report line shows the comprehension's filter clause doing the SQL-WHERE job, and <code>sorted()</code> makes output deterministic — unordered reports cause flaky tests and confused humans.",
  },
  ex06b: {
    code: 'monday = ["Ana@shop.com", "ana@shop.com", "leo@shop.com", "rio@shop.com"]\ntuesday = ["leo@shop.com", "zoe@shop.com", "RIO@shop.com"]\n\nunique_monday = {e.lower() for e in monday}\nunique_tuesday = {e.lower() for e in tuesday}\nboth_days = unique_monday & unique_tuesday\nonly_tuesday = unique_tuesday - unique_monday',
    why: "Normalization and deduplication happen in the same comprehension: lowercase first so 'Ana@' and 'ana@' hash identically, and the set swallows the collision. Then the analysis is pure set algebra — <code>&amp;</code> for 'both', <code>-</code> for 'new'. Note difference is directional: <code>monday - tuesday</code> would answer a different business question (who churned).",
  },
  ex06c: {
    code: 'grades = {\n    "ana": [88, 92, 79],\n    "leo": [95, 100, 98],\n    "rio": [60, 72, 68],\n}\n\naverages = {name: sum(scores) / len(scores) for name, scores in grades.items()}\nhonor_roll = sorted([name for name, avg in averages.items() if avg >= 90])\nall_scores = [s for scores in grades.values() for s in scores]\nclass_avg = sum(all_scores) / len(all_scores)',
    why: "The dict comprehension transforms values while keeping keys — the natural shape for 'per-student X'. The subtle trap is <code>class_avg</code>: averaging the three averages gives the same number here ONLY because everyone took 3 tests; with unequal counts it's wrong (a student with one test would weigh as much as one with ten). Pooling all scores is the honest mean. Knowing <em>when two formulas diverge</em> is data literacy.",
  },
  ex06d: {
    code: 'review = "Great coffee, great vibe. The coffee is strong and the staff is great!"\n\nreview = review.lower()\nfor ch in ".,!?":\n    review = review.replace(ch, "")\n\ncounts = {}\nfor word in review.split():\n    counts[word] = counts.get(word, 0) + 1\n\nmost_common = max(counts, key=counts.get)',
    why: "Normalize BEFORE counting — otherwise 'Great', 'great' and 'great!' count as three different words and every total is quietly wrong. <code>.get(word, 0)</code> elegantly handles 'first time seeing this word' without an if. <code>max(counts, key=counts.get)</code> asks: of all keys, which one does <code>counts.get</code> rank highest? In Module 13 you'll meet <code>collections.Counter</code>, which is this exact pattern productized.",
  },

  /* ---------- Module 7 ---------- */
  ex07a: {
    code: 'full_name = "  Grace Brewster Hopper "\n\nparts = full_name.strip().split()\nusername = (parts[0][0] + parts[-1]).lower()\nemail = username + "@example.com"',
    why: "Method chaining runs left to right: strip the edges, then split on whitespace runs. <code>parts[-1]</code> is the resilient choice — it grabs the last name whether the person has zero or three middle names, where <code>parts[2]</code> would break. Doing <code>.lower()</code> once on the final assembly beats lowercasing pieces separately: fewer places to forget.",
  },
  ex07b: {
    code: 'raw = "ORD-7731;Espresso Beans 1kg;2;13.95"\n\norder_id, product, qty, unit_price = raw.split(";")\nqty = int(qty)\nunit_price = float(unit_price)\nline_total = round(qty * unit_price, 2)\nsummary = f"{product} x{qty} = {line_total:.2f}"',
    why: "Unpacking all four fields in one line is self-documenting — and self-checking: if a line ever has 3 or 5 fields, the unpack raises immediately instead of silently mis-assigning. The type conversions are the real lesson: everything from a text format IS text until you say otherwise, and '2' * 13.95 is not 27.9.",
  },
  ex07c: {
    code: 'message = "Contact ana.diaz@mail.com or leo@shop.io for details"\n\nmasked_words = []\nfor w in message.split():\n    if "@" in w:\n        local, _, domain = w.partition("@")\n        masked_words.append(local[0] + "***@" + domain)\n    else:\n        masked_words.append(w)\n\nredacted = " ".join(masked_words)',
    why: "Split &rarr; transform &rarr; join: the fundamental text-pipeline shape. <code>partition</code> beats <code>split(\"@\")</code> here because it guarantees exactly three pieces, and the throwaway <code>_</code> name signals 'separator, deliberately unused'. (Production redaction uses regex (Module 13) to also survive punctuation like 'ana@mail.com,' — every quick solution has edges worth knowing about.)",
  },

  /* ---------- Module 8 ---------- */
  ex08a: {
    code: 'def split_bill(total, people, tip_percent=10):\n    """Return each person\'s share of a bill, tip included."""\n    grand_total = total * (1 + tip_percent / 100)\n    return round(grand_total / people, 2)',
    why: "Pure function: inputs in, value out, no prints, no globals — which is exactly why it's testable (and why the Check button can grade it). The default makes the common case frictionless while keeping the tip adjustable. Naming the intermediate <code>grand_total</code> costs one line and buys instant readability of the formula.",
  },
  ex08b: {
    code: 'def describe(*values, precision=2):\n    """Summarize any number of numeric arguments."""\n    if not values:\n        return None\n    return {\n        "count": len(values),\n        "total": round(sum(values), precision),\n        "mean": round(sum(values) / len(values), precision),\n        "min": min(values),\n        "max": max(values),\n    }',
    why: "<code>*values</code> packs whatever the caller sends into a tuple, so the function scales from 1 to 10,000 arguments with one signature. The guard clause handles emptiness FIRST — otherwise <code>sum/len</code> divides by zero — and returning <code>None</code> says 'no answer exists' more honestly than fabricating zeros. Keyword-only feel for <code>precision</code> keeps call sites self-explaining.",
  },
  ex08c: {
    code: 'def convert_c_to_f(celsius: float) -> float:\n    """Convert a Celsius temperature to Fahrenheit, rounded to 2 decimals."""\n    return round(celsius * 9 / 5 + 32, 2)\n\nresults = [convert_c_to_f(t) for t in (0, 100, 36.6)]',
    why: "The refactor puts the formula in exactly one place — fix a bug there, all three callers heal. Docstring says <em>what</em>, hints say <em>what types</em>, the name says everything else; that's documentation that can't drift out of date the way comments do. The comprehension then reads as a sentence: 'convert each temperature.'",
  },
  ex08d: {
    code: 'greeting = "hola"\n\ndef shout():\n    greeting = "HOLA"\n    return greeting\n\nresult_of_shout = shout()\nglobal_after = greeting\n\npredicted_shout = "HOLA"\npredicted_global = "hola"',
    why: "Assignment inside a function creates a <em>local</em> name — the global isn't touched, merely shadowed for the function's duration. LEGB resolves <code>greeting</code> inside <code>shout</code> to the Local before the Global. If you predicted wrong: excellent — a corrected prediction rewires the mental model far more permanently than a confirmed one.",
  },

  /* ---------- Module 9 ---------- */
  ex09a: {
    code: 'def safe_divide(a, b):\n    """a / b, but: None when b is zero; ValueError for non-numbers."""\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None\n    except TypeError:\n        raise ValueError(f"safe_divide needs numbers, got {a!r} and {b!r}")',
    why: "Two except clauses, two different policies: zero is an expected data condition (recover with None), while wrong types are a caller bug (translate to a clearer error — don't hide it!). Returning None for bugs would let corruption travel; raising for zeros would crash dashboards over routine data. Matching the response to the failure kind is the entire art of error handling.",
  },
  ex09b: {
    code: 'def parse_amount(cell, default=0.0):\n    """Float from a messy spreadsheet cell; default when hopeless."""\n    try:\n        text = str(cell).strip().replace(",", "")\n        return float(text)\n    except ValueError:\n        return default',
    why: "Pure EAFP: normalize, attempt, catch. The <code>str(cell)</code> first line is what lets real numbers (42, 19.99) ride the same path as text — one code path, fewer branches, fewer bugs. We catch only <code>ValueError</code> (what float() raises for bad text); catching more would silence genuine programming mistakes. The default parameter lets each caller decide what 'hopeless' means: 0.0 for sums, -1 for flags, None for filters.",
  },
  ex09c: {
    code: 'class InsufficientFunds(Exception):\n    """Raised when a withdrawal exceeds the balance."""\n    pass\n\ndef withdraw(balance, amount):\n    if amount <= 0:\n        raise ValueError(f"amount must be positive, got {amount}")\n    if amount > balance:\n        raise InsufficientFunds(f"short {amount - balance:.2f}")\n    return balance - amount',
    why: "Guard clauses + raise = fail fast with precision. The two exception TYPES carry meaning: callers can catch <code>InsufficientFunds</code> to show a friendly 'not enough balance' screen while letting <code>ValueError</code> (a caller bug) crash loudly in testing. Putting the shortfall <em>in the message</em> turns a support ticket from 'it failed' into 'they were 30.00 short'.",
  },

  /* ---------- Module 10 ---------- */
  ex10a: {
    code: 'to_save = ["oat milk", "coffee beans", "filters"]\n\nwith open("shopping.txt", "w") as f:\n    for item in to_save:\n        f.write(item + "\\n")\n\nwith open("shopping.txt") as f:\n    items = [line.strip() for line in f]',
    why: "Symmetry: writing adds the newlines (<code>write</code> is raw — no free formatting), reading strips them back off. Two separate <code>with</code> blocks because the write must <em>finish and close</em> (flushing buffers) before reading starts — one of those invisible ordering bugs the context manager makes easy to get right.",
  },
  ex10b: {
    code: 'import csv\n\nwith open("sales.csv", "w", newline="") as f:\n    f.write("product,qty,unit_price\\n")\n    f.write("espresso,4,2.50\\n")\n    f.write("latte,3,3.75\\n")\n    f.write("scone,5,2.00\\n")\n\nwith open("sales.csv", newline="") as f:\n    rows = list(csv.DictReader(f))\n\nrevenues = {row["product"]: int(row["qty"]) * float(row["unit_price"]) for row in rows}\ntotal_revenue = sum(revenues.values())\nbest_product = max(revenues, key=revenues.get)',
    why: "<code>DictReader</code> uses the header row as keys, so the code reads in business terms (<code>row[\"qty\"]</code>) instead of positional magic (<code>row[1]</code>) that breaks the day someone reorders columns. Building the <code>revenues</code> dict once lets both questions (total, winner) reuse the same computation — and notice the winner is by <em>revenue</em>: scone sold the most units yet latte earned the most. Always confirm which metric the question is actually asking.",
  },
  ex10c: {
    code: 'import json\n\ndefaults = {"theme": "light", "autosave": True, "font_size": 14, "language": "en"}\nuser_json = \'{"theme": "dark", "font_size": 16}\'\n\nuser = json.loads(user_json)\nmerged = {**defaults, **user}\n\nwith open("config.json", "w") as f:\n    json.dump(merged, f, indent=2)\n\nwith open("config.json") as f:\n    reloaded = json.load(f)',
    why: "<code>{**defaults, **user}</code> spreads both dicts into a new one; on key collisions the <em>later</em> spread wins — which is precisely the semantics 'user overrides defaults'. Order encodes policy. The final reload isn't busywork: round-tripping proves the file is valid JSON and the types survived (True &rarr; true &rarr; True) — cheap insurance every config system should buy.",
  },
});
