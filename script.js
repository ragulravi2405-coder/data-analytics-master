/* ─────────────────────────────────────────
   DataCraft Academy — script.js
   ───────────────────────────────────────── */

"use strict";

/* ══════════════════════════════════════════
   1. CURSOR
══════════════════════════════════════════ */
const cursor = document.getElementById("cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top  = e.clientY + "px";
});
document.addEventListener("mouseover", e => {
  if (e.target.matches("a,button,.ttab,.quiz-opt,.tut-lesson-header,.tool-card,.about-card"))
    cursor.classList.add("hovered");
  else cursor.classList.remove("hovered");
});

/* ══════════════════════════════════════════
   2. NAVBAR
══════════════════════════════════════════ */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");
hamburger.addEventListener("click", () => navLinks.classList.toggle("open"));

// Highlight active nav link on scroll
const sections = document.querySelectorAll("section[id]");
const navLinkEls = document.querySelectorAll(".nav-link");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinkEls.forEach(l => {
    l.classList.toggle("active", l.dataset.section === current);
  });
});

/* ══════════════════════════════════════════
   3. ANIMATED COUNTERS
══════════════════════════════════════════ */
function animateCounter(el, target, duration = 1800) {
  let start = null;
  const step = ts => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const counterEls = document.querySelectorAll(".stat-num");
const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      counterEls.forEach(el => animateCounter(el, +el.dataset.target));
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector(".hero-stats");
if (heroStats) heroObserver.observe(heroStats);

/* ══════════════════════════════════════════
   4. HERO MOCK BARS
══════════════════════════════════════════ */
const barContainer = document.getElementById("mockBars");
const barHeights = [55, 72, 45, 90, 60, 82, 50, 95, 68, 77];
const barColors  = ["#00e5ff","#7c3aed","#f59e0b","#10b981","#00e5ff","#7c3aed","#ef4444","#10b981","#f59e0b","#00e5ff"];
barHeights.forEach((h, i) => {
  const bar = document.createElement("div");
  bar.className = "mock-bar";
  bar.style.cssText = `height:${h}%;background:${barColors[i]};opacity:0.7;animation-delay:${i*0.08}s`;
  barContainer.appendChild(bar);
});

// Draw a simple SVG sparkline in mock-chart
const mockChart = document.getElementById("mockChart");
const pts = [20,35,28,60,45,80,55,90,70,85];
const w = 420, h2 = 100;
const svgPts = pts.map((v,i) => `${(i/(pts.length-1))*w},${h2-(v/100)*h2}`).join(" ");
mockChart.innerHTML = `
<svg viewBox="0 0 ${w} ${h2}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%">
  <defs>
    <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <polygon points="${svgPts} ${w},${h2} 0,${h2}" fill="url(#lg)"/>
  <polyline points="${svgPts}" fill="none" stroke="#00e5ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  ${pts.map((v,i) => `<circle cx="${(i/(pts.length-1))*w}" cy="${h2-(v/100)*h2}" r="3" fill="#00e5ff"/>`).join("")}
</svg>`;

/* ══════════════════════════════════════════
   5. AOS — SCROLL REVEAL
══════════════════════════════════════════ */
const aosEls = document.querySelectorAll("[data-aos], .about-card, .rm-phase");
const aosObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.12 });
aosEls.forEach(el => aosObserver.observe(el));

/* ══════════════════════════════════════════
   6. SKILLS DATA & RENDER
══════════════════════════════════════════ */
const skills = [
  {
    icon: "🐍", name: "Python", tag: "Must-Have",
    desc: "The most popular language for data analysis. Used for data wrangling, EDA, visualisation, and ML.",
    pct: 95,
    topics: ["Pandas","NumPy","Matplotlib","Seaborn","Jupyter","Scikit-Learn"]
  },
  {
    icon: "🗄️", name: "SQL", tag: "Must-Have",
    desc: "Query relational databases to extract, filter, join, and aggregate data. Core skill for every analyst.",
    pct: 92,
    topics: ["SELECT","JOINs","GROUP BY","CTEs","Window Functions","Subqueries"]
  },
  {
    icon: "📐", name: "Statistics", tag: "Foundation",
    desc: "The mathematical backbone of data analytics — descriptive stats, probability, hypothesis testing.",
    pct: 80,
    topics: ["Mean/Median/Mode","Std Dev","Correlation","p-values","A/B Testing","Regression"]
  },
  {
    icon: "🧹", name: "Data Cleaning", tag: "Critical",
    desc: "80% of a data analyst's time is data cleaning. Learn to handle missing values, outliers & inconsistencies.",
    pct: 88,
    topics: ["Missing Values","Outliers","Duplicates","Normalization","String Cleaning","Type Casting"]
  },
  {
    icon: "📊", name: "Visualization", tag: "Storytelling",
    desc: "Turn numbers into compelling visual stories using charts, dashboards, and interactive graphics.",
    pct: 85,
    topics: ["Bar/Line/Pie","Heatmaps","Scatter Plots","Box Plots","Dashboards","Color Theory"]
  },
  {
    icon: "🔷", name: "Tableau", tag: "BI Tool",
    desc: "Industry-leading BI tool for building interactive dashboards. Drag-and-drop interface with powerful analytics.",
    pct: 75,
    topics: ["Worksheets","Dashboards","Stories","Calculated Fields","LOD Expressions","Filters"]
  },
  {
    icon: "⚡", name: "Power BI", tag: "BI Tool",
    desc: "Microsoft's BI platform. Create rich reports with DAX formulas and connect to hundreds of data sources.",
    pct: 78,
    topics: ["DAX","Power Query","Reports","Visuals","Data Model","Row-level Security"]
  }
];

const skillsGrid = document.getElementById("skillsGrid");
skills.forEach(s => {
  const card = document.createElement("div");
  card.className = "skill-card";
  card.innerHTML = `
    <div class="skill-header">
      <div class="skill-icon">${s.icon}</div>
      <div class="skill-name">${s.name}</div>
      <div class="skill-tag">${s.tag}</div>
    </div>
    <div class="skill-desc">${s.desc}</div>
    <div class="skill-bar-label">
      <span>Importance in industry</span>
      <span>${s.pct}%</span>
    </div>
    <div class="skill-bar-wrap"><div class="skill-bar" data-pct="${s.pct}"></div></div>
    <div class="skill-topics">${s.topics.map(t=>`<span class="skill-topic">${t}</span>`).join("")}</div>
  `;
  skillsGrid.appendChild(card);
});

// Animate skill bars on scroll
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll(".skill-bar").forEach(bar => {
        bar.style.width = bar.dataset.pct + "%";
      });
    }
  });
}, { threshold: 0.2 });
barObserver.observe(skillsGrid);

/* ══════════════════════════════════════════
   7. TUTORIALS DATA
══════════════════════════════════════════ */
const tutorials = {

  python: {
    title: "Python for Data Analytics",
    intro: "Python is the #1 programming language for data analytics. With libraries like Pandas, NumPy, Matplotlib and Seaborn, you can do everything from loading data to building ML models.",
    lessons: [
      {
        title: "Python Basics — Variables, Data Types & Control Flow",
        level: "beginner",
        content: `
          <p>Python is easy to learn and powerful. Let's cover the essentials every analyst needs.</p>
          <ul>
            <li>Variables: containers that hold values</li>
            <li>Data types: int, float, str, bool, list, dict, tuple</li>
            <li>if/else, for loops, while loops</li>
            <li>Functions: reusable blocks of code</li>
          </ul>`,
        code: `<span class="cm"># Variables and data types</span>
name = <span class="st">"DataCraft"</span>          <span class="cm"># string</span>
age  = <span class="nm">25</span>                   <span class="cm"># integer</span>
score = <span class="nm">95.5</span>                 <span class="cm"># float</span>
is_active = <span class="kw">True</span>             <span class="cm"># boolean</span>
courses = [<span class="st">"SQL"</span>, <span class="st">"Python"</span>, <span class="st">"Tableau"</span>] <span class="cm"># list</span>

<span class="cm"># Control flow</span>
<span class="kw">for</span> course <span class="kw">in</span> courses:
    <span class="fn">print</span>(<span class="st">f"Learning: {course}"</span>)

<span class="cm"># Function</span>
<span class="kw">def</span> <span class="fn">greet</span>(name):
    <span class="kw">return</span> <span class="st">f"Hello, {name}!"</span>

<span class="fn">print</span>(<span class="fn">greet</span>(<span class="st">"Analyst"</span>))  <span class="cm"># Hello, Analyst!</span>`, lang: "Python"
      },
      {
        title: "Pandas — Data Manipulation",
        level: "beginner",
        content: `<p>Pandas is the go-to library for data manipulation. It provides DataFrames — think of Excel tables in Python.</p>
          <ul>
            <li>Load CSV, Excel, SQL data into DataFrames</li>
            <li>Filter, sort, group, and aggregate data</li>
            <li>Handle missing values, merge datasets</li>
          </ul>`,
        code: `<span class="kw">import</span> pandas <span class="kw">as</span> <span class="fn">pd</span>

<span class="cm"># Load data</span>
df = pd.<span class="fn">read_csv</span>(<span class="st">"sales_data.csv"</span>)

<span class="cm"># Explore</span>
<span class="fn">print</span>(df.<span class="fn">head</span>())           <span class="cm"># first 5 rows</span>
<span class="fn">print</span>(df.<span class="fn">info</span>())           <span class="cm"># data types & nulls</span>
<span class="fn">print</span>(df.<span class="fn">describe</span>())      <span class="cm"># summary statistics</span>

<span class="cm"># Filter rows</span>
high_sales = df[df[<span class="st">"revenue"</span>] > <span class="nm">10000</span>]

<span class="cm"># Group & aggregate</span>
monthly = df.<span class="fn">groupby</span>(<span class="st">"month"</span>)[<span class="st">"revenue"</span>].<span class="fn">sum</span>()

<span class="cm"># Handle missing values</span>
df[<span class="st">"price"</span>].<span class="fn">fillna</span>(df[<span class="st">"price"</span>].<span class="fn">median</span>(), inplace=<span class="kw">True</span>)

<span class="cm"># Sort</span>
top5 = df.<span class="fn">sort_values</span>(<span class="st">"revenue"</span>, ascending=<span class="kw">False</span>).<span class="fn">head</span>(<span class="nm">5</span>)`, lang: "Python"
      },
      {
        title: "NumPy — Numerical Computing",
        level: "intermediate",
        content: `<p>NumPy provides fast multi-dimensional arrays and mathematical operations. It is the foundation of Pandas, Matplotlib, and Scikit-Learn.</p>`,
        code: `<span class="kw">import</span> numpy <span class="kw">as</span> <span class="fn">np</span>

<span class="cm"># Create arrays</span>
arr = np.<span class="fn">array</span>([<span class="nm">1</span>, <span class="nm">2</span>, <span class="nm">3</span>, <span class="nm">4</span>, <span class="nm">5</span>])
matrix = np.<span class="fn">zeros</span>((<span class="nm">3</span>, <span class="nm">3</span>))

<span class="cm"># Statistics</span>
<span class="fn">print</span>(np.<span class="fn">mean</span>(arr))      <span class="cm"># 3.0</span>
<span class="fn">print</span>(np.<span class="fn">std</span>(arr))       <span class="cm"># 1.41</span>
<span class="fn">print</span>(np.<span class="fn">percentile</span>(arr, <span class="nm">75</span>))  <span class="cm"># 4.0</span>

<span class="cm"># Array operations (vectorized = FAST)</span>
prices = np.<span class="fn">array</span>([<span class="nm">100</span>, <span class="nm">200</span>, <span class="nm">150</span>, <span class="nm">300</span>])
discounted = prices * <span class="nm">0.9</span>   <span class="cm"># apply 10% discount</span>

<span class="cm"># Boolean masking</span>
expensive = prices[prices > <span class="nm">150</span>]   <span class="cm"># [200, 300]</span>`, lang: "Python"
      },
      {
        title: "Matplotlib & Seaborn — Visualisation",
        level: "intermediate",
        content: `<p>Matplotlib is the core plotting library. Seaborn builds on it with beautiful statistical plots. Together they cover 90% of your chart needs.</p>`,
        code: `<span class="kw">import</span> matplotlib.pyplot <span class="kw">as</span> plt
<span class="kw">import</span> seaborn <span class="kw">as</span> sns

<span class="cm"># Line chart</span>
plt.<span class="fn">figure</span>(figsize=(<span class="nm">10</span>, <span class="nm">5</span>))
plt.<span class="fn">plot</span>(months, revenue, marker=<span class="st">'o'</span>, color=<span class="st">'#00e5ff'</span>)
plt.<span class="fn">title</span>(<span class="st">"Monthly Revenue"</span>)
plt.<span class="fn">xlabel</span>(<span class="st">"Month"</span>); plt.<span class="fn">ylabel</span>(<span class="st">"Revenue ($)"</span>)
plt.<span class="fn">show</span>()

<span class="cm"># Seaborn heatmap (correlation)</span>
plt.<span class="fn">figure</span>(figsize=(<span class="nm">8</span>, <span class="nm">6</span>))
sns.<span class="fn">heatmap</span>(df.<span class="fn">corr</span>(), annot=<span class="kw">True</span>, cmap=<span class="st">'coolwarm'</span>)
plt.<span class="fn">title</span>(<span class="st">"Correlation Matrix"</span>)
plt.<span class="fn">show</span>()

<span class="cm"># Seaborn pairplot for EDA</span>
sns.<span class="fn">pairplot</span>(df, hue=<span class="st">"category"</span>)
plt.<span class="fn">show</span>()`, lang: "Python"
      }
    ]
  },

  sql: {
    title: "SQL for Data Analytics",
    intro: "SQL (Structured Query Language) is the universal language for databases. Every data analyst must master SQL to query, join, and aggregate data stored in relational databases.",
    lessons: [
      {
        title: "SQL Basics — SELECT, WHERE, ORDER BY",
        level: "beginner",
        content: `<p>The most fundamental SQL statements. These alone can answer most business questions.</p>
          <ul>
            <li>SELECT — choose which columns to retrieve</li>
            <li>FROM — specify the table</li>
            <li>WHERE — filter rows based on conditions</li>
            <li>ORDER BY — sort results</li>
          </ul>`,
        code: `<span class="cm">-- Select all columns</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> customers;

<span class="cm">-- Select specific columns</span>
<span class="kw">SELECT</span> name, email, country
<span class="kw">FROM</span> customers
<span class="kw">WHERE</span> country = <span class="st">'India'</span>
  <span class="kw">AND</span> age > <span class="nm">25</span>
<span class="kw">ORDER BY</span> name <span class="kw">ASC</span>;

<span class="cm">-- Pattern matching</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> products
<span class="kw">WHERE</span> product_name <span class="kw">LIKE</span> <span class="st">'%laptop%'</span>;

<span class="cm">-- Limit results</span>
<span class="kw">SELECT</span> * <span class="kw">FROM</span> sales
<span class="kw">ORDER BY</span> revenue <span class="kw">DESC</span>
<span class="kw">LIMIT</span> <span class="nm">10</span>;`, lang: "SQL"
      },
      {
        title: "Aggregations — GROUP BY, HAVING",
        level: "beginner",
        content: `<p>Aggregation functions summarise data — essential for business reporting and KPI tracking.</p>`,
        code: `<span class="cm">-- Total revenue by country</span>
<span class="kw">SELECT</span>
  country,
  <span class="fn">COUNT</span>(*) <span class="kw">AS</span> num_orders,
  <span class="fn">SUM</span>(revenue) <span class="kw">AS</span> total_revenue,
  <span class="fn">AVG</span>(revenue) <span class="kw">AS</span> avg_order_value,
  <span class="fn">MAX</span>(revenue) <span class="kw">AS</span> biggest_order
<span class="kw">FROM</span> sales
<span class="kw">GROUP BY</span> country
<span class="kw">HAVING</span> <span class="fn">SUM</span>(revenue) > <span class="nm">100000</span>
<span class="kw">ORDER BY</span> total_revenue <span class="kw">DESC</span>;

<span class="cm">-- Monthly trends</span>
<span class="kw">SELECT</span>
  <span class="fn">DATE_TRUNC</span>(<span class="st">'month'</span>, order_date) <span class="kw">AS</span> month,
  <span class="fn">COUNT</span>(*) <span class="kw">AS</span> orders,
  <span class="fn">SUM</span>(revenue) <span class="kw">AS</span> revenue
<span class="kw">FROM</span> orders
<span class="kw">GROUP BY</span> <span class="nm">1</span>
<span class="kw">ORDER BY</span> <span class="nm">1</span>;`, lang: "SQL"
      },
      {
        title: "JOINs — Combining Tables",
        level: "intermediate",
        content: `<p>JOINs combine rows from two or more tables based on a related column. This is where SQL becomes truly powerful.</p>
          <ul>
            <li>INNER JOIN — rows matching in both tables</li>
            <li>LEFT JOIN — all rows from left + matching from right</li>
            <li>RIGHT JOIN — all rows from right + matching from left</li>
            <li>FULL OUTER JOIN — all rows from both</li>
          </ul>`,
        code: `<span class="cm">-- INNER JOIN: customers who made purchases</span>
<span class="kw">SELECT</span>
  c.name,
  c.email,
  o.order_date,
  o.revenue
<span class="kw">FROM</span> customers c
<span class="kw">INNER JOIN</span> orders o <span class="kw">ON</span> c.id = o.customer_id;

<span class="cm">-- LEFT JOIN: all customers, even those with no orders</span>
<span class="kw">SELECT</span>
  c.name,
  <span class="fn">COALESCE</span>(o.revenue, <span class="nm">0</span>) <span class="kw">AS</span> revenue
<span class="kw">FROM</span> customers c
<span class="kw">LEFT JOIN</span> orders o <span class="kw">ON</span> c.id = o.customer_id;

<span class="cm">-- Multi-table join</span>
<span class="kw">SELECT</span> c.name, p.product_name, o.quantity
<span class="kw">FROM</span> orders o
<span class="kw">JOIN</span> customers c <span class="kw">ON</span> o.customer_id = c.id
<span class="kw">JOIN</span> products  p <span class="kw">ON</span> o.product_id  = p.id;`, lang: "SQL"
      },
      {
        title: "Window Functions — Advanced Analysis",
        level: "advanced",
        content: `<p>Window functions perform calculations across a set of rows related to the current row — like GROUP BY but without collapsing rows. Essential for running totals, rankings, and lag analysis.</p>`,
        code: `<span class="cm">-- Rank customers by revenue</span>
<span class="kw">SELECT</span>
  name,
  revenue,
  <span class="fn">RANK</span>() <span class="kw">OVER</span> (<span class="kw">ORDER BY</span> revenue <span class="kw">DESC</span>) <span class="kw">AS</span> rank
<span class="kw">FROM</span> customers;

<span class="cm">-- Running total (cumulative revenue)</span>
<span class="kw">SELECT</span>
  order_date,
  revenue,
  <span class="fn">SUM</span>(revenue) <span class="kw">OVER</span> (<span class="kw">ORDER BY</span> order_date) <span class="kw">AS</span> cumulative
<span class="kw">FROM</span> orders;

<span class="cm">-- Revenue vs previous month (LAG)</span>
<span class="kw">SELECT</span>
  month,
  revenue,
  <span class="fn">LAG</span>(revenue, <span class="nm">1</span>) <span class="kw">OVER</span> (<span class="kw">ORDER BY</span> month) <span class="kw">AS</span> prev_month,
  revenue - <span class="fn">LAG</span>(revenue,<span class="nm">1</span>) <span class="kw">OVER</span>(<span class="kw">ORDER BY</span> month) <span class="kw">AS</span> change
<span class="kw">FROM</span> monthly_sales;`, lang: "SQL"
      }
    ]
  },

  statistics: {
    title: "Statistics for Data Analytics",
    intro: "Statistics is the foundation of data analytics. You need to understand data distributions, probability, and hypothesis testing to interpret results correctly and avoid misleading conclusions.",
    lessons: [
      {
        title: "Descriptive Statistics — Summarising Data",
        level: "beginner",
        content: `<p>Descriptive statistics summarise and describe the main features of a dataset. These are your first tools for understanding any dataset.</p>
          <ul>
            <li><strong>Mean</strong> — average value (sensitive to outliers)</li>
            <li><strong>Median</strong> — middle value (robust to outliers)</li>
            <li><strong>Mode</strong> — most frequent value</li>
            <li><strong>Standard Deviation</strong> — spread of data</li>
            <li><strong>Variance</strong> — squared deviation from mean</li>
            <li><strong>Quartiles & IQR</strong> — distribution shape</li>
          </ul>`,
        code: `<span class="kw">import</span> pandas <span class="kw">as</span> pd
<span class="kw">import</span> numpy <span class="kw">as</span> np
<span class="kw">from</span> scipy <span class="kw">import</span> stats

data = [<span class="nm">23</span>, <span class="nm">45</span>, <span class="nm">12</span>, <span class="nm">67</span>, <span class="nm">34</span>, <span class="nm">89</span>, <span class="nm">23</span>, <span class="nm">45</span>, <span class="nm">56</span>, <span class="nm">78</span>]

<span class="fn">print</span>(<span class="st">f"Mean:   {np.mean(data):.2f}"</span>)
<span class="fn">print</span>(<span class="st">f"Median: {np.median(data):.2f}"</span>)
<span class="fn">print</span>(<span class="st">f"Mode:   {stats.mode(data).mode[0]}"</span>)
<span class="fn">print</span>(<span class="st">f"Std:    {np.std(data):.2f}"</span>)
<span class="fn">print</span>(<span class="st">f"Var:    {np.var(data):.2f}"</span>)

q1, q3 = np.<span class="fn">percentile</span>(data, [<span class="nm">25</span>, <span class="nm">75</span>])
iqr = q3 - q1
<span class="fn">print</span>(<span class="st">f"IQR:    {iqr:.2f}"</span>)`, lang: "Python"
      },
      {
        title: "Hypothesis Testing — A/B Testing",
        level: "intermediate",
        content: `<p>Hypothesis testing lets you make decisions from data with statistical confidence. Used for A/B testing features, marketing campaigns, and product changes.</p>
          <ul>
            <li>Null Hypothesis (H₀): no effect / no difference</li>
            <li>Alternative Hypothesis (H₁): there is an effect</li>
            <li>p-value: probability of observing results by chance</li>
            <li>If p &lt; 0.05, reject H₀ (statistically significant)</li>
          </ul>`,
        code: `<span class="kw">from</span> scipy <span class="kw">import</span> stats
<span class="kw">import</span> numpy <span class="kw">as</span> np

<span class="cm"># A/B Test: Does button colour affect conversions?</span>
control   = np.<span class="fn">array</span>([<span class="nm">0.05</span>, <span class="nm">0.04</span>, <span class="nm">0.06</span>, <span class="nm">0.05</span>, <span class="nm">0.04</span>])
treatment = np.<span class="fn">array</span>([<span class="nm">0.07</span>, <span class="nm">0.08</span>, <span class="nm">0.09</span>, <span class="nm">0.07</span>, <span class="nm">0.08</span>])

t_stat, p_value = stats.<span class="fn">ttest_ind</span>(control, treatment)

<span class="fn">print</span>(<span class="st">f"T-statistic: {t_stat:.3f}"</span>)
<span class="fn">print</span>(<span class="st">f"P-value:     {p_value:.4f}"</span>)

<span class="kw">if</span> p_value < <span class="nm">0.05</span>:
    <span class="fn">print</span>(<span class="st">"✓ Significant! Reject H₀ — button colour matters."</span>)
<span class="kw">else</span>:
    <span class="fn">print</span>(<span class="st">"✗ Not significant. Keep the null hypothesis."</span>)`, lang: "Python"
      }
    ]
  },

  cleaning: {
    title: "Data Cleaning",
    intro: "Data cleaning (also called data wrangling) is the process of fixing or removing incorrect, corrupted, duplicated, or incomplete data. It typically takes up 60–80% of a data analyst's time.",
    lessons: [
      {
        title: "Handling Missing Values",
        level: "beginner",
        content: `<p>Missing values are one of the most common problems in real-world data. There are several strategies to handle them:</p>
          <ul>
            <li><strong>Drop</strong> — remove rows/columns with too many nulls</li>
            <li><strong>Mean/Median Imputation</strong> — fill with average (numeric)</li>
            <li><strong>Mode Imputation</strong> — fill with most common (categorical)</li>
            <li><strong>Forward/Backward Fill</strong> — for time series data</li>
          </ul>`,
        code: `<span class="kw">import</span> pandas <span class="kw">as</span> pd
<span class="kw">import</span> numpy <span class="kw">as</span> np

df = pd.<span class="fn">read_csv</span>(<span class="st">"sales.csv"</span>)

<span class="cm"># Check missing values</span>
<span class="fn">print</span>(df.<span class="fn">isnull</span>().<span class="fn">sum</span>())
<span class="fn">print</span>(df.<span class="fn">isnull</span>().<span class="fn">mean</span>() * <span class="nm">100</span>)  <span class="cm"># % missing</span>

<span class="cm"># Drop rows where >50% values are missing</span>
df.<span class="fn">dropna</span>(thresh=len(df.columns)*<span class="nm">0.5</span>, inplace=<span class="kw">True</span>)

<span class="cm"># Fill numeric columns with median</span>
df[<span class="st">"price"</span>].<span class="fn">fillna</span>(df[<span class="st">"price"</span>].<span class="fn">median</span>(), inplace=<span class="kw">True</span>)

<span class="cm"># Fill categorical with mode</span>
df[<span class="st">"category"</span>].<span class="fn">fillna</span>(df[<span class="st">"category"</span>].<span class="fn">mode</span>()[<span class="nm">0</span>], inplace=<span class="kw">True</span>)

<span class="cm"># Forward fill time series</span>
df[<span class="st">"daily_visitors"</span>].<span class="fn">fillna</span>(method=<span class="st">"ffill"</span>, inplace=<span class="kw">True</span>)`, lang: "Python"
      },
      {
        title: "Removing Duplicates & Outliers",
        level: "beginner",
        content: `<p>Duplicates skew your analysis. Outliers can either be valuable anomalies or data errors — you need to decide which and handle appropriately.</p>`,
        code: `<span class="cm"># Remove exact duplicates</span>
df.<span class="fn">drop_duplicates</span>(inplace=<span class="kw">True</span>)

<span class="cm"># Remove duplicates by key columns</span>
df.<span class="fn">drop_duplicates</span>(subset=[<span class="st">"customer_id"</span>, <span class="st">"order_date"</span>], inplace=<span class="kw">True</span>)

<span class="cm"># Detect outliers with IQR method</span>
Q1 = df[<span class="st">"revenue"</span>].<span class="fn">quantile</span>(<span class="nm">0.25</span>)
Q3 = df[<span class="st">"revenue"</span>].<span class="fn">quantile</span>(<span class="nm">0.75</span>)
IQR = Q3 - Q1

lower = Q1 - <span class="nm">1.5</span> * IQR
upper = Q3 + <span class="nm">1.5</span> * IQR

<span class="cm"># Remove outliers</span>
df_clean = df[(df[<span class="st">"revenue"</span>] >= lower) & (df[<span class="st">"revenue"</span>] <= upper)]

<span class="cm"># OR cap outliers (winsorization)</span>
df[<span class="st">"revenue"</span>] = df[<span class="st">"revenue"</span>].<span class="fn">clip</span>(lower, upper)`, lang: "Python"
      },
      {
        title: "Data Type Conversion & String Cleaning",
        level: "intermediate",
        content: `<p>Real data is messy — dates stored as strings, prices with currency symbols, inconsistent capitalisation. Cleaning these is essential before analysis.</p>`,
        code: `<span class="cm"># Fix data types</span>
df[<span class="st">"order_date"</span>] = pd.<span class="fn">to_datetime</span>(df[<span class="st">"order_date"</span>])
df[<span class="st">"revenue"</span>]   = pd.<span class="fn">to_numeric</span>(df[<span class="st">"revenue"</span>], errors=<span class="st">"coerce"</span>)

<span class="cm"># Remove currency symbols</span>
df[<span class="st">"price"</span>] = df[<span class="st">"price"</span>].<span class="fn">str</span>.<span class="fn">replace</span>(<span class="st">"[$,]"</span>, <span class="st">""</span>, regex=<span class="kw">True</span>).<span class="fn">astype</span>(<span class="fn">float</span>)

<span class="cm"># Standardise strings</span>
df[<span class="st">"country"</span>] = df[<span class="st">"country"</span>].<span class="fn">str</span>.<span class="fn">strip</span>().<span class="fn">str</span>.<span class="fn">title</span>()

<span class="cm"># Fix inconsistent categories</span>
replacements = {<span class="st">"US"</span>:<span class="st">"USA"</span>, <span class="st">"U.S.A"</span>:<span class="st">"USA"</span>, <span class="st">"united states"</span>:<span class="st">"USA"</span>}
df[<span class="st">"country"</span>].<span class="fn">replace</span>(replacements, inplace=<span class="kw">True</span>)

<span class="cm"># Extract info from strings (regex)</span>
df[<span class="st">"year"</span>] = df[<span class="st">"order_date"</span>].dt.year
df[<span class="st">"month"</span>] = df[<span class="st">"order_date"</span>].dt.month_name()`, lang: "Python"
      }
    ]
  },

  visualization: {
    title: "Data Visualization",
    intro: "Visualization transforms raw numbers into stories. A well-crafted chart can communicate insights instantly that tables of numbers cannot. Learn the principles of effective data visualization.",
    lessons: [
      {
        title: "Choosing the Right Chart Type",
        level: "beginner",
        content: `<p>The wrong chart type misleads your audience. Here's when to use each:</p>
          <ul>
            <li><strong>Bar Chart</strong> — compare categories</li>
            <li><strong>Line Chart</strong> — show trends over time</li>
            <li><strong>Scatter Plot</strong> — show correlation between two variables</li>
            <li><strong>Pie/Donut Chart</strong> — show composition (max 5 slices)</li>
            <li><strong>Heatmap</strong> — show patterns in a matrix</li>
            <li><strong>Box Plot</strong> — show distribution and outliers</li>
            <li><strong>Histogram</strong> — show frequency distribution</li>
          </ul>`,
        code: `<span class="kw">import</span> matplotlib.pyplot <span class="kw">as</span> plt
<span class="kw">import</span> seaborn <span class="kw">as</span> sns

fig, axes = plt.<span class="fn">subplots</span>(<span class="nm">2</span>, <span class="nm">3</span>, figsize=(<span class="nm">15</span>, <span class="nm">8</span>))

<span class="cm"># Bar chart</span>
axes[<span class="nm">0</span>,<span class="nm">0</span>].<span class="fn">bar</span>(categories, values, color=<span class="st">'#00e5ff'</span>)
axes[<span class="nm">0</span>,<span class="nm">0</span>].<span class="fn">set_title</span>(<span class="st">'Sales by Category'</span>)

<span class="cm"># Line chart</span>
axes[<span class="nm">0</span>,<span class="nm">1</span>].<span class="fn">plot</span>(dates, revenue, marker=<span class="st">'o'</span>)
axes[<span class="nm">0</span>,<span class="nm">1</span>].<span class="fn">set_title</span>(<span class="st">'Revenue Trend'</span>)

<span class="cm"># Scatter plot</span>
axes[<span class="nm">0</span>,<span class="nm">2</span>].<span class="fn">scatter</span>(marketing_spend, revenue, alpha=<span class="nm">0.6</span>)
axes[<span class="nm">0</span>,<span class="nm">2</span>].<span class="fn">set_title</span>(<span class="st">'Spend vs Revenue'</span>)

<span class="cm"># Histogram</span>
axes[<span class="nm">1</span>,<span class="nm">0</span>].<span class="fn">hist</span>(df[<span class="st">'age'</span>], bins=<span class="nm">20</span>, color=<span class="st">'#7c3aed'</span>)

<span class="cm"># Box plot</span>
sns.<span class="fn">boxplot</span>(data=df, x=<span class="st">'category'</span>, y=<span class="st">'revenue'</span>, ax=axes[<span class="nm">1</span>,<span class="nm">1</span>])

plt.<span class="fn">tight_layout</span>()
plt.<span class="fn">show</span>()`, lang: "Python"
      },
      {
        title: "Dashboard Design Principles",
        level: "intermediate",
        content: `<p>Good dashboards follow clear design principles. A bad dashboard has too much information, poor layout, and confusing colours. Follow these rules:</p>
          <ul>
            <li>One main story per dashboard</li>
            <li>Most important KPIs at the top-left (Z-pattern reading)</li>
            <li>Consistent colour palette (max 3–4 colours)</li>
            <li>Remove chart junk (gridlines, borders, labels you don't need)</li>
            <li>Use whitespace generously</li>
            <li>Make it interactive — allow filtering</li>
          </ul>`,
        code: `<span class="cm"># Seaborn styling for professional charts</span>
sns.<span class="fn">set_theme</span>(style=<span class="st">"darkgrid"</span>, palette=<span class="st">"muted"</span>)
plt.rcParams.update({
    <span class="st">'figure.facecolor'</span>: <span class="st">'#0a0c10'</span>,
    <span class="st">'axes.facecolor'</span>:   <span class="st">'#141720'</span>,
    <span class="st">'axes.edgecolor'</span>:   <span class="st">'#2a2e40'</span>,
    <span class="st">'text.color'</span>:       <span class="st">'#e8eaf2'</span>,
    <span class="st">'xtick.color'</span>:      <span class="st">'#8b91a8'</span>,
    <span class="st">'ytick.color'</span>:      <span class="st">'#8b91a8'</span>,
    <span class="st">'font.family'</span>:      <span class="st">'monospace'</span>
})

<span class="cm"># Remove chart junk</span>
ax.<span class="fn">spines</span>[<span class="st">'top'</span>].<span class="fn">set_visible</span>(<span class="kw">False</span>)
ax.<span class="fn">spines</span>[<span class="st">'right'</span>].<span class="fn">set_visible</span>(<span class="kw">False</span>)`, lang: "Python"
      }
    ]
  },

  tableau: {
    title: "Tableau",
    intro: "Tableau is the world's leading data visualisation platform. It allows analysts to create interactive dashboards without writing code — just drag and drop. Used by 86% of Fortune 500 companies.",
    lessons: [
      {
        title: "Tableau Interface & Connecting to Data",
        level: "beginner",
        content: `<p>Tableau works with virtually any data source. Understanding the interface is your first step.</p>
          <ul>
            <li><strong>Data Pane</strong> — Dimensions (blue) and Measures (green)</li>
            <li><strong>Rows/Columns Shelves</strong> — drag fields to build views</li>
            <li><strong>Marks Card</strong> — control colour, size, label, detail</li>
            <li><strong>Filters Shelf</strong> — add interactive filters</li>
            <li><strong>Show Me</strong> — suggests chart types automatically</li>
          </ul>
          <p>Connect to: Excel, CSV, SQL databases, Google Sheets, Salesforce, and 80+ connectors. Tableau automatically detects data types and suggests relationships.</p>`,
        code: `<span class="cm">-- Tableau Calculated Field: Profit Margin</span>
<span class="cm">-- Create in: Analysis > Create Calculated Field</span>

<span class="cm">// Profit Margin %</span>
<span class="fn">SUM</span>([Profit]) / <span class="fn">SUM</span>([Sales]) * <span class="nm">100</span>

<span class="cm">// YTD Revenue</span>
<span class="fn">RUNNING_SUM</span>(<span class="fn">SUM</span>([Revenue]))

<span class="cm">// Customer Segment Label</span>
<span class="kw">IF</span> [Revenue] > <span class="nm">10000</span> <span class="kw">THEN</span> <span class="st">"High Value"</span>
<span class="kw">ELSEIF</span> [Revenue] > <span class="nm">5000</span> <span class="kw">THEN</span> <span class="st">"Medium"</span>
<span class="kw">ELSE</span> <span class="st">"Low Value"</span>
<span class="kw">END</span>`, lang: "Tableau"
      },
      {
        title: "LOD Expressions — Level of Detail",
        level: "advanced",
        content: `<p>LOD expressions are one of Tableau's most powerful features. They control the level of aggregation independently from the view's level of detail.</p>
          <ul>
            <li><strong>FIXED</strong> — compute at specified level, ignore view</li>
            <li><strong>INCLUDE</strong> — compute at finer level than the view</li>
            <li><strong>EXCLUDE</strong> — compute at coarser level than the view</li>
          </ul>`,
        code: `<span class="cm">// FIXED: Revenue per customer (always per-customer level)</span>
{<span class="kw">FIXED</span> [Customer ID] : <span class="fn">SUM</span>([Revenue])}

<span class="cm">// Customer's first purchase date</span>
{<span class="kw">FIXED</span> [Customer ID] : <span class="fn">MIN</span>([Order Date])}

<span class="cm">// % of total (EXCLUDE removes region from view)</span>
<span class="fn">SUM</span>([Sales]) / {<span class="kw">EXCLUDE</span> [Region] : <span class="fn">SUM</span>([Sales])}

<span class="cm">// Average order value including product detail</span>
{<span class="kw">INCLUDE</span> [Order ID] : <span class="fn">AVG</span>([Order Total])}`, lang: "Tableau"
      }
    ]
  },

  powerbi: {
    title: "Power BI",
    intro: "Power BI is Microsoft's business analytics platform. It's deeply integrated with Excel, Azure, and Office 365. DAX (Data Analysis Expressions) is its formula language — similar to Excel but more powerful.",
    lessons: [
      {
        title: "Power BI Interface & Data Model",
        level: "beginner",
        content: `<p>Power BI has three main views that you switch between to build reports:</p>
          <ul>
            <li><strong>Report View</strong> — where you build visualisations and dashboards</li>
            <li><strong>Data View</strong> — inspect and transform your tables</li>
            <li><strong>Model View</strong> — define relationships between tables (star schema)</li>
          </ul>
          <p>Always aim for a Star Schema: one Fact table (sales, orders) connected to Dimension tables (dates, products, customers). This makes DAX much easier to write.</p>`,
        code: `<span class="cm">// DAX — Basic Measures</span>

<span class="cm">// Total Revenue</span>
Total Revenue = <span class="fn">SUM</span>(Sales[Revenue])

<span class="cm">// Transaction Count</span>
Order Count = <span class="fn">COUNTROWS</span>(Sales)

<span class="cm">// Average Order Value</span>
Avg Order = <span class="fn">DIVIDE</span>([Total Revenue], [Order Count])

<span class="cm">// Gross Profit Margin</span>
Profit Margin =
<span class="fn">DIVIDE</span>(
    <span class="fn">SUM</span>(Sales[Profit]),
    <span class="fn">SUM</span>(Sales[Revenue]),
    <span class="nm">0</span>  <span class="cm">-- return 0 if division by zero</span>
)`, lang: "DAX"
      },
      {
        title: "DAX Time Intelligence",
        level: "intermediate",
        content: `<p>Time intelligence is one of Power BI's biggest strengths. DAX has built-in functions for period comparisons — essential for business reporting.</p>
          <ul>
            <li>TOTALYTD — year-to-date calculation</li>
            <li>SAMEPERIODLASTYEAR — year-over-year comparison</li>
            <li>DATEADD — shift date by periods</li>
            <li>CALCULATE — the most important DAX function</li>
          </ul>`,
        code: `<span class="cm">// Year-to-Date Revenue</span>
Revenue YTD =
<span class="fn">TOTALYTD</span>([Total Revenue], Dates[Date])

<span class="cm">// Prior Year Revenue (for YoY comparison)</span>
Revenue LY =
<span class="fn">CALCULATE</span>(
    [Total Revenue],
    <span class="fn">SAMEPERIODLASTYEAR</span>(Dates[Date])
)

<span class="cm">// YoY Growth %</span>
YoY Growth =
<span class="fn">DIVIDE</span>(
    [Total Revenue] - [Revenue LY],
    [Revenue LY]
)

<span class="cm">// Previous Month</span>
Revenue PM =
<span class="fn">CALCULATE</span>(
    [Total Revenue],
    <span class="fn">DATEADD</span>(Dates[Date], -<span class="nm">1</span>, MONTH)
)`, lang: "DAX"
      },
      {
        title: "Power Query — Data Transformation",
        level: "intermediate",
        content: `<p>Power Query (M language) is Power BI's data transformation engine. It runs before your data model and is perfect for cleaning and shaping data.</p>`,
        code: `<span class="cm">// Power Query M — Basic Transformations</span>
<span class="kw">let</span>
    Source = Csv.<span class="fn">Document</span>(File.<span class="fn">Contents</span>(<span class="st">"sales.csv"</span>)),
    
    <span class="cm">// Promote first row as headers</span>
    Headers = Table.<span class="fn">PromoteHeaders</span>(Source),
    
    <span class="cm">// Change types</span>
    Typed = Table.<span class="fn">TransformColumnTypes</span>(Headers, {
        {<span class="st">"Date"</span>, type date},
        {<span class="st">"Revenue"</span>, type number}
    }),
    
    <span class="cm">// Filter rows</span>
    Filtered = Table.<span class="fn">SelectRows</span>(Typed, each [Revenue] > <span class="nm">0</span>),
    
    <span class="cm">// Add custom column</span>
    WithMargin = Table.<span class="fn">AddColumn</span>(Filtered, <span class="st">"Margin%"</span>,
        each [Profit] / [Revenue] * <span class="nm">100</span>)
<span class="kw">in</span>
    WithMargin`, lang: "M (Power Query)"
      }
    ]
  }
};

/* ══════════════════════════════════════════
   8. RENDER TUTORIALS
══════════════════════════════════════════ */
const tutContent = document.getElementById("tutorialContent");
const tutTabs    = document.getElementById("tutorialTabs");

function renderTutorial(key) {
  const t = tutorials[key];
  if (!t) return;
  let html = `
    <div class="tutorial-section active">
      <div class="tut-intro">
        <h3>${t.title}</h3>
        <p>${t.intro}</p>
      </div>
      <div class="tut-lessons">`;
  t.lessons.forEach((lesson, i) => {
    html += `
      <div class="tut-lesson" id="lesson-${key}-${i}">
        <div class="tut-lesson-header">
          <div class="tl-num">${String(i+1).padStart(2,"0")}</div>
          <div class="tl-title">${lesson.title}</div>
          <div class="tl-level ${lesson.level}">${lesson.level}</div>
          <div class="tl-arrow">▶</div>
        </div>
        <div class="tut-lesson-body">
          <div class="tut-lesson-content">
            ${lesson.content}
            <div class="code-block">
              <div class="code-lang">${lesson.lang}</div>
              <pre>${lesson.code}</pre>
            </div>
          </div>
        </div>
      </div>`;
  });
  html += `</div></div>`;
  tutContent.innerHTML = html;

  // Accordion
  document.querySelectorAll(".tut-lesson-header").forEach(header => {
    header.addEventListener("click", () => {
      const lesson = header.closest(".tut-lesson");
      lesson.classList.toggle("open");
    });
  });
}

// Tab switching
tutTabs.querySelectorAll(".ttab").forEach(tab => {
  tab.addEventListener("click", () => {
    tutTabs.querySelectorAll(".ttab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderTutorial(tab.dataset.tab);
  });
});
renderTutorial("python"); // default

/* ══════════════════════════════════════════
   9. TOOLS DATA & RENDER
══════════════════════════════════════════ */
const toolsData = [
  {
    logo: "🐍", name: "Python", type: "Programming Language",
    desc: "The Swiss Army knife of data analytics. With Pandas, NumPy, Matplotlib, Seaborn, and Scikit-Learn, Python handles every stage of the data analytics pipeline.",
    features: ["Pandas DataFrames","NumPy Arrays","Matplotlib Charts","Seaborn Statistical Plots","Jupyter Notebooks","Scikit-Learn ML"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">Python for Data Analytics</h2>
      <p style="color:var(--text2);margin-bottom:1rem">Python is the most popular language for data analytics, used by over 70% of professional data analysts worldwide.</p>
      <h3 style="color:var(--accent);margin-bottom:.5rem">Why Python?</h3>
      <ul style="color:var(--text2);margin-left:1.5rem;margin-bottom:1rem">
        <li>Beginner-friendly syntax</li>
        <li>Largest ecosystem of data libraries</li>
        <li>Works seamlessly with SQL, APIs, cloud platforms</li>
        <li>Same language used for ML and AI</li>
      </ul>
      <h3 style="color:var(--accent);margin-bottom:.5rem">Key Libraries</h3>
      <ul style="color:var(--text2);margin-left:1.5rem">
        <li><strong>Pandas</strong> — data manipulation and analysis</li>
        <li><strong>NumPy</strong> — numerical computing and arrays</li>
        <li><strong>Matplotlib</strong> — core plotting library</li>
        <li><strong>Seaborn</strong> — statistical data visualisation</li>
        <li><strong>Plotly</strong> — interactive charts and dashboards</li>
        <li><strong>Scikit-Learn</strong> — machine learning</li>
      </ul>`
  },
  {
    logo: "🗄️", name: "SQL", type: "Query Language",
    desc: "SQL is the language of databases. From small startups to large enterprises, data lives in relational databases and SQL is how you get it out and analyse it.",
    features: ["MySQL","PostgreSQL","BigQuery","Snowflake","SQL Server","dbt"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">SQL — The Analyst's Best Friend</h2>
      <p style="color:var(--text2);margin-bottom:1rem">SQL has been around since 1970 and remains the most important skill for data professionals. 90% of data analyst job descriptions list SQL as a requirement.</p>
      <h3 style="color:var(--accent);margin-bottom:.5rem">SQL Dialects You'll Encounter</h3>
      <ul style="color:var(--text2);margin-left:1.5rem">
        <li><strong>PostgreSQL</strong> — most feature-rich, open source</li>
        <li><strong>MySQL</strong> — most popular web database</li>
        <li><strong>BigQuery</strong> — Google's cloud data warehouse</li>
        <li><strong>Snowflake</strong> — cloud-native analytics</li>
        <li><strong>SQL Server</strong> — Microsoft's enterprise database</li>
      </ul>`
  },
  {
    logo: "🔷", name: "Tableau", type: "BI & Visualisation",
    desc: "Tableau is the gold standard for business intelligence and data visualisation. Create stunning interactive dashboards without writing code.",
    features: ["Drag & Drop","Live & Extract","LOD Expressions","Dashboard Actions","Story Points","Tableau Public"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">Tableau — Visual Analytics Platform</h2>
      <p style="color:var(--text2);margin-bottom:1rem">Used by over 100,000 organisations including Coca-Cola, Spotify, and the NHS. Tableau's drag-and-drop interface makes it the fastest way to turn data into insights.</p>
      <h3 style="color:var(--accent);margin-bottom:.5rem">What You Can Build</h3>
      <ul style="color:var(--text2);margin-left:1.5rem">
        <li>Executive dashboards with KPI tracking</li>
        <li>Geographic maps and spatial analysis</li>
        <li>Customer segmentation views</li>
        <li>Sales performance reports</li>
        <li>Published, shareable web dashboards</li>
      </ul>`
  },
  {
    logo: "⚡", name: "Power BI", type: "Microsoft BI",
    desc: "Microsoft Power BI is the fastest-growing BI tool in the world. It's tightly integrated with Excel, Azure, and Teams — perfect for organisations already in the Microsoft ecosystem.",
    features: ["DAX Formulas","Power Query (M)","DirectQuery","Row-level Security","AI Visuals","Azure Integration"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">Power BI — Microsoft's Analytics Platform</h2>
      <p style="color:var(--text2);margin-bottom:1rem">With over 250,000 organisations using it, Power BI is particularly dominant in enterprise environments. The free tier is incredibly generous for learning.</p>
      <h3 style="color:var(--accent);margin-bottom:.5rem">Power BI Stack</h3>
      <ul style="color:var(--text2);margin-left:1.5rem">
        <li><strong>Power Query</strong> — data cleaning and transformation (M language)</li>
        <li><strong>Data Model</strong> — relationships between tables</li>
        <li><strong>DAX</strong> — powerful formula language for measures</li>
        <li><strong>Report Canvas</strong> — drag-and-drop visualisations</li>
        <li><strong>Power BI Service</strong> — cloud sharing and collaboration</li>
      </ul>`
  },
  {
    logo: "📊", name: "Excel", type: "Spreadsheet",
    desc: "Don't underestimate Excel! It remains the most widely used data tool in business. PivotTables, VLOOKUP, Power Pivot, and Power Query make it incredibly powerful.",
    features: ["PivotTables","XLOOKUP","Power Pivot","Power Query","Charts","What-If Analysis"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">Excel — Still Ruling the World</h2>
      <p style="color:var(--text2);margin-bottom:1rem">Over 1.1 billion people use Excel. Despite Python and BI tools gaining ground, Excel remains essential — especially for quick ad-hoc analysis and communication with non-technical stakeholders.</p>`
  },
  {
    logo: "☁️", name: "Cloud Platforms", type: "Data Infrastructure",
    desc: "Modern data analytics happens in the cloud. Learn the fundamentals of AWS, GCP, or Azure data services to work with large-scale data.",
    features: ["AWS S3/Athena","Google BigQuery","Azure Synapse","Snowflake","Databricks","dbt Cloud"],
    detail: `<h2 style="font-family:var(--display);font-size:1.6rem;margin-bottom:1rem;color:var(--text)">Cloud Data Platforms</h2>
      <p style="color:var(--text2);margin-bottom:1rem">As datasets grow beyond Excel's limits, cloud data warehouses become essential. These platforms can process billions of rows in seconds.</p>`
  }
];

const toolsGrid = document.getElementById("toolsGrid");
toolsData.forEach(tool => {
  const card = document.createElement("div");
  card.className = "tool-card";
  card.innerHTML = `
    <div class="tool-card-header">
      <div class="tool-logo">${tool.logo}</div>
      <div class="tool-info"><h3>${tool.name}</h3><span>${tool.type}</span></div>
    </div>
    <div class="tool-desc">${tool.desc}</div>
    <div class="tool-features">${tool.features.map(f=>`<span class="tool-feature">${f}</span>`).join("")}</div>
    <button class="tool-btn">Learn More →</button>`;
  card.querySelector(".tool-btn").addEventListener("click", () => openModal(tool.detail));
  toolsGrid.appendChild(card);
});

/* ══════════════════════════════════════════
   10. MODAL
══════════════════════════════════════════ */
const modalOverlay = document.getElementById("modalOverlay");
const modalBody    = document.getElementById("modalBody");
const modalClose   = document.getElementById("modalClose");

function openModal(content) {
  modalBody.innerHTML = content;
  modalOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modalOverlay.classList.remove("open");
  document.body.style.overflow = "";
}
modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", e => { if (e.target === modalOverlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* ══════════════════════════════════════════
   11. QUIZ
══════════════════════════════════════════ */
const questions = [
  {
    q: "Which Python library is primarily used for data manipulation and analysis?",
    options: ["NumPy","Matplotlib","Pandas","Seaborn"],
    answer: 2,
    explanation: "Pandas provides the DataFrame structure — like Excel tables in Python — making it the go-to library for data manipulation."
  },
  {
    q: "What SQL clause is used to filter groups after aggregation?",
    options: ["WHERE","FILTER","HAVING","GROUP FILTER"],
    answer: 2,
    explanation: "HAVING filters rows AFTER aggregation (GROUP BY). WHERE filters rows BEFORE aggregation."
  },
  {
    q: "In statistics, what does a p-value of 0.03 mean?",
    options: [
      "3% chance the result is correct",
      "3% chance of observing this result by chance if H₀ is true",
      "97% confidence that our hypothesis is wrong",
      "The sample size is 3%"
    ],
    answer: 1,
    explanation: "The p-value represents the probability of observing results at least as extreme as those seen, assuming the null hypothesis is true. p < 0.05 is typically considered statistically significant."
  },
  {
    q: "Which chart type is BEST for showing a trend over time?",
    options: ["Pie Chart","Bar Chart","Line Chart","Scatter Plot"],
    answer: 2,
    explanation: "Line charts are ideal for showing how a value changes over a continuous time period — connecting the dots visually emphasises the trend."
  },
  {
    q: "What does LOD stand for in Tableau?",
    options: ["Level of Data","Limit of Display","Level of Detail","Layer of Dimension"],
    answer: 2,
    explanation: "LOD (Level of Detail) expressions allow you to control the level of aggregation in a calculation, independently from the view."
  },
  {
    q: "In Power BI, what does DAX stand for?",
    options: [
      "Data Analysis Extensions",
      "Data Analysis Expressions",
      "Dashboard Analytics Exchange",
      "Data Aggregation eXpressions"
    ],
    answer: 1,
    explanation: "DAX (Data Analysis Expressions) is Power BI's formula language, similar to Excel formulas but designed for relational data models."
  },
  {
    q: "Which SQL JOIN returns all rows from both tables, including unmatched rows?",
    options: ["INNER JOIN","LEFT JOIN","RIGHT JOIN","FULL OUTER JOIN"],
    answer: 3,
    explanation: "FULL OUTER JOIN returns all rows from both tables. Unmatched rows get NULL values for the columns from the other table."
  },
  {
    q: "The IQR method for detecting outliers uses which formula?",
    options: [
      "Mean ± 2 × Std Dev",
      "Q1 - 1.5×IQR  and  Q3 + 1.5×IQR",
      "Median ± 1.5 × Variance",
      "Q2 ± 3 × IQR"
    ],
    answer: 1,
    explanation: "The IQR outlier method defines outliers as values below Q1 − 1.5×IQR or above Q3 + 1.5×IQR. IQR = Q3 − Q1."
  }
];

let currentQ = 0, score = 0, answered = false;
const quizBox = document.getElementById("quizBox");

function renderQuiz() {
  if (currentQ >= questions.length) {
    const pct = Math.round((score / questions.length) * 100);
    quizBox.innerHTML = `
      <div class="quiz-result">
        <h3>${pct >= 75 ? "🏆 Excellent!" : pct >= 50 ? "👍 Good Job!" : "📚 Keep Learning!"}</h3>
        <p>You scored <strong style="color:var(--accent)">${score} / ${questions.length}</strong> (${pct}%)</p>
        <p style="font-size:.88rem">${pct >= 75 ? "You have a solid grasp of data analytics fundamentals! Keep going." : "Review the tutorials and try again — practice makes perfect."}</p>
        <br/>
        <a href="#tutorials" class="btn-primary" style="display:inline-block">Review Tutorials</a>
        &nbsp;&nbsp;
        <button class="btn-ghost" onclick="resetQuiz()">Try Again</button>
      </div>`;
    return;
  }
  const q = questions[currentQ];
  answered = false;
  quizBox.innerHTML = `
    <div class="quiz-q-num">Question ${currentQ+1} of ${questions.length}</div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-options">
      ${q.options.map((opt,i)=>`<button class="quiz-opt" onclick="answerQuiz(${i})">${opt}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-nav">
      <div class="quiz-score">Score: ${score} / ${questions.length}</div>
      <button class="quiz-next-btn" id="quizNext" onclick="nextQuestion()">Next Question →</button>
    </div>`;
}

function answerQuiz(idx) {
  if (answered) return;
  answered = true;
  const q = questions[currentQ];
  const opts = quizBox.querySelectorAll(".quiz-opt");
  opts.forEach(o => o.disabled = true);
  opts[idx].classList.add(idx === q.answer ? "correct" : "wrong");
  if (idx !== q.answer) opts[q.answer].classList.add("correct");
  if (idx === q.answer) score++;
  const fb = document.getElementById("quizFeedback");
  fb.innerHTML = `<span style="color:${idx===q.answer ? "var(--green)" : "var(--red)"}">${idx===q.answer ? "✓ Correct!" : "✗ Incorrect."}</span> ${q.explanation}`;
  document.getElementById("quizNext").classList.add("show");
}

function nextQuestion() {
  currentQ++;
  renderQuiz();
}

function resetQuiz() {
  currentQ = 0; score = 0; answered = false;
  renderQuiz();
}

renderQuiz();

/* ══════════════════════════════════════════
   12. SMOOTH SCROLL FOR NAV LINKS
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      navLinks.classList.remove("open");
    }
  });
});

/* ══════════════════════════════════════════
   13. INIT
══════════════════════════════════════════ */
console.log("%c DataCraft Academy ", "background:#00e5ff;color:#000;font-size:16px;font-weight:bold;padding:4px 12px;border-radius:4px;");
console.log("%c Learn Data Analytics — Python · SQL · Statistics · Tableau · Power BI ", "color:#7c3aed;font-size:12px;");
