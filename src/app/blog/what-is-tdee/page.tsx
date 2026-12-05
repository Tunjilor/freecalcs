import type { Metadata } from "next";
import CalcCTA from "@/components/blog/CalcCTA";
import RelatedTools from "@/components/blog/RelatedTools";
import { tokens as t } from "@/lib/calculator/tokens";
import FaqJsonLd from "@/components/FaqJsonLd";
import ArticleJsonLd from "@/components/ArticleJsonLd";
import { ORGANIZATION } from "@/components/SiteJsonLd";

const URL = "https://www.freecalcs.io/blog/what-is-tdee";
const TITLE = "What is TDEE and How Many Calories Should You Eat";
const DESCRIPTION =
  "What TDEE is, how to calculate it step by step with the Mifflin-St Jeor equation, and how to set a realistic calorie and protein target, with worked examples.";
const PUBLISHED = "2026-04-28";
const MODIFIED = "2026-12-05";

export const metadata: Metadata = {
  title: `${TITLE} | freecalcs.io`,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: URL, siteName: "FreeCalcs", type: "article" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

// Worked examples use the Mifflin-St Jeor equation and the same activity
// factors as the /tdee calculator. All figures computed in code.
const faqs = [
  {
    q: "What does TDEE stand for?",
    a: "Total Daily Energy Expenditure: the total calories your body burns in a day. It's your basal metabolic rate (the energy needed to keep you alive at rest) plus the energy used to digest food and everything you do while awake, from walking to the kitchen to a workout.",
  },
  {
    q: "How do I calculate my TDEE?",
    a: "Estimate your basal metabolic rate (BMR) with the Mifflin-St Jeor equation, then multiply by an activity factor between 1.2 (sedentary) and 1.9 (very hard daily training). A 35-year-old woman who is 5'5\" and 160 lb has a BMR of about 1,422 calories. If she's lightly active (×1.375), her TDEE is about 1,955 calories a day.",
  },
  {
    q: "How accurate are TDEE calculators?",
    a: "They're a good starting estimate, not a measurement. A systematic review in the Journal of the American Dietetic Association found Mifflin-St Jeor was more likely than other common equations to land within 10% of measured resting metabolism, but it still misses by more than that for some people. Track your weight for two to three weeks and adjust.",
  },
  {
    q: "Is a 500-calorie deficit really one pound a week?",
    a: "At first, roughly. Over months, usually less. The 3,500-calories-per-pound rule ignores the fact that your energy needs fall as you lose weight. NIH research found it overestimates weight loss, and suggests a more realistic rule of thumb: for every pound you want to lose, permanently cut about 10 calories a day, with about half the change happening in the first year.",
  },
  {
    q: "How much protein should I eat?",
    a: "The Recommended Dietary Allowance is 0.8 g per kilogram of body weight, the minimum to avoid deficiency. The 2025–2030 Dietary Guidelines for Americans recommend 1.2 to 1.6 g per kilogram. For a 160-lb (72.6 kg) person, that's about 87 to 116 grams a day.",
  },
  {
    q: "Does metabolism slow down with age?",
    a: "Less than most people think. A large 2021 study in Science, using the gold-standard doubly labeled water method, found that energy expenditure adjusted for body size stays stable from about 20 to 60 and declines after 60. Weight gain in midlife is more often about changes in activity, muscle and habits than a slowing metabolism.",
  },
];

const SOURCES: { label: string; href: string }[] = [
  { label: "Frankenfield et al., Comparison of predictive equations for resting metabolic rate: a systematic review (J Am Diet Assoc, 2005)", href: "https://pubmed.ncbi.nlm.nih.gov/15883556/" },
  { label: "CDC: Steps for losing weight", href: "https://www.cdc.gov/healthy-weight-growth/losing-weight" },
  { label: "NIH: Research model predicts weight with varying diet and exercise changes (2011)", href: "https://www.nih.gov/node/21751" },
  { label: "NIDDK: NIH Body Weight Planner", href: "https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/nih-body-weight-planner" },
  { label: "Dietary Guidelines for Americans, 2025–2030 (USDA/HHS)", href: "https://cdn.realfood.gov/DGA.pdf" },
  { label: "AHA/ACC/TOS Guideline for the Management of Overweight and Obesity in Adults (calorie targets)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5819889/" },
  { label: "Pontzer et al., Daily energy expenditure through the human life course (Science, 2021)", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8370708/" },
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
            <span style={heroMeta}>Apr 28, 2026</span>
            <span style={heroMeta}>Updated Dec 2026</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 16px", lineHeight: 1.3, color: t.color.onBrand }}>{TITLE}</h1>
          <p style={{ color: t.color.onBrandFaint, fontSize: 15, margin: 0, lineHeight: 1.6 }}>
            How to estimate the calories you burn each day, step by step, and how to turn that number into a realistic
            target for losing, maintaining or gaining weight.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: read, margin: "0 auto", padding: "40px 16px" }}>
        <div style={card}>
          {/* Intro */}
          <div style={section}>
            <p style={{ fontSize: 17, color: t.color.body, lineHeight: 1.75, margin: "0 0 16px" }}>
              TDEE, your Total Daily Energy Expenditure, is the number of calories your body uses in a day. Eat about
              that much and your weight stays roughly stable. Eat less and you lose weight. Eat more and you gain.
            </p>
            <p style={p}>
              It&apos;s the starting point for any calorie target, but it&apos;s an estimate, not a measurement.{" "}
              <span style={strong}>This guide shows how it&apos;s calculated, how accurate it really is, and how to use
              it without falling for the most common myths</span>, including the famous 3,500-calories-per-pound rule.
            </p>
          </div>

          {/* What makes up TDEE */}
          <div style={section}>
            <h2 style={h2}>What makes up your TDEE</h2>
            <p style={p}>
              <span style={strong}>Basal metabolic rate (BMR).</span>{" "}The energy your body needs at complete rest to
              breathe, circulate blood and keep your organs working. For most people it&apos;s the largest part of the
              day&apos;s total.
            </p>
            <p style={p}>
              <span style={strong}>The thermic effect of food.</span>{" "}The energy used to digest and process what you eat,
              a relatively small share.
            </p>
            <p style={p}>
              <span style={strong}>Activity.</span>{" "}Everything else: exercise, but also walking, standing, chores and
              fidgeting. This is the part that varies most between people, and the part you have the most control over.
            </p>
          </div>

          {/* Step 1 */}
          <div style={section}>
            <h2 style={h2}>Step 1: Estimate your BMR with Mifflin-St Jeor</h2>
            <p style={p}>
              Several equations exist. A systematic review of the most common ones found that{" "}
              <span style={strong}>Mifflin-St Jeor</span>{" "}was the most likely to estimate resting metabolism within 10%
              of the measured value in healthy adults, so it&apos;s the one most calculators use:
            </p>
            <div style={workBox}>
              <span style={strong}>Men:</span>{" "}(10 × weight in kg) + (6.25 × height in cm) − (5 × age) + 5
              <br />
              <span style={strong}>Women:</span>{" "}(10 × weight in kg) + (6.25 × height in cm) − (5 × age) − 161
            </div>
            <p style={p}>
              Take a 35-year-old woman who is 5&apos;5&quot; (165.1 cm) and weighs 160 lb (72.6 kg):
            </p>
            <div style={workBox}>
              10 × 72.6 = 725.7
              <br />6.25 × 165.1 = 1,031.9
              <br />5 × 35 = 175
              <br />725.7 + 1,031.9 − 175 − 161 = <span style={strong}>BMR ≈ 1,422 calories a day</span>
            </div>
            <p style={p}>
              That&apos;s what she&apos;d burn lying still all day. Her real expenditure is higher, which is where the
              activity factor comes in.
            </p>
          </div>

          {/* Step 2 */}
          <div style={section}>
            <h2 style={h2}>Step 2: Multiply by your activity level</h2>
            <Table
              head={["Activity level", "Factor", "Her TDEE", "His TDEE*"]}
              rows={[
                ["Sedentary: desk job, little exercise", "× 1.2", "1,706", "2,134"],
                ["Lightly active: light exercise 1–3 days/week", "× 1.375", "1,955", "2,445"],
                ["Moderately active: exercise 3–5 days/week", "× 1.55", "2,204", "2,756"],
                ["Very active: hard exercise 6–7 days/week", "× 1.725", "2,452", "3,067"],
                ["Extra active: athlete or physical job plus training", "× 1.9", "2,701", "3,378"],
              ]}
            />
            <p style={{ ...p, fontSize: 13, color: t.color.faint }}>
              *A 40-year-old man, 5&apos;10&quot; (177.8 cm) and 190 lb (86.2 kg), with a BMR of about 1,778 calories.
            </p>
            <p style={p}>
              The single biggest error people make is <span style={strong}>overstating their activity level</span>.
              Three gym sessions a week on top of a desk job is &quot;lightly&quot; or &quot;moderately&quot; active, not
              &quot;very active.&quot; If you&apos;re unsure, pick the lower level. Your weight trend will tell you within
              a few weeks whether to move up.
            </p>
            <CalcCTA
              href="/tdee"
              label="Calculate your own TDEE"
              blurb="Enter your age, height, weight and activity level to get your BMR, TDEE and calorie targets for losing, maintaining or gaining weight."
              cta="Open the TDEE calculator"
            />
          </div>

          {/* Accuracy */}
          <div style={section}>
            <h2 style={h2}>How accurate is the number?</h2>
            <p style={p}>
              Treat your TDEE as an educated starting guess. Even the best equation misses by more than 10% for some
              people, because it can&apos;t see your muscle mass, genetics or how much you move outside the gym. A 10%
              error on 2,000 calories is 200 calories a day, enough to stall progress or speed it up noticeably.
            </p>
            <p style={p}>
              The fix is simple: <span style={strong}>eat at your estimated target consistently for two to three
              weeks</span>, weigh yourself several times a week, and look at the trend rather than any single day. If your
              weight isn&apos;t moving the way you expected, adjust by 100 to 200 calories and repeat.
            </p>
          </div>

          {/* Weight loss */}
          <div style={section}>
            <h2 style={h2}>Setting a calorie target for weight loss</h2>
            <p style={p}>
              The CDC notes that people who lose weight at a gradual, steady pace of about{" "}
              <span style={strong}>1 to 2 pounds a week</span>{" "}are more likely to keep it off. A common way to aim for
              that is to eat 500 calories a day below your TDEE. For the woman above, that&apos;s about 1,955 − 500 ={" "}
              <span style={strong}>1,455 calories a day</span>.
            </p>
            <p style={p}>
              <span style={strong}>But the 3,500-calorie rule overpromises.</span>{" "}It assumes every 3,500-calorie deficit
              removes a pound, forever. In reality your energy needs fall as you lose weight. At 145 lb, the same woman&apos;s
              TDEE drops to about 1,861, so her original target now produces a smaller deficit. NIH research led by Kevin
              Hall found the old rule overestimates weight loss and offered a more realistic rule of thumb for an
              average overweight adult: <span style={strong}>for every pound you want to lose, permanently cut about 10
              calories a day</span>. About half of that change happens in the first year, and nearly all of it within
              three years. The free <a href="https://www.niddk.nih.gov/health-information/professionals/diabetes-discoveries-practice/nih-body-weight-planner" style={inlineLink} target="_blank" rel="noopener noreferrer">NIH Body Weight Planner</a>{" "}models this for your own numbers.
            </p>
            <p style={p}>
              <span style={strong}>Don&apos;t go too low.</span>{" "}The AHA/ACC/TOS obesity guideline suggests weight-loss
              diets of about 1,200 to 1,500 calories a day for women and 1,500 to 1,800 for men, adjusted for body
              weight. It reserves very-low-calorie diets (under 800 a day) for medically supervised programs. Very
              aggressive deficits also make it harder to keep muscle and to stick with the plan.
            </p>
            <CalcCTA
              href="/calorie-deficit"
              label="Plan your deficit"
              blurb="Pick a goal weight and pace to see your daily calorie target and an estimated timeline."
              cta="Open the calorie deficit calculator"
            />
          </div>

          {/* Gain / maintain */}
          <div style={section}>
            <h2 style={h2}>Maintaining or gaining</h2>
            <p style={p}>
              To maintain, eat close to your TDEE and keep an eye on the trend. To build muscle, you need resistance
              training and a modest surplus of a few hundred calories a day above TDEE. A large surplus mostly adds fat
              rather than speeding up muscle growth, so gaining slowly keeps fat gain in check.
            </p>
          </div>

          {/* Protein & macros */}
          <div style={section}>
            <h2 style={h2}>Protein and macros</h2>
            <p style={p}>
              Calories determine whether you gain or lose weight. Protein strongly affects <em>what</em>{" "}you gain or lose:
              muscle or fat. The Recommended Dietary Allowance is 0.8 g of protein per kilogram of body weight, the
              minimum to avoid deficiency. The <span style={strong}>2025–2030 Dietary Guidelines for Americans</span>{" "}
              raised the recommendation to <span style={strong}>1.2 to 1.6 g per kilogram</span>{" "}a day.
            </p>
            <Table
              head={["Person", "RDA (0.8 g/kg)", "2025–2030 guidelines (1.2–1.6 g/kg)"]}
              rows={[
                ["160 lb (72.6 kg)", "58 g", "87–116 g"],
                ["190 lb (86.2 kg)", "69 g", "103–138 g"],
              ]}
            />
            <p style={p}>
              Once protein is set, split the remaining calories between carbs and fat to suit your preferences. A
              balanced 30/40/30 split (protein/carbs/fat) at 1,955 calories works out to about 147 g protein, 196 g carbs
              and 65 g fat. The <a href="/macro" style={inlineLink}>macro calculator</a>{" "}does this for any target.
            </p>
          </div>

          {/* Age */}
          <div style={section}>
            <h2 style={h2}>Does your metabolism really slow with age?</h2>
            <p style={p}>
              Not the way most people think. A 2021 study in <em>Science</em>{" "}analyzed more than 6,600 people from infancy
              to age 95 using the doubly labeled water method, the gold standard for measuring daily energy use. After
              adjusting for body size, energy expenditure was <span style={strong}>stable from about age 20 to 60</span>{" "}
              and only declined after 60. Midlife weight gain is more often about less activity, lost muscle and changing
              habits, which is good news, because those are things you can change.
            </p>
          </div>

          {/* Mistakes */}
          <div style={section}>
            <h2 style={h2}>Common mistakes</h2>
            <p style={p}>
              <span style={strong}>Overstating activity.</span>{" "}Pick the lower level when in doubt.
            </p>
            <p style={p}>
              <span style={strong}>Eating back every exercise calorie.</span>{" "}Fitness trackers often overestimate calories
              burned, and your activity factor already counts your usual exercise.
            </p>
            <p style={p}>
              <span style={strong}>Never recalculating.</span>{" "}Your TDEE falls as you lose weight. Recalculate every 10
              pounds or so.
            </p>
            <p style={p}>
              <span style={strong}>Judging by daily weigh-ins.</span>{" "}Water and food can swing your weight by several
              pounds day to day. Watch the weekly average.
            </p>
          </div>

          {/* Next */}
          <div style={section}>
            <h2 style={h2}>What to do next</h2>
            <p style={p}>
              Get your estimate from the <a href="/tdee" style={inlineLink}>TDEE calculator</a>, set a target with the{" "}
              <a href="/calorie-deficit" style={inlineLink}>calorie deficit calculator</a>, and split it into protein,
              carbs and fat with the <a href="/macro" style={inlineLink}>macro calculator</a>. For a fuller picture than
              weight alone, check your <a href="/body-fat" style={inlineLink}>body fat percentage</a>{" "}and read{" "}
              <a href="/blog/bmi-what-your-number-means" style={inlineLink}>what your BMI really means</a>.
            </p>
          </div>

          <p
            style={{
              fontSize: 12, color: t.color.faint, lineHeight: 1.6, fontStyle: "italic",
              borderTop: `1px solid ${t.color.line}`, paddingTop: 20, margin: "8px 0 0",
            }}
          >
            This article is general information, not medical advice. If you&apos;re pregnant or breastfeeding, have a
            medical condition, take medication that affects appetite or weight, or have a history of disordered eating,
            talk with a doctor or registered dietitian before changing how much you eat.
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
            { href: "/tdee", label: "TDEE Calculator" },
            { href: "/calorie-deficit", label: "Calorie Deficit Calculator" },
            { href: "/macro", label: "Macro Calculator" },
            { href: "/calorie-calculator", label: "Calorie Calculator" },
            { href: "/body-fat", label: "Body Fat Calculator" },
            { href: "/bmi", label: "BMI Calculator" },
          ]}
        />
        <RelatedTools
          heading="Keep reading"
          tools={[
            { href: "/blog/bmi-what-your-number-means", label: "BMI: what your number really means" },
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
            href="/tdee"
            style={{
              background: t.color.brand, color: t.color.onBrand, fontSize: 13, fontWeight: 600,
              padding: "10px 20px", borderRadius: t.radius.md, textDecoration: "none",
            }}
          >
            TDEE Calculator
          </a>
        </div>
      </div>
    </div>
  );
}
