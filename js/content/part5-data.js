/* ============================================================
   PART V — DATA SCIENCE (Modules 16–17)
   ============================================================ */

/* ---------------- MODULE 16 ---------------- */
COURSE.register({
  id: "m16", num: 16,
  title: "NumPy: Numbers at Scale",
  tagline: "Vectorization, boolean masks and broadcasting — why data scientists rarely write loops.",
  minutes: 70,
  goals: [
    "Create and operate on <code>ndarray</code>s without writing loops",
    "Explain why vectorized code is both faster and clearer",
    "Filter data with boolean masks",
    "Predict broadcasting behavior between shapes",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<div class='callout note'><span class='co-title'>First run heads-up</span>Your first Run in this module downloads NumPy into the browser runtime (a few MB). Watch the status pill top-right; after the one-time download it's instant.</div>",

    "<h3>Why lists aren't enough</h3>",
    "<p>A Python list of a million floats is a million separate objects scattered through memory, each with type info and reference counting overhead — flexible, but heavy. A NumPy <strong>ndarray</strong> is one solid block of raw numbers, all the same type, like a C array. That layout unlocks <strong>vectorization</strong>: operations written in compiled C that chew through the whole block at once, 10–100&times; faster than a Python loop — and, more importantly, <em>clearer</em>:</p>",
    "<pre class='code'><code>import numpy as np\ntemps_c = np.array([18.4, 21.0, 19.6, 22.3])\n\ntemps_f = temps_c * 9 / 5 + 32      <span class='cm'># the formula applies to ALL elements — no loop</span>\ntemps_c.mean()                       <span class='cm'># 20.325 — aggregations built in</span>\ntemps_c.std()                        <span class='cm'># standard deviation</span>\ntemps_c.max() - temps_c.min()        <span class='cm'># range</span></code></pre>",
    "<p>Read line 2 again: it says <em>what</em> you want (convert the temperatures), not <em>how</em> to iterate. That declarative style is the core mental shift of this module — and the foundation pandas, scikit-learn, and every ML framework build on.</p>",

    "<h3>Creating arrays</h3>",
    "<pre class='code'><code>np.array([1, 2, 3])            <span class='cm'># from a list</span>\nnp.arange(0, 10, 2)            <span class='cm'># like range: 0 2 4 6 8</span>\nnp.linspace(0, 1, 5)           <span class='cm'># 5 evenly spaced points from 0 to 1</span>\nnp.zeros(4); np.ones((2, 3))   <span class='cm'># prefilled; tuple = 2D shape (2 rows, 3 cols)</span>\na.shape; a.dtype               <span class='cm'># every array knows its shape and element type</span></code></pre>",
    "<p>One dtype per array is the deal: mix an int into a float array and it becomes a float; mix in a string and <em>everything</em> becomes strings — a classic “why is my math broken” moment when loading messy CSVs.</p>",

    "<h3>Boolean masks: filtering as algebra</h3>",
    "<pre class='code'><code>readings = np.array([10, 11, 9, 45, 10, 12])\nmask = readings &gt; 20          <span class='cm'># array([False, False, False,  True, False, False])</span>\nreadings[mask]                 <span class='cm'># array([45]) — keep where True</span>\nreadings[readings &gt; 20]        <span class='cm'># same, in one breath</span>\nmask.sum()                     <span class='cm'># 1 — True counts as 1: instant \"how many?\"</span>\n(readings &gt; 20).mean()         <span class='cm'># fraction above threshold</span></code></pre>",
    "<p>A comparison on an array yields an array of booleans — which then works as a filter, a counter (<code>.sum()</code>), or a rate (<code>.mean()</code>). Combine masks with <code>&amp;</code> (and), <code>|</code> (or), <code>~</code> (not), each clause in parentheses: <code>readings[(readings &gt; 9) &amp; (readings &lt; 13)]</code>.</p>",

    "<h3>Broadcasting: arithmetic between shapes</h3>",
    "<p>NumPy stretches smaller shapes to fit larger ones when sizes are compatible (equal, or 1):</p>",
    "<pre class='code'><code>prices = np.array([10.0, 20.0, 30.0])         <span class='cm'># shape (3,)</span>\nprices * 1.08                                  <span class='cm'># scalar broadcast: every price taxed</span>\n\nrates = np.array([[0.00], [0.08], [0.15]])     <span class='cm'># shape (3, 1) — a column</span>\ngrid = prices * (1 + rates)                    <span class='cm'># (3,) x (3,1) -&gt; (3,3): every price at every rate!</span></code></pre>",
    "<p>The column stretches rightward, the row stretches downward, and you get the full price&times;rate grid in one expression — no nested loops. The pattern “column vector op row vector = table of all combinations” shows up everywhere from tax grids to distance matrices.</p>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>You min-max normalize an array: <code>(a - a.min()) / (a.max() - a.min())</code>. What range does every value land in, and what value does the original minimum map to? When does this expression blow up? <details><summary>Reveal</summary>Everything lands in [0, 1]; the minimum maps to exactly 0.0, the maximum to 1.0. It divides by zero when all values are equal (max == min) — real pipelines guard that case. Normalization like this is everywhere in ML (Module 18): features on wildly different scales otherwise drown each other out.</details></div>",

    "<div class='callout clean'><span class='co-title'>Clean code corner</span>In numerical code, a loop over array elements is a smell. Each time you reach for <code>for</code>, ask: is there an array expression that says this directly? <code>total = (qty * price).sum()</code> beats four lines of accumulator — in speed AND in reviewability.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex16a", title: "Server temps, vectorized", difficulty: "easy",
      context: "Your datacenter probe drops a day of rack temperatures. Facilities wants Fahrenheit, the SRE wants summary stats, and the alert system needs to know which readings ran hot — all without a single loop.",
      task: "<p>From <code>temps_c</code> compute: <code>temps_f</code> (vectorized conversion, C &times; 9/5 + 32), <code>mean_c</code>, <code>max_c</code>, and <code>hot</code> — an array of the readings strictly above 20&deg;C (boolean mask).</p>",
      starter: "import numpy as np\n\ntemps_c = np.array([18.4, 21.0, 19.6, 22.3, 17.8, 20.1])\n\n# temps_f = ...\n# mean_c = ...\n# max_c = ...\n# hot = ...   # the readings > 20, via a mask\n",
      hints: [
        "temps_f = temps_c * 9 / 5 + 32 — the whole array at once.",
        "mean_c = temps_c.mean(), max_c = temps_c.max()",
        "hot = temps_c[temps_c > 20]",
      ],
      tests: [
        { desc: "vectorized conversion", code: "assert abs(float(temps_f[0]) - 65.12) < 1e-9 and abs(float(temps_f[3]) - 72.14) < 1e-9, f\"temps_f starts {temps_f[:2]}\"" },
        { desc: "stats", code: "assert abs(float(mean_c) - 19.866666666666667) < 1e-6 and abs(float(max_c) - 22.3) < 1e-9" },
        { desc: "mask keeps the 3 hot readings", code: "assert list(hot) == [21.0, 22.3, 20.1], f\"got {list(hot)}\"" },
      ],
    },
    {
      id: "ex16b", title: "Anomaly detector", difficulty: "medium",
      context: "A vibration sensor on pump #4 streams readings; most hover near 10, but failures spike. The standard first-pass detector flags anything above mean + 2 standard deviations — you're building it.",
      task: "<p>From <code>readings</code> compute: <code>threshold</code> = mean + 2 &times; std; <code>anomalies</code> — array of readings strictly above it; <code>n_anomalies</code> — how many (an <code>int</code>); <code>anomaly_rate</code> — fraction of readings that are anomalous (float). Mask tricks only — <code>.sum()</code> and <code>.mean()</code> on the mask do the counting.</p>",
      starter: "import numpy as np\n\nreadings = np.array([10, 11, 9, 10, 12, 11, 10, 45, 11, 10])\n\n# threshold = ...\n# anomalies = ...\n# n_anomalies = ...    # int( mask.sum() )\n# anomaly_rate = ...   # float( mask.mean() )\n",
      hints: [
        "threshold = readings.mean() + 2 * readings.std()",
        "mask = readings > threshold — reuse it for all three answers.",
        "n_anomalies = int(mask.sum()); anomaly_rate = float(mask.mean())",
      ],
      tests: [
        { desc: "threshold computed from mean and std", code: "assert 30 < float(threshold) < 40, f\"threshold is {threshold} — mean + 2*std should be ~34.7\"" },
        { desc: "exactly the 45 spike flagged", code: "assert list(anomalies) == [45], f\"got {list(anomalies)}\"" },
        { desc: "count and rate", code: "assert n_anomalies == 1 and abs(anomaly_rate - 0.1) < 1e-9, f\"got n={n_anomalies}, rate={anomaly_rate}\"" },
      ],
    },
    {
      id: "ex16c", title: "Tax grid by broadcasting", difficulty: "medium",
      context: "Pricing wants a what-if table: every base price under every regional tax rate, plus normalized prices for the comparison chart. In spreadsheet terms: a 2D fill. In NumPy terms: one multiplication.",
      task: "<p>Build: <code>grid</code> — shape (3, 3) array of <code>base_prices</code> with each of the three <code>rates</code> applied (row = rate, column = product), via broadcasting (reshape rates to a column with <code>rates[:, None]</code> or <code>.reshape(3, 1)</code>); and <code>normalized</code> — min-max normalization of <code>base_prices</code> into [0, 1].</p>",
      starter: "import numpy as np\n\nbase_prices = np.array([10.0, 20.0, 30.0])\nrates = np.array([0.00, 0.08, 0.15])\n\n# grid = base_prices * (1 + ???)   # make rates a (3,1) column first\n# normalized = ...                  # (a - min) / (max - min)\n",
      hints: [
        "rates[:, None] turns shape (3,) into (3, 1) — a column that broadcasts against the price row.",
        "grid = base_prices * (1 + rates[:, None])",
        "normalized = (base_prices - base_prices.min()) / (base_prices.max() - base_prices.min())",
      ],
      tests: [
        { desc: "grid has shape (3, 3)", code: "assert grid.shape == (3, 3), f\"shape is {grid.shape} — did you make rates a column?\"" },
        { desc: "spot checks: row 0 untaxed, 30 at 8% = 32.40", code: "assert abs(float(grid[0, 0]) - 10.0) < 1e-9 and abs(float(grid[1, 2]) - 32.4) < 1e-9, f\"grid[1,2] is {grid[1,2]}\"" },
        { desc: "normalized to [0, 0.5, 1]", code: "assert [round(float(x), 6) for x in normalized] == [0.0, 0.5, 1.0], f\"got {list(normalized)}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "NumPy tutorial", url: "https://www.w3schools.com/python/numpy/default.asp" },
    { type: "doc", label: "NumPy — the absolute beginner's guide", url: "https://numpy.org/doc/stable/user/absolute_beginners.html" },
    { type: "book", label: "Python for Data Analysis (McKinney) — ch. 4 · the foundation for everything in Part V" },
  ],
});

/* ---------------- MODULE 17 ---------------- */
COURSE.register({
  id: "m17", num: 17,
  title: "pandas: Real Data Analysis",
  tagline: "DataFrames, filtering, groupby and cleaning — the spreadsheet that speaks Python.",
  minutes: 85,
  goals: [
    "Build and inspect DataFrames; select rows and columns precisely",
    "Filter with boolean conditions and add computed columns",
    "Answer business questions with groupby (split–apply–combine)",
    "Clean missing and malformed data deliberately",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<div class='callout note'><span class='co-title'>First run heads-up</span>pandas is the biggest download of the course (it brings NumPy along). First Run here can take a minute on slow connections — one time only.</div>",

    "<h3>Series and DataFrame</h3>",
    "<p>pandas gives you two structures: a <strong>Series</strong> (one labeled column) and a <strong>DataFrame</strong> (a table of Series sharing a row index). Think “programmable spreadsheet” — except reproducible: every step is code you can re-run on next month's file.</p>",
    "<pre class='code'><code>import pandas as pd\n\ndf = pd.DataFrame({\n    \"product\": [\"espresso\", \"latte\", \"scone\"],\n    \"category\": [\"drink\", \"drink\", \"food\"],\n    \"qty\": [120, 90, 75],\n    \"unit_price\": [2.50, 3.75, 2.00],\n})\n\ndf.head()        <span class='cm'># first rows — ALWAYS look at your data first</span>\ndf.shape         <span class='cm'># (3, 4) — rows, columns</span>\ndf.info()        <span class='cm'># dtypes + missing-value counts</span>\ndf.describe()    <span class='cm'># instant summary stats for numeric columns</span></code></pre>",

    "<h3>Selecting: columns, rows, cells</h3>",
    "<pre class='code'><code>df[\"qty\"]                  <span class='cm'># one column -&gt; a Series</span>\ndf[[\"product\", \"qty\"]]     <span class='cm'># list of columns -&gt; smaller DataFrame</span>\ndf.loc[2, \"product\"]       <span class='cm'># by LABEL: row index 2, column name</span>\ndf.iloc[0]                  <span class='cm'># by POSITION: first row</span>\ndf[\"qty\"].idxmax()         <span class='cm'># index label of the largest value — find-the-winner tool</span></code></pre>",
    "<p><code>loc</code> = labels, <code>iloc</code> = integer positions. They differ the moment the index isn't 0,1,2… (dates, IDs) — knowing which one you're using prevents a whole genre of silent off-by-one bugs.</p>",

    "<h3>Filtering and computed columns</h3>",
    "<pre class='code'><code>drinks = df[df[\"category\"] == \"drink\"]                       <span class='cm'># boolean mask, same as NumPy</span>\nbig = df[(df[\"qty\"] &gt; 80) &amp; (df[\"unit_price\"] &lt; 3)]           <span class='cm'># &amp; and | with parentheses!</span>\n\ndf[\"revenue\"] = df[\"qty\"] * df[\"unit_price\"]                  <span class='cm'># new column, vectorized</span></code></pre>",
    "<div class='callout warn'><span class='co-title'>Two classic stumbles</span>1) Use <code>&amp;</code>/<code>|</code> (not <code>and</code>/<code>or</code>) between conditions, each wrapped in parentheses — precedence bites otherwise. 2) Filtering returns a <em>view-ish</em> subset; when you want to modify a filtered selection, pandas may warn about chained assignment (<code>SettingWithCopyWarning</code>). The clean habit: filter into a new variable with <code>.copy()</code> if you plan to edit it.</div>",

    "<h3>groupby: split, apply, combine</h3>",
    "<p>The single most valuable idea in pandas. “Revenue <em>by category</em>”, “signups <em>by month</em>”, “errors <em>by service</em>” — any sentence with <em>by</em> in it:</p>",
    "<pre class='code'><code>df.groupby(\"category\")[\"revenue\"].sum()\n<span class='out'>category\ndrink    637.5\nfood     150.0</span>\n\ndf.groupby(\"category\")[\"qty\"].agg([\"sum\", \"mean\", \"count\"])   <span class='cm'># several stats at once</span></code></pre>",
    "<p>Mechanics: <em>split</em> rows into groups by the key, <em>apply</em> the aggregation to each group, <em>combine</em> results into a new Series/DataFrame indexed by group. The result's <code>.idxmax()</code> answers “which group wins?” — your daily bread.</p>",

    "<h3>Cleaning: where analysts actually live</h3>",
    "<p>The cliché is true: 80% of data work is cleaning. The core moves:</p>",
    "<pre class='code'><code>df.isna().sum()                          <span class='cm'># missing values per column — diagnose first</span>\ndf = df.dropna(subset=[\"product\"])       <span class='cm'># drop rows missing ESSENTIAL fields</span>\ndf[\"qty\"] = df[\"qty\"].fillna(0)          <span class='cm'># or fill with a sensible default</span>\ndf[\"price\"] = df[\"price\"].astype(float)  <span class='cm'># fix types that arrived as text</span></code></pre>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A quantity is missing. When is <code>fillna(0)</code> right, and when is it a lie that corrupts your averages? <details><summary>Reveal</summary>If missing means “didn't happen” (no sales recorded that day), 0 is the truth. If missing means “not recorded” (the scanner was down — sales happened!), 0 drags the mean down and fabricates a slump. Same code, opposite meanings: cleaning decisions are <em>domain</em> decisions, which is why “just dropna everything” is junior-analyst malpractice. Document why you chose what you chose.</details></div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex17a", title: "First DataFrame: daily sales", difficulty: "easy",
      context: "The cafe's POS exports a day of product sales. The owner's questions never change: how much money came in, and how much of it was drinks?",
      task: "<p>1) Add a <code>revenue</code> column (<code>qty &times; unit_price</code>).<br>2) <code>total_revenue</code> — its sum, as a <code>float</code>.<br>3) <code>n_drinks</code> — how many <em>rows</em> are category <code>\"drink\"</code> (an <code>int</code>).</p>",
      starter: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"product\":    [\"espresso\", \"latte\", \"mocha\", \"scone\", \"muffin\", \"sandwich\"],\n    \"category\":   [\"drink\", \"drink\", \"drink\", \"food\", \"food\", \"food\"],\n    \"qty\":        [120, 90, 60, 75, 40, 55],\n    \"unit_price\": [2.50, 3.75, 4.25, 2.00, 2.50, 5.50],\n})\n\n# df[\"revenue\"] = ...\n# total_revenue = float(...)\n# n_drinks = int(...)\n",
      hints: [
        "df[\"revenue\"] = df[\"qty\"] * df[\"unit_price\"] — column arithmetic is element-wise.",
        "total_revenue = float(df[\"revenue\"].sum())",
        "n_drinks = int((df[\"category\"] == \"drink\").sum()) — True counts as 1.",
      ],
      tests: [
        { desc: "revenue column exists and is right", code: "assert \"revenue\" in df.columns\nassert abs(float(df[\"revenue\"].iloc[0]) - 300.0) < 1e-9, f\"first revenue is {df['revenue'].iloc[0]}\"" },
        { desc: "total revenue is 1445.0", code: "assert abs(total_revenue - 1445.0) < 1e-6, f\"got {total_revenue}\"" },
        { desc: "3 drink rows", code: "assert n_drinks == 3, f\"got {n_drinks}\"" },
      ],
    },
    {
      id: "ex17b", title: "Group, rank, crown a winner", difficulty: "medium",
      context: "Monthly review time. The owner wants the revenue split between drinks and food, and — for the chalkboard — the single best-earning product.",
      task: "<p>Reusing the same data (starter rebuilds it with revenue included): compute <code>revenue_by_cat</code> — a Series of total revenue per category (groupby!); <code>best_category</code> — the category name with the higher total; <code>best_product</code> — the <em>product name</em> of the single highest-revenue row (combine <code>idxmax</code> on the revenue column with <code>df.loc</code>).</p>",
      starter: "import pandas as pd\n\ndf = pd.DataFrame({\n    \"product\":    [\"espresso\", \"latte\", \"mocha\", \"scone\", \"muffin\", \"sandwich\"],\n    \"category\":   [\"drink\", \"drink\", \"drink\", \"food\", \"food\", \"food\"],\n    \"qty\":        [120, 90, 60, 75, 40, 55],\n    \"unit_price\": [2.50, 3.75, 4.25, 2.00, 2.50, 5.50],\n})\ndf[\"revenue\"] = df[\"qty\"] * df[\"unit_price\"]\n\n# revenue_by_cat = df.groupby(...)[...].sum()\n# best_category = ...   # .idxmax() on the grouped Series\n# best_product = ...    # df.loc[df[\"revenue\"].idxmax(), \"product\"]\n",
      hints: [
        "revenue_by_cat = df.groupby(\"category\")[\"revenue\"].sum()",
        "best_category = revenue_by_cat.idxmax() — idxmax returns the INDEX (here: the category name).",
        "best_product: df[\"revenue\"].idxmax() gives the row label; df.loc[label, \"product\"] reads the name.",
      ],
      tests: [
        { desc: "category totals correct", code: "assert abs(float(revenue_by_cat[\"drink\"]) - 892.5) < 1e-6 and abs(float(revenue_by_cat[\"food\"]) - 552.5) < 1e-6, f\"got {dict(revenue_by_cat)}\"" },
        { desc: "drinks win", code: "assert best_category == \"drink\", f\"got {best_category!r}\"" },
        { desc: "latte is the top earner (337.50)", code: "assert best_product == \"latte\", f\"got {best_product!r} — highest revenue row, not highest qty\"" },
      ],
    },
    {
      id: "ex17c", title: "Dirty data triage", difficulty: "medium",
      context: "The intern's export is… authentic: a row with no product name (scanner glitch — unusable) and a missing quantity (register offline — but the sale happened at qty unknown; policy says treat as 0 for revenue purposes). Welcome to real data.",
      task: "<p>Clean <code>df</code> <strong>in this order</strong>: 1) drop rows where <code>product</code> is missing (<code>dropna(subset=...)</code>); 2) fill missing <code>qty</code> with 0 and convert the column to <code>int</code>; 3) add <code>revenue</code>; 4) compute <code>total_revenue</code> (float) and <code>rows_kept</code> (int).</p>",
      starter: "import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    \"product\":    [\"espresso\", None, \"mocha\", \"scone\"],\n    \"qty\":        [10, 5, np.nan, 8],\n    \"unit_price\": [2.50, 3.75, 4.25, 2.00],\n})\n\n# df = df.dropna(subset=[...])\n# df[\"qty\"] = df[\"qty\"].fillna(0).astype(int)\n# df[\"revenue\"] = ...\n# total_revenue = float(...)\n# rows_kept = int(...)\n",
      hints: [
        "dropna FIRST: the no-name row (qty 5) must not survive to pollute revenue.",
        "len(df) after cleaning gives rows_kept.",
        "Expected end state: espresso 25.0 + mocha 0.0 + scone 16.0 = 41.0 across 3 rows.",
      ],
      tests: [
        { desc: "ghost row dropped, 3 rows kept", code: "assert rows_kept == 3, f\"got {rows_kept} rows — dropna on the product column only\"" },
        { desc: "qty repaired with no NaN left", code: "assert int(df[\"qty\"].isna().sum()) == 0 and str(df[\"qty\"].dtype).startswith(\"int\"), f\"qty dtype is {df['qty'].dtype}\"" },
        { desc: "total revenue is 41.0", code: "assert abs(total_revenue - 41.0) < 1e-6, f\"got {total_revenue}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Pandas tutorial", url: "https://www.w3schools.com/python/pandas/default.asp" },
    { type: "doc", label: "10 minutes to pandas (official)", url: "https://pandas.pydata.org/docs/user_guide/10min.html" },
    { type: "book", label: "Python for Data Analysis (McKinney) — written by pandas' creator; ch. 5–10 are this module at full depth" },
  ],
});
