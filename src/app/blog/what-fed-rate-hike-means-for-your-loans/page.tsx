import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import Author, { AUTHORS } from "@/components/Author";

const URL = "https://www.freecalcs.io/blog/what-fed-rate-hike-means-for-your-loans";
const TITLE = "Fed Rate Hike: What It Means for Your Loans";
const DESCRIPTION =
  "The Fed raised rates 0.25 points on Dec 9, 2026, taking the target range to 4.00%–4.25%. What actually changes for your mortgage, cards, HELOC, and savings.";

export const metadata: Metadata = {
  title: `${TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  authors: [{ name: "Glen Turner" }],
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const faqs = [
  {
    q: "What is the federal funds rate?",
    a: "The federal funds rate is the rate banks charge each other for overnight loans. The Federal Reserve sets a target range for it and uses open-market operations to keep the actual rate inside that range. You don't borrow at it directly — but it influences the prime rate, Treasury yields, and ultimately the rates you do pay on cards, HELOCs, auto loans, and mortgages.",
  },
  {
    q: "Did the Federal Reserve raise interest rates in December 2026?",
    a: "Yes. On December 9, 2026 the Federal Open Market Committee raised its target range for the federal funds rate by 0.25 percentage points, from 3.75%–4.00% to 4.00%–4.25%. The vote was 12–0. It's the second increase of 2026, following a quarter-point hike in September.",
  },
  {
    q: "Will my mortgage rate go up because of the Fed's decision?",
    a: "If you have a fixed-rate mortgage, no — your rate was locked when you closed and this hike doesn't touch it. If you have an adjustable-rate mortgage, it depends on your index and your next scheduled reset date. For new mortgages, lenders price off long-term bond yields as much as the Fed, so rates can rise by more or less than a quarter point — or even fall.",
  },
  {
    q: "Will my credit card interest rate go up?",
    a: "Most credit cards have a variable APR tied to the prime rate, so yes — your rate will probably rise by about the same 0.25 points, typically within a billing cycle or two. Your cardholder agreement spells out the formula (usually prime plus a margin) and when the change takes effect for your account.",
  },
  {
    q: "How does a Fed rate increase affect personal loans?",
    a: "Fixed-rate personal loans don't change once you sign — your rate and payment are locked for the life of the loan. Variable-rate personal loans can move with the prime rate, so your payment may rise at the next adjustment. For new loans, offers may come in slightly higher after a Fed increase, though the exact rate still depends on the lender and your credit.",
  },
  {
    q: "Will auto loan rates rise?",
    a: "Existing fixed-rate auto loans don't change — you're locked in. For a new loan, offers may come in slightly higher, depending on the lender and your credit. The Fed's move alone doesn't dictate what any dealer or bank will quote you, so the only reliable step is to get real written quotes.",
  },
  {
    q: "Will my savings account pay more?",
    a: "Possibly. Banks choose how much of a rate increase to pass on to savers, and many large traditional banks pass on very little. Online savings accounts tend to move more quickly. The number worth comparing is APY — which includes compounding — not the headline rate. If your bank hasn't raised its yield, it's worth checking what other accounts are paying.",
  },
  {
    q: "Should I refinance now?",
    a: "The Fed's move alone isn't a reason either way. Refinancing makes sense when the rate drop is big enough and you'll stay in the home long enough to recover the closing costs. Compare your current rate with a written quote, divide the closing costs by the monthly savings to get a break-even in months, and only refinance if you expect to stay well past that point.",
  },
  {
    q: "Will the Fed raise rates again?",
    a: "Possibly. The committee's December projections are individual officials' estimates, not a promised path — they depend on how inflation and the jobs market evolve from here. If inflation cools faster than expected, the Fed can hold or cut; if it stays sticky, it can raise again. The next scheduled decision is on January 27, 2027.",
  },
];

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.freecalcs.io" },
    { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.freecalcs.io/blog" },
    {
      "@type": "ListItem",
      position: 3,
      name: "Fed Rate Hike: What It Means for Your Loans",
      item: URL,
    },
  ],
};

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
const h2: React.CSSProperties = { fontSize: 20, fontWeight: 700, color: t.color.ink, margin: "0 0 14px" };
const p: React.CSSProperties = { fontSize: 15, color: t.color.body, lineHeight: 1.8, margin: "0 0 16px" };
const strong: React.CSSProperties = { color: t.color.ink, fontWeight: 700 };
const inlineLink: React.CSSProperties = { color: t.color.brand, fontWeight: 600, textDecoration: "none" };
const faqBox: React.CSSProperties = {
  padding: "16px 20px", background: t.color.surfaceAlt, borderRadius: t.radius.md, border: `1px solid ${t.color.line}`,
};

export default function Article() {
  return (
    <div style={{ fontFamily: t.font.family, background: t.gradient.page, minHeight: "100vh" }}>
      <ArticleJsonLd
        headline="What the Fed's December 2026 Rate Hike Means for Your Loans"
        description={DESCRIPTION}
        url={URL}
        author={AUTHORS.glen}
        datePublished="2026-12-12"
        section="Loans & Debt"
      />
      <FaqJsonLd faqs={faqs} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <div style={{ background: t.gradient.hero, color: t.color.onBrand, padding: "40px 16px 48px" }}>
        <div style={{ maxWidth: read, margin: "0 auto" }}>
          <a href="/blog" style={{ color: t.color.onBrandFaint, fontSize: 13, textDecoration: "none" }}>← Back to Blog</a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px", flexWrap: "wrap" }}>
            <span style={heroChip}>Loans &amp; Debt</span>
            <span style={heroMeta}>8 min read</span>
            <span style={heroMeta}>Dec 12, 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>
            What the Fed&apos;s December 2026 Rate Hike Means for Your Loans
          </h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            The Fed moved a quarter of a point. Some of your debts just got more expensive, most didn&apos;t change at
            all, and one of them you&apos;d barely feel. Here&apos;s what actually shifts — and what doesn&apos;t.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        {/* Author byline + bio */}
        <Author author={AUTHORS.glen} />

        <div style={card}>

          {/* The facts */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              On <span style={strong}>December 9, 2026</span>, the Federal Open Market Committee raised its target range
              for the federal funds rate by <span style={strong}>0.25 percentage points</span>, from
              <span style={strong}> 3.75%–4.00%</span> to <span style={strong}>4.00%–4.25%</span>. The vote was
              <span style={strong}> 12–0</span>. It&apos;s the second increase of 2026, following a quarter-point hike in
              September. The committee&apos;s next scheduled decision is on <span style={strong}>January 27, 2027</span>.
            </p>
          </div>

          {/* What happened */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>What happened</h2>
            <p style={p}>
              The federal funds rate is what banks charge each other for overnight loans. You never borrow at it
              directly. It influences the rates you <em>do</em> pay — some of them quickly, some of them barely — and
              that difference is where the story is for your own wallet.
            </p>
          </div>

          {/* What moves and what doesn't */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>What moves, and what doesn&apos;t</h2>
            <p style={p}>
              A Fed increase changes <span style={strong}>variable-rate debt first</span>, and <span style={strong}>
              fixed-rate debt not at all</span>. Banks set their prime rate in step with the Fed&apos;s target, and credit
              cards, HELOCs, and many adjustable-rate loans are priced off prime. The simplest check for your own loan is
              the contract or statement — it says whether your rate is fixed, or tied to an index.
            </p>
            <p style={p}>
              <span style={strong}>Existing fixed-rate mortgage.</span> Locked when you closed. Nothing changes because
              of this hike.
            </p>
            <p style={p}>
              <span style={strong}>New mortgage.</span> Priced mostly off long-term bond yields and lender margins, not
              the Fed&apos;s overnight rate. A quarter-point Fed move does not mean a quarter-point higher mortgage rate;
              new rates can rise by less, by more, or even fall in the weeks after a decision.
            </p>
            <p style={p}>
              <span style={strong}>Adjustable-rate mortgage.</span> Changes at your next scheduled reset, if your index
              tracks short-term rates. Nothing changes <em>today</em>.
            </p>
            <p style={p}>
              <span style={strong}>Credit card.</span> Variable APRs are priced off prime, so most cards will rise by
              about 0.25 points, typically within a billing cycle or two.
            </p>
            <p style={p}>
              <span style={strong}>HELOC.</span> Same story as a credit card — variable, tied to prime, moves up with it.
            </p>
            <p style={p}>
              <span style={strong}>Auto loans.</span> Existing fixed-rate loans don&apos;t change. New loan offers may
              come in slightly higher, depending on the lender and your credit.
            </p>
            <p style={p}>
              <span style={strong}>Savings and CDs.</span> Each bank decides how much of the increase to pass on, and
              when.
            </p>
            <p style={p}>
              The mortgage row is the one that catches people out. The Fed sets a short-term rate; mortgage rates follow
              long-term bond yields and whatever margin lenders are charging that week. The two don&apos;t have to move
              together — and often don&apos;t.
            </p>
          </div>

          {/* What a quarter point costs in dollars */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>What a quarter point costs in dollars</h2>
            <p style={p}>
              The three figures below are <span style={strong}>illustrations of the arithmetic</span>, not predictions of
              where any specific lender&apos;s rates will land.
            </p>
            <p style={p}>
              <span style={strong}>A new $400,000 mortgage.</span> On a 30-year loan, a rate of <span style={strong}>
              6.50%</span> instead of <span style={strong}>6.25%</span> raises the principal-and-interest payment from
              <span style={strong}> $2,462.87</span> to <span style={strong}>$2,528.27</span> — a difference of
              <span style={strong}> $65.40</span> a month. Over the full 30 years, that adds up to roughly
              <span style={strong}> $23,500</span> of extra interest. Because mortgage rates don&apos;t move one-for-one
              with the Fed, treat 6.25% and 6.50% as placeholders; use your own written quote in the calculator below.
            </p>
            <CalcCTA
              href="/mortgage"
              label="Run the numbers on your own quote"
              blurb="Enter the loan amount, your lender's rate, and the term to see the real principal-and-interest payment and total interest — using the rate your lender actually offers, not a rule of thumb about the Fed."
              cta="Open the mortgage calculator"
            />
            <p style={p}>
              If you already have a mortgage, the <a href="/refinance" style={inlineLink}>refinance calculator</a> shows
              whether a lower rate would beat the closing costs, and the <a href="/home-affordability" style={inlineLink}
              >home affordability calculator</a> shows how a higher rate shrinks the home price you can borrow for.
            </p>
            <p style={p}>
              <span style={strong}>A $10,000 credit card balance.</span> If your card&apos;s variable APR rises by 0.25
              points and the balance stays at $10,000 for a year, the extra interest is about <span style={strong}>$25
              </span> — roughly $2 a month. The Fed move itself is small. The bigger number is the interest you already
              pay at a typical card rate, which the <a href="/credit-card-payoff" style={inlineLink}>credit card payoff
              calculator</a> turns into a payoff date and a total interest figure. The <a href="/debt-payoff" style={
              inlineLink}>debt payoff calculator</a> helps if you&apos;re carrying more than one balance and want to
              decide which to tackle first.
            </p>
            <p style={p}>
              <span style={strong}>A $100,000 HELOC balance.</span> For a variable line of credit with interest-only
              payments, a 0.25-point increase adds about <span style={strong}>$250</span> of interest a year — roughly
              $21 a month. Not catastrophic on its own, but worth planning for if you&apos;re carrying a large draw. The
              {" "}<a href="/heloc" style={inlineLink}>HELOC calculator</a> lets you plug in your own balance and rate to
              see the monthly effect.
            </p>
            <p style={p}>
              <span style={strong}>A new $35,000 auto loan over 60 months.</span> Hypothetically, a rate of
              <span style={strong}> 7.25%</span> instead of <span style={strong}>7.00%</span> raises the monthly payment
              from <span style={strong}>$693.04</span> to <span style={strong}>$697.18</span> — a difference of
              <span style={strong}> $4.14</span> a month, or about <span style={strong}>$248</span> over the life of the
              loan. The existing fixed-rate loan you already have doesn&apos;t change. For a new car, run the dealer or
              lender&apos;s actual quote through the <a href="/auto-loan" style={inlineLink}>auto loan calculator</a> —
              not a Fed-rate rule of thumb.
            </p>
            <p style={p}>
              <span style={strong}>Personal loans.</span> Fixed-rate personal loans don&apos;t change after you sign —
              your payment is locked. Variable-rate personal loans can move with the prime rate, and new offers may come
              in slightly higher after a Fed increase. The <a href="/personal-loan" style={inlineLink}>personal loan
              calculator</a> turns a quoted rate and term into the real monthly payment and total interest.
            </p>
          </div>

          {/* Savings and CDs */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>Savings and CDs</h2>
            <p style={p}>
              Higher Fed rates can raise what savers earn, but <span style={strong}>banks decide how much to pass on and
              how fast</span>. Online banks tend to move quickly. Large traditional banks often move little or not at all.
              The number that matters is <span style={strong}>APY</span>, not the headline rate — APY includes
              compounding, which is what actually lands in your account.
            </p>
            <p style={p}>
              To see what a yield is worth on your balance over time, put the number into the <a href="/compound-interest"
              style={inlineLink}>compound interest calculator</a>. If you want to compare two rates — say, the APY your
              current bank pays and one you&apos;ve seen elsewhere — run it with each rate and compare the ending
              balances. If you&apos;re saving toward a specific target (down payment, emergency fund, a trip), the
              {" "}<a href="/savings-goal" style={inlineLink}>savings goal calculator</a> shows the monthly contribution
              a chosen timeframe requires.
            </p>
          </div>

          {/* What to do now */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>What to do now</h2>
            <p style={p}>
              Nothing here calls for panic. A quarter point is a small move, and most of the actions below are worth
              doing in any rate environment — the Fed just gives you a reason to actually do them.
            </p>
            <p style={p}>
              <span style={strong}>Find your variable-rate debt.</span> Check card statements, your HELOC, and any
              adjustable-rate loan for the rate index and your next reset date. You can&apos;t manage what you
              haven&apos;t identified.
            </p>
            <p style={p}>
              <span style={strong}>Pay down the highest-rate balance first.</span> Credit card debt is both the most
              expensive and the most Fed-sensitive debt most households carry. If anything in this month&apos;s budget is
              going to pay down a card, this is the month to do it.
            </p>
            <p style={p}>
              <span style={strong}>Shop mortgage quotes, not headlines.</span> The Fed&apos;s decision doesn&apos;t tell
              you what any specific lender will offer you. Get written quotes from several lenders on the same day, and
              compare APR and closing costs together — not the rate alone.
            </p>
            <p style={p}>
              <span style={strong}>Run the refinance math before you call.</span> A lower rate only helps if you stay in
              the home long enough to recover the closing costs. If you might move within a couple of years, the math
              often doesn&apos;t work no matter what rates do.
            </p>
            <p style={p}>
              <span style={strong}>Check your savings APY.</span> If your bank hasn&apos;t raised it, compare it against
              a few others. Online savings accounts routinely pay several times what traditional big-bank accounts do —
              and moving is a 20-minute job that can add real money over a year.
            </p>
            <p style={p}>
              <span style={strong}>Don&apos;t build a plan on a forecast.</span> Rate projections change with every new
              inflation and jobs report. A plan that only works if the Fed does exactly what you expect isn&apos;t much
              of a plan.
            </p>
          </div>

          {/* The outlook */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={h2}>The outlook</h2>
            <p style={p}>
              Alongside the December decision, the Fed published its Summary of Economic Projections. The median
              projection puts the federal funds rate at <span style={strong}>4.6%</span> at the end of 2027 and PCE
              inflation at <span style={strong}>2.4%</span> for 2027 (<a
                href="https://www.federalreserve.gov/monetarypolicy/fomcprojtabl20261209.htm"
                style={inlineLink}
                rel="noopener"
                target="_blank"
              >Federal Reserve, Summary of Economic Projections, Dec 9, 2026</a>). Each of those numbers is the middle of
              a range of <span style={strong}>individual officials&apos; estimates</span>, not a committee promise.
            </p>
            <p style={p}>
              If inflation cools faster than expected, the Fed can hold rates or cut. If it stays sticky, the committee
              can raise again. The next scheduled decision is on <span style={strong}>January 27, 2027</span>, and the
              reasoning in that statement will matter more for the path from here than any projection published today.
              Any plan you make now should still work if the Fed holds, raises, or cuts in January.
            </p>
          </div>

          {/* Disclaimer */}
          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            This article is information to help you think through a Fed decision — it isn&apos;t financial advice.
            freecalcs isn&apos;t your advisor, and the right move depends on details only you know, including your exact
            loan, rate index, balance, and timeline. Rates, APRs, and closing costs vary by lender; confirm your own
            numbers with a licensed loan officer or your bank before you commit.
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

        {/* Continue planning */}
        <RelatedTools
          heading="Continue planning"
          tools={[
            { href: "/mortgage", label: "Mortgage Calculator" },
            { href: "/refinance", label: "Refinance Calculator" },
            { href: "/home-affordability", label: "Home Affordability Calculator" },
            { href: "/credit-card-payoff", label: "Credit Card Payoff" },
            { href: "/debt-payoff", label: "Debt Payoff Calculator" },
            { href: "/heloc", label: "HELOC Calculator" },
            { href: "/auto-loan", label: "Auto Loan Calculator" },
            { href: "/personal-loan", label: "Personal Loan Calculator" },
            { href: "/compound-interest", label: "Compound Interest Calculator" },
            { href: "/savings-goal", label: "Savings Goal Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/should-i-refinance-to-save-200-a-month", label: "Should I refinance to save $200 a month?" },
            { href: "/blog/heloc-to-pay-off-credit-card-debt", label: "Should I use a HELOC to pay off credit card debt?" },
            { href: "/blog/pay-off-low-rate-mortgage-early", label: "Should I pay off a 3% mortgage early?" },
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
        </div>
      </div>
    </div>
  );
}
