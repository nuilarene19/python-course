/* ============================================================
   PART III — APPLIED PYTHON (Modules 10–13)
   ============================================================ */

/* ---------------- MODULE 10 ---------------- */
COURSE.register({
  id: "m10", num: 10,
  title: "Files, CSV & JSON",
  tagline: "Programs forget everything when they exit — persistence is how data survives, and how systems talk.",
  minutes: 60,
  goals: [
    "Read and write text files safely with <code>with open(...)</code>",
    "Explain what a context manager guarantees and why it matters",
    "Parse CSV with the <code>csv</code> module and structured data with <code>json</code>",
    "Map between Python types and JSON types fluently",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>with open(...): the only way you'll write it</h3>",
    "<pre class='code'><code>with open(\"shopping.txt\", \"w\") as f:    <span class='cm'># \"w\" = write (replaces!), \"r\" = read, \"a\" = append</span>\n    f.write(\"oat milk\\n\")               <span class='cm'># write() does NOT add newlines for you</span>\n    f.write(\"coffee beans\\n\")\n\nwith open(\"shopping.txt\") as f:          <span class='cm'># mode defaults to \"r\"</span>\n    for line in f:                        <span class='cm'># files are iterable, line by line</span>\n        item = line.strip()               <span class='cm'># lines arrive with their \\n attached — strip it</span></code></pre>",
    "<p>The <code>with</code> statement makes <code>open</code> a <strong>context manager</strong>: whatever happens inside the block — success, early return, even an exception — the file is <em>guaranteed</em> closed at the end. Without it, an exception between open and close leaks the file handle, and buffered writes may never reach disk. This guarantee-cleanup pattern is everywhere in professional Python (files, locks, database connections).</p>",
    "<div class='callout warn'><span class='co-title'>Mode \"w\" is a chainsaw</span>Opening a file in <code>\"w\"</code> mode truncates it to empty <em>immediately</em> — before you write anything. Point it at the wrong path and the data is simply gone. <code>\"a\"</code> appends, <code>\"x\"</code> refuses to overwrite (fails if the file exists). Choose deliberately.</div>",
    "<div class='callout note'><span class='co-title'>Where do these files go?</span>In this course Python runs in your browser, so files land in a temporary in-memory filesystem that vanishes on reload — perfect for practice, zero risk. The code is byte-for-byte identical on a real machine, where files persist.</div>",

    "<h3>Reading patterns and the memory question</h3>",
    "<pre class='code'><code>text = f.read()           <span class='cm'># whole file as ONE string</span>\nlines = f.readlines()     <span class='cm'># whole file as a list of lines</span>\nfor line in f: ...        <span class='cm'># ONE line in memory at a time</span></code></pre>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A log file is 8 GB; your laptop has 16 GB of RAM. Which pattern do you use to count its ERROR lines, and why do the others fail? <details><summary>Reveal</summary>Iterate line by line — memory stays flat at one line regardless of file size. <code>read()</code> and <code>readlines()</code> try to hold all 8 GB at once; with Python object overhead, <code>readlines()</code> can need 3&times; the file size and your machine grinds into swap. Streaming beats loading. This instinct scales straight into data engineering.</details></div>",

    "<h3>CSV: spreadsheets as text</h3>",
    "<p>Comma-separated values look trivially splittable — until a field contains a comma (<code>\"Beans, dark roast\"</code>) or a quote. The <code>csv</code> module handles the edge cases that naive <code>split(\",\")</code> gets wrong:</p>",
    "<pre class='code'><code>import csv\nwith open(\"sales.csv\", newline=\"\") as f:\n    for row in csv.DictReader(f):              <span class='cm'># each row: a dict keyed by the header line</span>\n        revenue = int(row[\"qty\"]) * float(row[\"price\"])   <span class='cm'># CSV values are ALL strings — you type them</span></code></pre>",

    "<h3>JSON: the language APIs speak</h3>",
    "<p>JSON (JavaScript Object Notation) is the universal format for configs and web APIs — and it maps almost one-to-one onto Python:</p>",
    "<table class='tbl'><tr><th>JSON</th><th>Python</th><th>JSON</th><th>Python</th></tr>",
    "<tr><td><code>{\"a\": 1}</code></td><td>dict</td><td><code>true / false</code></td><td><code>True / False</code></td></tr>",
    "<tr><td><code>[1, 2]</code></td><td>list</td><td><code>null</code></td><td><code>None</code></td></tr>",
    "<tr><td><code>\"text\"</code></td><td>str</td><td><code>3 / 3.5</code></td><td>int / float</td></tr></table>",
    "<pre class='code'><code>import json\nconfig = json.loads(text)               <span class='cm'># string -&gt; Python objects (\"s\" = string)</span>\ntext = json.dumps(config, indent=2)     <span class='cm'># Python -&gt; pretty string</span>\njson.dump(config, f, indent=2)          <span class='cm'># straight into an open file (no \"s\")</span>\nconfig = json.load(f)                   <span class='cm'># straight from an open file</span></code></pre>",
    "<p>Limits worth knowing: JSON has no tuples (they become lists), no sets, no dates (you stringify them), and dict keys must be strings. <code>loads</code>/<code>dumps</code> for strings, <code>load</code>/<code>dump</code> for files — the trailing <code>s</code> is the tell.</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Configuration belongs in files (JSON, TOML), not hardcoded constants sprinkled through the code. The pattern you'll build below — <em>defaults dict, merged with whatever the user's file provides</em> — is how real apps stay both configurable and runnable out of the box.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex10a", title: "Shopping list, persisted", difficulty: "easy",
      context: "Your first persistent feature: the shopping list app must survive a restart. Write the list to disk, then prove the round-trip by reading it back.",
      task: "<p>1) Write the three items in <code>to_save</code> to a file <code>shopping.txt</code>, one per line.<br>2) Read the file back into a list <code>items</code> (newline-free!). Use one <code>with</code> block for each phase.</p>",
      starter: "to_save = [\"oat milk\", \"coffee beans\", \"filters\"]\n\n# phase 1: write — one item per line (f.write needs the \\n)\n# with open(\"shopping.txt\", \"w\") as f:\n#     ...\n\n# phase 2: read back into a clean list\n# items = []\n# with open(\"shopping.txt\") as f:\n#     ...\n",
      hints: [
        "Writing: f.write(item + \"\\n\") inside a loop over to_save.",
        "Reading: for line in f: items.append(line.strip())",
        "A comprehension works too: items = [line.strip() for line in f]",
      ],
      tests: [
        { desc: "file exists with all three items", code: "with open(\"shopping.txt\") as _f:\n    _content = _f.read()\nassert \"oat milk\" in _content and \"filters\" in _content, \"file missing items\"" },
        { desc: "items round-tripped exactly", code: "assert items == [\"oat milk\", \"coffee beans\", \"filters\"], f\"got {items} — newlines stripped?\"" },
      ],
    },
    {
      id: "ex10b", title: "Sales CSV cruncher", difficulty: "medium",
      context: "Head office mails a daily sales CSV. The owner asks two questions every single morning: how much did we make, and what's the best seller? Time to stop answering by hand.",
      task: "<p>The starter writes <code>sales.csv</code> for you. Parse it with <code>csv.DictReader</code> and compute <code>total_revenue</code> (sum of qty &times; unit_price per row) and <code>best_product</code> — the product with the highest revenue. Remember: every CSV value arrives as a string.</p>",
      starter: "import csv\n\n# --- given: today's export lands on disk ---\nwith open(\"sales.csv\", \"w\", newline=\"\") as f:\n    f.write(\"product,qty,unit_price\\n\")\n    f.write(\"espresso,4,2.50\\n\")\n    f.write(\"latte,3,3.75\\n\")\n    f.write(\"scone,5,2.00\\n\")\n\n# --- your part ---\n# total_revenue = ...\n# best_product = ...   # hint: build a {product: revenue} dict, then max(d, key=d.get)\n",
      hints: [
        "with open(\"sales.csv\", newline=\"\") as f: rows = list(csv.DictReader(f))",
        "Per-row revenue: int(row[\"qty\"]) * float(row[\"unit_price\"]) — the conversions are NOT optional.",
        "revenues = {row[\"product\"]: int(row[\"qty\"]) * float(row[\"unit_price\"]) for row in rows}, then max(revenues, key=revenues.get).",
      ],
      tests: [
        { desc: "total revenue is 31.25", code: "assert abs(total_revenue - 31.25) < 1e-9, f\"got {total_revenue} — qty x unit_price per row, summed\"" },
        { desc: "best product is latte (11.25)", code: "assert best_product == \"latte\", f\"got {best_product!r} — highest REVENUE, not highest qty\"" },
      ],
    },
    {
      id: "ex10c", title: "Settings with sane defaults", difficulty: "medium",
      context: "Your app ships with default settings; users override only what they care about — that's how every serious tool works (look at VS Code's settings.json). A user's partial config just arrived from their account.",
      task: "<p>1) Parse <code>user_json</code> with <code>json.loads</code>.<br>2) Build <code>merged</code>: all defaults, with the user's values winning on conflict (dict-merge idiom: <code>{**defaults, **user}</code>).<br>3) Save <code>merged</code> to <code>config.json</code> with <code>indent=2</code>, then reload it into <code>reloaded</code> to prove the round-trip.</p>",
      starter: "import json\n\ndefaults = {\"theme\": \"light\", \"autosave\": True, \"font_size\": 14, \"language\": \"en\"}\nuser_json = '{\"theme\": \"dark\", \"font_size\": 16}'\n\n# user = ...\n# merged = ...\n# with open(\"config.json\", \"w\") as f: ...\n# with open(\"config.json\") as f: reloaded = ...\n",
      hints: [
        "{**defaults, **user} — later spreads win, so put user second.",
        "json.dump(merged, f, indent=2) writes to the open file; json.load(f) reads back.",
        "True in Python becomes true in the JSON file — and back again on load.",
      ],
      tests: [
        { desc: "user overrides win", code: "assert merged[\"theme\"] == \"dark\" and merged[\"font_size\"] == 16, f\"got {merged}\"" },
        { desc: "untouched defaults survive", code: "assert merged[\"autosave\"] is True and merged[\"language\"] == \"en\", f\"got {merged}\"" },
        { desc: "round-trip through disk is lossless", code: "assert reloaded == merged, \"reloaded config differs — did you dump and load the same structure?\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "File Handling · JSON", url: "https://www.w3schools.com/python/python_file_handling.asp" },
    { type: "doc", label: "csv and json modules (official)", url: "https://docs.python.org/3/library/json.html" },
    { type: "book", label: "Automate the Boring Stuff — ch. 9–10 · Python Crash Course — ch. 10" },
  ],
});

/* ---------------- MODULE 11 ---------------- */
COURSE.register({
  id: "m11", num: 11,
  title: "Object-Oriented Python",
  tagline: "Bundle state with behavior: classes, dunder methods, inheritance vs composition, and dataclasses.",
  minutes: 80,
  goals: [
    "Design classes with <code>__init__</code>, methods, and validation",
    "Demystify <code>self</code> and the dunder protocol (<code>__repr__</code>, <code>__eq__</code>)",
    "Use inheritance with <code>super()</code> — and know when composition is better",
    "Cut boilerplate with <code>@dataclass</code>",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Why classes exist</h3>",
    "<p>You've been juggling parallel data: <code>balance</code> here, <code>owner</code> there, and a loose <code>withdraw()</code> that must be handed both — and nothing stops other code from setting <code>balance = -500</code> directly. A class <strong>bundles the state with the behavior that guards it</strong>:</p>",
    "<pre class='code'><code>class BankAccount:\n    def __init__(self, owner, balance=0.0):   <span class='cm'># runs at creation time</span>\n        self.owner = owner                      <span class='cm'># attributes live on self</span>\n        self.balance = balance\n\n    def deposit(self, amount):                  <span class='cm'># behavior next to the data it protects</span>\n        if amount &lt;= 0:\n            raise ValueError(\"deposit must be positive\")\n        self.balance += amount\n        return self.balance\n\nacct = BankAccount(\"Ana\", 100.0)               <span class='cm'># an INSTANCE — its own owner and balance</span>\nacct.deposit(50)                                <span class='cm'># 150.0</span></code></pre>",
    "<p>The class is the blueprint; each instance is one concrete account. <strong><code>self</code> is simply “the instance being operated on”</strong> — <code>acct.deposit(50)</code> is sugar for <code>BankAccount.deposit(acct, 50)</code>. Python makes the receiver explicit where other languages hide it behind an implicit <code>this</code>. Write <code>self</code> first in every method signature and move on; a week from now it'll feel obvious.</p>",

    "<h3>Dunder methods: plugging into Python's protocols</h3>",
    "<p>Why does <code>len(\"abc\")</code> work? Because <code>str</code> implements <code>__len__</code>. Double-underscore (“dunder”) methods are how your objects join Python's built-in vocabulary:</p>",
    "<pre class='code'><code>class Product:\n    def __init__(self, name, price):\n        self.name, self.price = name, price\n\n    def __repr__(self):                          <span class='cm'># how it shows in print() and the console</span>\n        return f\"Product({self.name!r}, {self.price})\"\n\n    def __eq__(self, other):                     <span class='cm'># what == means for Products</span>\n        return self.name.lower() == other.name.lower()</code></pre>",
    "<p>Without <code>__repr__</code> you get the useless <code>&lt;Product object at 0x7f3a&gt;</code>; without <code>__eq__</code>, <code>==</code> compares identity (same object in memory), not meaning. Rule of thumb: every class you keep deserves a <code>__repr__</code> — your debugging self will thank you.</p>",

    "<h3>Properties: computed attributes with no parentheses</h3>",
    "<pre class='code'><code>class Product:\n    ...\n    @property\n    def stock_value(self):                       <span class='cm'># derived from other attributes</span>\n        return self.price * self.qty\n\np.stock_value      <span class='cm'># 52.0 — reads like data, computes like a method</span></code></pre>",
    "<p>Use a property when a value is <em>derived</em> — storing it separately invites it to drift out of sync with its sources.</p>",

    "<h3>Inheritance — and its limits</h3>",
    "<pre class='code'><code>class Employee:\n    def __init__(self, name, base_salary):\n        self.name, self.base_salary = name, base_salary\n    def monthly_pay(self):\n        return round(self.base_salary / 12, 2)\n\nclass Manager(Employee):                          <span class='cm'># Manager IS-A Employee</span>\n    def __init__(self, name, base_salary, bonus):\n        super().__init__(name, base_salary)       <span class='cm'># delegate the shared setup upward</span>\n        self.bonus = bonus\n    def monthly_pay(self):                        <span class='cm'># override, but REUSE the parent's logic</span>\n        return round(super().monthly_pay() + self.bonus / 12, 2)</code></pre>",
    "<p>Inheritance models a true <strong>is-a</strong> relationship: a Manager is an Employee, usable anywhere an Employee is expected. <code>super()</code> reaches the parent's version so overrides extend instead of duplicate.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>Should class <code>Car</code> inherit from class <code>Engine</code>? <details><summary>Reveal</summary>No — a car is not a kind of engine; it <em>has</em> one. That's <strong>composition</strong>: <code>self.engine = Engine()</code> inside Car's <code>__init__</code>. The test is the sentence: “X is a Y” &rarr; inheritance; “X has a Y” &rarr; composition. When in doubt, compose — deep inheritance trees are rigid and famously painful to refactor (“prefer composition over inheritance” is decades-old hard-won wisdom). And Python often needs neither: <em>duck typing</em> means any object with the right methods works, no family tree required.</details></div>",

    "<h3>Dataclasses: the boilerplate killer</h3>",
    "<pre class='code'><code>from dataclasses import dataclass\n\n@dataclass\nclass Ticket:\n    id: int\n    title: str\n    priority: str = \"P3\"        <span class='cm'># defaults welcome</span>\n\nTicket(1, \"login broken\")       <span class='cm'># __init__, __repr__ and __eq__: all auto-generated</span></code></pre>",
    "<p>For classes that are mostly data, <code>@dataclass</code> writes <code>__init__</code>, <code>__repr__</code> and <code>__eq__</code> from the field declarations. Modern Python uses them constantly.</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Not everything deserves a class. A function with no state is better as a function; two dicts don't need a manager. Reach for a class when <em>data and the rules protecting it</em> must travel together (account + overdraft rule), or when you genuinely need many instances. “Tell, don't ask”: prefer <code>acct.withdraw(50)</code> — the object enforces its rules — over asking for <code>acct.balance</code>, deciding outside, and writing back.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex11a", title: "BankAccount with guardrails", difficulty: "medium",
      context: "The fintech you joined had a 'negative balance incident' last quarter — code all over the app was editing balances directly. Your class must make invalid states impossible to reach through the public methods.",
      task: "<p>Build <code>BankAccount</code>: constructor takes <code>owner</code> and optional <code>balance</code> (default 0.0). <code>deposit(amount)</code> and <code>withdraw(amount)</code> both raise <code>ValueError</code> for amounts &le; 0; <code>withdraw</code> also raises <code>ValueError</code> on overdraw. Both return the new balance.</p>",
      starter: "class BankAccount:\n    def __init__(self, owner, balance=0.0):\n        pass  # store both on self\n\n    def deposit(self, amount):\n        pass  # guard, mutate, return self.balance\n\n    def withdraw(self, amount):\n        pass  # two guards, mutate, return self.balance\n",
      hints: [
        "__init__: self.owner = owner; self.balance = balance",
        "Guards first: if amount <= 0: raise ValueError(\"amount must be positive\")",
        "Overdraw guard: if amount > self.balance: raise ValueError(\"insufficient funds\")",
      ],
      tests: [
        { desc: "deposit and withdraw move the balance", code: "_a = BankAccount(\"Ana\", 100.0)\nassert _a.deposit(50) == 150.0 and _a.withdraw(30) == 120.0\nassert _a.balance == 120.0" },
        { desc: "non-positive amounts are rejected", code: "_a = BankAccount(\"Ana\")\ntry:\n    _a.deposit(-5)\n    assert False, \"expected ValueError for negative deposit\"\nexcept ValueError:\n    pass" },
        { desc: "overdraw is rejected and balance untouched", code: "_a = BankAccount(\"Ana\", 50.0)\ntry:\n    _a.withdraw(80)\n    assert False, \"expected ValueError on overdraw\"\nexcept ValueError:\n    pass\nassert _a.balance == 50.0, \"failed withdraw must not change the balance\"" },
      ],
    },
    {
      id: "ex11b", title: "Product with dunder powers", difficulty: "medium",
      context: "The catalog team keeps printing products for debugging and comparing them across data sources where capitalization differs ('Mug' vs 'MUG'). Make the class speak Python natively.",
      task: "<p>Build <code>Product(name, price, qty)</code> with:</p><ul><li>a <code>stock_value</code> <strong>property</strong> returning <code>price * qty</code></li><li><code>__repr__</code> that includes at least the name</li><li><code>__eq__</code> comparing by name, case-insensitively</li></ul>",
      starter: "class Product:\n    def __init__(self, name, price, qty):\n        pass\n\n    # @property\n    # def stock_value(self): ...\n\n    # def __repr__(self): ...\n\n    # def __eq__(self, other): ...\n",
      hints: [
        "@property goes directly above def stock_value(self): — then call it WITHOUT parentheses.",
        "__repr__ must RETURN a string: return f\"Product({self.name!r}, {self.price}, {self.qty})\"",
        "__eq__: return self.name.lower() == other.name.lower()",
      ],
      tests: [
        { desc: "stock_value property computes price x qty", code: "_p = Product(\"Mug\", 13.0, 4)\nassert _p.stock_value == 52.0, f\"got {_p.stock_value}\"" },
        { desc: "repr is debug-friendly", code: "_p = Product(\"Mug\", 13.0, 4)\nassert \"Mug\" in repr(_p) and \"object at\" not in repr(_p), f\"repr is {repr(_p)!r}\"" },
        { desc: "equality ignores case", code: "assert Product(\"mug\", 1, 1) == Product(\"MUG\", 9, 9), \"same name (any case) -> equal\"\nassert not (Product(\"mug\", 1, 1) == Product(\"plate\", 1, 1))" },
      ],
    },
    {
      id: "ex11c", title: "Payroll inheritance", difficulty: "medium",
      context: "Payroll computes monthly pay for everyone; managers additionally get their bonus spread across the year. The 12-month division logic must live in exactly ONE place — that's the whole point.",
      task: "<p>Build <code>Employee(name, base_salary)</code> with <code>monthly_pay()</code> returning <code>base_salary / 12</code> rounded to 2 decimals. Then <code>Manager(name, base_salary, bonus)</code> extending it: same monthly pay <em>plus</em> <code>bonus / 12</code>, also rounded — calling <code>super()</code> for both <code>__init__</code> and the pay logic.</p>",
      starter: "class Employee:\n    def __init__(self, name, base_salary):\n        pass\n\n    def monthly_pay(self):\n        pass\n\nclass Manager(Employee):\n    def __init__(self, name, base_salary, bonus):\n        pass  # super().__init__(...), then store bonus\n\n    def monthly_pay(self):\n        pass  # reuse super().monthly_pay()\n",
      hints: [
        "Manager.__init__: super().__init__(name, base_salary) then self.bonus = bonus.",
        "Manager.monthly_pay: return round(super().monthly_pay() + self.bonus / 12, 2)",
        "If you typed base_salary / 12 inside Manager, you've duplicated the logic — the test can't see it, but you can.",
      ],
      tests: [
        { desc: "employee pay", code: "assert Employee(\"Ana\", 60000).monthly_pay() == 5000.0" },
        { desc: "manager pay includes spread bonus", code: "_m = Manager(\"Leo\", 60000, 12000)\nassert _m.monthly_pay() == 6000.0, f\"got {_m.monthly_pay()}\"" },
        { desc: "a Manager IS an Employee", code: "assert isinstance(Manager(\"Leo\", 60000, 12000), Employee), \"Manager should inherit from Employee\"" },
      ],
    },
    {
      id: "ex11d", title: "Dataclass speed-run", difficulty: "easy",
      context: "The ticketing microservice passes little record objects around all day. Hand-writing __init__, __repr__ and __eq__ for each is exactly the boilerplate dataclasses kill.",
      task: "<p>Define a <code>@dataclass</code> named <code>Ticket</code> with typed fields <code>id: int</code>, <code>title: str</code>, and <code>priority: str</code> defaulting to <code>\"P3\"</code>. Then create <code>t1 = Ticket(1, \"login broken\")</code>.</p>",
      starter: "from dataclasses import dataclass\n\n# @dataclass\n# class Ticket:\n#     ...\n\n# t1 = Ticket(1, \"login broken\")\n",
      hints: [
        "Fields are declared with type annotations in the class body — no __init__ needed.",
        "Defaulted fields must come after non-defaulted ones.",
      ],
      tests: [
        { desc: "constructor and default work", code: "assert t1.id == 1 and t1.title == \"login broken\" and t1.priority == \"P3\"" },
        { desc: "equality came free", code: "assert Ticket(1, \"login broken\") == t1, \"dataclasses generate __eq__ from the fields\"" },
        { desc: "it's a real dataclass", code: "import dataclasses\nassert dataclasses.is_dataclass(Ticket), \"add the @dataclass decorator\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Classes/Objects · Inheritance", url: "https://www.w3schools.com/python/python_classes.asp" },
    { type: "doc", label: "Classes (official tutorial) · dataclasses module", url: "https://docs.python.org/3/tutorial/classes.html" },
    { type: "book", label: "Python Crash Course — ch. 9 · Fluent Python — part III (the deep end, later)" },
  ],
});

/* ---------------- MODULE 12 ---------------- */
COURSE.register({
  id: "m12", num: 12,
  title: "Iterators, Generators & Functional Tools",
  tagline: "Lazy evaluation, yield, sorted(key=...) and friends — process a million records without holding a million records.",
  minutes: 70,
  goals: [
    "Explain the iteration protocol that powers every <code>for</code> loop",
    "Write generators with <code>yield</code> and say precisely when laziness pays",
    "Sort anything by anything with <code>key=</code> functions and lambdas",
    "Use <code>any</code>/<code>all</code>/<code>zip</code> and basic <code>itertools</code> patterns",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>What a for loop really does</h3>",
    "<p>Every <code>for x in thing</code> secretly runs the <strong>iteration protocol</strong>: call <code>iter(thing)</code> to get an iterator, then call <code>next()</code> on it repeatedly until it raises <code>StopIteration</code>. Anything implementing that protocol works in a for loop, comprehensions, <code>sum()</code>, <code>list()</code> — which is why files, ranges, dict views and generators all “just work.”</p>",
    "<pre class='code'><code>it = iter([10, 20])\nnext(it)     <span class='cm'># 10</span>\nnext(it)     <span class='cm'># 20</span>\nnext(it)     <span class='cm'># StopIteration — the loop's secret exit signal</span></code></pre>",
    "<p>Key property: <strong>iterators are consumed.</strong> Once exhausted, they're empty forever — loop over one twice and the second loop silently does nothing. (Lists re-iterate freely; it's iterators — generators, files, zip/map objects — that drain.)</p>",

    "<h3>Generators: functions that produce values lazily</h3>",
    "<pre class='code'><code>def even_squares(limit):\n    for n in range(limit):\n        if n % 2 == 0:\n            yield n * n          <span class='cm'># hand out ONE value, freeze right here, resume on demand</span>\n\ngen = even_squares(10**12)        <span class='cm'># instant — nothing computed yet!</span>\nnext(gen)                         <span class='cm'># 0 — computed only when asked</span></code></pre>",
    "<p><code>yield</code> transforms a function: calling it builds a <em>generator object</em> instead of running the body. Each <code>next()</code> resumes where it froze, runs to the following <code>yield</code>, and freezes again. The result: <strong>one value in memory at a time</strong>, even for sequences too large to ever build as lists — exactly how you process a 100-million-row file on a laptop. Generator <em>expressions</em> are comprehensions with parentheses: <code>sum(p.price for p in orders)</code> — no intermediate list, just a running total.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span><code>sum([x * x for x in range(10**8)])</code> vs <code>sum(x * x for x in range(10**8))</code> — one character of difference. What happens differently in memory? <details><summary>Reveal</summary>The first builds a 100-million-element list (gigabytes), then sums it. The second feeds <code>sum</code> one square at a time — flat, tiny memory. Same answer, same time-ish, wildly different footprint. The brackets are the difference between “materialize everything” and “stream.”</details></div>",

    "<h3>sorted(key=...): sort anything by anything</h3>",
    "<pre class='code'><code>players = [(\"ana\", 3120), (\"leo\", 4550), (\"rio\", 2990)]\nsorted(players, key=lambda p: p[1], reverse=True)    <span class='cm'># by score, high first</span>\nsorted(players, key=lambda p: (-p[1], p[0]))          <span class='cm'># score desc, name asc for ties!</span>\nmax(players, key=lambda p: p[1])                      <span class='cm'># min/max take key too</span></code></pre>",
    "<p>The <code>key</code> function answers one question per element: <em>“sort me by what?”</em> A <code>lambda</code> is just a tiny unnamed function — <code>lambda p: p[1]</code> equals <code>def f(p): return p[1]</code>. The tuple-key trick (line 2) is the professional way to do multi-level sorts: tuples compare position by position, and negating a number flips its direction.</p>",
    "<div class='callout clean'><span class='co-title'>Clean code corner</span>Lambdas are for one-liners passed to <code>key=</code>, <code>filter</code>, etc. The moment logic grows an if or needs a comment, give it a <code>def</code> and a name. And prefer comprehensions over <code>map()</code>/<code>filter()</code> for readability — <code>[x.strip() for x in lines]</code> says more at a glance than <code>list(map(str.strip, lines))</code>.</p></div>",

    "<h3>The supporting cast</h3>",
    "<pre class='code'><code>any(score &gt; 90 for score in scores)        <span class='cm'># True if AT LEAST ONE passes (lazy: stops early!)</span>\nall(len(pw) &gt;= 8 for pw in passwords)      <span class='cm'># True if EVERY one passes</span>\nfor name, score in zip(names, scores): ...  <span class='cm'># two lists in lockstep</span>\n\nimport itertools\nitertools.islice(gen, 5)                    <span class='cm'># first 5 of any iterator — safe peek at infinity</span>\nitertools.chain(list_a, list_b)             <span class='cm'># iterate both, no concatenated copy</span>\nitertools.count(1)                          <span class='cm'># 1, 2, 3, ... forever (pair with islice!)</span></code></pre>",
    "<p>Generators chain into <strong>pipelines</strong> — read &rarr; clean &rarr; filter &rarr; aggregate, each stage lazy, nothing materialized until the final consumer pulls. That architecture is the heart of data engineering, and you'll build a miniature one below.</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex12a", title: "Lazy even squares", difficulty: "easy",
      context: "A teammate's analytics script precomputes a giant list of squared values 'just in case' and the container keeps getting OOM-killed. Show them the lazy way.",
      task: "<p>Write the generator function <code>even_squares(limit)</code> yielding the square of every even number in <code>range(limit)</code>. It must be a true generator (uses <code>yield</code>, returns a generator object) — the tests check both behavior and laziness.</p>",
      starter: "def even_squares(limit):\n    # loop over range(limit); yield n*n for the even ones\n    pass\n",
      hints: [
        "if n % 2 == 0: yield n * n",
        "No return-a-list anywhere — the function with a yield IS the lazy sequence.",
        "Consumers do the materializing: list(even_squares(10)).",
      ],
      tests: [
        { desc: "yields the right values", code: "assert list(even_squares(10)) == [0, 4, 16, 36, 64], f\"got {list(even_squares(10))}\"" },
        { desc: "is a real generator (lazy)", code: "import types\nassert isinstance(even_squares(4), types.GeneratorType), \"use yield, don't build and return a list\"" },
        { desc: "streams a big range without a big list", code: "assert sum(even_squares(100)) == 161700" },
      ],
    },
    {
      id: "ex12b", title: "Tournament leaderboard", difficulty: "easy",
      context: "Your game night app shows standings: highest score first — and when two players tie, alphabetical order breaks the tie (people fight about this; the spec is the spec).",
      task: "<p>Build <code>standings</code>: <code>players</code> sorted by score descending, ties broken by name ascending. One <code>sorted()</code> call with a tuple key. Also set <code>champion</code> to the top player's <em>name</em>.</p>",
      starter: "players = [(\"ana\", 3120), (\"leo\", 4550), (\"rio\", 2990), (\"zoe\", 4550)]\n\n# standings = sorted(players, key=lambda p: ...)\n# champion = ...\n",
      hints: [
        "Two directions at once: key=lambda p: (-p[1], p[0]) — negative score sorts high-first, name sorts A-first.",
        "champion = standings[0][0]",
      ],
      tests: [
        { desc: "order is exactly right (including the tie)", code: "assert standings == [(\"leo\", 4550), (\"zoe\", 4550), (\"ana\", 3120), (\"rio\", 2990)], f\"got {standings}\"" },
        { desc: "champion extracted", code: "assert champion == \"leo\", f\"got {champion!r}\"" },
      ],
    },
    {
      id: "ex12c", title: "ETL batcher", difficulty: "medium",
      context: "The bulk-insert API accepts at most N records per call. Every data engineer writes this exact utility within their first month: chunk a list into batches.",
      task: "<p>Write the generator <code>batched(items, size)</code> yielding consecutive <strong>lists</strong> of at most <code>size</code> elements from the list <code>items</code> — the last batch may be smaller. <code>batched([], 3)</code> yields nothing.</p>",
      starter: "def batched(items, size):\n    \"\"\"Yield lists of up to `size` elements from `items`.\"\"\"\n    # slicing makes this clean: items[i:i+size]\n    # range(start, stop, step) can give you the i's\n    pass\n",
      hints: [
        "for i in range(0, len(items), size): yield items[i:i + size]",
        "Slices are forgiving past the end — items[6:9] on a 7-list just returns the tail.",
      ],
      tests: [
        { desc: "chunks of 3 with a short tail", code: "assert list(batched([0, 1, 2, 3, 4, 5, 6], 3)) == [[0, 1, 2], [3, 4, 5], [6]], f\"got {list(batched([0,1,2,3,4,5,6], 3))}\"" },
        { desc: "empty input yields nothing", code: "assert list(batched([], 3)) == []" },
        { desc: "lazy, not a prebuilt list", code: "import types\nassert isinstance(batched([1, 2], 1), types.GeneratorType), \"use yield\"" },
      ],
    },
    {
      id: "ex12d", title: "Name-cleaning pipeline", difficulty: "medium",
      context: "The signup CSV strikes again: stray spaces, RANDOM caps, blank rows, and duplicates. Marketing wants a clean, deduplicated, alphabetized list for the mail merge.",
      task: "<p>From <code>raw_names</code>, build <code>cleaned</code>: strip whitespace, drop entries that are empty after stripping, normalize with <code>.title()</code>, deduplicate, and sort. Aim for two expressive lines (a set comprehension + <code>sorted</code>).</p>",
      starter: "raw_names = [\"  ana diaz \", \"LEO MARSH\", \"\", \"   \", \"zoe lin\", \"ana diaz\"]\n\n# unique = { ... for n in raw_names if ... }\n# cleaned = sorted(unique)\n",
      hints: [
        "The filter must test the STRIPPED value: if n.strip() — \"   \".strip() is \"\" which is falsy.",
        "{n.strip().title() for n in raw_names if n.strip()} — set = dedupe for free.",
        "sorted() on a set returns a list. Convenient, no?",
      ],
      tests: [
        { desc: "clean, deduped, alphabetized", code: "assert cleaned == [\"Ana Diaz\", \"Leo Marsh\", \"Zoe Lin\"], f\"got {cleaned}\"" },
        { desc: "result is a list (sorted returns one)", code: "assert isinstance(cleaned, list)" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Iterators · Lambda", url: "https://www.w3schools.com/python/python_iterators.asp" },
    { type: "doc", label: "Generators (official tutorial) · itertools recipes", url: "https://docs.python.org/3/library/itertools.html" },
    { type: "book", label: "Fluent Python — ch. 17 (the definitive generator chapter) · Python Cookbook — ch. 4" },
  ],
});

/* ---------------- MODULE 13 ---------------- */
COURSE.register({
  id: "m13", num: 13,
  title: "Scripting & Automation: the Standard Library Tour",
  tagline: "regex, datetime, collections, pathlib — the 'automate the boring stuff' toolkit.",
  minutes: 75,
  goals: [
    "Extract patterns from text with <code>re</code> (and know when NOT to use regex)",
    "Do date arithmetic safely with <code>datetime</code> and <code>timedelta</code>",
    "Reach for <code>Counter</code> and <code>defaultdict</code> when counting and grouping",
    "Structure a script professionally: <code>main()</code> + <code>if __name__ == \"__main__\"</code>",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<h3>Batteries included</h3>",
    "<p>Python ships with ~200 modules — the <strong>standard library</strong> — so everyday automation needs zero installs. The skill isn't memorizing them; it's <em>knowing what exists</em> so you never hand-roll a worse version of <code>Counter</code>. This module tours the four you'll touch weekly.</p>",

    "<h3>re — regular expressions</h3>",
    "<p>A regex is a pattern language for text. The 20% you'll use 80% of the time:</p>",
    "<table class='tbl'><tr><th>Pattern</th><th>Matches</th><th>Pattern</th><th>Matches</th></tr>",
    "<tr><td><code>\\d</code></td><td>a digit</td><td><code>+</code></td><td>1+ of the previous</td></tr>",
    "<tr><td><code>\\w</code></td><td>letter/digit/_</td><td><code>*</code></td><td>0+ of the previous</td></tr>",
    "<tr><td><code>\\s</code></td><td>whitespace</td><td><code>{5}</code></td><td>exactly 5 of it</td></tr>",
    "<tr><td><code>.</code></td><td>any character</td><td><code>[abc]</code> / <code>[A-Z]</code></td><td>one from the set/range</td></tr></table>",
    "<pre class='code'><code>import re\ntext = \"Refund ORD-10234 approved, ORD-10999 pending\"\nre.findall(r\"ORD-\\d{5}\", text)        <span class='cm'># ['ORD-10234', 'ORD-10999']</span>\nre.search(r\"\\d{5}\", text)             <span class='cm'># first match object (or None — check it!)</span>\nre.sub(r\"\\d\", \"#\", \"PIN 4821\")        <span class='cm'># 'PIN ####' — find &amp; replace by pattern</span></code></pre>",
    "<p>Always write patterns as <strong>raw strings</strong> — <code>r\"\\d\"</code> — so Python doesn't eat the backslashes before regex sees them.</p>",
    "<div class='callout warn'><span class='co-title'>Regex restraint</span>If <code>in</code>, <code>.startswith()</code> or <code>.split()</code> can do the job, do it there — plain methods are faster to read and harder to get wrong. Regex earns its keep on <em>patterns</em> (“ORD- followed by exactly 5 digits”), not on fixed text. As the old joke goes: solve a problem with regex and now you have two problems. Keep it on a short leash.</div>",

    "<h3>datetime — never do calendar math by hand</h3>",
    "<pre class='code'><code>from datetime import date, datetime, timedelta\nd = date(2026, 6, 10)\nd + timedelta(days=90)                      <span class='cm'># 2026-09-08 — leap years, month lengths: handled</span>\ndate.fromisoformat(\"2026-06-15\")            <span class='cm'># parse the ISO standard format</span>\n(date(2026, 7, 1) - d).days                 <span class='cm'># 21 — subtraction gives a timedelta</span>\ndatetime.strptime(\"10/06/2026\", \"%d/%m/%Y\") <span class='cm'># parse custom formats…</span>\ndt.strftime(\"%A, %B %d\")                    <span class='cm'># …and format them: 'Wednesday, June 10'</span></code></pre>",
    "<p>The golden rule: convert text &rarr; date objects at the boundary, do ALL math on the objects, convert back to text only for display. Hand-rolled day arithmetic on strings is a bug generator (30-day months? leap years? happy debugging).</p>",

    "<h3>collections — counting and grouping, solved</h3>",
    "<pre class='code'><code>from collections import Counter, defaultdict\n\nCounter([\"ERROR\", \"INFO\", \"ERROR\"])          <span class='cm'># Counter({'ERROR': 2, 'INFO': 1})</span>\nCounter(words).most_common(3)                 <span class='cm'># top-3 list of (word, count)</span>\n\ngroups = defaultdict(list)                    <span class='cm'># missing key? auto-create with list()</span>\nfor file in files:\n    groups[file.suffix].append(file)          <span class='cm'># no 'if key not in dict' dance</span></code></pre>",
    "<p>You hand-built both patterns in Module 6 with <code>.get()</code> — that was the workout; these are the power tools.</p>",

    "<h3>Script anatomy: main() and the __name__ idiom</h3>",
    "<pre class='code'><code>def parse_log(path): ...\ndef summarize(entries): ...\n\ndef main():\n    entries = parse_log(\"server.log\")\n    print(summarize(entries))\n\nif __name__ == \"__main__\":      <span class='cm'># True only when run directly, not when imported</span>\n    main()</code></pre>",
    "<p>Why the strange last lines? Python sets <code>__name__</code> to <code>\"__main__\"</code> in the file being <em>run</em>, but to the module's name when it's <em>imported</em>. The guard means your script is simultaneously a runnable tool <em>and</em> an importable library whose functions others (and your tests!) can reuse — without the import triggering a full run. Every professional Python script ends this way. (On a real machine you'd add <code>argparse</code> for command-line options and <code>pathlib.Path.glob(\"*.csv\")</code> for file discovery — same patterns, bigger playground.)</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex13a", title: "Order ID extractor", difficulty: "easy",
      context: "Support pastes whole email threads into the ops channel and someone has to fish out the order numbers (format: ORD- plus exactly 5 digits). That someone is now a regex.",
      task: "<p>Using <code>re.findall</code>, extract from <code>thread</code>: <code>order_ids</code> — every order id, in order of appearance, duplicates included — and <code>unique_ids</code>, a sorted list of the distinct ones.</p>",
      starter: "import re\n\nthread = (\"Customer says refund for ORD-10234 was approved \"\n          \"but ORD-10999 is still pending. Also ORD-10234 shows twice?? \"\n          \"Ref: ticket 555 (not an order), card ending 4242.\")\n\n# order_ids = re.findall(r\"...\", thread)\n# unique_ids = sorted(...)\n",
      hints: [
        "The pattern: r\"ORD-\\d{5}\" — literal ORD-, then exactly five digits.",
        "findall returns matches in order, duplicates and all — perfect for order_ids.",
        "unique_ids = sorted(set(order_ids))",
      ],
      tests: [
        { desc: "finds all three mentions (dupes included)", code: "assert order_ids == [\"ORD-10234\", \"ORD-10999\", \"ORD-10234\"], f\"got {order_ids}\"" },
        { desc: "doesn't bite on 555 or 4242", code: "assert all(i.startswith(\"ORD-\") and len(i) == 9 for i in order_ids)" },
        { desc: "unique ids, sorted", code: "assert unique_ids == [\"ORD-10234\", \"ORD-10999\"], f\"got {unique_ids}\"" },
      ],
    },
    {
      id: "ex13b", title: "Log level dashboard", difficulty: "easy",
      context: "Every standup someone asks 'how many errors overnight?' The log format is fixed: timestamp, level, message. Counter was born for this.",
      task: "<p>From <code>logs</code>, build <code>level_counts</code> (a <code>Counter</code> of the third field — index 2 — of each line), <code>busiest_level</code> (the most frequent level), and <code>error_rate</code> (ERROR count divided by total lines, a float).</p>",
      starter: "from collections import Counter\n\nlogs = [\n    \"2026-06-09 09:12:01 INFO Service started\",\n    \"2026-06-09 09:15:22 INFO User login ok\",\n    \"2026-06-09 09:47:13 WARN High memory usage\",\n    \"2026-06-09 10:02:55 ERROR Payment gateway timeout\",\n    \"2026-06-09 10:05:09 INFO Order created\",\n    \"2026-06-09 10:07:41 ERROR Payment gateway timeout\",\n    \"2026-06-09 10:31:00 INFO Health check ok\",\n    \"2026-06-09 11:02:17 ERROR Disk full on /var\",\n]\n\n# level_counts = Counter(...)\n# busiest_level = ...\n# error_rate = ...\n",
      hints: [
        "line.split()[2] is the level — feed a generator of those straight into Counter.",
        "Counter has .most_common(1) -> [(level, count)] — or use max(level_counts, key=level_counts.get).",
        "error_rate = level_counts[\"ERROR\"] / len(logs)",
      ],
      tests: [
        { desc: "levels counted", code: "assert level_counts[\"INFO\"] == 4 and level_counts[\"ERROR\"] == 3 and level_counts[\"WARN\"] == 1, f\"got {dict(level_counts)}\"" },
        { desc: "busiest level found", code: "assert busiest_level == \"INFO\", f\"got {busiest_level!r}\"" },
        { desc: "error rate is 3/8", code: "assert abs(error_rate - 0.375) < 1e-9, f\"got {error_rate}\"" },
      ],
    },
    {
      id: "ex13c", title: "Deadline radar", difficulty: "medium",
      context: "Your team juggles renewal dates in a shared sheet and twice this year something expired unnoticed. Build the logic for a deadline bot (with a frozen 'today' so it's testable — production would use date.today()).",
      task: "<p>Using <code>today</code> and the ISO date strings in <code>deadlines</code>, build: <code>days_left</code> — dict mapping each task to <em>days from today</em> (negative = overdue); <code>overdue</code> — sorted list of overdue task names; <code>next_up</code> — the not-overdue task with the fewest days left.</p>",
      starter: "from datetime import date\n\ntoday = date(2026, 6, 10)   # frozen for testability\ndeadlines = {\n    \"tax filing\": \"2026-06-08\",\n    \"demo for client\": \"2026-06-15\",\n    \"domain renewal\": \"2026-07-01\",\n}\n\n# days_left = { ... date.fromisoformat(...) ... }\n# overdue = sorted(...)\n# next_up = ...   # min over the non-overdue, by days\n",
      hints: [
        "(date.fromisoformat(d) - today).days gives the signed day count.",
        "days_left = {task: (date.fromisoformat(d) - today).days for task, d in deadlines.items()}",
        "next_up: filter days >= 0 first, then min(candidates, key=candidates.get) — or pass a dict comprehension to min.",
      ],
      tests: [
        { desc: "signed day counts", code: "assert days_left == {\"tax filing\": -2, \"demo for client\": 5, \"domain renewal\": 21}, f\"got {days_left}\"" },
        { desc: "overdue list", code: "assert overdue == [\"tax filing\"], f\"got {overdue}\"" },
        { desc: "next_up is the demo", code: "assert next_up == \"demo for client\", f\"got {next_up!r}\"" },
      ],
    },
    {
      id: "ex13d", title: "Downloads folder triage (dry run)", difficulty: "medium",
      context: "Everyone's Downloads folder is a crime scene. Before a script MOVES files (scary), professionals build the PLAN and review it (safe) — a dry run. Group these filenames by extension.",
      task: "<p>Group <code>filenames</code> into <code>plan</code> — a dict mapping each <em>lowercased</em> extension (the part after the <em>last</em> dot) to the list of filenames in original order. Use <code>defaultdict(list)</code>. Then set <code>biggest_group</code> to the extension with the most files.</p>",
      starter: "from collections import defaultdict\n\nfilenames = [\"Report.PDF\", \"photo.jpg\", \"notes.txt\", \"archive.tar.gz\",\n             \"selfie.JPG\", \"todo.txt\", \"data.csv\"]\n\nplan = defaultdict(list)\n# for name in filenames:\n#     ext = ...   # after the LAST dot, lowercased -> rsplit(\".\", 1)\n#     ...\n# biggest_group = ...\n",
      hints: [
        "name.rsplit(\".\", 1) splits from the right, once: ['archive.tar', 'gz'] — index [-1] is the extension.",
        "plan[ext].append(name) — defaultdict invents the empty list on first touch.",
        "biggest_group = max(plan, key=lambda e: len(plan[e]))",
      ],
      tests: [
        { desc: "extensions lowercased and grouped", code: "assert plan[\"jpg\"] == [\"photo.jpg\", \"selfie.JPG\"] and plan[\"txt\"] == [\"notes.txt\", \"todo.txt\"], f\"got {dict(plan)}\"" },
        { desc: "tar.gz files into 'gz' (last dot wins)", code: "assert plan[\"gz\"] == [\"archive.tar.gz\"], f\"got {dict(plan)}\"" },
        { desc: "biggest group identified", code: "assert biggest_group in (\"jpg\", \"txt\"), f\"got {biggest_group!r}\"\nassert len(plan[biggest_group]) == 2" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "RegEx · Datetime · Modules", url: "https://www.w3schools.com/python/python_regex.asp" },
    { type: "doc", label: "re · datetime · collections · pathlib (official)", url: "https://docs.python.org/3/library/re.html" },
    { type: "book", label: "Automate the Boring Stuff — ch. 7 (regex), 9 (files), 17 (time) — THE book for this module" },
  ],
});
