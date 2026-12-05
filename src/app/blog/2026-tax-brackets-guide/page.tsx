import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/2026-tax-brackets-guide";
const TITLE = "2026 Federal Tax Brackets: Complete Guide";
const DESCRIPTION =
  "The 2026 federal tax brackets, standard deduction and capital gains rates from the IRS, with worked examples showing what you'd actually owe.";
const PUBLISHED = "2026-04-01";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Every figure on this page is the official 2026 amount. Sources are listed at
// the bottom of the article; the bracket tables match src/lib/calculator/tax-data.ts,
// which the /tax calculator uses, so the article and the calculator agree.
type Row = [string, string];
const BRACKETS: { status: string; rows: Row[] }[] = [
  {
    status: "Single",
    rows: [
      ["10%", "$0 – $12,400"],
      ["12%", "$12,401 – $50,400"],
      ["22%", "$50,401 – $105,700"],
      ["24%", "$105,701 – $201,775"],
      ["32%", "$201,776 – $256,225"],
      ["35%", "$256,226 – $640,600"],
      ["37%", "Over $640,600"],
    ],
  },
  {
    status: "Married filing jointly",
    rows: [
      ["10%", "$0 – $24,800"],
      ["12%", "$24,801 – $100,800"],
      ["22%", "$100,801 – $211,400"],
      ["24%", "$211,401 – $403,550"],
      ["32%", "$403,551 – $512,450"],
      ["35%", "$512,451 – $768,700"],
      ["37%", "Over $768,700"],
    ],
  },
  {
    status: "Head of household",
    rows: [
      ["10%", "$0 – $17,700"],
      ["12%", "$17,701 – $67,450"],
      ["22%", "$67,451 – $105,700"],
      ["24%", "$105,701 – $201,750"],
      ["32%", "$201,751 – $256,200"],
      ["35%", "$256,201 – $640,600"],
      ["37%", "Over $640,600"],
    ],
  },
];

const faqs = [
  {
    q: "What are the 2026 federal tax brackets?",
    a: "There are seven rates: 10%, 12%, 22%, 24%, 32%, 35% and 37%. For single filers, 10% applies to the first $12,400 of taxable income, 12% up to $50,400, 22% up to $105,700, 24% up to $201,775, 32% up to $256,225, 35% up to $640,600 and 37% above that. Married couples filing jointly get thresholds roughly twice as wide, with 37% starting above $768,700.",
  },
  {
    q: "What is the 2026 standard deduction?",
    a: "$16,100 for single filers and married people filing separately, $32,200 for married couples filing jointly, and $24,150 for heads of household. These are the amounts set by the IRS in Rev. Proc. 2025-32 after the One Big Beautiful Bill Act raised them.",
  },
  {
    q: "Will a raise push me into a higher bracket and lower my take-home pay?",
    a: "No. Only the dollars above a bracket's threshold are taxed at the higher rate. A single filer whose taxable income rises from $50,000 to $51,000 pays $180 more federal income tax on that $1,000 raise, not 22% of everything they earn. More income always means more take-home pay under the federal brackets.",
  },
  {
    q: "When do I use the 2026 brackets?",
    a: "On the federal return for tax year 2026, which most people file between January and April 2027. They also apply right now to planning: your paycheck withholding, 401(k) contributions and any capital gains you take during 2026.",
  },
  {
    q: "What is the SALT deduction cap for 2026?",
    a: "$40,400 for most filers ($20,200 if married filing separately), up from the old $10,000 limit. The cap shrinks for households with modified adjusted gross income above $505,000, but not below $10,000. It only helps if you itemize, so compare your total itemized deductions with the standard deduction first.",
  },
  {
    q: "Is the child tax credit still $2,200 in 2026?",
    a: "Yes. It's up to $2,200 per qualifying child under 17, with up to $1,700 of that refundable for families who owe less tax than the credit. It begins to phase out above $200,000 of modified AGI, or $400,000 for married couples filing jointly.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "IRS, IR-2025-103: Tax inflation adjustments for tax year 2026", href: "https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill" },
  { label: "IRS, Rev. Proc. 2025-32 (brackets, standard deduction, capital gains thresholds, child tax credit)", href: "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf" },
  { label: "IRS, IR-2025-111: 401(k) limit increases to $24,500 for 2026", href: "https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" },
  { label: "IRS, Rev. Proc. 2025-19 (2026 HSA limits)", href: "https://www.irs.gov/pub/irs-drop/rp-25-19.pdf" },
  { label: "IRS, One Big Beautiful Bill provisions for individuals and workers", href: "https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers" },
  { label: "IRS, FS-2025-03: Deductions for working Americans and seniors", href: "https://www.irs.gov/newsroom/one-big-beautiful-bill-act-tax-deductions-for-working-americans-and-seniors" },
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
const table: React.CSSProperties = { width: "100%", borderCollapse: "collapse", fontSize: 14, margin: "0 0 8px" };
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
        section="Taxes"
      />
      <FaqJsonLd faqs={faqs} />

      {/* Hero */}
      <div style={{ background: t.gradient.hero, color: t.color.onBrand, padding: "40px 16px 48px" }}>
        <div style={{ maxWidth: read, margin: "0 auto" }}>
          <a href="/blog" style={{ color: t.color.onBrandFaint, fontSize: 13, textDecoration: "none" }}>← Back to Blog</a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px", flexWrap: "wrap" }}>
            <span style={heroChip}>Taxes</span>
            <span style={heroMeta}>10 min read</span>
            <span style={heroMeta}>Apr 1, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            Every 2026 bracket, the new standard deduction, and what changed under the One Big Beautiful Bill Act, with
            worked examples that show what real households actually owe.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              The 2026 tax brackets are the ones you&apos;ll use on the federal return most people file between January
              and April 2027. They also matter right now: they decide how much your paycheck withholding should be, how
              much a 401(k) contribution saves you, and whether selling an investment this year costs you anything.
            </p>
            <p style={p}>
              The short version: <span style={strong}>the seven rates are unchanged (10% to 37%), the income thresholds
              rose about 2–4% for inflation, and the standard deduction went up to $16,100 for single filers and $32,200
              for married couples.</span>{" "}The One Big Beautiful Bill Act, signed in July 2025, made these rates permanent
              and added several new deductions. Below are the full tables, then the part most guides skip: what the
              brackets mean for an actual paycheck.
            </p>
          </div>

          {/* Tables */}
          <div style={section}>
            <h2 style={h2}>The 2026 federal income tax brackets</h2>
            <p style={p}>
              These rates apply to <span style={strong}>taxable income</span>, which is what&apos;s left after you
              subtract pre-tax contributions (like a traditional 401(k)) and your standard or itemized deduction. They
              don&apos;t apply to your gross salary.
            </p>
            {BRACKETS.map((b) => (
              <div key={b.status}>
                <h3 style={h3}>{b.status}</h3>
                <Table head={["Rate", "Taxable income"]} rows={b.rows} />
              </div>
            ))}
            <p style={{ ...p, fontSize: 13, color: t.color.faint }}>
              Married filing separately uses the single thresholds up to the 35% bracket, which ends at $384,350; 37%
              applies above that. Source: IRS Rev. Proc. 2025-32.
            </p>
          </div>

          {/* Standard deduction */}
          <div style={section}>
            <h2 style={h2}>The 2026 standard deduction</h2>
            <Table
              head={["Filing status", "Standard deduction"]}
              rows={[
                ["Single or married filing separately", "$16,100"],
                ["Married filing jointly", "$32,200"],
                ["Head of household", "$24,150"],
              ]}
            />
            <p style={p}>
              The standard deduction is the slice of income that&apos;s never taxed. A single filer earning $16,100 or
              less owes no federal income tax at all. If you&apos;re 65 or older, the One Big Beautiful Bill Act adds a
              separate <span style={strong}>$6,000 senior deduction</span>{" "}per eligible person for 2025 through 2028. It
              phases out above $75,000 of modified AGI ($150,000 for joint filers) and you can take it whether or not you
              itemize.
            </p>
          </div>

          {/* How brackets work */}
          <div style={section}>
            <h2 style={h2}>How the brackets actually work, with a real paycheck</h2>
            <p style={p}>
              The most common mistake is thinking your bracket rate applies to all your income. It doesn&apos;t. Each rate
              only applies to the dollars inside its band. Here&apos;s a single filer earning a $75,000 salary with no
              other income and the standard deduction:
            </p>
            <div style={workBox}>
              Salary: $75,000
              <br />− Standard deduction: $16,100
              <br />= <span style={strong}>Taxable income: $58,900</span>
              <br />
              <br />First $12,400 at 10% = $1,240
              <br />Next $38,000 (to $50,400) at 12% = $4,560
              <br />Last $8,500 (to $58,900) at 22% = $1,870
              <br />
              <span style={strong}>Federal income tax: $7,670</span>
            </div>
            <p style={p}>
              This person is &quot;in the 22% bracket,&quot; but only $8,500 of their income is taxed at 22%. Their{" "}
              <span style={strong}>effective rate</span>{" "}is $7,670 ÷ $75,000 = <span style={strong}>10.2%</span>{" "}of their
              salary. That&apos;s the number that describes their actual tax burden. The 22% figure, their{" "}
              <span style={strong}>marginal rate</span>, matters for a different question: what happens to the next dollar
              they earn or save.
            </p>
            <CalcCTA
              href="/tax"
              label="See your own bracket breakdown"
              blurb="Enter your income, filing status and deductions to see your 2026 tax, every bracket you touch, and your marginal and effective rates side by side."
              cta="Open the income tax calculator"
            />
          </div>

          {/* Raise myth */}
          <div style={section}>
            <h2 style={h2}>Why a raise never lowers your take-home pay</h2>
            <p style={p}>
              Because only the dollars above a threshold are taxed at the higher rate, crossing into a new bracket costs
              you a little on the new dollars and nothing on the old ones. Take a single filer with $50,000 of taxable
              income who gets a $1,000 raise:
            </p>
            <div style={workBox}>
              $400 of the raise fills the rest of the 12% bracket (to $50,400): $400 × 12% = $48
              <br />$600 lands in the 22% bracket: $600 × 22% = $132
              <br />
              <span style={strong}>Extra federal income tax: $180. Extra pay kept: $820.</span>
            </div>
            <p style={p}>
              Payroll taxes for Social Security and Medicare (7.65% for most employees) take another $76.50, so they keep
              about $743 of the $1,000. That&apos;s still more money, not less. Turning down a raise or overtime to
              &quot;stay in a lower bracket&quot; always leaves you poorer under the federal brackets.
            </p>
          </div>

          {/* More examples */}
          <div style={section}>
            <h2 style={h2}>Two more households, worked through</h2>
            <h3 style={h3}>Married couple, $150,000 combined salary, two kids</h3>
            <div style={workBox}>
              $150,000 − $32,200 standard deduction = <span style={strong}>$117,800 taxable</span>
              <br />$24,800 × 10% = $2,480
              <br />$76,000 × 12% = $9,120
              <br />$17,000 × 22% = $3,740
              <br />Tax before credits: $15,340
              <br />− Child tax credit (2 × $2,200): $4,400
              <br />
              <span style={strong}>Federal income tax: $10,940, an effective rate of 7.3%</span>
            </div>
            <h3 style={h3}>Single parent filing as head of household, $55,000 salary, one child</h3>
            <div style={workBox}>
              $55,000 − $24,150 standard deduction = <span style={strong}>$30,850 taxable</span>
              <br />$17,700 × 10% = $1,770
              <br />$13,150 × 12% = $1,578
              <br />Tax before credits: $3,348
              <br />− Child tax credit: $2,200
              <br />
              <span style={strong}>Federal income tax: $1,148, an effective rate of 2.1%</span>
            </div>
            <p style={p}>
              Notice how much filing status and credits matter. The head-of-household filer gets a wider 10% bracket and a
              standard deduction $8,050 larger than a single filer&apos;s. If you&apos;re unmarried and pay more than half
              the cost of keeping up a home for a qualifying child or relative, check whether you qualify. It&apos;s one
              of the most commonly missed savings.
            </p>
          </div>

          {/* What changed */}
          <div style={section}>
            <h2 style={h2}>What changed for 2026</h2>
            <p style={p}>
              <span style={strong}>Rates made permanent.</span>{" "}The 10%–37% rate structure from the 2017 Tax Cuts and Jobs
              Act was due to expire after 2025. The One Big Beautiful Bill Act made it permanent, so there was no jump back
              to the older, higher rates.
            </p>
            <p style={p}>
              <span style={strong}>Child tax credit: $2,200 per child.</span>{" "}Up from $2,000 before 2025, for children
              under 17. Up to $1,700 per child is refundable if you owe less tax than the credit. It phases out above
              $200,000 of modified AGI ($400,000 for joint filers).
            </p>
            <p style={p}>
              <span style={strong}>SALT cap: $40,400.</span>{" "}The deduction for state and local income, sales and property
              taxes jumped from $10,000 to $40,000 in 2025 and $40,400 in 2026 ($20,200 if married filing separately). It
              shrinks for households with modified AGI over $505,000, but never below $10,000, and it&apos;s scheduled to
              return to $10,000 in 2030.
            </p>
            <p style={p}>
              <span style={strong}>New deductions for 2025–2028.</span>{" "}Workers in jobs the IRS lists as customarily
              tipped can deduct up to $25,000 of qualified tips. Workers paid overtime can deduct the premium part of that
              pay (the &quot;half&quot; in time-and-a-half), up to $12,500, or $25,000 on a joint return. Both phase out
              at higher incomes, and both apply whether or not you itemize.
            </p>
          </div>

          {/* Itemize */}
          <div style={section}>
            <h2 style={h2}>Should you itemize in 2026? A quick test</h2>
            <p style={p}>
              Itemizing only helps when your deductible expenses add up to more than your standard deduction. The higher
              SALT cap means more homeowners in high-tax states will cross that line. Take the married couple above,
              assuming they own a home in a state with high income and property taxes:
            </p>
            <div style={workBox}>
              Mortgage interest: $14,000
              <br />State income + property taxes (SALT): $22,000
              <br />Charitable gifts: $3,000
              <br />
              <span style={strong}>Itemized total: $39,000</span>{" "}vs. $32,200 standard deduction
              <br />
              Extra deduction: $6,800 × 22% marginal rate = <span style={strong}>$1,496 less tax</span>
            </div>
            <p style={p}>
              Under the old $10,000 SALT cap, the same couple could only have counted $10,000 of those taxes. Their total
              would have been $27,000, and the standard deduction would have won. If you skipped itemizing in past years,
              run the numbers again for 2026.
            </p>
          </div>

          {/* Capital gains */}
          <div style={section}>
            <h2 style={h2}>2026 capital gains tax rates</h2>
            <p style={p}>
              Profits on investments held more than a year (long-term gains) and qualified dividends get their own,
              lower rates, based on your total taxable income:
            </p>
            <Table
              head={["Rate", "Single", "Married filing jointly", "Head of household"]}
              rows={[
                ["0%", "Up to $49,450", "Up to $98,900", "Up to $66,200"],
                ["15%", "$49,451 – $545,500", "$98,901 – $613,700", "$66,201 – $579,600"],
                ["20%", "Over $545,500", "Over $613,700", "Over $579,600"],
              ]}
            />
            <p style={p}>
              Gains stack on top of your ordinary income. A single filer with $40,000 of taxable salary who sells stock for
              a $15,000 long-term gain has $9,450 of room left in the 0% band (up to $49,450). That part of the gain is tax
              free, and the remaining $5,550 is taxed at 15%: <span style={strong}>$832.50 in total, an effective 5.5% on
              the gain.</span>{" "}Sell the same stock after holding it less than a year and the whole $15,000 is taxed as
              ordinary income at 12% and 22%. Some higher earners also owe a separate 3.8% net investment income tax.
            </p>
            <CalcCTA
              href="/capital-gains-tax"
              label="Check the tax on a sale before you make it"
              blurb="Enter your income, the gain and how long you held the investment to see exactly how much lands at 0%, 15% or 20%."
              cta="Open the capital gains tax calculator"
            />
          </div>

          {/* Lower your tax */}
          <div style={section}>
            <h2 style={h2}>Five ways to lower your 2026 tax bill</h2>
            <p style={p}>
              <span style={strong}>1. Contribute to a traditional 401(k).</span>{" "}The 2026 limit is $24,500, plus $8,000 if
              you&apos;re 50 or older (or $11,250 if you&apos;re 60 to 63). Each pre-tax dollar comes off your taxable
              income at your marginal rate, until it drops you into a lower bracket. For the $75,000 earner above, a
              $10,000 contribution cuts federal tax from $7,670 to $5,620, saving <span style={strong}>$2,050</span>. That&apos;s
              slightly less than 22% × $10,000 because the last $1,500 falls back into the 12% bracket.
            </p>
            <p style={p}>
              <span style={strong}>2. Fund a health savings account.</span>{" "}If you have a qualifying high-deductible health
              plan, you can contribute up to $4,400 (self-only) or $8,750 (family) for 2026, plus $1,000 at 55 or older.
              Contributions are deductible, growth is untaxed, and withdrawals for medical costs are tax free.
            </p>
            <p style={p}>
              <span style={strong}>3. Harvest investment losses.</span>{" "}Selling investments at a loss offsets gains, plus up
              to $3,000 of ordinary income each year. Unused losses carry forward.
            </p>
            <p style={p}>
              <span style={strong}>4. Time your gains around the 0% band.</span>{" "}In a lower-income year (a sabbatical,
              early retirement, a year between jobs) you may be able to realize long-term gains at 0%, as in the example
              above.
            </p>
            <p style={p}>
              <span style={strong}>5. Claim every credit and new deduction.</span>{" "}Credits come off your tax dollar for
              dollar, so the child tax credit is worth far more than a deduction of the same size. Check the new senior,
              tip and overtime deductions too. They&apos;re easy to miss in the first years.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Applying the bracket to gross pay.</span>{" "}Brackets apply to taxable income after
              deductions. Multiplying your salary by your top rate can overstate your tax by thousands.
            </p>
            <p style={p}>
              <span style={strong}>Forgetting payroll and state taxes.</span>{" "}The brackets cover federal income tax only.
              Social Security and Medicare take 7.65% of most wages, and most states add their own income tax on top.
            </p>
            <p style={p}>
              <span style={strong}>Confusing a refund with a low tax bill.</span>{" "}A big refund just means too much was
              withheld during the year. Your actual tax is the same either way. If you got a large refund or a surprise
              bill last time, adjust your W-4.
            </p>
            <p style={p}>
              <span style={strong}>Using last year&apos;s numbers.</span>{" "}Brackets, deductions and contribution limits change
              every year. Make sure any tool or article you rely on uses the 2026 figures above.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Start with your own numbers: run the{" "}
              <a href="/tax" style={inlineLink}>income tax calculator</a> to find your bracket and effective rate. Then
              check whether your withholding matches with the{" "}
              <a href="/paycheck" style={inlineLink}>paycheck calculator</a> and{" "}
              <a href="/tax-refund" style={inlineLink}>tax refund estimator</a>. If you&apos;re deciding between Roth and
              traditional savings, your marginal rate is the key input. Our{" "}
              <a href="/blog/roth-vs-traditional-95k-income" style={inlineLink}>Roth vs. traditional guide</a> walks
              through that decision.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            This article explains how federal tax brackets work. It isn&apos;t tax advice, and your situation may involve
            rules not covered here, such as the alternative minimum tax, phase-outs or state taxes. For decisions that
            matter, check with a qualified tax professional.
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
            { href: "/tax", label: "Income Tax Calculator" },
            { href: "/paycheck", label: "Paycheck Calculator" },
            { href: "/tax-refund", label: "Tax Refund Estimator" },
            { href: "/capital-gains-tax", label: "Capital Gains Tax Calculator" },
            { href: "/401k", label: "401(k) Calculator" },
            { href: "/self-employment-tax", label: "Self-Employment Tax Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/roth-vs-traditional-95k-income", label: "Roth or traditional at $95,000 a year?" },
            { href: "/blog/starting-retirement-savings-at-42", label: "Starting retirement savings at 42 — is it too late?" },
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
            href="/tax"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            Income Tax Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
