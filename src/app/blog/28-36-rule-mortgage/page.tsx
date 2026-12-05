import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/28-36-rule-mortgage";
const TITLE = "The 28/36 Rule: How Much House Can You Actually Afford";
// Shorter for search results; TITLE stays the on-page headline.
const SEO_TITLE = "The 28/36 Rule: How Much House You Can Afford";
const DESCRIPTION =
  "How the 28/36 rule works, step by step, with worked examples turning salaries into home prices, plus the DTI limits Fannie Mae, FHA and VA actually use.";
const PUBLISHED = "2026-04-18";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${SEO_TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Home prices below assume a 30-year fixed loan at 6.5%, 20% down unless noted,
// property tax of 1.1% of the price a year and $150/month homeowners insurance.
// They were solved in code from the monthly housing budget.
const faqs = [
  {
    q: "What is the 28/36 rule?",
    a: "A guideline that says your total housing payment should be no more than 28% of your gross monthly income (the front-end ratio), and all your monthly debt payments, including housing, no more than 36% (the back-end ratio). Whichever limit is lower sets your maximum housing payment.",
  },
  {
    q: "How much house can I afford on $75,000 a year?",
    a: "Under the 28/36 rule, with $600 a month of other debt payments, your housing budget is about $1,650 a month. At 6.5% with 20% down, 1.1% property tax and $150 a month of insurance, that supports a home of roughly $251,000. With no other debts the 28% limit allows $1,750, or about $268,000.",
  },
  {
    q: "Does the 28/36 rule use gross or take-home pay?",
    a: "Gross pay, before taxes and deductions, which is also how lenders calculate debt-to-income ratios. Because gross pay overstates what you actually have to spend, it's worth also checking the payment against your take-home pay.",
  },
  {
    q: "What DTI do lenders actually allow in 2026?",
    a: "It depends on the loan. Fannie Mae caps manually underwritten loans at 36%, up to 45% with strong credit and reserves, and 50% through its Desktop Underwriter system. FHA's standard manual ratios are 31% housing and 43% total, rising to 37/47 or 40/50 with documented compensating factors. VA uses 41% as a guideline alongside a residual income test.",
  },
  {
    q: "What counts as debt in the 36% ratio?",
    a: "Your new housing payment plus recurring debt payments: car loans, student loans, minimum credit card payments, personal loans, child support and similar obligations. Everyday bills like utilities, groceries and phone plans aren't counted, which is one reason the ratio can look healthier than your real budget.",
  },
  {
    q: "Should I borrow the maximum a lender approves?",
    a: "Usually not. Approval tells you what the lender is willing to risk, not what fits your life. A $75,000 earner approved at a 50% DTI could end up spending about half of their take-home pay on housing, with little left for saving, emergencies or anything else.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "CFPB: What is a debt-to-income ratio?", href: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/" },
  { label: "Fannie Mae Selling Guide B3-6-02: Debt-to-Income Ratios", href: "https://selling-guide.fanniemae.com/sel/b3-6-02/debt-income-ratios" },
  { label: "HUD Mortgagee Letter 2026-11 (FHA qualifying ratios and compensating factors)", href: "https://www.hud.gov/sites/default/files/hudclips/documents/2026-11hsgml.pdf" },
  { label: "38 CFR § 36.4340: VA underwriting standards (41% ratio, residual income)", href: "https://www.ecfr.gov/current/title-38/chapter-I/part-36/subpart-B/section-36.4340" },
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
const h3: React.CSSProperties = { fontSize: 16, fontWeight: 700, color: t.color.ink, margin: "20px 0 10px" };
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
        section="Mortgage"
      />
      <FaqJsonLd faqs={faqs} />

      {/* Hero */}
      <div style={{ background: t.gradient.hero, color: t.color.onBrand, padding: "40px 16px 48px" }}>
        <div style={{ maxWidth: read, margin: "0 auto" }}>
          <a href="/blog" style={{ color: t.color.onBrandFaint, fontSize: 13, textDecoration: "none" }}>← Back to Blog</a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px", flexWrap: "wrap" }}>
            <span style={heroChip}>Mortgage</span>
            <span style={heroMeta}>10 min read</span>
            <span style={heroMeta}>Apr 18, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            How to turn your salary and debts into a real home price, what lenders actually allow in 2026, and why the
            amount you&apos;re approved for isn&apos;t the amount you should borrow.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              &quot;How much house can I afford?&quot; has a precise answer, and it isn&apos;t a multiple of your salary. It
              comes from two ratios that lenders have used for decades. Together they&apos;re called the 28/36 rule.
            </p>
            <p style={p}>
              <span style={strong}>The rule: spend no more than 28% of your gross monthly income on housing, and no more
              than 36% on all debt payments combined, housing included.</span>{" "}Below, we turn that into an actual home
              price step by step, look at how far lenders will really stretch in 2026, and explain why the most useful
              number is often lower than either.
            </p>
          </div>

          {/* Two ratios */}
          <div style={section}>
            <h2 style={h2}>The two ratios, and what goes into each</h2>
            <p style={p}>
              <span style={strong}>The 28% front-end ratio</span>{" "}covers your whole housing payment: principal, interest,
              property taxes, homeowners insurance, mortgage insurance if you have it, and HOA dues.
            </p>
            <p style={p}>
              <span style={strong}>The 36% back-end ratio</span>{" "}is your total debt-to-income ratio (DTI). The CFPB
              defines it simply: add up all your monthly debt payments and divide by your gross monthly income. That
              means the housing payment above plus car loans, student loans, minimum credit card payments, personal loans
              and child support.
            </p>
            <p style={p}>
              Both use <span style={strong}>gross</span>{" "}income, what you earn before taxes and deductions. Whichever ratio
              produces the lower housing payment is the one that limits you.
            </p>
          </div>

          {/* Step by step */}
          <div style={section}>
            <h2 style={h2}>Step by step: from salary to home price</h2>
            <p style={p}>
              Take a single buyer earning $75,000 a year with a $400 car payment and a $200 student loan payment.
            </p>
            <div style={workBox}>
              <span style={strong}>1. Gross monthly income:</span>{" "}$75,000 ÷ 12 = $6,250
              <br />
              <span style={strong}>2. Front-end limit (28%):</span>{" "}$6,250 × 0.28 = $1,750 for housing
              <br />
              <span style={strong}>3. Back-end limit (36%):</span>{" "}$6,250 × 0.36 = $2,250 for all debt
              <br />
              <span style={strong}>4. Subtract other debts:</span>{" "}$2,250 − $600 = $1,650 left for housing
              <br />
              <span style={strong}>5. The lower number wins:</span>{" "}$1,650 a month
            </div>
            <p style={p}>
              Now convert the payment into a price. That $1,650 has to cover taxes and insurance as well as the loan.
              Assuming a 30-year loan at 6.5%, 20% down, property tax of 1.1% of the price a year and $150 a month of
              insurance:
            </p>
            <div style={workBox}>
              Home price: about <span style={strong}>$251,000</span>{" "}($50,200 down, $200,900 loan)
              <br />Principal and interest: $1,269.81
              <br />Property tax: $230.19
              <br />Insurance: $150.00
              <br />
              <span style={strong}>Total: $1,650 a month</span>
            </div>
            <p style={p}>
              Notice what the car and student loan cost this buyer. Without them, the 28% limit of $1,750 would apply
              instead, supporting about $268,000. <span style={strong}>Paying off the $400 car loan alone adds roughly
              $17,000 of buying power</span>{" "}here, but only up to the 28% cap. Once the front-end ratio is the binding
              one, paying off more debt doesn&apos;t raise the limit any further.
            </p>
            <CalcCTA
              href="/qualify"
              label="Run both ratios with your numbers"
              blurb="Enter your income, debts, down payment and rate to see your front-end and back-end ratios and the price range they support."
              cta="Open the mortgage qualifier"
            />
          </div>

          {/* More households */}
          <div style={section}>
            <h2 style={h2}>What the rule allows at different incomes</h2>
            <p style={p}>Same assumptions: 6.5%, 20% down, 1.1% property tax, $150 a month of insurance.</p>
            <Table
              head={["Household", "28% limit", "36% limit after debts", "Housing budget", "Home price"]}
              rows={[
                ["$75,000, $600 other debts", "$1,750", "$1,650", "$1,650", "~$251,000"],
                ["$95,000, no other debts", "$2,217", "$2,850", "$2,217", "~$346,000"],
                ["$140,000 couple, $1,100 debts", "$3,267", "$3,100", "$3,100", "~$494,000"],
              ]}
            />
            <p style={p}>
              In the first and third rows the back-end ratio is the limit, because existing debts eat into the 36%. In
              the middle row the buyer has no other debt, so the 28% housing limit is what holds them back. If you&apos;re
              planning to buy within a year or two, that&apos;s the practical takeaway: find out which ratio binds for you,
              because it tells you whether paying down debt or saving a bigger down payment helps more.
            </p>
            <h3 style={h3}>What a smaller down payment does</h3>
            <p style={p}>
              Put 10% down instead of 20% and the same $1,650 stretches less far, because you borrow more per dollar of
              home and add mortgage insurance. At about $50 a month per $100,000 borrowed, the $75,000 buyer&apos;s price
              drops to roughly <span style={strong}>$213,000</span>, though they&apos;d need about $21,000 down instead of
              $50,000. A smaller down payment gets you into a home sooner, but at a lower price point.
            </p>
          </div>

          {/* Lender limits */}
          <div style={section}>
            <h2 style={h2}>How far lenders actually go in 2026</h2>
            <p style={p}>
              The 28/36 rule is a conservative benchmark. The agencies behind most mortgages set their own limits, and
              they&apos;re higher:
            </p>
            <Table
              head={["Loan type", "Standard limit", "With strong credit, reserves or other factors"]}
              rows={[
                ["Conventional (Fannie Mae)", "36% total DTI (manual underwriting)", "Up to 45% manual; up to 50% via Desktop Underwriter"],
                ["FHA", "31% housing / 43% total", "37% / 47% with one compensating factor; 40% / 50% with two (580+ score)"],
                ["VA", "41% total, as a guideline", "Higher allowed if residual income is strong"],
              ]}
            />
            <p style={p}>
              Compensating factors are things like cash reserves covering several months of payments, a new payment close
              to your current rent, or very little other debt. VA puts more weight on <span style={strong}>residual
              income</span>, the money left each month after debts and estimated living costs, than on the ratio
              alone.
            </p>
          </div>

          {/* Approved vs affordable */}
          <div style={section}>
            <h2 style={h2}>Approved isn&apos;t the same as affordable</h2>
            <p style={p}>Here&apos;s what those higher limits mean for the same $75,000 buyer with $600 of other debt:</p>
            <Table
              head={["Total DTI allowed", "Housing budget", "Home price", "Share of take-home pay"]}
              rows={[
                ["36% (the rule)", "$1,650", "~$251,000", "32%"],
                ["43%", "$2,088", "~$324,000", "41%"],
                ["50%", "$2,525", "~$398,000", "49%"],
              ]}
            />
            <p style={p}>
              The last column is the one that matters day to day. After 2026 federal income tax and Social Security and
              Medicare, a single filer earning $75,000 takes home about <span style={strong}>$5,133 a month</span>, before
              any state income tax or retirement contributions. At a 50% DTI, nearly half of that goes to housing before
              the car and student loan are paid, and well before groceries, utilities, childcare or savings.
            </p>
            <p style={p}>
              The lender&apos;s limit answers &quot;how likely is this borrower to repay?&quot; Your budget has to answer a
              different question: &quot;what does the rest of my life look like at this payment?&quot; Repairs, a job
              change, a new baby or a rise in property taxes all land on the same paycheck.
            </p>
          </div>

          {/* When to bend */}
          <div style={section}>
            <h2 style={h2}>When going above 28/36 can make sense, and when to stay below</h2>
            <p style={p}>
              <span style={strong}>Stretching can be reasonable</span>{" "}if your income is very likely to rise soon (a
              resident becoming a doctor, a promotion already agreed), you have no other debt and a large emergency fund,
              or the new payment is close to the rent you already pay comfortably.
            </p>
            <p style={p}>
              <span style={strong}>Stay below 28/36</span>{" "}if your income is variable or commission-based, you have
              children or plan to, you aren&apos;t yet saving for retirement, or you&apos;re buying an older home that will
              need repairs. Many planners suggest an even simpler check: keep the full housing payment under about a
              quarter to a third of take-home pay.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Counting only principal and interest.</span>{" "}The 28% covers taxes, insurance, mortgage
              insurance and HOA dues too. Leaving them out can overstate your price range by $50,000 or more.
            </p>
            <p style={p}>
              <span style={strong}>Forgetting debts you don&apos;t think about.</span>{" "}Minimum credit card payments,
              co-signed loans and child support all count toward the 36%.
            </p>
            <p style={p}>
              <span style={strong}>Using a lender&apos;s pre-approval as a budget.</span>{" "}Pre-approval is a ceiling, not a
              target. Work out your own comfortable payment first and shop below it.
            </p>
            <p style={p}>
              <span style={strong}>Ignoring local taxes and insurance.</span>{" "}The same price can mean very different
              payments in different counties. Use the actual tax bill from the listing and a real insurance quote.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Calculate your current ratio with the{" "}
              <a href="/debt-to-income" style={inlineLink}>debt-to-income calculator</a>, then turn your budget into a
              price range with the <a href="/home-affordability" style={inlineLink}>home affordability calculator</a>.
              To see the full payment for a specific home, use the{" "}
              <a href="/mortgage" style={inlineLink}>mortgage calculator</a>, or read{" "}
              <a href="/blog/how-to-calculate-mortgage-payment" style={inlineLink}>how a mortgage payment is calculated</a>.
              If your credit score is the sticking point, see{" "}
              <a href="/blog/can-i-buy-a-house-with-640-credit-score" style={inlineLink}>buying a house with a 640 credit
              score</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            Home prices in this article use illustrative assumptions (a 6.5% rate, 1.1% property tax and $150 a month of
            insurance) and will differ from your actual offer. Lender limits summarize agency guidelines; individual
            lenders can set stricter rules. This is general information, not financial or lending advice.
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
            { href: "/qualify", label: "Mortgage Qualifier" },
            { href: "/debt-to-income", label: "Debt-to-Income Calculator" },
            { href: "/home-affordability", label: "Home Affordability Calculator" },
            { href: "/mortgage", label: "Mortgage Calculator" },
            { href: "/down-payment", label: "Down Payment Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/can-i-buy-a-house-with-640-credit-score", label: "Can you buy a house with a 640 credit score?" },
            { href: "/blog/how-to-calculate-mortgage-payment", label: "How to calculate your mortgage payment" },
            { href: "/blog/rent-or-buy-a-home", label: "Rent or buy a home? The honest math" },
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
            href="/qualify"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            Mortgage Qualifier
          </a>
        </div>
      </div>
    </div>
  );
}
