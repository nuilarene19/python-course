/* ============================================================
   PART VI — MACHINE LEARNING & CAPSTONES (Modules 18–19)
   ============================================================ */

/* ---------------- MODULE 18 ---------------- */
COURSE.register({
  id: "m18", num: 18,
  title: "Machine Learning Fundamentals",
  tagline: "Train/test discipline, regression, classification and overfitting — with scikit-learn doing the math.",
  minutes: 90,
  goals: [
    "Frame problems as features (X) and labels (y); distinguish regression from classification",
    "Explain why the train/test split is non-negotiable",
    "Train and evaluate models with scikit-learn's fit/predict API",
    "Detect overfitting by comparing train vs test performance",
  ],
  theory: [
    "<h2>Theory</h2>",

    "<div class='callout note'><span class='co-title'>First run heads-up</span>scikit-learn is a hefty one-time download (it rides on NumPy/SciPy). Run the first exercise and stretch while the status pill works. After that: instant.</div>",

    "<h3>What machine learning actually is</h3>",
    "<p>Everything so far was <em>explicit</em> programming: you wrote the rules (<code>if cart_total &gt;= 250: free_shipping</code>). Machine learning flips it: <strong>you provide examples of inputs with known answers, and the algorithm finds the rule</strong>. You'd never hand-write rules to price a house from 40 features — but given 10,000 sold houses, a model can fit the pattern.</p>",
    "<p>The vocabulary, which is 30% of the battle:</p>",
    "<ul><li><strong>Features (X)</strong> — the input columns (size, location, age). By convention a 2D array: rows = examples, columns = features.</li>",
    "<li><strong>Label (y)</strong> — the answer column you want to predict.</li>",
    "<li><strong>Supervised learning</strong> — learning from labeled examples. Two flavors: <strong>regression</strong> (predict a number: price, demand) and <strong>classification</strong> (predict a category: spam/ham, species).</li>",
    "<li><strong>Training</strong> — the fitting process; <strong>inference</strong> — using the fitted model on new inputs.</li></ul>",

    "<h3>The golden rule: never grade on the homework</h3>",
    "<p>A model's job is to work on data it has <strong>never seen</strong>. Evaluating it on its own training data is like grading students on the exact questions they studied — memorization scores 100%. So we split <em>before</em> training:</p>",
    "<pre class='code'><code>from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(\n    X, y, test_size=0.25, random_state=42)   <span class='cm'># random_state: same shuffle every run = reproducible</span></code></pre>",
    "<p>Train on <code>X_train</code>, judge on <code>X_test</code>. The test set is sacred: touch it once, at the end, for the verdict.</p>",

    "<h3>The scikit-learn ritual</h3>",
    "<p>Every model in the library — from linear regression to gradient-boosted forests — speaks the same four lines:</p>",
    "<pre class='code'><code>from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()           <span class='cm'># 1. choose the model family</span>\nmodel.fit(X_train, y_train)          <span class='cm'># 2. learn from examples</span>\npredictions = model.predict(X_test)  <span class='cm'># 3. apply to unseen inputs</span>\nscore = model.score(X_test, y_test)  <span class='cm'># 4. evaluate</span></code></pre>",
    "<p>Swapping algorithms is a one-line change — which is why practitioners try several and let the test score arbitrate. For regression, <code>.score</code> returns <strong>R&sup2;</strong> (1.0 = perfect, 0 = no better than predicting the mean). For classification it returns <strong>accuracy</strong> (fraction correct).</p>",
    "<div class='callout warn'><span class='co-title'>Accuracy can lie</span>If 99% of transactions are legitimate, a “model” that always says <em>legitimate</em> scores 99% accuracy while catching zero fraud. With imbalanced classes, look at precision (of the flagged, how many were real?) and recall (of the real ones, how many did we flag?). Knowing accuracy's failure mode is the difference between using metrics and being used by them.</div>",

    "<h3>Overfitting: memorizing instead of learning</h3>",
    "<p>A model with enough flexibility can fit the training data <em>perfectly</em> — noise, typos, coincidences and all. It aces training and flops on the test set. The signature is the <strong>gap</strong>:</p>",
    "<table class='tbl'><tr><th>Diagnosis</th><th>Train score</th><th>Test score</th><th>Treatment</th></tr>",
    "<tr><td>Underfitting</td><td>low</td><td>low</td><td>more capable model, better features</td></tr>",
    "<tr><td>Good fit</td><td>good</td><td>close behind</td><td>ship it</td></tr>",
    "<tr><td><strong>Overfitting</strong></td><td>~perfect</td><td>much worse</td><td>simpler model, more data, regularization</td></tr></table>",
    "<div class='callout think'><span class='co-title'>Think deeper</span>A decision tree with unlimited depth can carve one leaf per training example. What will its training accuracy be on ANY dataset — even one with 20% random label noise? What does that tell you about trusting training metrics? <details><summary>Reveal</summary>Essentially 100% — it memorizes everything, noise included. Training accuracy on a flexible model measures <em>capacity to memorize</em>, not learning. This is why train/test discipline isn't a nicety: without it, the noisy tree and a genuinely good model look identical. You'll build exactly this trap in the last exercise and watch the gap expose it.</details></div>",

    "<h3>Ethics in one paragraph (that you should never forget)</h3>",
    "<p>Models learn whatever is in the data — including historical bias. Train a hiring model on past decisions and it learns past prejudices, laundered as math. Before shipping any model that affects people: ask what's <em>in</em> the training data, who is underrepresented, and what a confident-but-wrong prediction costs. “The model said so” is never an excuse; you ship it, you own it.</p>",
  ].join("\n"),
  exercises: [
    {
      id: "ex18a", title: "Iced-drink demand regression", difficulty: "medium",
      context: "The cafe (it has come so far with you) wants to staff and stock by weather: hotter mornings clearly sell more iced drinks. Ten days of records sit in front of you — fit the line and predict tomorrow.",
      task: "<p>Fit a <code>LinearRegression</code> on ALL the given data (tiny dataset — we'll split properly next exercise). Then: <code>r2</code> = <code>model.score(X, y)</code>; <code>slope</code> = <code>float(model.coef_[0])</code> (extra sales per degree); <code>predicted_25</code> = the float prediction for a 25&deg; morning.</p>",
      starter: "from sklearn.linear_model import LinearRegression\n\n# X: morning temperature C (each row = one day, one feature)\nX = [[15], [18], [20], [22], [24], [26], [28], [30], [32], [34]]\n# y: iced drinks sold that day\ny = [57, 69, 80, 91, 98, 112, 119, 130, 141, 148]\n\n# model = ...\n# model.fit(...)\n# r2 = ...\n# slope = ...\n# predicted_25 = float(model.predict([[25]])[0])\n",
      hints: [
        "model = LinearRegression(); model.fit(X, y) — that's genuinely it.",
        "model.coef_ is an array (one slope per feature); coef_[0] is yours.",
        "predict takes a LIST OF ROWS — [[25]], not [25]. Shape errors here are everyone's rite of passage.",
      ],
      tests: [
        { desc: "model fits the trend tightly (R2 > 0.98)", code: "assert r2 > 0.98, f\"R2 is {r2} — fit on X and y?\"" },
        { desc: "slope is ~4.8 extra drinks per degree", code: "assert 4 < slope < 6, f\"slope is {slope}\"" },
        { desc: "25-degree prediction lands ~104", code: "assert 100 < predicted_25 < 110, f\"got {predicted_25}\"" },
      ],
    },
    {
      id: "ex18b", title: "Iris classifier, done right", difficulty: "medium",
      context: "The 'hello world' of classification: 150 iris flowers, 4 measurements each, 3 species. Small, real, and perfect for practicing the FULL discipline — split first, fit on train, judge on test only.",
      task: "<p>1) Load with <code>load_iris(return_X_y=True)</code>.<br>2) Split: <code>test_size=0.25</code>, <code>random_state=42</code>.<br>3) Train <code>KNeighborsClassifier(n_neighbors=3)</code> on the training set.<br>4) <code>y_pred</code> = predictions on <code>X_test</code>; <code>accuracy</code> = <code>float(model.score(X_test, y_test))</code>.</p>",
      starter: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.neighbors import KNeighborsClassifier\n\nX, y = load_iris(return_X_y=True)\n\n# X_train, X_test, y_train, y_test = train_test_split(...)\n# model = ...\n# ...fit on the TRAIN split only...\n# y_pred = ...\n# accuracy = ...\n",
      hints: [
        "train_test_split(X, y, test_size=0.25, random_state=42) returns the four pieces in exactly that order.",
        "k-NN classifies by majority vote of the 3 nearest training flowers — no equation, just neighborhoods.",
        "Fit on train, score on test. If you scored 1.0 by fitting on everything, the grade is meaningless.",
      ],
      tests: [
        { desc: "test set has 38 flowers (25% of 150)", code: "assert len(X_test) == 38, f\"got {len(X_test)} — test_size=0.25, random_state=42\"" },
        { desc: "predictions cover the whole test set", code: "assert len(y_pred) == 38" },
        { desc: "accuracy is honest AND high (>= 0.9 on unseen data)", code: "assert 0.9 <= accuracy <= 1.0, f\"got {accuracy}\"" },
      ],
    },
    {
      id: "ex18c", title: "Build an overfitting trap (and spring it)", difficulty: "hard",
      context: "Your team's new model shows 100% training accuracy and ships Friday. You suspect memorization. Reproduce the failure in miniature: noisy data + unlimited tree = a beautiful lie. Then cap the depth and watch honesty return.",
      task: "<p>The starter makes a noisy dataset (20% scrambled labels — like real data). Train two <code>DecisionTreeClassifier</code>s (<code>random_state=0</code>): <code>deep</code> (no depth limit) and <code>shallow</code> (<code>max_depth=3</code>). For each, compute train and test accuracy, then the gaps: <code>gap_deep</code>, <code>gap_shallow</code>. The numbers will tell the story.</p>",
      starter: "from sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX, y = make_classification(n_samples=300, n_features=20, n_informative=3,\n                           flip_y=0.2, random_state=0)   # 20% label noise, on purpose\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=0)\n\n# deep = DecisionTreeClassifier(random_state=0)\n# ...fit, then: train_acc_deep, test_acc_deep, gap_deep = train - test\n\n# shallow = DecisionTreeClassifier(max_depth=3, random_state=0)\n# ...same three numbers...\n",
      hints: [
        "train_acc_deep = deep.score(X_train, y_train); test_acc_deep = deep.score(X_test, y_test)",
        "The deep tree will ace training (~1.0) — it memorized the noise. Its test score pays for it.",
        "max_depth=3 CAN'T memorize 225 examples — it's forced to learn only the real signal.",
      ],
      tests: [
        { desc: "deep tree memorizes training data (~100%)", code: "assert train_acc_deep >= 0.99, f\"got {train_acc_deep}\"" },
        { desc: "...but generalizes much worse: big gap", code: "assert gap_deep > 0.05, f\"gap is {gap_deep:.3f} — train minus test\"" },
        { desc: "capped tree has the smaller gap (honest model)", code: "assert gap_shallow < gap_deep, f\"shallow gap {gap_shallow:.3f} vs deep gap {gap_deep:.3f}\"" },
      ],
    },
  ],
  references: [
    { type: "w3", label: "Machine Learning tutorial", url: "https://www.w3schools.com/python/python_ml_getting_started.asp" },
    { type: "doc", label: "scikit-learn — Getting Started", url: "https://scikit-learn.org/stable/getting_started.html" },
    { type: "book", label: "Hands-On Machine Learning (Géron) — ch. 1–4 are this module at production depth" },
  ],
});

/* ---------------- MODULE 19 ---------------- */
COURSE.register({
  id: "m19", num: 19,
  title: "Capstone Projects",
  tagline: "Three real builds — a log analyzer, a sales analysis, a species predictor — using everything you've got.",
  minutes: 180,
  goals: [
    "Decompose an open-ended brief into functions and steps yourself",
    "Combine parsing, data structures, pandas and ML in working systems",
    "Practice the full workflow: understand → plan → build → test → refine",
  ],
  theory: [
    "<h2>How to work the capstones</h2>",
    "<p>These are deliberately bigger and less hand-holdy. The brief states <em>what</em>; the <em>how</em> is yours. Use the Module 14 method: restate the problem, work one example by hand, brute-force it, refine. Expect to scroll back through earlier modules — that's not cheating, that's the job. Professional programmers look things up constantly; what they don't do is copy code they can't explain.</p>",
    "<p>Each project's tests check the key outputs. Hints exist, but try a full honest attempt before opening any. Budget roughly an hour per project. When you finish all three: you haven't 'finished Python' — nobody has — but you can legitimately call yourself a Python programmer who is dangerous with data. The <strong>stretch goals</strong> after each brief are untested ideas to keep building on your own.</p>",
    "<div class='callout clean'><span class='co-title'>Hold yourself to the standard</span>Capstone code follows Module 15: real names, small functions, docstrings, edge cases considered. You're not writing for the Check button; you're writing for the next person — who is you, in three weeks, at 2 a.m.</div>",
  ].join("\n"),
  exercises: [
    {
      id: "ex19a", title: "Project 1 — Server log analyzer", difficulty: "project",
      context: "Ops lives in this log format all day: 'DATE TIME LEVEL IP MESSAGE'. Nights are rough lately and nobody can say WHERE the errors cluster. Your analyzer answers the standing questions: how many of each level? which client hammers us? which hour is worst?",
      task: "<p>From <code>LOG</code> (12 lines) build:</p><ol><li><code>parse_line(line)</code> — returns a dict with keys <code>\"date\"</code>, <code>\"time\"</code>, <code>\"level\"</code>, <code>\"ip\"</code>, <code>\"message\"</code> (message keeps its internal spaces!)</li><li><code>entries</code> — every line parsed</li><li><code>count_by_level</code> — dict-like mapping of level &rarr; count</li><li><code>top_ip</code> — the most frequent IP</li><li><code>busiest_hour</code> — two-char hour string (e.g. <code>\"11\"</code>) with the most lines</li><li><code>error_messages</code> — list of the message texts of all ERROR entries</li></ol>",
      starter: "from collections import Counter\n\nLOG = \"\"\"2026-06-09 09:12:01 INFO 10.0.0.5 Service started\n2026-06-09 09:15:22 INFO 10.0.0.8 User login ok\n2026-06-09 09:47:13 WARN 10.0.0.5 High memory usage\n2026-06-09 10:02:55 ERROR 10.0.0.9 Payment gateway timeout\n2026-06-09 10:05:09 INFO 10.0.0.8 Order created\n2026-06-09 10:07:41 ERROR 10.0.0.9 Payment gateway timeout\n2026-06-09 10:31:00 INFO 10.0.0.5 Health check ok\n2026-06-09 11:00:02 WARN 10.0.0.8 Slow query 1200ms\n2026-06-09 11:02:17 ERROR 10.0.0.5 Disk full on /var\n2026-06-09 11:02:45 INFO 10.0.0.8 Retry scheduled\n2026-06-09 11:03:00 INFO 10.0.0.8 Retry succeeded\n2026-06-09 11:59:59 INFO 10.0.0.8 Nightly job queued\"\"\"\n\ndef parse_line(line):\n    \"\"\"Split one log line into its five fields.\"\"\"\n    # line.split(\" \", 4) -> exactly 5 pieces; the 5th keeps its spaces\n    pass\n\n# entries = [...]\n# count_by_level = ...\n# top_ip = ...\n# busiest_hour = ...   # entry[\"time\"][:2]\n# error_messages = [...]\n\n# Stretch (untested): worst (hour, level) pair; per-IP error rate;\n# write a summary report to \"report.txt\" using Module 10 skills.\n",
      hints: [
        "split(\" \", 4) limits the splits: ['2026-06-09', '09:12:01', 'INFO', '10.0.0.5', 'Service started'].",
        "Counter(e[\"level\"] for e in entries) — and .most_common(1)[0][0] or max(c, key=c.get) for winners.",
        "busiest_hour: Counter(e[\"time\"][:2] for e in entries) — slicing the time string is enough.",
        "error_messages = [e[\"message\"] for e in entries if e[\"level\"] == \"ERROR\"]",
      ],
      tests: [
        { desc: "parse_line returns clean fields", code: "_e = parse_line(\"2026-06-09 09:12:01 INFO 10.0.0.5 Service started\")\nassert _e[\"level\"] == \"INFO\" and _e[\"ip\"] == \"10.0.0.5\" and _e[\"message\"] == \"Service started\", f\"got {_e}\"" },
        { desc: "all 12 lines parsed", code: "assert len(entries) == 12, f\"got {len(entries)}\"" },
        { desc: "level counts: 7 INFO / 2 WARN / 3 ERROR", code: "assert dict(count_by_level) == {\"INFO\": 7, \"WARN\": 2, \"ERROR\": 3}, f\"got {dict(count_by_level)}\"" },
        { desc: "top IP and busiest hour", code: "assert top_ip == \"10.0.0.8\", f\"top_ip: {top_ip!r}\"\nassert busiest_hour == \"11\", f\"busiest_hour: {busiest_hour!r}\"" },
        { desc: "error messages extracted", code: "assert len(error_messages) == 3 and error_messages.count(\"Payment gateway timeout\") == 2, f\"got {error_messages}\"" },
      ],
    },
    {
      id: "ex19b", title: "Project 2 — Coffee shop sales analysis", difficulty: "project",
      context: "Three days of POS data, one CSV, and an owner with four questions she asks every Monday: total take? best day? drinks vs food? what should we never run out of? Answer all four — reproducibly, in pandas.",
      task: "<p>Load the CSV (see starter — <code>io.StringIO</code> makes a string act like a file for <code>pd.read_csv</code>), add a <code>revenue</code> column, then compute:</p><ol><li><code>total_revenue</code> — float, grand total</li><li><code>daily</code> — Series: revenue per date (groupby)</li><li><code>best_day</code> — the date string with the highest take</li><li><code>revenue_by_category</code> — Series: drink vs food</li><li><code>top_product_by_qty</code> — product name with most units sold across all days</li><li><code>avg_order_value</code> — float, mean revenue per row</li></ol>",
      starter: "import pandas as pd\nimport io\n\nCSV = \"\"\"date,product,category,qty,unit_price\n2026-06-05,espresso,drink,30,2.50\n2026-06-05,latte,drink,20,3.75\n2026-06-05,scone,food,10,2.00\n2026-06-06,espresso,drink,40,2.50\n2026-06-06,mocha,drink,25,4.25\n2026-06-06,muffin,food,30,2.50\n2026-06-06,sandwich,food,20,5.50\n2026-06-07,latte,drink,35,3.75\n2026-06-07,espresso,drink,25,2.50\n2026-06-07,scone,food,25,2.00\"\"\"\n\ndf = pd.read_csv(io.StringIO(CSV))\n\n# df[\"revenue\"] = ...\n# total_revenue = float(...)\n# daily = ...\n# best_day = ...\n# revenue_by_category = ...\n# top_product_by_qty = ...   # groupby product, sum qty, idxmax\n# avg_order_value = float(...)\n\n# Stretch (untested): busiest day by UNITS; price each product would need\n# to beat the top earner; merge in a costs table and compute margin.\n",
      hints: [
        "daily = df.groupby(\"date\")[\"revenue\"].sum() — then best_day = daily.idxmax().",
        "top_product_by_qty = df.groupby(\"product\")[\"qty\"].sum().idxmax()",
        "avg_order_value = float(df[\"revenue\"].mean())",
      ],
      tests: [
        { desc: "grand total is 805.00", code: "assert abs(total_revenue - 805.0) < 1e-6, f\"got {total_revenue}\"" },
        { desc: "Saturday the 6th wins", code: "assert best_day == \"2026-06-06\", f\"got {best_day!r}\"\nassert abs(float(daily[\"2026-06-06\"]) - 391.25) < 1e-6" },
        { desc: "drinks 550 / food 255", code: "assert abs(float(revenue_by_category[\"drink\"]) - 550.0) < 1e-6 and abs(float(revenue_by_category[\"food\"]) - 255.0) < 1e-6, f\"got {dict(revenue_by_category)}\"" },
        { desc: "espresso is the volume king (95 units)", code: "assert top_product_by_qty == \"espresso\", f\"got {top_product_by_qty!r}\"" },
        { desc: "average order value 80.50", code: "assert abs(avg_order_value - 80.5) < 1e-6, f\"got {avg_order_value}\"" },
      ],
    },
    {
      id: "ex19c", title: "Project 3 — Species predictor, end to end", difficulty: "project",
      context: "The botany lab wants a tool: tech measures a flower, tool names the species. You own the whole pipeline — data, split, train, honest evaluation, and a clean prediction function that speaks HUMAN (species names, not class numbers). This is the shape of every ML feature you'll ever ship.",
      task: "<p>Build the pipeline:</p><ol><li>Load iris (<code>load_iris()</code> — keep the full object this time; you need <code>.target_names</code>)</li><li>Split: <code>test_size=0.2</code>, <code>random_state=42</code></li><li>Train <code>LogisticRegression(max_iter=500)</code> on the training set</li><li><code>accuracy</code> — float score on the test set</li><li><code>predict_species(sepal_l, sepal_w, petal_l, petal_w)</code> — returns the species <strong>name string</strong> (use <code>data.target_names</code> to translate the predicted class index)</li></ol>",
      starter: "from sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\n\ndata = load_iris()\nX, y = data.data, data.target\n# data.target_names is array(['setosa', 'versicolor', 'virginica'])\n\n# X_train, X_test, y_train, y_test = ...\n# model = ...\n# accuracy = ...\n\ndef predict_species(sepal_l, sepal_w, petal_l, petal_w):\n    \"\"\"Name the species for one measured flower.\"\"\"\n    # row = [[...the four numbers...]]\n    # class_index = model.predict(row)[0]\n    # return str(data.target_names[class_index])\n    pass\n\n# Stretch (untested): return the model's confidence too (predict_proba);\n# try KNeighborsClassifier and compare accuracy; reject impossible\n# inputs (negative lengths) with a ValueError — Module 9 style.\n",
      hints: [
        "max_iter=500 just gives the solver room to converge — default sometimes warns.",
        "predict returns an array of class indexes; [0] unwraps your single flower.",
        "str(...) around target_names[i] converts the numpy string to a plain Python one.",
      ],
      tests: [
        { desc: "honest accuracy >= 0.9 on the held-out test set", code: "assert 0.9 <= accuracy <= 1.0, f\"got {accuracy}\"" },
        { desc: "textbook setosa is recognized", code: "assert predict_species(5.1, 3.5, 1.4, 0.2) == \"setosa\", f\"got {predict_species(5.1, 3.5, 1.4, 0.2)!r}\"" },
        { desc: "textbook virginica is recognized", code: "assert predict_species(6.7, 3.0, 5.2, 2.3) == \"virginica\", f\"got {predict_species(6.7, 3.0, 5.2, 2.3)!r}\"" },
        { desc: "returns a clean string, not a class number", code: "_r = predict_species(5.9, 3.0, 4.2, 1.5)\nassert isinstance(_r, str) and _r in (\"setosa\", \"versicolor\", \"virginica\"), f\"got {_r!r}\"" },
      ],
    },
  ],
  references: [
    { type: "book", label: "Where next: Fluent Python (depth) · Hands-On ML ch. 2 does a full project like #3 at industrial scale · Automate the Boring Stuff (more scripting reps)" },
    { type: "doc", label: "Real Python tutorials — excellent intermediate ramp", url: "https://realpython.com" },
    { type: "w3", label: "Keep as your quick-reference", url: "https://www.w3schools.com/python/" },
  ],
});
