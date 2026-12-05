import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/pay-off-mortgage-early";
const TITLE = "How to Pay Off Your Mortgage 10 Years Early";
const DESCRIPTION =
  "Exactly how much extra it takes to pay off a mortgage 10 years early, with worked numbers for monthly extras, biweekly payments, lump sums and recasting.";
const PUBLISHED = "2026-04-10";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Every example uses one loan: $320,000, 30-year fixed at 6.5%, required
// payment $2,022.62, total interest $408,142 if paid as scheduled. All results
// were computed month by month in code.
const faqs = [
  {
    q: "How much extra do I need to pay to finish my mortgage 10 years early?",
    a: "On a $320,000 30-year loan at 6.5%, about $363 extra a month pays it off in roughly 20 years instead of 30 and saves about $155,500 of interest. The exact amount depends on your balance, rate and how far into the loan you are, so run your own numbers in a payoff calculator.",
  },
  {
    q: "Is it better to pay extra monthly or make one extra payment a year?",
    a: "Paying the same total amount sooner always saves slightly more, because each dollar stops collecting interest earlier. In practice the difference is small. One extra payment a year on the example loan saves about $89,600, while splitting the same money into monthly extras saves about $93,100. Pick whichever you'll actually stick with.",
  },
  {
    q: "Do biweekly mortgage payments really save money?",
    a: "Yes, but only because 26 half-payments a year add up to one extra full payment. There's nothing special about the timing. You can get the same effect free by adding one-twelfth of your payment each month. Be wary of third-party biweekly services that charge setup and processing fees. The CFPB has taken action against companies that misled borrowers about those programs.",
  },
  {
    q: "Is there a penalty for paying off a mortgage early?",
    a: "Most mortgages have none. Under the CFPB's rules, a prepayment penalty is only allowed on certain fixed-rate qualified mortgages, only during the first three years, and it's capped at 2% of the amount prepaid in the first two years and 1% in the third. Check your promissory note or Closing Disclosure to be sure.",
  },
  {
    q: "Should I pay off my mortgage early or invest?",
    a: "Paying extra earns a guaranteed return equal to your mortgage rate. Investing can earn more on average but isn't guaranteed. Get your full employer 401(k) match, pay off high-interest debt and build an emergency fund first. After that, the higher your mortgage rate, the stronger the case for prepaying. Our guide to paying off a low-rate mortgage covers the decision in detail.",
  },
  {
    q: "Does paying extra lower my monthly payment?",
    a: "No. On a standard fixed-rate loan, extra payments shorten the loan but the required payment stays the same. If you want a lower payment instead, ask your lender about a recast, which re-amortizes the smaller balance over the remaining term for a fee.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "12 CFR § 1026.43(g): Limits on prepayment penalties (Regulation Z)", href: "https://www.law.cornell.edu/cfr/text/12/1026.43" },
  { label: "CFPB: Suit against Nationwide Biweekly over its mortgage payment program", href: "https://www.consumerfinance.gov/about-us/newsroom/cfpb-files-suit-against-nationwide-biweekly-for-luring-consumers-with-false-promises-of-mortgage-savings/" },
  { label: "CFPB: When can I remove private mortgage insurance (PMI) from my loan?", href: "https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/" },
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
            <span style={heroMeta}>Apr 10, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            Exactly how much extra it takes, and how monthly extras, biweekly payments, lump sums and recasting compare,
            worked through on one real loan.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              Paying a mortgage off a decade early sounds like it needs a windfall. It usually doesn&apos;t. On a typical
              loan it takes a few hundred dollars a month, and the earlier you start, the less you need.
            </p>
            <p style={p}>
              Every example below uses the same loan so you can compare strategies fairly:{" "}
              <span style={strong}>$320,000 borrowed for 30 years at 6.5%</span>. The required payment is $2,022.62 a
              month for principal and interest. Paid as scheduled, it costs $408,142 in interest.
            </p>
            <div style={workBox}>
              <span style={strong}>The short answer:</span>{" "}paying about <span style={strong}>$363 extra a month</span>{" "}
              from the start pays this loan off in about 20 years instead of 30 and saves about{" "}
              <span style={strong}>$155,500 of interest</span>.
            </div>
          </div>

          {/* Why */}
          <div style={section}>
            <h2 style={h2}>Why extra payments work so well</h2>
            <p style={p}>
              Interest is charged each month on whatever you still owe. Early in a 30-year loan the balance is large, so
              most of each payment is interest. In the first year of our example loan you&apos;d pay $20,695 in interest
              and only $3,577 toward the balance.
            </p>
            <p style={p}>
              Every extra dollar goes straight to principal, and that dollar never collects interest again. A lower
              balance also means next month&apos;s interest is smaller, so more of your regular payment goes to principal
              too. The effect compounds in your favor, the reverse of how interest works against you.
            </p>
          </div>

          {/* Strategy 1 */}
          <div style={section}>
            <h2 style={h2}>Strategy 1: Add a fixed amount every month</h2>
            <p style={p}>The simplest approach, and the easiest to automate:</p>
            <Table
              head={["Extra each month", "Paid off in", "Time saved", "Interest saved"]}
              rows={[
                ["$100", "26 yr 2 mo", "3 yr 10 mo", "$61,698"],
                ["$200", "23 yr 5 mo", "6 yr 7 mo", "$105,429"],
                ["$300", "21 yr 2 mo", "8 yr 10 mo", "$138,446"],
                ["$363", "20 yr 1 mo", "9 yr 11 mo", "$155,487"],
                ["$500", "18 yr", "12 yr", "$185,552"],
              ]}
            />
            <p style={p}>
              The first $100 does the most work per dollar, saving about $617 of interest for every $1 of extra monthly
              payment. Each additional $100 still saves a lot, just a little less, because there&apos;s less interest left
              to avoid. Even an amount that feels too small to matter is worth making.
            </p>
            <CalcCTA
              href="/mortgage-payoff"
              label="See the payoff date for your own loan"
              blurb="Enter your balance, rate and years left, then add a monthly extra or a lump sum to see your new payoff date and the interest you'd save."
              cta="Open the mortgage payoff calculator"
            />
          </div>

          {/* Strategy 2 */}
          <div style={section}>
            <h2 style={h2}>Strategy 2: One extra payment a year (or &quot;biweekly&quot;)</h2>
            <p style={p}>
              Paying half your payment every two weeks means 26 half-payments a year, which equals 13 full payments
              instead of 12. That one extra payment is the whole trick. The timing itself doesn&apos;t matter much.
            </p>
            <Table
              head={["Method", "Paid off in", "Interest saved"]}
              rows={[
                ["One extra payment each December", "24 yr 4 mo", "$89,583"],
                ["$168.55 extra each month (1/12 of a payment)", "24 yr 2 mo", "$93,073"],
              ]}
            />
            <p style={p}>
              Both cost the same $2,022.62 extra a year. Spreading it monthly saves a little more because the money
              starts working sooner.
            </p>
            <p style={p}>
              <span style={strong}>Skip paid biweekly services.</span>{" "}You can do this yourself at no cost by adding the
              extra to each monthly payment, or by sending one extra payment when you get a tax refund or bonus. The CFPB
              sued one company that charged borrowers a setup fee of up to $995 plus $84 to $101 a year in processing
              fees to set this up, alleging it misled borrowers about both the savings and the costs.
            </p>
          </div>

          {/* Strategy 3 */}
          <div style={section}>
            <h2 style={h2}>Strategy 3: Put windfalls toward principal, and do it early</h2>
            <p style={p}>
              Tax refunds, bonuses and gifts can make a real dent, and timing matters a lot. Here&apos;s what a single
              $5,000 payment toward principal does depending on when you make it:
            </p>
            <Table
              head={["$5,000 lump sum paid in", "Interest saved", "Time saved"]}
              rows={[
                ["Year 1", "$26,490", "1 yr 3 mo"],
                ["Year 3", "$22,799", "1 yr 1 mo"],
                ["Year 10", "$12,896", "8 mo"],
              ]}
            />
            <p style={p}>
              A $5,000 payment in the first year saves more than five times its size in interest. Starting late matters
              too: $100 a month extra from day one saves $61,698, but the same $100 a month starting in year 11 saves only
              about $22,300.
            </p>
            <h3 style={h3}>A painless version: round up</h3>
            <p style={p}>
              Rounding the $2,022.62 payment up to an even $2,100 adds $77.38 a month. That small change pays the loan
              off 3 years early and saves about <span style={strong}>$49,700</span>.
            </p>
          </div>

          {/* Strategy 4 */}
          <div style={section}>
            <h2 style={h2}>Strategy 4: Recast or refinance</h2>
            <p style={p}>
              <span style={strong}>Recasting</span>{" "}is worth knowing about if you make a big lump-sum payment. Normally
              your required payment stays the same and the loan just ends sooner. With a recast, the lender re-amortizes
              the smaller balance over the remaining term for a modest fee, so your required payment drops instead. You
              keep the flexibility of a lower payment and can still pay extra when you want to. Compare both paths with
              the <a href="/mortgage-recast" style={inlineLink}>mortgage recast calculator</a>.
            </p>
            <p style={p}>
              <span style={strong}>Refinancing to a 15-year loan</span>{" "}forces the faster payoff and usually comes with a
              lower rate. It also costs closing costs and locks you into a higher required payment. If you want the
              flexibility to scale back in a tough month, voluntary extra payments on a 30-year loan give you most of the
              benefit with none of the obligation. See our{" "}
              <a href="/blog/15-year-vs-30-year-mortgage" style={inlineLink}>15-year vs. 30-year comparison</a>.
            </p>
          </div>

          {/* Before you prepay */}
          <div style={section}>
            <h2 style={h2}>Before you send extra money: a quick checklist</h2>
            <p style={p}>
              Paying extra earns a guaranteed return equal to your mortgage rate, 6.5% in this example. That&apos;s good,
              but some moves come first:
            </p>
            <p style={p}>
              <span style={strong}>1. Capture your full employer 401(k) match.</span>{" "}It&apos;s an instant return that
              prepaying can&apos;t beat.
            </p>
            <p style={p}>
              <span style={strong}>2. Pay off higher-interest debt.</span>{" "}A credit card at 22% is a far better target than
              a mortgage at 6.5%.
            </p>
            <p style={p}>
              <span style={strong}>3. Build an emergency fund.</span>{" "}Money paid into your house is hard to get back
              without selling or borrowing against it. Our{" "}
              <a href="/blog/how-big-should-emergency-fund-be" style={inlineLink}>emergency fund guide</a>{" "}covers how
              much to hold.
            </p>
            <p style={p}>
              <span style={strong}>4. Weigh your rate.</span>{" "}With a rate around 3%, investing has historically had the
              edge. With a rate of 6% or more, prepaying looks much stronger. If you have a low-rate loan, read{" "}
              <a href="/blog/pay-off-low-rate-mortgage-early" style={inlineLink}>should you pay off a 3% mortgage
              early?</a>
            </p>
          </div>

          {/* How to do it right */}
          <div style={section}>
            <h2 style={h2}>How to make extra payments the right way</h2>
            <p style={p}>
              <span style={strong}>Label it as principal.</span>{" "}Use your servicer&apos;s &quot;additional principal&quot;
              option, or send written instructions. Otherwise the money may be held as an early payment toward next
              month instead of reducing your balance.
            </p>
            <p style={p}>
              <span style={strong}>Check for a prepayment penalty.</span>{" "}Most mortgages don&apos;t have one. Under the
              CFPB&apos;s Regulation Z rules, a prepayment penalty is only allowed on certain fixed-rate qualified
              mortgages, only in the first three years, and capped at 2% of the amount prepaid in years one and two and
              1% in year three. Your promissory note and Closing Disclosure will say.
            </p>
            <p style={p}>
              <span style={strong}>Watch for the PMI milestone.</span>{" "}If you pay private mortgage insurance, extra
              payments get you to 80% of the home&apos;s original value sooner, and that&apos;s when you can ask your
              servicer to cancel it. That&apos;s an extra monthly saving on top of the interest.
            </p>
            <p style={p}>
              <span style={strong}>Check your statement.</span>{" "}Confirm each extra payment reduced the principal balance.
              Mistakes do happen.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Draining savings to prepay.</span>{" "}A paid-down mortgage doesn&apos;t help if a job loss
              forces you onto credit cards. Keep cash on hand first.
            </p>
            <p style={p}>
              <span style={strong}>Expecting a lower monthly payment.</span>{" "}Extra payments shorten the loan. The required
              payment stays the same unless you recast.
            </p>
            <p style={p}>
              <span style={strong}>Waiting for a big amount.</span>{" "}As the tables show, small amounts early beat large
              amounts later.
            </p>
            <p style={p}>
              <span style={strong}>Paying for what you can do free.</span>{" "}Biweekly programs, &quot;mortgage
              accelerators&quot; and similar services charge for something your servicer lets you do at no cost.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Pull up your latest statement for your balance and rate, then run them through the{" "}
              <a href="/mortgage-payoff" style={inlineLink}>mortgage payoff calculator</a>{" "}to find the extra amount that
              hits your target date. To see how each payment splits between interest and principal, use the{" "}
              <a href="/amortization" style={inlineLink}>amortization calculator</a>. If you&apos;re weighing a
              refinance at the same time, check the numbers in the{" "}
              <a href="/refinance" style={inlineLink}>refinance calculator</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            Examples use a single illustrative loan and assume extra payments are applied to principal immediately. Your
            results depend on your balance, rate, remaining term and servicer. This is general information, not financial
            advice.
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
            { href: "/mortgage-payoff", label: "Mortgage Payoff Calculator" },
            { href: "/mortgage-recast", label: "Mortgage Recast Calculator" },
            { href: "/15-vs-30-year-mortgage", label: "15 vs 30 Year Mortgage" },
            { href: "/amortization", label: "Amortization Calculator" },
            { href: "/refinance", label: "Refinance Calculator" },
            { href: "/mortgage", label: "Mortgage Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/pay-off-low-rate-mortgage-early", label: "Should you pay off a 3% mortgage early?" },
            { href: "/blog/15-year-vs-30-year-mortgage", label: "15-year vs 30-year mortgage: which should you choose?" },
            { href: "/blog/should-i-refinance-to-save-200-a-month", label: "Should you refinance to save $200 a month?" },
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
            href="/mortgage-payoff"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            Mortgage Payoff Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
