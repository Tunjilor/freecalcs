import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/compound-interest-explained";
const TITLE = "Compound Interest Explained: How Your Money Snowballs";
// Shorter for search results; TITLE stays the on-page headline.
const SEO_TITLE = "Compound Interest Explained (with Examples)";
const DESCRIPTION =
  "How compound interest works, the formula worked by hand, why starting 10 years earlier can double your result, and how the same math works against you on debt.";
const PUBLISHED = "2026-04-05";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${SEO_TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Returns are illustrative (7% a year unless noted) and assume monthly
// contributions at month end with monthly compounding. All figures computed in code.
const faqs = [
  {
    q: "What is compound interest in simple terms?",
    a: "Interest earned on both your original money and on the interest it has already earned. With simple interest, $10,000 at 7% earns $700 every year. With compound interest, each year's interest is added to the balance, so the next year's 7% is calculated on a bigger number. After 30 years that's $31,000 with simple interest versus $76,123 compounded.",
  },
  {
    q: "What is the compound interest formula?",
    a: "A = P(1 + r/n)^(nt), where P is the starting amount, r is the annual rate as a decimal, n is how many times a year interest compounds, and t is the number of years. $10,000 at 7% compounded once a year for 20 years is $10,000 × 1.07^20 = $38,697.",
  },
  {
    q: "Does compounding frequency matter much?",
    a: "Less than people think. $10,000 at 7% for 20 years grows to $38,697 with annual compounding, $40,387 with monthly and $40,547 with daily. The rate you earn and how long you leave the money matter far more.",
  },
  {
    q: "How does the Rule of 72 work?",
    a: "Divide 72 by the annual rate to estimate how many years it takes money to double. At 6% it's about 12 years, at 8% about 9. It's very accurate between roughly 6% and 10% and a little less so outside that range.",
  },
  {
    q: "Did Einstein really call compound interest the eighth wonder of the world?",
    a: "There's no good evidence he did. Quote Investigator traced the 'eighth wonder' phrase to a 1925 bank advertisement and found no substantive evidence linking it to Einstein. The math is impressive enough without the celebrity endorsement.",
  },
  {
    q: "How does compound interest affect credit card debt?",
    a: "It works the same way, but against you. Credit card interest compounds on your unpaid balance, and the average rate on accounts charged interest was about 22% in 2026, according to the Federal Reserve. A $5,000 balance paid off at $150 a month takes about 53 months and costs roughly $2,900 in interest.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "CFPB: How does compound interest work?", href: "https://consumerfinance.gov/ask-cfpb/how-does-compound-interest-work-en-1683" },
  { label: "SEC Investor.gov: Compound interest calculator", href: "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator" },
  { label: "FDIC national rate for savings accounts (via FRED, series SNDR)", href: "https://fred.stlouisfed.org/series/SNDR" },
  { label: "Federal Reserve G.19 Consumer Credit: credit card interest rates", href: "https://www.federalreserve.gov/Releases/g19/Current/" },
  { label: "Quote Investigator: The eighth wonder of the world is compound interest", href: "https://quoteinvestigator.com/2019/09/09/interest/" },
];

const read = t.layout.readWidth;
const heroChip: React.CSSProperties = {
  fontSize: 11, fontWeight: 700, color: t.color.onBrand, background: t.color.onBrandPanel,
  padding: "3px 10px", borderRadius: 20, textTransform: "uppercase", letterSpacing: ".06em",
};
const heroMeta: React.CSSProperties = { fontSize: 12, color: t.color.onBrandFaint };
const card: React.CSSProperties = {
  background: t.color.surface, borderRadius: t.radius.xl, padding: "32px 28px",
  boxShadow: t.shadow.card, border: `1px solid ${t.color.line}`, marginBottom: 32,
};
const section: React.CSSProperties = { marginBottom: 32 };
const h2: React.CSSProperties = { fontSize: 20, fontWeight: 700, color: t.color.ink, margin: "0 0 14px" };
const p: React.CSSProperties = { fontSize: 15, color: t.color.body, lineHeight: 1.8, margin: "0 0 16px" };
const strong: React.CSSProperties = { color: t.color.ink, fontWeight: 700 };
const inlineLink: React.CSSProperties = { color: t.color.brand, fontWeight: 600, textDecoration: "none" };
const faqBox: React.CSSProperties = {
  padding: "16px 20px", background: t.color.surfaceAlt, borderRadius: t.radius.md, border: `1px solid ${t.color.line}`,
};
const table: React.CSSProperties = { width: "100%", borderCollapse: "collapse", fontSize: 14, margin: "0 0 16px" };
const th: React.CSSProperties = {
  textAlign: "left", padding: "8px 10px", background: t.color.surfaceAlt, color: t.color.ink,
  fontWeight: 700, borderBottom: `1px solid ${t.color.line}`,
};
const td: React.CSSProperties = { padding: "8px 10px", color: t.color.body, borderBottom: `1px solid ${t.color.line}` };
const workBox: React.CSSProperties = {
  background: t.color.surfaceAlt, border: `1px solid ${t.color.line}`, borderRadius: t.radius.md,
  padding: "16px 18px", margin: "0 0 16px", fontSize: 14, color: t.color.body, lineHeight: 1.8,
};

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={table}>
        <thead>
          <tr>{head.map((h) => <th key={h} style={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.join("|")}>{r.map((c, i) => <td key={i} style={td}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Article() {
  return (
    <div style={{ fontFamily: t.font.family, background: t.gradient.page, minHeight: "100vh" }}>
      <ArticleJsonLd
        headline={TITLE}
        description={DESCRIPTION}
        url={URL}
        author={ORGANIZATION}
        datePublished={PUBLISHED}
        dateModified={MODIFIED}
        section="Investing"
      />
      <FaqJsonLd faqs={faqs} />

      {/* Hero */}
      <div style={{ background: t.gradient.hero, color: t.color.onBrand, padding: "40px 16px 48px" }}>
        <div style={{ maxWidth: read, margin: "0 auto" }}>
          <a href="/blog" style={{ color: t.color.onBrandFaint, fontSize: 13, textDecoration: "none" }}>← Back to Blog</a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px", flexWrap: "wrap" }}>
            <span style={heroChip}>Investing</span>
            <span style={heroMeta}>9 min read</span>
            <span style={heroMeta}>Apr 5, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            The formula worked by hand, why time beats almost everything else, and how the same math quietly works
            against you on debt.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              Compound interest is interest that earns interest. That one idea explains why a modest amount invested in
              your twenties can outgrow much larger amounts invested later, and why a credit card balance can grow
              faster than you pay it down.
            </p>
            <p style={p}>
              The CFPB&apos;s own example shows the mechanics: <span style={strong}>$1,000 at 5% becomes $1,050 after one
              year. In year two, the 5% applies to $1,050, so you end at $1,102.50.</span>{" "}That extra $2.50 is interest on
              interest. It looks trivial in year two. Over decades it becomes most of the money.
            </p>
          </div>

          {/* Simple vs compound */}
          <div style={section}>
            <h2 style={h2}>Simple vs. compound interest</h2>
            <p style={p}>
              Simple interest pays only on your original amount. Compound interest pays on the growing balance. Here&apos;s
              $10,000 at 7% a year with no additions:
            </p>
            <Table
              head={["Years", "Simple interest", "Compounded yearly", "Difference"]}
              rows={[
                ["10", "$17,000", "$19,672", "$2,672"],
                ["20", "$24,000", "$38,697", "$14,697"],
                ["30", "$31,000", "$76,123", "$45,123"],
              ]}
            />
            <p style={p}>
              For the first decade the two look similar. By year 30, compounding has produced more than twice the
              simple-interest result. That&apos;s the &quot;snowball&quot;: growth starts slowly and accelerates, because
              each year&apos;s gain is bigger than the last.
            </p>
          </div>

          {/* Formula */}
          <div style={section}>
            <h2 style={h2}>The formula, worked by hand</h2>
            <div style={{ ...workBox, fontSize: 16, textAlign: "center" }}>
              <span style={strong}>A = P × (1 + r/n)<sup>n × t</sup></span>
            </div>
            <p style={p}>
              <span style={strong}>P</span>{" "}is what you start with, <span style={strong}>r</span>{" "}is the annual rate as a
              decimal, <span style={strong}>n</span>{" "}is how many times a year interest is added, and{" "}
              <span style={strong}>t</span>{" "}is the number of years. For $10,000 at 7%, compounded once a year for 20 years:
            </p>
            <div style={workBox}>
              A = $10,000 × (1 + 0.07)<sup>20</sup>
              <br />1.07<sup>20</sup>{" "}= 3.8697
              <br />
              <span style={strong}>A = $10,000 × 3.8697 = $38,697</span>
            </div>
            <p style={p}>
              That 3.8697 is the &quot;growth factor&quot;: every dollar became almost $3.87, and $28,697 of the final
              balance is interest you never deposited.
            </p>
            <CalcCTA
              href="/compound-interest"
              label="Run it with your own numbers"
              blurb="Add a starting amount, monthly contributions, a rate and a time frame to see your balance year by year, with an option to adjust for inflation."
              cta="Open the compound interest calculator"
            />
          </div>

          {/* Time */}
          <div style={section}>
            <h2 style={h2}>Why starting early beats saving more later</h2>
            <p style={p}>
              Time is the most powerful input in the formula, because it sits in the exponent. Compare three savers who
              each invest $200 a month at a 7% average return and stop at 65:
            </p>
            <Table
              head={["Saver", "Invests", "Total put in", "Balance at 65"]}
              rows={[
                ["Starts at 25", "$200/mo for 40 years", "$96,000", "$524,963"],
                ["Starts at 35", "$200/mo for 30 years", "$72,000", "$243,994"],
                ["Starts at 25, stops at 35", "$200/mo for 10 years only", "$24,000", "$280,968"],
              ]}
            />
            <p style={p}>
              The 10-year head start more than doubles the result. Look at the third row too: someone who saves for just
              10 years in their twenties and never adds another dollar ends up with{" "}
              <span style={strong}>more than the person who saves for 30 years starting at 35</span>, despite putting in a
              third as much. Their early dollars simply had more years to compound.
            </p>
            <p style={p}>
              If you&apos;re starting later, that&apos;s not a reason to give up. It means the monthly amount has to be
              higher. Our{" "}
              <a href="/blog/starting-retirement-savings-at-42" style={inlineLink}>guide to starting retirement savings
              at 42</a>{" "}works through exactly that.
            </p>
          </div>

          {/* Contributions */}
          <div style={section}>
            <h2 style={h2}>Regular contributions: the lever you control</h2>
            <p style={p}>
              You can&apos;t control returns, but you can control how much you add and for how long. Here&apos;s $500 a
              month at a 7% average return:
            </p>
            <Table
              head={["Years of saving", "Total put in", "Balance", "Growth from compounding"]}
              rows={[
                ["30", "$180,000", "$609,985", "$429,985"],
                ["35", "$210,000", "$900,527", "$690,527"],
                ["40", "$240,000", "$1,312,407", "$1,072,407"],
              ]}
            />
            <p style={p}>
              The last five years add more than the first fifteen, because by then the balance itself is doing most of the
              work. After 40 years, more than 80% of the money is growth rather than deposits. That&apos;s also why
              automatic contributions matter so much: a monthly transfer you never have to think about keeps the snowball
              rolling through good markets and bad ones.
            </p>
          </div>

          {/* Rule of 72 */}
          <div style={section}>
            <h2 style={h2}>The Rule of 72: compounding in your head</h2>
            <p style={p}>Divide 72 by the annual rate to estimate how many years it takes money to double:</p>
            <Table
              head={["Annual rate", "Rule of 72", "Exact doubling time"]}
              rows={[
                ["4%", "18.0 years", "17.7 years"],
                ["6%", "12.0 years", "11.9 years"],
                ["8%", "9.0 years", "9.0 years"],
                ["10%", "7.2 years", "7.3 years"],
              ]}
            />
            <p style={p}>
              It works in reverse too. Ask what rate you&apos;d need to double your money in 10 years and the answer is
              about 72 ÷ 10 = 7.2%. Try it with the{" "}
              <a href="/rule-of-72" style={inlineLink}>Rule of 72 calculator</a>.
            </p>
          </div>

          {/* Frequency */}
          <div style={section}>
            <h2 style={h2}>Does compounding frequency matter?</h2>
            <p style={p}>A little, but much less than the rate and the time. $10,000 at 7% for 20 years:</p>
            <Table
              head={["Compounding", "Balance after 20 years"]}
              rows={[
                ["Yearly", "$38,697"],
                ["Monthly", "$40,387"],
                ["Daily", "$40,547"],
              ]}
            />
            <p style={p}>
              Moving from yearly to monthly adds about $1,700. Moving from monthly to daily adds only $160. When you
              compare savings accounts, the <span style={strong}>APY</span>{" "}already includes the compounding effect, so
              compare APYs rather than worrying about how often interest is credited. The{" "}
              <a href="/apy-calculator" style={inlineLink}>APY calculator</a>{" "}converts between the two.
            </p>
          </div>

          {/* Rate */}
          <div style={section}>
            <h2 style={h2}>The rate you earn matters enormously</h2>
            <p style={p}>
              The FDIC&apos;s national average rate on savings accounts was about <span style={strong}>0.38%</span>{" "}in
              mid-2026. At that rate, $10,000 grows to about $10,387 in 10 years. If you found an account paying 4% APY
              instead, the same $10,000 would grow to about $14,908. Many people leave emergency savings in an account
              earning almost nothing. Moving it is one of the easiest wins in personal finance.
            </p>
            <p style={p}>
              For long-term goals, investments like stock index funds have historically earned more than savings
              accounts, but with no guarantee and with real ups and downs along the way. The 7% figure used in this
              article is an illustration, not a promise.
            </p>
          </div>

          {/* Inflation */}
          <div style={section}>
            <h2 style={h2}>Don&apos;t forget inflation</h2>
            <p style={p}>
              Inflation compounds too, and it works against you. At 3% a year, $100,000 twenty years from now would buy
              only about what <span style={strong}>$55,400</span>{" "}buys today. If your investments earn 7% while prices
              rise 3%, your real return, the growth in what your money can actually buy, is about 3.9% a year. Check the
              effect on your own numbers with the <a href="/inflation" style={inlineLink}>inflation calculator</a>.
            </p>
          </div>

          {/* Debt */}
          <div style={section}>
            <h2 style={h2}>The dark side: compounding on debt</h2>
            <p style={p}>
              The same math runs in reverse when you owe money. According to the Federal Reserve, the average rate on
              credit card accounts that were charged interest was about <span style={strong}>22%</span>{" "}in 2026. At that
              rate:
            </p>
            <div style={workBox}>
              $5,000 left unpaid for a year grows to about <span style={strong}>$6,240</span>.
              <br />
              Paying $150 a month, it takes about <span style={strong}>53 months</span>{" "}to clear and costs roughly{" "}
              <span style={strong}>$2,900 in interest</span>.
            </div>
            <p style={p}>
              That&apos;s why paying off high-interest debt usually comes before investing: wiping out a 22% balance is a
              guaranteed 22% return. Model your own payoff with the{" "}
              <a href="/credit-card-payoff" style={inlineLink}>credit card payoff calculator</a>.
            </p>
          </div>

          {/* Einstein */}
          <div style={section}>
            <h2 style={h2}>About that Einstein quote</h2>
            <p style={p}>
              You&apos;ve probably seen compound interest called &quot;the eighth wonder of the world,&quot; credited to
              Albert Einstein. There&apos;s no good evidence he ever said it. Quote Investigator traced the phrase to a 1925
              bank advertisement, and Einstein&apos;s name was attached decades later. The numbers above make the case on
              their own.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Waiting until you can invest &quot;enough.&quot;</span>{" "}Small amounts early beat large
              amounts later, as the table above shows.
            </p>
            <p style={p}>
              <span style={strong}>Interrupting compounding.</span>{" "}Cashing out a 401(k) when you change jobs resets the
              snowball, and usually triggers taxes and penalties too. Roll it over instead.
            </p>
            <p style={p}>
              <span style={strong}>Ignoring fees.</span>{" "}A 1% annual fee compounds against you just as returns compound
              for you, and over decades it can cost a large share of your final balance.
            </p>
            <p style={p}>
              <span style={strong}>Assuming a steady return.</span>{" "}Real investments move up and down. Projections are
              averages, not guarantees.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              See your own snowball in the <a href="/compound-interest" style={inlineLink}>compound interest
              calculator</a>, set a target with the <a href="/savings-goal" style={inlineLink}>savings goal
              calculator</a>, and check whether your retirement saving is on track with the{" "}
              <a href="/retirement" style={inlineLink}>retirement calculator</a>. If your cash is sitting idle, compare
              accounts with the <a href="/cd" style={inlineLink}>CD calculator</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            Returns used in this article are illustrative and not guaranteed. Investing involves risk, including loss of
            principal. This is general information, not financial advice.
          </p>
        </div>

        {/* FAQ */}
        <div style={{ marginBottom: 32 }}>
          <p style={{ fontSize: 18, fontWeight: 700, color: t.color.ink, margin: "0 0 16px" }}>Frequently asked questions</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {faqs.map((f) => (
              <div key={f.q} style={faqBox}>
                <p style={{ fontSize: 14, fontWeight: 700, color: t.color.ink, margin: "0 0 8px" }}>{f.q}</p>
                <p style={{ fontSize: 14, color: t.color.body, lineHeight: 1.7, margin: 0 }}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sources */}
        <div style={{ marginBottom: 32 }}>
          <p style={{ fontSize: 18, fontWeight: 700, color: t.color.ink, margin: "0 0 12px" }}>Sources</p>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: t.color.body, lineHeight: 1.8 }}>
            {SOURCES.map((s) => (
              <li key={s.href}>
                <a href={s.href} style={inlineLink} target="_blank" rel="noopener noreferrer">{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <RelatedTools
          tools={[
            { href: "/compound-interest", label: "Compound Interest Calculator" },
            { href: "/rule-of-72", label: "Rule of 72 Calculator" },
            { href: "/future-value", label: "Future Value Calculator" },
            { href: "/apy-calculator", label: "APY Calculator" },
            { href: "/inflation", label: "Inflation Calculator" },
            { href: "/retirement", label: "Retirement Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/starting-retirement-savings-at-42", label: "Starting retirement savings at 42 — is it too late?" },
            { href: "/blog/how-big-should-emergency-fund-be", label: "How big should your emergency fund be?" },
            { href: "/blog/roth-vs-traditional-95k-income", label: "Roth or traditional at $95,000 a year?" },
          ]}
        />

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
          <a
            href="/blog"
            style={{
              background: t.color.surface, color: t.color.brand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, border: `1px solid ${t.color.line}`, textDecoration: "none",
            }}
          >
            ← All Articles
          </a>
          <a
            href="/compound-interest"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            Compound Interest Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
