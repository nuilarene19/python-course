/* ============================================================
   SOLUTIONS B — Modules 11–19
   Loaded ONLY by solutions.html.
   ============================================================ */
COURSE.addSolutions({

  /* ---------- Module 11 ---------- */
  ex11a: {
    code: 'class BankAccount:\n    def __init__(self, owner, balance=0.0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(f"deposit must be positive, got {amount}")\n        self.balance += amount\n        return self.balance\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError(f"withdrawal must be positive, got {amount}")\n        if amount > self.balance:\n            raise ValueError("insufficient funds")\n        self.balance -= amount\n        return self.balance',
    why: "The data (<code>balance</code>) and the rules that protect it (guards) live in the same place — that's the point of the class. Note the failed withdraw raises BEFORE mutating: an object should never be left half-changed by a rejected operation. (Python doesn't physically prevent <code>acct.balance = -500</code> from outside; the discipline is: mutate through methods, and the methods enforce the invariants.)",
  },
  ex11b: {
    code: 'class Product:\n    def __init__(self, name, price, qty):\n        self.name = name\n        self.price = price\n        self.qty = qty\n\n    @property\n    def stock_value(self):\n        return self.price * self.qty\n\n    def __repr__(self):\n        return f"Product({self.name!r}, {self.price}, {self.qty})"\n\n    def __eq__(self, other):\n        return self.name.lower() == other.name.lower()',
    why: "<code>stock_value</code> is derived data, so it's a property — stored copies drift out of sync the moment price changes. <code>__repr__</code> follows the pro convention: look like the constructor call that would recreate the object (<code>!r</code> adds the quotes around the name). <code>__eq__</code> defines what equality MEANS for this domain — here, same catalog item regardless of case, regardless of price snapshot.",
  },
  ex11c: {
    code: 'class Employee:\n    def __init__(self, name, base_salary):\n        self.name = name\n        self.base_salary = base_salary\n\n    def monthly_pay(self):\n        return round(self.base_salary / 12, 2)\n\nclass Manager(Employee):\n    def __init__(self, name, base_salary, bonus):\n        super().__init__(name, base_salary)\n        self.bonus = bonus\n\n    def monthly_pay(self):\n        return round(super().monthly_pay() + self.bonus / 12, 2)',
    why: "Both <code>super()</code> calls are the same principle: the parent already solved part of the problem, so delegate to it. If payroll rules change (13 payments? withholding?), only <code>Employee.monthly_pay</code> changes and Manager inherits the fix automatically. Re-typing <code>base_salary / 12</code> inside Manager would compile fine, pass the tests, and quietly fork the logic — the most expensive kind of correct-looking code.",
  },
  ex11d: {
    code: 'from dataclasses import dataclass\n\n@dataclass\nclass Ticket:\n    id: int\n    title: str\n    priority: str = "P3"\n\nt1 = Ticket(1, "login broken")',
    why: "Three field declarations replace ~10 lines of hand-written <code>__init__</code>/<code>__repr__</code>/<code>__eq__</code> — and the generated versions stay in sync when you add a field, which hand-written ones famously don't. Use dataclasses for data-shaped classes; write classes by hand when behavior (methods, invariants) dominates, like BankAccount.",
  },

  /* ---------- Module 12 ---------- */
  ex12a: {
    code: 'def even_squares(limit):\n    for n in range(limit):\n        if n % 2 == 0:\n            yield n * n',
    why: "The <code>yield</code> makes this a generator factory: calling it runs ZERO body code, just builds a frozen sequence-in-waiting. Each consumer pull resumes the loop for exactly one value — so <code>sum(even_squares(10**8))</code> runs in flat memory while a list version would allocate gigabytes. Same loop you'd have written anyway; the laziness is free.",
  },
  ex12b: {
    code: 'players = [("ana", 3120), ("leo", 4550), ("rio", 2990), ("zoe", 4550)]\n\nstandings = sorted(players, key=lambda p: (-p[1], p[0]))\nchampion = standings[0][0]',
    why: "The tuple key encodes both rules at once: tuples compare element-by-element, so <code>-score</code> sorts high-first (negation flips direction for numbers) and the name breaks ties alphabetically. One sorted() call, deterministic order, no custom comparator gymnastics. This -value trick only works for numbers; for general multi-key sorts you can also sort twice (stable sort preserves earlier order).",
  },
  ex12c: {
    code: 'def batched(items, size):\n    """Yield lists of up to `size` elements from `items`."""\n    for i in range(0, len(items), size):\n        yield items[i:i + size]',
    why: "<code>range</code>'s step parameter does the chunk math (0, 3, 6, …) and slicing's edge-forgiveness handles the ragged tail — <code>items[6:9]</code> on a 7-list just returns one element, no IndexError, no special case. Two lines, fully general. (Python 3.12 added <code>itertools.batched</code> doing exactly this — you've just reimplemented stdlib, the best sign a utility is real.)",
  },
  ex12d: {
    code: 'raw_names = ["  ana diaz ", "LEO MARSH", "", "   ", "zoe lin", "ana diaz"]\n\nunique = {n.strip().title() for n in raw_names if n.strip()}\ncleaned = sorted(unique)',
    why: "One pass does strip + filter + normalize + dedupe: the <code>if n.strip()</code> clause evaluates the stripped value for truthiness (empty string = falsy = dropped), the expression re-strips and title-cases the survivors, and the set brackets eat the duplicate. <code>sorted()</code> converts back to a list with deterministic order. Pipelines like this are 90% of data cleaning.",
  },

  /* ---------- Module 13 ---------- */
  ex13a: {
    code: 'import re\n\nthread = ("Customer says refund for ORD-10234 was approved "\n          "but ORD-10999 is still pending. Also ORD-10234 shows twice?? "\n          "Ref: ticket 555 (not an order), card ending 4242.")\n\norder_ids = re.findall(r"ORD-\\d{5}", thread)\nunique_ids = sorted(set(order_ids))',
    why: "The pattern reads as the spec: literal <code>ORD-</code>, then exactly five digits (<code>\\d{5}</code>). It can't bite on 555 or 4242 because they lack the prefix — anchoring on distinctive literals is what keeps regexes precise. <code>findall</code> for the raw stream, <code>set</code> + <code>sorted</code> for the report: keep both, they answer different questions (volume vs. catalog).",
  },
  ex13b: {
    code: 'from collections import Counter\n\nlogs = [\n    "2026-06-09 09:12:01 INFO Service started",\n    "2026-06-09 09:15:22 INFO User login ok",\n    "2026-06-09 09:47:13 WARN High memory usage",\n    "2026-06-09 10:02:55 ERROR Payment gateway timeout",\n    "2026-06-09 10:05:09 INFO Order created",\n    "2026-06-09 10:07:41 ERROR Payment gateway timeout",\n    "2026-06-09 10:31:00 INFO Health check ok",\n    "2026-06-09 11:02:17 ERROR Disk full on /var",\n]\n\nlevel_counts = Counter(line.split()[2] for line in logs)\nbusiest_level = max(level_counts, key=level_counts.get)\nerror_rate = level_counts["ERROR"] / len(logs)',
    why: "Feeding a generator expression straight into <code>Counter</code> counts without ever materializing the list of levels — the Module 12 lesson applied. Counter is a dict subclass, so all dict tools work, plus niceties like <code>.most_common()</code>. You hand-rolled this with <code>.get(w, 0) + 1</code> in Module 6; knowing what the stdlib already productized is half of Python seniority.",
  },
  ex13c: {
    code: 'from datetime import date\n\ntoday = date(2026, 6, 10)\ndeadlines = {\n    "tax filing": "2026-06-08",\n    "demo for client": "2026-06-15",\n    "domain renewal": "2026-07-01",\n}\n\ndays_left = {task: (date.fromisoformat(d) - today).days for task, d in deadlines.items()}\noverdue = sorted([task for task, days in days_left.items() if days < 0])\nupcoming = {task: days for task, days in days_left.items() if days >= 0}\nnext_up = min(upcoming, key=upcoming.get)',
    why: "Strings become date objects at the boundary, then ALL math is object math — subtraction yields a timedelta whose <code>.days</code> is already signed, so 'overdue' falls out as negativity, no special-casing. Filtering <em>before</em> taking the min matters: without it, the overdue task (-2) would win the 'soonest' contest and the bot would nag about the past. Freezing <code>today</code> makes the logic testable — production swaps in <code>date.today()</code>.",
  },
  ex13d: {
    code: 'from collections import defaultdict\n\nfilenames = ["Report.PDF", "photo.jpg", "notes.txt", "archive.tar.gz",\n             "selfie.JPG", "todo.txt", "data.csv"]\n\nplan = defaultdict(list)\nfor name in filenames:\n    ext = name.rsplit(".", 1)[-1].lower()\n    plan[ext].append(name)\n\nbiggest_group = max(plan, key=lambda e: len(plan[e]))',
    why: "<code>rsplit(\".\", 1)</code> splits from the right exactly once, so multi-dot names like archive.tar.gz yield 'gz' — plain <code>split(\".\")</code> would need extra logic. <code>defaultdict(list)</code> removes the 'is this key new?' ceremony; grouping collapses to one append. Dry-run-then-execute (build the plan, review it, only then move files) is how grown-up automation avoids becoming a horror story.",
  },

  /* ---------- Module 14 ---------- */
  ex14a: {
    code: 'def binary_search(sorted_list, target):\n    """Index of target in sorted_list, or -1. O(log n)."""\n    low, high = 0, len(sorted_list) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if sorted_list[mid] == target:\n            return mid\n        if sorted_list[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1',
    why: "The invariant: the target, if present, is always inside <code>[low, high]</code>. Every update preserves that while shrinking the window, and the <code>&plusmn;1</code>s exclude the just-rejected mid (forget one and some inputs loop forever). <code>&lt;=</code> keeps single-element windows alive for their final check, and the empty list never enters the loop at all — three classic off-by-ones, each dodged by reasoning about the invariant instead of vibes.",
  },
  ex14b: {
    code: 'def insertion_sort(values):\n    """Return a NEW list, sorted ascending. Input must not change."""\n    result = list(values)\n    for i in range(1, len(result)):\n        j = i\n        while j > 0 and result[j - 1] > result[j]:\n            result[j - 1], result[j] = result[j], result[j - 1]\n            j -= 1\n    return result',
    why: "Invariant again: before step i, <code>result[:i]</code> is sorted; the while-walk slides element i left to its slot, restoring the invariant for i+1. The defensive <code>list(values)</code> copy honors the no-mutation contract — functions that quietly modify their arguments are landmines for callers. Now you've FELT O(n&sup2;): reverse-sorted input makes every element walk all the way home. Real code: <code>sorted()</code>, which is O(n log n) and battle-tested.",
  },
  ex14c: {
    code: 'project = {\n    "files": [120, 340],\n    "subfolders": {\n        "img":  {"files": [2048], "subfolders": {}},\n        "docs": {"files": [88, 12], "subfolders": {}},\n    },\n}\n\ndef total_size(folder):\n    size = sum(folder["files"])\n    for sub in folder["subfolders"].values():\n        size += total_size(sub)\n    return size',
    why: "The code is the data's shape: 'a folder's size is its files plus its subfolders' sizes' — recursion lets you write the definition and call it an implementation. The base case is implicit: an empty subfolders dict means the loop body never fires, so recursion bottoms out naturally. And note the trust move: we never trace the recursive calls — we assume the contract holds for children and verify it for one level. That's the recursive leap of faith, and it's rigorous, not hopeful.",
  },
  ex14d: {
    code: 'def is_balanced(text):\n    """True if (), [] and {} all nest correctly. Other chars ignored."""\n    pairs = {")": "(", "]": "[", "}": "{"}\n    stack = []\n    for ch in text:\n        if ch in "([{":\n            stack.append(ch)\n        elif ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n    return not stack',
    why: "The insight: a closer must match the MOST RECENT unmatched opener — last-in, first-out — and a list used with append/pop IS a stack. The two failure modes map to the two checks: <code>not stack</code> catches a closer with nothing open ('(]' after the pop, or ')' cold), the pop-mismatch catches wrong partners. The final <code>not stack</code> catches abandoned openers. Early returns keep it O(n) with instant rejection.",
  },

  /* ---------- Module 15 ---------- */
  ex15a: {
    code: 'def total_price(price: float, tax_rate: float, discount: float) -> float:\n    """Final price: base price plus proportional tax, minus a flat discount.\n\n    tax_rate is a fraction (0.13 means 13%); discount is an absolute amount.\n    """\n    return price + price * tax_rate - discount',
    why: "Identical bytecode-level behavior, transformed comprehension cost: the call site now documents itself (<code>total_price(100, 0.13, 5)</code> needs no archaeology). The docstring earns its keep by stating UNITS — fraction vs percent, flat vs proportional — exactly the ambiguities that cause real billing bugs. Renaming is the highest value-per-risk refactor that exists; do it freely and early.",
  },
  ex15b: {
    code: 'MIN_USERNAME_LEN = 3\nMIN_AGE = 13\n\ndef validate_signup(username, email, age):\n    errors = []\n    if len(username) < MIN_USERNAME_LEN:\n        errors.append("username too short")\n    if "@" not in email:\n        errors.append("invalid email")\n    if age < MIN_AGE:\n        errors.append("must be 13 or older")\n    return errors',
    why: "Three independent rules become three independent statements — adding rule #4 next sprint is one more block, not another nesting level. The behavioral upgrade is free: the flat version reports ALL problems at once (users fix their form in one pass, not three round-trips). Note the inversion from the nested original: validators read best when each check asks 'is this BROKEN?'. The named constants kill the magic numbers.",
  },
  ex15c: {
    code: 'def format_currency(amount, symbol="$"):\n    """Format a money amount like $1,234.50"""\n    return f"{symbol}{amount:,.2f}"\n\n# The regression suite — written FIRST, watched failing, kept forever:\nassert format_currency(0.5) == "$0.50"\nassert format_currency(1234.5) == "$1,234.50"\nassert format_currency(1000000) == "$1,000,000.00"\nassert format_currency(9.9, symbol="EUR ") == "EUR 9.90"',
    why: "The bug: <code>round()</code> + <code>str()</code> gives '0.5' — rounding is math, not formatting. The format spec <code>:,.2f</code> does display work: comma groups thousands, .2f pins two decimals. The deeper lesson is the workflow — failing test first proves the test can catch the bug; fix second; the asserts stay in the file as a permanent tripwire. That loop (red, green, keep) is test-driven development in miniature.",
  },

  /* ---------- Module 16 ---------- */
  ex16a: {
    code: 'import numpy as np\n\ntemps_c = np.array([18.4, 21.0, 19.6, 22.3, 17.8, 20.1])\n\ntemps_f = temps_c * 9 / 5 + 32\nmean_c = temps_c.mean()\nmax_c = temps_c.max()\nhot = temps_c[temps_c > 20]',
    why: "Line 1 of the answers is the entire vectorization thesis: the formula is written ONCE, mathematically, and applies element-wise at C speed — no loop, no index, no off-by-one to even be possible. The mask line composes a comparison (boolean array) with indexing (keep the Trues) into a filter that reads like the requirement: temps over 20.",
  },
  ex16b: {
    code: 'import numpy as np\n\nreadings = np.array([10, 11, 9, 10, 12, 11, 10, 45, 11, 10])\n\nthreshold = readings.mean() + 2 * readings.std()\nmask = readings > threshold\nanomalies = readings[mask]\nn_anomalies = int(mask.sum())\nanomaly_rate = float(mask.mean())',
    why: "Computing the mask once and reusing it three ways is the idiom: as a filter (indexing), a counter (True sums as 1), and a rate (mean of 0s and 1s = fraction). The mean+2&sigma; rule assumes roughly bell-shaped noise — crude but a real first-pass detector. Critical-thinking footnote: the spike itself inflates the mean and std it's judged against; robust versions use the median for exactly that reason.",
  },
  ex16c: {
    code: 'import numpy as np\n\nbase_prices = np.array([10.0, 20.0, 30.0])\nrates = np.array([0.00, 0.08, 0.15])\n\ngrid = base_prices * (1 + rates[:, None])\nnormalized = (base_prices - base_prices.min()) / (base_prices.max() - base_prices.min())',
    why: "<code>rates[:, None]</code> reshapes (3,) into a (3,1) column; against the (3,) price row, broadcasting stretches both into (3,3) — every rate meets every price, no nested loops, no preallocation. The normalize expression maps min&rarr;0 and max&rarr;1 linearly; it's the standard feature-scaling move you'll reuse in ML (and it divides by zero if all values are equal — production code guards that).",
  },

  /* ---------- Module 17 ---------- */
  ex17a: {
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "product":    ["espresso", "latte", "mocha", "scone", "muffin", "sandwich"],\n    "category":   ["drink", "drink", "drink", "food", "food", "food"],\n    "qty":        [120, 90, 60, 75, 40, 55],\n    "unit_price": [2.50, 3.75, 4.25, 2.00, 2.50, 5.50],\n})\n\ndf["revenue"] = df["qty"] * df["unit_price"]\ntotal_revenue = float(df["revenue"].sum())\nn_drinks = int((df["category"] == "drink").sum())',
    why: "Column arithmetic is NumPy vectorization wearing labels — one line creates the whole revenue column. The <code>n_drinks</code> line is worth savoring: a comparison on a column yields a boolean Series, and summing booleans counts the Trues. The explicit <code>float()</code>/<code>int()</code> casts convert NumPy scalar types to plain Python — a habit that prevents subtle type surprises at system boundaries (JSON, databases, tests).",
  },
  ex17b: {
    code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "product":    ["espresso", "latte", "mocha", "scone", "muffin", "sandwich"],\n    "category":   ["drink", "drink", "drink", "food", "food", "food"],\n    "qty":        [120, 90, 60, 75, 40, 55],\n    "unit_price": [2.50, 3.75, 4.25, 2.00, 2.50, 5.50],\n})\ndf["revenue"] = df["qty"] * df["unit_price"]\n\nrevenue_by_cat = df.groupby("category")["revenue"].sum()\nbest_category = revenue_by_cat.idxmax()\nbest_product = df.loc[df["revenue"].idxmax(), "product"]',
    why: "Read the groupby chain aloud and it's the business question: group by category, take revenue, sum. <code>idxmax</code> is the find-the-winner tool — on the grouped Series its index IS the category name; on the raw column it returns a row label, which <code>df.loc[label, \"product\"]</code> turns into a name. Espresso sold the most units, latte made the most money — metrics disagree, and choosing the right one is the analyst's actual job.",
  },
  ex17c: {
    code: 'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    "product":    ["espresso", None, "mocha", "scone"],\n    "qty":        [10, 5, np.nan, 8],\n    "unit_price": [2.50, 3.75, 4.25, 2.00],\n})\n\ndf = df.dropna(subset=["product"])\ndf["qty"] = df["qty"].fillna(0).astype(int)\ndf["revenue"] = df["qty"] * df["unit_price"]\ntotal_revenue = float(df["revenue"].sum())\nrows_kept = int(len(df))',
    why: "Order encodes policy: dropping the unusable row FIRST means the fillna can't resurrect it. Each missing value got a <em>different</em> treatment because each means something different — no product = unidentifiable sale (drop), no qty = sale happened but unmeasured (fill 0, per stated policy). The <code>.astype(int)</code> works only after fillna: NaN is a float and an int column can't hold it. Cleaning is a sequence of small domain decisions, not one magic call.",
  },

  /* ---------- Module 18 ---------- */
  ex18a: {
    code: 'from sklearn.linear_model import LinearRegression\n\nX = [[15], [18], [20], [22], [24], [26], [28], [30], [32], [34]]\ny = [57, 69, 80, 91, 98, 112, 119, 130, 141, 148]\n\nmodel = LinearRegression()\nmodel.fit(X, y)\n\nr2 = model.score(X, y)\nslope = float(model.coef_[0])\npredicted_25 = float(model.predict([[25]])[0])',
    why: "Four lines of ritual: choose, fit, score, predict. The slope (~4.9 drinks per degree) is the interpretable payoff of linear models — you can explain the business meaning to the owner in one sentence. Honesty caveat baked into the exercise: scoring on training data was acceptable ONLY because we acknowledged it; the next exercise does it right. Also note <code>predict</code>'s input shape: a list of rows, because models are built to predict batches.",
  },
  ex18b: {
    code: 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_iris(return_X_y=True)\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.25, random_state=42)\n\nmodel = KNeighborsClassifier(n_neighbors=3)\nmodel.fit(X_train, y_train)\n\ny_pred = model.predict(X_test)\naccuracy = float(model.score(X_test, y_test))',
    why: "The discipline is the deliverable: split BEFORE fitting, fit on train only, score on test only — the 38 held-out flowers are a rehearsal for flowers that don't exist yet, which is the only thing a model is for. <code>random_state=42</code> pins the shuffle so results reproduce (science!) — vary it and watch accuracy wobble a little; that wobble is why serious evaluation uses cross-validation. k-NN itself has no training math at all: it memorizes and votes — a useful reminder that 'model' just means 'function fitted to data'.",
  },
  ex18c: {
    code: 'from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = make_classification(n_samples=300, n_features=20, n_informative=3,\n                           flip_y=0.2, random_state=0)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\ndeep = DecisionTreeClassifier(random_state=0)\ndeep.fit(X_train, y_train)\ntrain_acc_deep = deep.score(X_train, y_train)\ntest_acc_deep = deep.score(X_test, y_test)\ngap_deep = train_acc_deep - test_acc_deep\n\nshallow = DecisionTreeClassifier(max_depth=3, random_state=0)\nshallow.fit(X_train, y_train)\ntrain_acc_shallow = shallow.score(X_train, y_train)\ntest_acc_shallow = shallow.score(X_test, y_test)\ngap_shallow = train_acc_shallow - test_acc_shallow',
    why: "The unrestricted tree scores ~100% on training data <em>that contains 20% wrong labels</em> — perfect recall of noise, i.e., memorization, exposed by the train−test gap. Capping depth at 3 removes the capacity to memorize, forcing the tree to keep only patterns that repeat — worse on train, similar-or-better on test, small gap. That tradeoff (capacity vs. generalization) has a name — the bias-variance tradeoff — and managing it is most of applied ML. The gap is your everyday diagnostic: compute it for every model you ever train.",
  },

  /* ---------- Module 19 ---------- */
  ex19a: {
    code: 'from collections import Counter\n\nLOG = """2026-06-09 09:12:01 INFO 10.0.0.5 Service started\n2026-06-09 09:15:22 INFO 10.0.0.8 User login ok\n2026-06-09 09:47:13 WARN 10.0.0.5 High memory usage\n2026-06-09 10:02:55 ERROR 10.0.0.9 Payment gateway timeout\n2026-06-09 10:05:09 INFO 10.0.0.8 Order created\n2026-06-09 10:07:41 ERROR 10.0.0.9 Payment gateway timeout\n2026-06-09 10:31:00 INFO 10.0.0.5 Health check ok\n2026-06-09 11:00:02 WARN 10.0.0.8 Slow query 1200ms\n2026-06-09 11:02:17 ERROR 10.0.0.5 Disk full on /var\n2026-06-09 11:02:45 INFO 10.0.0.8 Retry scheduled\n2026-06-09 11:03:00 INFO 10.0.0.8 Retry succeeded\n2026-06-09 11:59:59 INFO 10.0.0.8 Nightly job queued"""\n\ndef parse_line(line):\n    """Split one log line into its five fields."""\n    date, time, level, ip, message = line.split(" ", 4)\n    return {"date": date, "time": time, "level": level, "ip": ip, "message": message}\n\nentries = [parse_line(line) for line in LOG.splitlines()]\n\ncount_by_level = Counter(e["level"] for e in entries)\ntop_ip = Counter(e["ip"] for e in entries).most_common(1)[0][0]\nbusiest_hour = Counter(e["time"][:2] for e in entries).most_common(1)[0][0]\nerror_messages = [e["message"] for e in entries if e["level"] == "ERROR"]',
    why: "One small parser turns chaos into structure, and every question downstream becomes a one-liner over dicts — that's the architecture lesson: <strong>parse once, analyze many</strong>. <code>split(\" \", 4)</code>'s maxsplit protects messages containing spaces (most of them). Three Counters answer three 'most common' questions identically; <code>e[\"time\"][:2]</code> shows that sometimes string surgery beats full datetime parsing when you only need the hour. The 11 o'clock cluster + 'Disk full' is the kind of correlation this tool exists to surface.",
  },
  ex19b: {
    code: 'import pandas as pd\nimport io\n\nCSV = """date,product,category,qty,unit_price\n2026-06-05,espresso,drink,30,2.50\n2026-06-05,latte,drink,20,3.75\n2026-06-05,scone,food,10,2.00\n2026-06-06,espresso,drink,40,2.50\n2026-06-06,mocha,drink,25,4.25\n2026-06-06,muffin,food,30,2.50\n2026-06-06,sandwich,food,20,5.50\n2026-06-07,latte,drink,35,3.75\n2026-06-07,espresso,drink,25,2.50\n2026-06-07,scone,food,25,2.00"""\n\ndf = pd.read_csv(io.StringIO(CSV))\ndf["revenue"] = df["qty"] * df["unit_price"]\n\ntotal_revenue = float(df["revenue"].sum())\ndaily = df.groupby("date")["revenue"].sum()\nbest_day = daily.idxmax()\nrevenue_by_category = df.groupby("category")["revenue"].sum()\ntop_product_by_qty = df.groupby("product")["qty"].sum().idxmax()\navg_order_value = float(df["revenue"].mean())',
    why: "After one computed column, every Monday question is a groupby chain — and each reads aloud as the question itself ('group by date, sum revenue, which index is max?'). Note <code>top_product_by_qty</code> groups before idxmax because espresso's units are SPREAD across three days; idxmax on raw rows would find the single biggest line item instead (latte's 35). Aggregation level is a correctness decision, not a style one. This 20-line script replaces the owner's hour of spreadsheet clicking, every week, forever — that's the ROI of the whole course.",
  },
  ex19c: {
    code: 'from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndata = load_iris()\nX, y = data.data, data.target\n\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.2, random_state=42)\n\nmodel = LogisticRegression(max_iter=500)\nmodel.fit(X_train, y_train)\naccuracy = float(model.score(X_test, y_test))\n\ndef predict_species(sepal_l, sepal_w, petal_l, petal_w):\n    """Name the species for one measured flower."""\n    row = [[sepal_l, sepal_w, petal_l, petal_w]]\n    class_index = model.predict(row)[0]\n    return str(data.target_names[class_index])',
    why: "The pipeline ends where every real ML feature ends: a clean function with a human interface — measurements in, species NAME out, the class-index plumbing hidden inside. That translation layer (<code>target_names[index]</code>) is unglamorous and essential; models speak integers, products speak words. From here, shipping this means: validation on the inputs (Module 9), the function behind an API, the model retrained as data grows — you have every piece except the web framework, and that's a weekend, not a course.",
  },
});
