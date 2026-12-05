import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/how-to-calculate-mortgage-payment";
const TITLE = "How to Calculate Your Mortgage Payment Step by Step";
// Shorter for search results; TITLE stays the on-page headline.
const SEO_TITLE = "How to Calculate a Mortgage Payment";
const DESCRIPTION =
  "The mortgage payment formula worked through by hand, plus taxes, insurance and PMI, with real examples for a $400,000 home at 20%, 10% and 3.5% down.";
const PUBLISHED = "2026-05-01";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${SEO_TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// All figures below come from the standard amortization formula and were
// checked in code. Rates, tax rates and insurance premiums are illustrative.
const faqs = [
  {
    q: "What is the formula for a monthly mortgage payment?",
    a: "M = P × [i(1 + i)^n] ÷ [(1 + i)^n − 1], where P is the loan amount, i is the annual rate divided by 12, and n is the number of monthly payments. For a $320,000 loan at 6.5% for 30 years, i = 0.0054167 and n = 360, which gives $2,022.62 a month for principal and interest.",
  },
  {
    q: "What does PITI mean?",
    a: "Principal, interest, taxes and insurance: the four pieces of a typical monthly mortgage payment. Principal and interest repay the loan. Property taxes and homeowners insurance are usually collected by your servicer into an escrow account and paid on your behalf. If you put less than 20% down you'll usually pay mortgage insurance too.",
  },
  {
    q: "How much is PMI per month?",
    a: "Freddie Mac estimates private mortgage insurance at about $30 to $70 a month for every $100,000 borrowed, depending mostly on your credit score and down payment. On a $360,000 loan that's roughly $108 to $252 a month.",
  },
  {
    q: "Why did my mortgage payment go up when my rate is fixed?",
    a: "A fixed rate locks in principal and interest only. Property taxes and insurance premiums change from year to year, and when they rise, your escrow payment and total monthly payment rise with them. The CFPB notes this is normal for escrowed loans.",
  },
  {
    q: "How much does a 0.5% higher rate cost?",
    a: "On a $320,000 30-year loan, going from 6.5% to 7% raises the payment from $2,022.62 to $2,128.97, about $106 more a month, and adds roughly $38,000 of interest over the full term.",
  },
  {
    q: "When does PMI go away?",
    a: "Under the Homeowners Protection Act, you can ask your servicer to cancel PMI once your balance is scheduled to reach 80% of your home's original value, and it must end automatically when the balance is scheduled to reach 78%, as long as you're current on payments. FHA mortgage insurance follows different rules.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "CFPB: When can I remove private mortgage insurance (PMI) from my loan?", href: "https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" },
  { label: "CFPB: What is an escrow or impound account?", href: "https://www.consumerfinance.gov/ask-cfpb/what-is-an-escrow-or-impound-account-en-140/" },
  { label: "Freddie Mac: Breaking down PMI ($30–$70 per $100,000 borrowed)", href: "https://myhome.freddiemac.com/buying/breaking-down-pmi" },
  { label: "HUD: FHA annual mortgage insurance premium reduced to 0.55% for most borrowers (2023)", href: "https://hud.gov/press/press_releases_media_advisories/hud_no_23_041" },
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
            <span style={heroMeta}>May 1, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            The formula worked through by hand, then the parts lenders add on top (taxes, insurance and mortgage
            insurance), with real numbers for a $400,000 home.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              A mortgage payment has two layers. The first is principal and interest, the part that repays the loan, and
              it comes from one formula. The second is everything your lender collects alongside it: property taxes,
              homeowners insurance and, if you put less than 20% down, mortgage insurance.
            </p>
            <p style={p}>
              Most online quotes show only the first layer, which is why a &quot;$2,000 payment&quot; often turns into
              $2,500 or more on closing day. <span style={strong}>This guide walks through both layers step by step,</span>{" "}
              so you can check any lender&apos;s number yourself.
            </p>
          </div>

          {/* Step 1 */}
          <div style={section}>
            <h2 style={h2}>Step 1: Principal and interest, using the formula</h2>
            <p style={p}>Every fixed-rate mortgage payment comes from the same amortization formula:</p>
            <div style={{ ...workBox, fontSize: 16, textAlign: "center" }}>
              <span style={strong}>M = P × [ i(1 + i)<sup>n</sup> ] ÷ [ (1 + i)<sup>n</sup> − 1 ]</span>
            </div>
            <p style={p}>
              <span style={strong}>P</span>{" "}is the amount you borrow, <span style={strong}>i</span>{" "}is the monthly
              interest rate (the annual rate divided by 12), and <span style={strong}>n</span>{" "}is the number of monthly
              payments (360 for a 30-year loan). Here it is with a $320,000 loan at 6.5% for 30 years:
            </p>
            <div style={workBox}>
              i = 6.5% ÷ 12 = 0.0054167
              <br />n = 30 × 12 = 360
              <br />(1 + i)<sup>360</sup>{" "}= 6.9918
              <br />
              <br />Top: 0.0054167 × 6.9918 = 0.037872
              <br />Bottom: 6.9918 − 1 = 5.9918
              <br />0.037872 ÷ 5.9918 = 0.0063207
              <br />
              <span style={strong}>M = $320,000 × 0.0063207 = $2,022.62 a month</span>
            </div>
            <p style={p}>
              That figure stays the same for all 360 payments on a fixed-rate loan. Over 30 years you&apos;d pay $728,142
              in total, which is <span style={strong}>$408,142 of interest</span>{" "}on top of the $320,000 you borrowed.
            </p>
            <CalcCTA
              href="/mortgage"
              label="Skip the arithmetic"
              blurb="Enter the home price, down payment, rate and term to get principal and interest plus taxes, insurance, PMI and a full amortization schedule."
              cta="Open the mortgage calculator"
            />
          </div>

          {/* Amortization */}
          <div style={section}>
            <h2 style={h2}>Where each payment actually goes</h2>
            <p style={p}>
              The payment is fixed, but the split between interest and principal shifts every month. Interest is charged
              on whatever you still owe, so early payments are mostly interest. In month one, the interest is $320,000 ×
              0.0054167 = $1,733.33, leaving only $289.28 to reduce the balance.
            </p>
            <Table
              head={["Payment", "Interest", "Principal", "Balance after"]}
              rows={[
                ["Month 1", "$1,733.33", "$289.28", "$319,711"],
                ["Year 5 (month 60)", "$1,624.75", "$397.87", "$299,555"],
                ["Year 10 (month 120)", "$1,472.43", "$550.18", "$271,284"],
                ["Year 15 (month 180)", "$1,261.81", "$760.80", "$232,189"],
                ["Year 20 (month 240)", "$970.56", "$1,052.05", "$178,129"],
                ["Year 25 (month 300)", "$567.82", "$1,454.80", "$103,373"],
                ["Month 360", "$10.90", "$2,011.72", "$0"],
              ]}
            />
            <p style={p}>
              In the first year you pay <span style={strong}>$20,695 of interest and only $3,577 of principal</span>.
              Principal doesn&apos;t overtake interest until payment 233, more than 19 years in. That&apos;s why extra
              payments early in the loan save so much, and why selling after a few years leaves less equity than people
              expect.
            </p>
          </div>

          {/* Step 2 */}
          <div style={section}>
            <h2 style={h2}>Step 2: Add property taxes and homeowners insurance</h2>
            <p style={p}>
              Most lenders collect these through an <span style={strong}>escrow account</span>: you pay one-twelfth of the
              yearly bills each month, and your servicer pays the bills when they come due. To estimate them:
            </p>
            <div style={workBox}>
              Property tax: home value × local tax rate ÷ 12
              <br />e.g. $400,000 × 1.1% ÷ 12 = <span style={strong}>$366.67 a month</span>
              <br />
              <br />Homeowners insurance: annual premium ÷ 12
              <br />e.g. $1,800 ÷ 12 = <span style={strong}>$150 a month</span>
            </div>
            <p style={p}>
              Both numbers vary a lot by location. Effective property tax rates range from well under 1% to over 2% of a
              home&apos;s value depending on the state and county, and insurance can cost far more in areas prone to storms
              or wildfire. Use the actual tax bill from the listing and a real insurance quote before you commit.
            </p>
            <p style={p}>
              One thing catches many new owners off guard: <span style={strong}>a fixed-rate payment isn&apos;t fully
              fixed.</span>{" "}As the CFPB explains, property taxes and insurance premiums can change from year to year, and
              your escrow payment and total monthly payment change with them.
            </p>
          </div>

          {/* Step 3 */}
          <div style={section}>
            <h2 style={h2}>Step 3: Add mortgage insurance if you put less than 20% down</h2>
            <p style={p}>
              <span style={strong}>Conventional loans: PMI.</span>{" "}Freddie Mac puts private mortgage insurance at roughly
              $30 to $70 a month for every $100,000 borrowed. Your credit score and down payment set where you land in
              that range. On a $360,000 loan, that&apos;s about $108 to $252 a month.
            </p>
            <p style={p}>
              PMI isn&apos;t permanent. Under the Homeowners Protection Act, you can ask to cancel it once your balance is
              scheduled to reach 80% of the home&apos;s original value, and your servicer must drop it automatically at
              78% if you&apos;re current. For a $400,000 home bought with 10% down at 6.5%, that&apos;s about 7 years 11
              months to the 80% point on the normal schedule, and about 9 years 1 month to automatic removal. Extra
              payments get you there sooner.
            </p>
            <p style={p}>
              <span style={strong}>FHA loans: MIP.</span>{" "}FHA loans charge an upfront premium of 1.75% of the loan,
              usually added to the balance, plus an annual premium that HUD cut to 0.55% for most borrowers in 2023. The
              annual premium is paid monthly. With less than 10% down, FHA mortgage insurance generally lasts for the
              life of the loan.
            </p>
          </div>

          {/* Full example */}
          <div style={section}>
            <h2 style={h2}>Putting it together: a $400,000 home three ways</h2>
            <p style={p}>
              Same house, same 6.5% rate, same $366.67 of property tax and $150 of insurance. Only the down payment and
              loan type change:
            </p>
            <Table
              head={["", "20% down", "10% down", "FHA, 3.5% down"]}
              rows={[
                ["Down payment", "$80,000", "$40,000", "$14,000"],
                ["Loan amount", "$320,000", "$360,000", "$392,755*"],
                ["Principal + interest", "$2,022.62", "$2,275.44", "$2,482.48"],
                ["Mortgage insurance", "$0", "$108–$252", "$176.92"],
                ["Taxes + insurance", "$516.67", "$516.67", "$516.67"],
                ["Total monthly payment", "$2,539", "$2,900–$3,044", "$3,176"],
              ]}
            />
            <p style={{ ...p, fontSize: 13, color: t.color.faint }}>
              *$386,000 base loan plus the 1.75% upfront premium ($6,755) financed. FHA monthly premium shown at 0.55% of
              the base loan for the first year.
            </p>
            <p style={p}>
              The gap between the first and last column is <span style={strong}>about $637 a month</span>, and only part
              of it is the larger loan. Mortgage insurance and the financed upfront premium make up the rest. That&apos;s
              why the down payment matters as much as the rate when you compare offers. A lower down payment can still be
              the right call if it gets you into a home years sooner, but go in knowing the real monthly number.
            </p>
            <CalcCTA
              href="/down-payment"
              label="Compare down payment options"
              blurb="See how 3%, 5%, 10% and 20% down change your loan, mortgage insurance and total monthly payment for any home price."
              cta="Open the down payment calculator"
            />
          </div>

          {/* Rate & term */}
          <div style={section}>
            <h2 style={h2}>How the rate and term change the payment</h2>
            <Table
              head={["$320,000, 30 years", "Monthly P&I", "Total interest"]}
              rows={[
                ["6.0%", "$1,918.56", "$370,682"],
                ["6.5%", "$2,022.62", "$408,142"],
                ["7.0%", "$2,128.97", "$446,428"],
              ]}
            />
            <p style={p}>
              Each half point moves the payment by about $105 a month and the lifetime interest by roughly $38,000. Shopping
              several lenders and comparing their Loan Estimates side by side is one of the highest-return hours you can
              spend.
            </p>
            <p style={p}>
              The term matters even more. A 15-year loan for the same $320,000 at 6% costs $2,700.34 a month, about $678
              more than the 30-year at 6.5%, but total interest drops to $166,062, less than half. Our{" "}
              <a href="/blog/15-year-vs-30-year-mortgage" style={inlineLink}>15-year vs. 30-year guide</a>{" "}covers when
              that trade is worth it.
            </p>
          </div>

          {/* Extra payments */}
          <div style={section}>
            <h2 style={h2}>What extra payments do to the math</h2>
            <p style={p}>
              Any amount you pay above the required payment goes straight to principal, and every dollar of principal you
              remove stops collecting interest for the rest of the loan. On the $320,000 loan at 6.5%:
            </p>
            <Table
              head={["Extra each month", "Paid off in", "Interest saved"]}
              rows={[
                ["$100", "26 years 2 months", "$61,698"],
                ["$300", "21 years 2 months", "$138,446"],
              ]}
            />
            <p style={p}>
              Tell your servicer to apply the extra to principal, and check your loan has no prepayment penalty. For more
              strategies, see{" "}
              <a href="/blog/pay-off-mortgage-early" style={inlineLink}>how to pay off your mortgage early</a>.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Budgeting on principal and interest alone.</span>{" "}Taxes, insurance and mortgage
              insurance can add 25% or more to the payment, as the table above shows.
            </p>
            <p style={p}>
              <span style={strong}>Using the annual rate in the formula.</span>{" "}The formula needs the monthly rate (annual
              ÷ 12) and the number of months. Plugging in 6.5 and 30 gives nonsense.
            </p>
            <p style={p}>
              <span style={strong}>Assuming the payment never changes.</span>{" "}Escrow is reviewed every year. Budget for tax
              and insurance increases, especially in fast-rising markets.
            </p>
            <p style={p}>
              <span style={strong}>Forgetting HOA dues.</span>{" "}They&apos;re usually paid separately, not through escrow,
              but lenders count them when deciding what you can afford, and so should you.
            </p>
            <p style={p}>
              <span style={strong}>Forgetting to drop PMI.</span>{" "}Automatic removal at 78% is the law, but you can request
              it at 80%, earlier if extra payments or a higher appraisal get you there. Put the date in your calendar.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Run your own numbers in the <a href="/mortgage" style={inlineLink}>mortgage calculator</a>, then see the
              full month-by-month breakdown in the{" "}
              <a href="/amortization" style={inlineLink}>amortization calculator</a>. Before you shop for homes, check
              what price fits your income with the{" "}
              <a href="/home-affordability" style={inlineLink}>home affordability calculator</a>{" "}and the{" "}
              <a href="/blog/28-36-rule-mortgage" style={inlineLink}>28/36 rule</a>. If you&apos;re considering a
              low-down-payment loan, compare costs in the <a href="/fha-loan" style={inlineLink}>FHA loan calculator</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            The rates, tax rates and insurance premiums in this article are illustrative. Your actual payment depends on
            your loan offer, location and credit. This is general information, not financial advice. Rely on the Loan
            Estimate your lender gives you for exact figures.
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
            { href: "/mortgage", label: "Mortgage Calculator" },
            { href: "/amortization", label: "Amortization Calculator" },
            { href: "/down-payment", label: "Down Payment Calculator" },
            { href: "/home-affordability", label: "Home Affordability Calculator" },
            { href: "/fha-loan", label: "FHA Loan Calculator" },
            { href: "/mortgage-payoff", label: "Mortgage Payoff Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/28-36-rule-mortgage", label: "The 28/36 rule: how much house can you afford?" },
            { href: "/blog/15-year-vs-30-year-mortgage", label: "15-year vs 30-year mortgage: which should you choose?" },
            { href: "/blog/pay-off-mortgage-early", label: "How to pay off your mortgage early" },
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
            href="/mortgage"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            Mortgage Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
