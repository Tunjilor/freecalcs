import Link from "next/link";
import type { Metadata } from "next";
import HomeSearch from "@/components/home/HomeSearch";
import QuickCalculators from "@/components/home/QuickCalculators";
import CategoryToggle from "@/components/home/CategoryToggle";
import SiteJsonLd from "@/components/SiteJsonLd";
import ItemListJsonLd from "@/components/ItemListJsonLd";

const calcs = [
  { slug: "mortgage", label: "Mortgage Calculator", icon: "🏠", desc: "Payments, amortization & loan comparison" },
  { slug: "qualify", label: "Mortgage Qualifier", icon: "✅", desc: "Check all 5 loan programs instantly" },
  { slug: "va-loan", label: "VA Loan Calculator", icon: "🎖️", desc: "$0-down payment, funding fee & no PMI" },
  { slug: "refinance", label: "Refinance Calculator", icon: "🔄", desc: "Savings, break-even & lifetime cost" },
  { slug: "heloc", label: "HELOC Calculator", icon: "🏧", desc: "Home equity line & CLTV headroom" },
  { slug: "home-affordability", label: "Home Affordability", icon: "📐", desc: "How much house you can afford" },
  { slug: "down-payment", label: "Down Payment", icon: "🪙", desc: "Down payment goal & PMI at 20%" },
  { slug: "fha-loan", label: "FHA Loan Calculator", icon: "🏛️", desc: "3.5% down payment with 2026 MIP" },
  { slug: "usda-loan", label: "USDA Loan Calculator", icon: "🌾", desc: "$0-down rural loan & guarantee fees" },
  { slug: "mortgage-payoff", label: "Mortgage Payoff", icon: "🏁", desc: "Extra payments & mortgage-free date" },
  { slug: "15-vs-30-year-mortgage", label: "15 vs 30 Year Mortgage", icon: "⏳", desc: "Payment, interest & invest the difference" },
  { slug: "debt-to-income", label: "Debt-to-Income (DTI)", icon: "📏", desc: "Front/back-end DTI & loan limits" },
  { slug: "amortization", label: "Amortization Schedule", icon: "📋", desc: "Principal vs interest, year by year" },
  { slug: "closing-costs", label: "Closing Costs", icon: "🔑", desc: "Itemized fees & total cash to close" },
  { slug: "square-footage", label: "Square Footage", icon: "📐", desc: "Room & floor area, materials & cost" },
  { slug: "mortgage-points", label: "Mortgage Points", icon: "🎟️", desc: "Are discount points worth it?" },
  { slug: "mortgage-recast", label: "Mortgage Recast", icon: "🔄", desc: "New payment after a lump sum" },
  { slug: "rent-vs-buy", label: "Rent vs Buy", icon: "🏡", desc: "True cost comparison over time" },
  { slug: "rent-affordability", label: "Rent Affordability", icon: "🏢", desc: "30% rule, 40x test & your budget" },
  { slug: "loan", label: "Loan & EMI", icon: "🏦", desc: "Monthly payments for any loan type" },
  { slug: "auto-loan", label: "Auto Loan Calculator", icon: "🚗", desc: "Car payment with tax, trade-in & fees" },
  { slug: "personal-loan", label: "Personal Loan Calculator", icon: "💳", desc: "Payment & true APR after fees" },
  { slug: "debt-payoff", label: "Debt Payoff Calculator", icon: "❄️", desc: "Snowball vs avalanche across debts" },
  { slug: "loan-payoff", label: "Loan Payoff Calculator", icon: "⏩", desc: "Extra-payment savings & payoff date" },
  { slug: "credit-card-payoff", label: "Credit Card Payoff", icon: "💳", desc: "Minimum trap vs fixed payment" },
  { slug: "debt-consolidation", label: "Debt Consolidation", icon: "🧮", desc: "Consolidate vs current debts" },
  { slug: "car-affordability", label: "Car Affordability", icon: "🚙", desc: "Car price your budget buys, 20/4/10 rule" },
  { slug: "car-lease", label: "Car Lease Calculator", icon: "🔁", desc: "Lease payment from residual & money factor" },
  { slug: "student-loan", label: "Student Loan Calculator", icon: "🎓", desc: "Payment, interest & extra payments" },
  { slug: "tax", label: "Income Tax 2026", icon: "🧾", desc: "Federal tax, deductions & bracket breakdown" },
  { slug: "tax-refund", label: "Tax Refund Estimator", icon: "💸", desc: "Refund or amount you'll owe" },
  { slug: "paycheck", label: "Paycheck Calculator", icon: "💰", desc: "Take-home pay per check" },
  { slug: "self-employment-tax", label: "Self-Employment Tax", icon: "🧑‍💼", desc: "SE tax on 1099 income" },
  { slug: "capital-gains-tax", label: "Capital Gains Tax", icon: "📊", desc: "Short vs long-term gains" },
  { slug: "sales-tax", label: "Sales Tax Calculator", icon: "🛒", desc: "2026 rates for every state" },
  { slug: "salary", label: "Salary & Take-Home", icon: "💵", desc: "Net pay after federal & state taxes" },
  { slug: "percentage", label: "Percentage Calculator", icon: "﹪", desc: "7 percentage tools in one" },
  { slug: "hourly-to-salary", label: "Hourly to Salary", icon: "⏱️", desc: "Hourly wage to yearly, monthly & weekly" },
  { slug: "hours-calculator", label: "Hours Calculator", icon: "🕘", desc: "Hours between two times, minus breaks" },
  { slug: "time-card-calculator", label: "Time Card Calculator", icon: "🗂️", desc: "Weekly hours, overtime & pay" },
  { slug: "raise", label: "Raise Calculator", icon: "📈", desc: "New salary & real raise" },
  { slug: "budget", label: "Budget (50/30/20)", icon: "🗂️", desc: "Needs, wants & savings split" },
  { slug: "net-worth", label: "Net Worth", icon: "🧾", desc: "Assets minus debts & age benchmark" },
  { slug: "inflation", label: "Inflation Calculator", icon: "🎈", desc: "Value of a dollar since 1913" },
  { slug: "discount", label: "Discount Calculator", icon: "🏷️", desc: "Percent off, stacked deals & tax" },
  { slug: "profit-margin", label: "Profit Margin", icon: "📊", desc: "Margin vs markup & target price" },
  { slug: "break-even", label: "Break-Even", icon: "⚖️", desc: "Units to cover your costs" },
  { slug: "compound-interest", label: "Compound Interest", icon: "📈", desc: "Growth chart & contribution impact" },
  { slug: "retirement", label: "Retirement Calculator", icon: "🏖️", desc: "Projection, real value & on-track" },
  { slug: "retirement-withdrawal", label: "Retirement Withdrawal", icon: "⏳", desc: "How long your savings will last" },
  { slug: "401k", label: "401(k) Calculator", icon: "🏢", desc: "Employer match & contribution limit" },
  { slug: "roth-vs-traditional", label: "Roth vs Traditional", icon: "⚖️", desc: "After-tax winner by tax rate" },
  { slug: "savings-goal", label: "Savings Goal", icon: "🎯", desc: "Monthly amount to hit a target" },
  { slug: "emergency-fund", label: "Emergency Fund", icon: "🛟", desc: "How much you need & time to build it" },
  { slug: "investment-return", label: "Investment Return (CAGR)", icon: "📐", desc: "Annualized & after-inflation return" },
  { slug: "cd", label: "CD Calculator", icon: "🏦", desc: "Certificate of deposit interest at maturity" },
  { slug: "apy-calculator", label: "APY Calculator", icon: "🏦", desc: "APR to APY & savings interest" },
  { slug: "simple-interest", label: "Simple Interest", icon: "➗", desc: "I = P × r × t vs compound" },
  { slug: "future-value", label: "Future Value", icon: "🔮", desc: "Future & present value of money" },
  { slug: "rule-of-72", label: "Rule of 72", icon: "✌️", desc: "Years to double your money" },
  { slug: "life-insurance", label: "Life Insurance", icon: "🛡️", desc: "Coverage-need estimate (DIME method)" },
  { slug: "term-life", label: "Term Life Insurance", icon: "📆", desc: "Coverage amount & term length" },
  { slug: "auto-insurance-estimator", label: "Auto Insurance Estimator", icon: "🚘", desc: "Rough premium range (not a quote)" },
  { slug: "bmi", label: "BMI Calculator", icon: "⚖️", desc: "BMI, body fat & health analysis" },
  { slug: "tdee", label: "TDEE & Calories", icon: "🔥", desc: "Daily calories, BMR & macro split" },
  { slug: "calorie-deficit", label: "Calorie Deficit", icon: "🥗", desc: "Daily calories to reach your goal" },
  { slug: "calorie-calculator", label: "Calorie Calculator", icon: "🔥", desc: "Daily calories to maintain, lose or gain" },
  { slug: "body-fat", label: "Body Fat Calculator", icon: "📏", desc: "U.S. Navy tape-measure method" },
  { slug: "macro", label: "Macro Calculator", icon: "🍽️", desc: "Protein, carbs & fat in grams" },
  { slug: "pace", label: "Running Pace", icon: "🏃", desc: "Pace per mile/km & race times" },
  { slug: "ideal-weight", label: "Ideal Weight", icon: "🎚️", desc: "Ideal weight by height" },
  { slug: "height-calculator", label: "Height Calculator", icon: "📏", desc: "Predict a child's adult height" },
  { slug: "water-intake", label: "Water Intake", icon: "💧", desc: "Daily water target" },
  { slug: "pregnancy-due-date", label: "Pregnancy Due Date", icon: "🤰", desc: "Due date, week & milestones" },
  { slug: "ovulation-calculator", label: "Ovulation Calculator", icon: "🌸", desc: "Fertile window & ovulation date" },
  { slug: "age", label: "Age Calculator", icon: "🎂", desc: "Exact age, zodiac & milestones" },
  { slug: "date-calculator", label: "Date Calculator", icon: "📅", desc: "Days between dates & add days" },
  { slug: "days-until", label: "Days Until", icon: "⏰", desc: "Countdown to any date" },
  { slug: "30-days-from-today", label: "Days From Today", icon: "🗓️", desc: "The date 30, 60 or 90 days out" },
  { slug: "time-calculator", label: "Time Calculator", icon: "⏲️", desc: "Add & subtract hours and minutes" },
  { slug: "tip", label: "Tip Calculator", icon: "🍽️", desc: "Split bills & service presets" },
  { slug: "percent-change", label: "Percent Change", icon: "📊", desc: "Percentage increase or decrease" },
  { slug: "decimal-to-fraction", label: "Decimal to Fraction", icon: "½", desc: "Simplified fraction with steps" },
  { slug: "fraction-calculator", label: "Fraction Calculator", icon: "➗", desc: "Add, subtract, multiply & divide fractions" },
  { slug: "split-expenses", label: "Split Expenses", icon: "🤝", desc: "Who owes whom, fewest payments" },
  { slug: "fuel-cost", label: "Gas Cost", icon: "⛽", desc: "Trip & commute fuel cost" },
  { slug: "electricity-cost", label: "Electricity Cost", icon: "🔌", desc: "What appliances cost to run" },
  { slug: "final-grade", label: "Final Grade", icon: "📝", desc: "Score needed on your final" },
  { slug: "gpa", label: "GPA Calculator", icon: "🎓", desc: "Semester & cumulative GPA" },
  { slug: "weighted-grade", label: "Grade Calculator", icon: "🧮", desc: "Your class grade from weighted scores" },
  { slug: "scientific", label: "Scientific Calculator", icon: "🔬", desc: "Trig, log, exponents & memory" },
];

// `layout.tsx` uses the bare `%s` title template, so this is the FULL <title>.
// Title 58 chars, description ~131 (with a two-digit count), both inside the
// ~60 / ~155 limits. The count comes from `calcs` so it never goes stale.
const TITLE = "FreeCalcs – Free Mortgage, Tax, Money & Health Calculators";
const DESCRIPTION = `${calcs.length} free calculators for mortgages, taxes, loans, budgeting, investing and health. Instant results, no sign-up, works on any device.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.freecalcs.io" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.freecalcs.io", siteName: "FreeCalcs", type: "website" },
  // Restates the layout's card + site: a page-level `twitter` replaces the
  // layout's object rather than merging with it.
  twitter: { card: "summary_large_image", site: "@freecalcsio", title: TITLE, description: DESCRIPTION },
};

const categories = [
  { id: "mortgage", label: "Real estate & mortgage", icon: "🏠", start: 0, end: 19 },
  { id: "loans", label: "Loans & debt", icon: "🏦", start: 19, end: 29 },
  { id: "taxes", label: "Taxes", icon: "🧾", start: 29, end: 35 },
  { id: "income", label: "Income & finance", icon: "💰", start: 35, end: 47 },
  { id: "investing", label: "Investing & retirement", icon: "📈", start: 47, end: 60 },
  { id: "insurance", label: "Insurance", icon: "🛡️", start: 60, end: 63 },
  { id: "health", label: "Health & fitness", icon: "❤️", start: 63, end: 75 },
  { id: "everyday", label: "Everyday & school", icon: "🧮", start: 75, end: 91 },
];

// Long categories show this many cards until "View all" is pressed. Every card
// is still in the static HTML; the extras are hidden with CSS only. Categories
// that would hide fewer than MIN_HIDDEN cards just show everything.
const VISIBLE = 8;
const MIN_HIDDEN = 4;

const blogPosts = [
  { slug: "compound-interest-explained", title: "Compound Interest Explained: How Your Money Snowballs", category: "Investing", color: "#7c3aed" },
  { slug: "2026-tax-brackets-guide", title: "2026 Federal Tax Brackets: Complete Guide", category: "Taxes", color: "#ef4444" },
  { slug: "how-to-calculate-mortgage-payment", title: "How to Calculate Your Mortgage Payment", category: "Mortgage", color: "#2563eb" },
  { slug: "what-is-tdee", title: "What is TDEE and How Many Calories Should You Eat?", category: "Health", color: "#10b981" },
];

function collapses(cat: { start: number; end: number }) {
  return cat.end - cat.start - VISIBLE >= MIN_HIDDEN;
}

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "linear-gradient(180deg,#f8fafc 0%,#eef2ff 40%,#f0fdf4 100%)", fontFamily: "-apple-system,BlinkMacSystemFont,\"Segoe UI\",Inter,sans-serif" }}>
      {/* Site-level WebSite + Organization graph. Homepage only — these are
          site-wide entity nodes, so emitting them on every page would just
          duplicate the same two nodes across the crawl. Placed first, matching
          how calculator pages lead with <JsonLd def={...} />. */}
      <SiteJsonLd />
      {/* The grid below renders `calcs` in this exact order — the category
          slices are contiguous across the whole array — so ListItem positions
          match what a visitor sees. Feeding the same array is what keeps that
          true; do not reorder the grid without this following along. */}
      <ItemListJsonLd items={calcs} name="Free online calculators" />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .calc-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 0;
        }
        .calc-card {
          background: #fff;
          border: 1px solid #dbe3ee;
          box-shadow: 0 1px 3px rgba(15,23,42,0.06);
          border-radius: 18px;
          padding: 22px 18px;
          text-decoration: none;
          display: flex;
          flex-direction: column;
          gap: 6px;
          transition: all 0.25s ease;
          min-height: 120px;
        }
        .calc-card:hover {
          border-color: #2563eb;
          box-shadow: 0 8px 30px rgba(37,99,235,0.12);
          transform: translateY(-3px);
        }
        .calc-icon { font-size: 28px; line-height: 1; margin-bottom: 6px; }
        .calc-card:focus-visible, .cat-toggle:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
        .calc-grid:not([data-expanded]) .calc-extra { display: none; }
        [data-calc-section][data-searching] .calc-extra { display: flex; }
        [data-calc-section][data-searching] .cat-toggle { display: none; }
        .cat-toggle {
          margin-top: 14px; padding: 10px 18px; border-radius: 12px;
          border: 1px solid #cbd5e1; background: #fff; color: #2563eb;
          font-size: 13px; font-weight: 600;
        }
        .cat-toggle:hover { border-color: #2563eb; }
        .calc-label { font-size: 14px; font-weight: 700; color: #111; line-height: 1.3; }
        .calc-desc { font-size: 12px; color: #64748b; line-height: 1.4; }
        .category-label {
          display: flex; align-items: center; gap: 8px;
          font-size: 18px; font-weight: 700; color: #0f172a;
          letter-spacing: -0.01em; margin: 40px 0 14px;
        }
        [data-cat-block]:first-of-type .category-label { margin-top: 0; }
        .blog-card {
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(226,232,240,0.8);
          border-radius: 16px;
          padding: 20px;
          text-decoration: none;
          display: block;
          transition: all 0.25s ease;
        }
        .blog-card:hover {
          border-color: #2563eb;
          box-shadow: 0 4px 20px rgba(37,99,235,0.08);
          transform: translateY(-2px);
        }
        @media (max-width: 900px) {
          .calc-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
          .blog-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .calc-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .calc-card { padding: 14px 12px; min-height: 90px; }
          .calc-icon { font-size: 22px; }
          .calc-label { font-size: 13px; }
          .calc-desc { font-size: 11px; display: none; }
          .hero-section { padding: 32px 16px 20px !important; }
          .grid-section { padding: 0 16px 40px !important; }
          .blog-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Hero */}
      <div style={{ background: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 40%,#2563eb 100%)", padding: "0 0 56px" }}>

        <section className="hero-section" style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px 0" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.1)", padding: "6px 16px", borderRadius: 24, marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", animation: "pulse 2s infinite", flexShrink: 0 }}></span>
            <span style={{ fontSize: 13, color: "#93c5fd", fontWeight: 500 }}>{calcs.length} free calculators — no sign-up</span>
          </div>
          <h1 style={{ fontSize: "clamp(34px, 5vw, 52px)", fontWeight: 800, lineHeight: 1.08, color: "#fff", marginBottom: 14, letterSpacing: "-0.02em" }}>
            FreeCalcs: Free Online{" "}
            <span style={{ background: "linear-gradient(90deg,#60a5fa,#34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Calculators</span>
          </h1>
          <p style={{ fontSize: 17, color: "#93c5fd", maxWidth: 560, lineHeight: 1.65, marginBottom: 24 }}>
            Mortgage, tax, budgeting, investing and health calculators with instant, private results. No sign-up, always free.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[["Mortgage","mortgage"],["Salary","salary"],["Tax 2026","tax"],["Amortization","amortization"],["Tip","tip"]].map(([label, slug]) => (
              <Link key={slug} href={"/"+slug} style={{ background: "rgba(255,255,255,0.15)", color: "#fff", fontSize: 13, fontWeight: 600, padding: "10px 20px", borderRadius: 12, textDecoration: "none", transition: "background 0.15s", backdropFilter: "blur(8px)" }}>{label}</Link>
            ))}
          </div>
        </section>
      </div>

      {/* Quick tools: basic calculator + percentage calculator */}
      <QuickCalculators />

      {/* Calculator grid */}
      <section className="grid-section" data-calc-section style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 48px" }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, color: "#111827", marginBottom: 6, letterSpacing: "-0.01em" }}>Free financial calculators</h2>
        <p style={{ fontSize: 14, color: "#64748b", marginBottom: 20 }}>
          Mortgage, loans, debt, taxes, retirement and insurance, plus health and everyday tools.
        </p>
        <HomeSearch total={calcs.length} />
        <noscript><style>{`.calc-extra{display:flex!important}.cat-toggle{display:none!important}`}</style></noscript>
        {categories.map((cat) => (
          <div key={cat.id} data-cat-block>
            <h3 className="category-label"><span aria-hidden="true">{cat.icon}</span>{cat.label}</h3>
            <div className="calc-grid" id={`cat-${cat.id}`}>
              {calcs.slice(cat.start, cat.end).map((c, i) => (
                <Link
                  key={c.slug}
                  href={"/" + c.slug}
                  className={`calc-card${collapses(cat) && i >= VISIBLE ? " calc-extra" : ""}`}
                  data-search={(c.label + " " + c.desc + " " + cat.label).toLowerCase()}
                >
                  <span className="calc-icon" aria-hidden="true">{c.icon}</span>
                  <span className="calc-label">{c.label}</span>
                  <span className="calc-desc">{c.desc}</span>
                </Link>
              ))}
            </div>
            {collapses(cat) && (
              <CategoryToggle gridId={`cat-${cat.id}`} total={cat.end - cat.start} label={cat.label} />
            )}
          </div>
        ))}
      </section>

      {/* Blog section */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>Latest from the Blog</h2>
            <p style={{ fontSize: 14, color: "#64748b", margin: 0 }}>Guides, tips, and strategies to make smarter decisions</p>
          </div>
          <Link href="/blog" style={{ fontSize: 13, fontWeight: 600, color: "#2563eb", textDecoration: "none" }}>View all →</Link>
        </div>
        <div className="blog-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
          {blogPosts.map((post) => (
            <Link key={post.slug} href={"/blog/" + post.slug} className="blog-card">
              <div style={{ height: 4, background: post.color, borderRadius: 4, marginBottom: 14 }}></div>
              <span style={{ fontSize: 10, fontWeight: 700, color: post.color, textTransform: "uppercase", letterSpacing: "0.06em" }}>{post.category}</span>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "8px 0 0", lineHeight: 1.4 }}>{post.title}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust bar */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderRadius: 20, padding: "28px 32px", border: "1px solid rgba(226,232,240,0.8)", display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: 20 }}>
          {[
            ["🔒", "100% Private", "All calculations happen in your browser"],
            ["⚡", "Instant Results", "No loading, no waiting, no sign-up"],
            ["📱", "Mobile Friendly", "Works perfectly on any device"],
            ["🎯", "Accurate", "Built with real formulas and 2026 data"],
          ].map(([icon, title, desc]) => (
            <div key={title} style={{ textAlign: "center", flex: "1 1 200px" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              <p style={{ fontSize: 14, fontWeight: 700, color: "#111827", margin: "0 0 4px" }}>{title}</p>
              <p style={{ fontSize: 12, color: "#64748b", margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>


    </main>
  );
}
