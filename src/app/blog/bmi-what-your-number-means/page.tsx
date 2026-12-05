import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/bmi-what-your-number-means";
const TITLE = "BMI Calculator: What Your Number Really Means";
const DESCRIPTION =
  "How BMI is calculated, what the CDC categories mean, where BMI misleads, and the waist measurements doctors now use alongside it, with worked examples.";
const PUBLISHED = "2026-04-15";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const faqs = [
  {
    q: "How is BMI calculated?",
    a: "BMI is weight in kilograms divided by height in meters squared. In pounds and inches, multiply weight by 703 and divide by height in inches squared. Someone who is 5'10\" (70 inches) and 190 lb has a BMI of 703 × 190 ÷ 4,900 = 27.3.",
  },
  {
    q: "What is a healthy BMI?",
    a: "For adults 20 and older, the CDC classifies 18.5 to less than 25 as the healthy weight range, 25 to less than 30 as overweight, and 30 or higher as obesity, which is further divided into three classes. For someone 5'10\", the healthy range works out to about 129 to 173 lb.",
  },
  {
    q: "Is BMI accurate?",
    a: "It's a useful, free screening measure, but it doesn't measure body fat directly. The NIH notes it can overestimate body fat in athletes and muscular people and underestimate it in older adults who have lost muscle. That's why doctors increasingly pair it with waist measurements.",
  },
  {
    q: "What is a healthy waist-to-height ratio?",
    a: "Under 0.5: keep your waist measurement to less than half your height. The UK's National Institute for Health and Care Excellence (NICE) classifies 0.4 to 0.49 as healthy, 0.5 to 0.59 as increased risk and 0.6 or more as high risk. For someone 5'10\" (70 inches), that means a waist under 35 inches.",
  },
  {
    q: "Are BMI cutoffs different for Asian people?",
    a: "A WHO expert consultation found that many Asian populations face higher risk of type 2 diabetes and heart disease at BMIs below 25, and suggested additional public health action points at 23 and 27.5. The standard international categories were kept, but many clinicians use lower thresholds for people of Asian descent.",
  },
  {
    q: "Does BMI work for children?",
    a: "Not with the adult categories. For children and teens aged 2 to 19, the CDC compares BMI with others of the same age and sex using growth-chart percentiles. Use a child and teen BMI calculator and talk with a pediatrician about the result.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "CDC: Adult BMI categories", href: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" },
  { label: "CDC: BMI frequently asked questions (formulas)", href: "https://www.cdc.gov/bmi/faq/index.html" },
  { label: "NHLBI: Assessing your weight and health risk (BMI limits, waist circumference)", href: "https://www.nhlbi.nih.gov/health/educational/lose_wt/risk" },
  { label: "NICE guideline NG246: Identifying and assessing overweight, obesity and central adiposity", href: "https://www.nice.org.uk/guidance/NG246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity" },
  { label: "WHO Expert Consultation: Appropriate body-mass index for Asian populations (Lancet, 2004)", href: "https://pubmed.ncbi.nlm.nih.gov/14726171/" },
  { label: "Rubino et al.: Definition and diagnostic criteria of clinical obesity (Lancet Diabetes & Endocrinology, 2025)", href: "https://pubmed.ncbi.nlm.nih.gov/39824205/" },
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
        section="Health"
      />
      <FaqJsonLd faqs={faqs} />

      {/* Hero */}
      <div style={{ background: t.gradient.hero, color: t.color.onBrand, padding: "40px 16px 48px" }}>
        <div style={{ maxWidth: read, margin: "0 auto" }}>
          <a href="/blog" style={{ color: t.color.onBrandFaint, fontSize: 13, textDecoration: "none" }}>← Back to Blog</a>
          <div style={{ display: "flex", alignItems: "center", gap: 10, margin: "16px 0 12px", flexWrap: "wrap" }}>
            <span style={heroChip}>Health</span>
            <span style={heroMeta}>9 min read</span>
            <span style={heroMeta}>Apr 15, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            How BMI is calculated, what the categories mean, where the number misleads, and the simple waist check that
            fills in what BMI can&apos;t see.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              Body mass index is probably the most widely used health number there is, and one of the most
              misunderstood. It&apos;s quick, free and genuinely useful for spotting risk across large groups of people.
              It also can&apos;t tell muscle from fat or see where your fat is stored.
            </p>
            <p style={p}>
              The CDC describes BMI as <span style={strong}>a screening measure, not a diagnosis</span>. This guide shows
              how to calculate it, what your number does and doesn&apos;t say, and the measurement doctors increasingly
              use alongside it.
            </p>
          </div>

          {/* Formula */}
          <div style={section}>
            <h2 style={h2}>How BMI is calculated</h2>
            <div style={workBox}>
              <span style={strong}>Metric:</span>{" "}weight (kg) ÷ height (m)²
              <br />
              <span style={strong}>US units:</span>{" "}703 × weight (lb) ÷ height (in)²
            </div>
            <p style={p}>Take someone who is 5&apos;10&quot; (70 inches) and weighs 190 lb:</p>
            <div style={workBox}>
              70 × 70 = 4,900
              <br />703 × 190 = 133,570
              <br />133,570 ÷ 4,900 = <span style={strong}>BMI 27.3</span>
              <br />
              <br />Metric check: 86.2 kg ÷ (1.778 m)² = 27.3
            </div>
            <p style={p}>
              The formula dates back to the 1830s, when the Belgian statistician Adolphe Quetelet developed it to
              describe populations, not to judge any one person&apos;s health. That origin explains both its strengths
              and its blind spots.
            </p>
            <CalcCTA
              href="/bmi"
              label="Check your BMI"
              blurb="Enter your height and weight to see your BMI, your category and the healthy weight range for your height."
              cta="Open the BMI calculator"
            />
          </div>

          {/* Categories */}
          <div style={section}>
            <h2 style={h2}>What the categories mean</h2>
            <p style={p}>For adults 20 and older, the CDC uses these categories regardless of age or sex:</p>
            <Table
              head={["BMI", "Category", "At 5'10\""]}
              rows={[
                ["Below 18.5", "Underweight", "Under 129 lb"],
                ["18.5 to under 25", "Healthy weight", "129–173 lb"],
                ["25 to under 30", "Overweight", "174–208 lb"],
                ["30 to under 35", "Class 1 obesity", "209–243 lb"],
                ["35 to under 40", "Class 2 obesity", "244–278 lb"],
                ["40 or higher", "Class 3 (severe) obesity", "279 lb or more"],
              ]}
            />
            <p style={p}>
              So the person in our example, at 27.3, falls in the overweight range. What that means for their health
              depends on things BMI doesn&apos;t measure, which is where the next sections come in.
            </p>
            <p style={p}>
              <span style={strong}>Children and teens are different.</span>{" "}For ages 2 to 19, the CDC compares BMI
              against others of the same age and sex using growth-chart percentiles, so the adult cutoffs above
              don&apos;t apply.
            </p>
          </div>

          {/* What BMI gets right */}
          <div style={section}>
            <h2 style={h2}>What BMI gets right</h2>
            <p style={p}>
              Across large populations, higher BMI tracks with higher risk of type 2 diabetes, high blood pressure, heart
              disease and other conditions, and the NIH links risk to rising BMI categories. BMI needs nothing but a
              scale and a tape measure, so it&apos;s an easy first check. For many people who aren&apos;t especially
              muscular, it gives a reasonable signal that it&apos;s worth looking more closely.
            </p>
          </div>

          {/* Where it falls short */}
          <div style={section}>
            <h2 style={h2}>Where BMI falls short</h2>
            <p style={p}>
              <span style={strong}>It can&apos;t tell muscle from fat.</span>{" "}The NHLBI notes that BMI may overestimate
              body fat in athletes and others with a muscular build, and underestimate it in older people and others who
              have lost muscle. A 5&apos;10&quot; weightlifter at 200 lb has a BMI of 28.7, &quot;overweight,&quot; even if
              they&apos;re lean.
            </p>
            <p style={p}>
              <span style={strong}>It ignores where fat sits.</span>{" "}Fat around the abdomen carries more risk of heart
              disease and type 2 diabetes than fat on the hips and thighs. Two people with the same BMI can have very
              different risk.
            </p>
            <p style={p}>
              <span style={strong}>One set of cutoffs doesn&apos;t fit everyone.</span>{" "}A WHO expert consultation found
              that in many Asian populations, a substantial share of people face high risk of type 2 diabetes and heart
              disease at BMIs below 25. It identified additional public health action points at 23 and 27.5. NICE in the
              UK similarly advises clinicians that people from some ethnic minority backgrounds face higher risk at lower
              BMIs.
            </p>
            <p style={p}>
              In 2025, a global commission published in <em>The Lancet Diabetes &amp; Endocrinology</em>{" "}and endorsed by
              dozens of medical organizations concluded that BMI alone can both underestimate and overestimate body fat.
              It recommended confirming excess fat with at least one other measure, such as waist circumference or
              waist-to-height ratio, before diagnosing obesity.
            </p>
          </div>

          {/* Waist */}
          <div style={section}>
            <h2 style={h2}>The waist check that fills the gap</h2>
            <p style={p}>
              <span style={strong}>Waist circumference.</span>{" "}The NHLBI says risk of heart disease and type 2 diabetes
              goes up with a waist size greater than <span style={strong}>35 inches for women or 40 inches for
              men</span>. Measure standing up, with the tape around your middle just above your hip bones.
            </p>
            <p style={p}>
              <span style={strong}>Waist-to-height ratio.</span>{" "}NICE&apos;s guideline is simple: keep your waist to less
              than half your height. Divide your waist by your height in the same units:
            </p>
            <Table
              head={["Waist-to-height ratio", "NICE classification"]}
              rows={[
                ["0.40–0.49", "Healthy, no increased risk"],
                ["0.50–0.59", "Increased risk"],
                ["0.60 or more", "High risk"],
              ]}
            />
            <p style={p}>See how it changes the picture for two people who are both 5&apos;10&quot;:</p>
            <Table
              head={["", "Weightlifter", "Desk worker"]}
              rows={[
                ["Weight", "200 lb", "175 lb"],
                ["BMI", "28.7 (overweight)", "25.1 (overweight)"],
                ["Waist", "32 in", "38 in"],
                ["Waist-to-height", "0.46 (healthy)", "0.54 (increased risk)"],
              ]}
            />
            <p style={p}>
              By BMI alone, the weightlifter looks like the bigger concern. The waist measurement says the opposite.
              NICE recommends this check for adults with a BMI below 35. Above that, BMI already signals high risk on its
              own.
            </p>
          </div>

          {/* Underweight */}
          <div style={section}>
            <h2 style={h2}>When BMI is too low</h2>
            <p style={p}>
              A BMI under 18.5 falls in the underweight range. Being underweight can be linked to undernutrition, weaker
              bones and immune function, and sometimes an underlying illness. If your BMI is low and you&apos;ve lost
              weight without trying, or you have symptoms like fatigue, it&apos;s worth seeing a doctor.
            </p>
          </div>

          {/* Using it */}
          <div style={section}>
            <h2 style={h2}>How to use your number</h2>
            <p style={p}>
              <span style={strong}>Treat BMI as a starting point.</span>{" "}Pair it with your waist-to-height ratio. If both
              are in the healthy range, that&apos;s reassuring. If BMI is high but your waist is healthy, muscle may
              explain it. If your waist is high, take that seriously even when your BMI looks fine.
            </p>
            <p style={p}>
              <span style={strong}>Look at the trend.</span>{" "}A steady rise of a few BMI points over several years usually
              matters more than where you sit on any one day.
            </p>
            <p style={p}>
              <span style={strong}>Talk to a doctor</span>{" "}if your BMI is 30 or higher, if your BMI is 25 or higher and
              you have other risk factors like high blood pressure or a family history of diabetes, if your waist is
              above the thresholds above, or if your weight changes a lot without explanation. A doctor can check blood
              pressure, blood sugar and cholesterol, which tell you far more than any formula.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Treating 24.9 and 25.1 as different worlds.</span>{" "}The cutoffs are lines drawn on a
              continuum. Risk changes gradually, not at a threshold.
            </p>
            <p style={p}>
              <span style={strong}>Using adult categories for kids.</span>{" "}Children need age- and sex-specific
              percentiles.
            </p>
            <p style={p}>
              <span style={strong}>Ignoring muscle loss with age.</span>{" "}An older adult can have a &quot;healthy&quot;
              BMI while carrying more fat and less muscle than it suggests.
            </p>
            <p style={p}>
              <span style={strong}>Measuring your waist in the wrong place.</span>{" "}Measure around your middle, not at the
              belt line if your trousers sit lower, and breathe out normally first.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Get your number from the <a href="/bmi" style={inlineLink}>BMI calculator</a>, then check your{" "}
              <a href="/body-fat" style={inlineLink}>body fat percentage</a>{" "}with a tape measure. See the healthy weight
              range for your height with the <a href="/ideal-weight" style={inlineLink}>ideal weight calculator</a>. If
              you want to change your weight, start with your calorie needs in{" "}
              <a href="/blog/what-is-tdee" style={inlineLink}>our TDEE guide</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            This article is general information, not medical advice. BMI and waist measurements are screening tools and
            can&apos;t diagnose any condition. If you&apos;re pregnant, have a medical condition or a history of disordered
            eating, talk with your doctor about what measures are right for you.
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
            { href: "/bmi", label: "BMI Calculator" },
            { href: "/ideal-weight", label: "Ideal Weight Calculator" },
            { href: "/body-fat", label: "Body Fat Calculator" },
            { href: "/tdee", label: "TDEE Calculator" },
            { href: "/calorie-deficit", label: "Calorie Deficit Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/what-is-tdee", label: "What is TDEE and how many calories should you eat?" },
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
            href="/bmi"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            BMI Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
