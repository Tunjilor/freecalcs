import type { Metadata } from 'next';
import Image from 'next/image';
// No stylesheet import on purpose. Every rule this site needs now lives in the
// inline <style> at the bottom of <body>, so the app ships zero CSS files and
// the browser has no render-blocking stylesheet to fetch before first paint.

// Google AdSense publisher ID. This is ONLY the loader / site-verification
// script (for review) — no ad units or Auto Ads are configured yet.
const ADSENSE_CLIENT = 'ca-pub-4733406265730984';

// Impact.com site-verification tag. Impact issues this with a non-standard
// `value` attribute instead of `content`, so React's <meta> types reject it as
// a literal JSX attribute. React renders it correctly at runtime — the gap is
// only in the typings — so it's spread in as props. Do not "fix" this to
// `content`: Impact's crawler matches on `value` and would fail verification.
const IMPACT_VERIFICATION = {
  name: 'impact-site-verification',
  value: '8f4f74b5-feb3-41fb-bca1-1ef420685622',
} as React.MetaHTMLAttributes<HTMLMetaElement>;

export const metadata: Metadata = {
  metadataBase: new URL('https://www.freecalcs.io'),
  title: { default: 'Free Calculators -- freecalcs.io', template: '%s' },
  description: 'Free online calculators for mortgage, salary, BMI, taxes, compound interest and more. Fast, accurate, no sign-up required.',
  keywords: ['free calculator','mortgage calculator','salary calculator','BMI calculator','tax calculator','compound interest calculator','TDEE calculator','loan calculator'],
  authors: [{ name: 'freecalcs.io' }],
  creator: 'freecalcs.io',
  publisher: 'freecalcs.io',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: { type: 'website', locale: 'en_US', url: 'https://www.freecalcs.io', siteName: 'FreeCalcs' },
  twitter: { card: 'summary_large_image', site: '@freecalcsio' },
};

const CALCS = [
  { name: 'Mortgage Calculator', href: '/mortgage' },
  { name: 'Mortgage Qualifier', href: '/qualify' },
  { name: 'VA Loan Calculator', href: '/va-loan' },
  { name: 'Refinance Calculator', href: '/refinance' },
  { name: 'HELOC Calculator', href: '/heloc' },
  { name: 'Home Affordability', href: '/home-affordability' },
  { name: 'Down Payment', href: '/down-payment' },
  { name: 'FHA Loan Calculator', href: '/fha-loan' },
  { name: 'USDA Loan Calculator', href: '/usda-loan' },
  { name: 'Mortgage Payoff', href: '/mortgage-payoff' },
  { name: '15 vs 30 Year Mortgage', href: '/15-vs-30-year-mortgage' },
  { name: 'Debt-to-Income (DTI)', href: '/debt-to-income' },
  { name: 'Amortization Schedule', href: '/amortization' },
  { name: 'Closing Costs', href: '/closing-costs' },
  { name: 'Square Footage', href: '/square-footage' },
  { name: 'Mortgage Points', href: '/mortgage-points' },
  { name: 'Mortgage Recast', href: '/mortgage-recast' },
  { name: 'Rent vs Buy', href: '/rent-vs-buy' },
  { name: 'Rent Affordability', href: '/rent-affordability' },
  { name: 'Loan & EMI', href: '/loan' },
  { name: 'Auto Loan Calculator', href: '/auto-loan' },
  { name: 'Personal Loan Calculator', href: '/personal-loan' },
  { name: 'Debt Payoff Calculator', href: '/debt-payoff' },
  { name: 'Loan Payoff Calculator', href: '/loan-payoff' },
  { name: 'Credit Card Payoff', href: '/credit-card-payoff' },
  { name: 'Debt Consolidation', href: '/debt-consolidation' },
  { name: 'Car Affordability', href: '/car-affordability' },
  { name: 'Car Lease Calculator', href: '/car-lease' },
  { name: 'Student Loan Calculator', href: '/student-loan' },
  { name: 'Salary & Take-Home', href: '/salary' },
  { name: 'Income Tax', href: '/tax' },
  { name: 'Tax Refund Estimator', href: '/tax-refund' },
  { name: 'Paycheck Calculator', href: '/paycheck' },
  { name: 'Self-Employment Tax', href: '/self-employment-tax' },
  { name: 'Capital Gains Tax', href: '/capital-gains-tax' },
  { name: 'Sales Tax Calculator', href: '/sales-tax' },
  { name: 'Compound Interest', href: '/compound-interest' },
  { name: 'Retirement Calculator', href: '/retirement' },
  { name: 'Retirement Withdrawal', href: '/retirement-withdrawal' },
  { name: '401(k) Calculator', href: '/401k' },
  { name: 'Roth vs Traditional', href: '/roth-vs-traditional' },
  { name: 'Savings Goal', href: '/savings-goal' },
  { name: 'Emergency Fund', href: '/emergency-fund' },
  { name: 'Investment Return (CAGR)', href: '/investment-return' },
  { name: 'CD Calculator', href: '/cd' },
  { name: 'APY Calculator', href: '/apy-calculator' },
  { name: 'Simple Interest', href: '/simple-interest' },
  { name: 'Future Value', href: '/future-value' },
  { name: 'Rule of 72', href: '/rule-of-72' },
  { name: 'Life Insurance', href: '/life-insurance' },
  { name: 'Term Life Insurance', href: '/term-life' },
  { name: 'Auto Insurance Estimator', href: '/auto-insurance-estimator' },
  { name: 'Percentage Calc', href: '/percentage' },
  { name: 'Hourly to Salary', href: '/hourly-to-salary' },
  { name: 'Hours Calculator', href: '/hours-calculator' },
  { name: 'Time Card Calculator', href: '/time-card-calculator' },
  { name: 'Raise Calculator', href: '/raise' },
  { name: 'Budget (50/30/20)', href: '/budget' },
  { name: 'Net Worth', href: '/net-worth' },
  { name: 'Inflation Calculator', href: '/inflation' },
  { name: 'Discount Calculator', href: '/discount' },
  { name: 'Profit Margin', href: '/profit-margin' },
  { name: 'Break-Even', href: '/break-even' },
  { name: 'BMI Calculator', href: '/bmi' },
  { name: 'TDEE & Calories', href: '/tdee' },
  { name: 'Calorie Deficit', href: '/calorie-deficit' },
  { name: 'Calorie Calculator', href: '/calorie-calculator' },
  { name: 'Body Fat Calculator', href: '/body-fat' },
  { name: 'Macro Calculator', href: '/macro' },
  { name: 'Running Pace', href: '/pace' },
  { name: 'Ideal Weight', href: '/ideal-weight' },
  { name: 'Height Calculator', href: '/height-calculator' },
  { name: 'Water Intake', href: '/water-intake' },
  { name: 'Pregnancy Due Date', href: '/pregnancy-due-date' },
  { name: 'Ovulation Calculator', href: '/ovulation-calculator' },
  { name: 'Age Calculator', href: '/age' },
  { name: 'Date Calculator', href: '/date-calculator' },
  { name: 'Days Until', href: '/days-until' },
  { name: 'Days From Today', href: '/30-days-from-today' },
  { name: 'Time Calculator', href: '/time-calculator' },
  { name: 'Tip Calculator', href: '/tip' },
  { name: 'Percent Change', href: '/percent-change' },
  { name: 'Decimal to Fraction', href: '/decimal-to-fraction' },
  { name: 'Fraction Calculator', href: '/fraction-calculator' },
  { name: 'Split Expenses', href: '/split-expenses' },
  { name: 'Gas Cost', href: '/fuel-cost' },
  { name: 'Electricity Cost', href: '/electricity-cost' },
  { name: 'Final Grade', href: '/final-grade' },
  { name: 'GPA Calculator', href: '/gpa' },
  { name: 'Grade Calculator', href: '/weighted-grade' },
  { name: 'Scientific Calculator', href: '/scientific' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Base reset, replacing Tailwind's preflight (which arrived via
            @import "tailwindcss" in globals.css, now deleted). That import also
            shipped a utilities layer this site never used: not one Tailwind
            class appears in any of the 205 source files — the 34 utilities it
            emitted were extractor false positives, picked up from bare words in
            inline style VALUES (display:'flex' produced a .flex rule). Preflight
            itself WAS load-bearing: only 4 of 65 pages ship their own reset.
            Inlined rather than imported so there is no render-blocking
            stylesheet request at all, rather than a smaller one.

            IT MUST STAY IN <head>, ABOVE THE PAGE CONTENT. Several pages define
            element-level rules of their own (mortgage/calculator.tsx has a
            `select { font-size:15px; color:#111; background-image:<chevron> }`).
            Those have the SAME specificity as the resets here, so the winner is
            whichever comes later in the document. Preflight was a <head>
            stylesheet, so page rules beat it — correct. Moving this block to the
            end of <body> silently inverts that and strips those pages' styling;
            it did exactly that to the mortgage date selects during this change. */}
        <style>{`
          /* line-height:1.5 is preflight's, and it is load-bearing: most text
             sets its own, but what doesn't falls back to the browser's ~1.2 and
             every block shrinks a few px. Omitting it cost ~40px of page height
             on the homepage before this was caught. */
          html{line-height:1.5;-webkit-text-size-adjust:100%;tab-size:4;}
          *,::before,::after{box-sizing:border-box;margin:0;padding:0;border:0 solid;}
          ul,ol,menu{list-style:none;}
          button,input,select,textarea,optgroup{font:inherit;color:inherit;background:transparent;}
          button,[type=button],[type=submit],[type=reset]{-webkit-appearance:button;appearance:button;cursor:pointer;}
          a{color:inherit;text-decoration:inherit;}
          img,svg,video,canvas{display:block;vertical-align:middle;max-width:100%;}
          table{border-collapse:collapse;}
          /* Carried over from globals.css: body colour came from --foreground
             there and is NOT set by the inline body style, so dropping it would
             have changed default text colour and broken dark mode. */
          body{-webkit-font-smoothing:antialiased;color:#171717;}
          @media(prefers-color-scheme:dark){body{color:#ededed;}}
        `}</style>
        {/* No literal <link rel="icon"> here on purpose. `src/app/favicon.ico` is an
            App Router special file, so Next already emits its own hashed icon link
            (/favicon.ico?favicon.<hash>.ico). A manual /favicon.ico tag alongside it
            is a SECOND, different URL for the same 25KB file — two cache entries and
            two downloads per page load. Unlike the verification tags below, this one
            has no crawler reason to be literal, so it's left to Next. */}
        {/* Impact.com site verification (site-wide, in <head>) — verification only,
            no affiliate links or tracking. Written as a literal <meta> rather than
            via the Metadata API's verification.other, because Impact's tag uses a
            non-standard `value` attribute and the Metadata API only ever emits
            `content` — which Impact's crawler would not match. Kept here so the
            literal tag is present in the RAW HTML head for a no-JS crawl. */}
        <meta {...IMPACT_VERIFICATION} />
        {/* Awin site verification (site-wide, in <head>) — verification only, no
            affiliate links or tracking. Awin's tag uses the generic name="verification"
            with the standard `content` attribute, so it's a plain literal <meta> (no
            typing workaround needed, unlike Impact's non-standard `value`). Kept as a
            literal tag so it's present in the RAW HTML head for a no-JS crawl. Do NOT
            normalize the two providers' attributes to match — each crawler matches on
            the exact attribute it issued (`value` for Impact, `content` for Awin). */}
        <meta name="verification" content="06de1a74130867843f1972e9c3002820" />
        {/* FlexOffers site verification (site-wide, in <head>) — verification only, no
            affiliate links or tracking. Standard `content` attribute, so a plain literal
            <meta>, like Awin. Kept literal so it's present in the RAW HTML head for a
            no-JS crawl. */}
        <meta name="fo-verify" content="7514003e-0fd6-4dd1-b413-d89a6e5aa9e6" />
        {/* Apple / iOS PWA meta (site-wide, in <head>) — metadata only, no service
            worker or install handling. `app/manifest.ts` (auto-linked by Next as
            <link rel="manifest">) covers the standard Web App Manifest; iOS Safari
            ignores that manifest for home-screen installs, so it needs these literal
            tags plus its own apple-touch-icon link. Kept here as literal tags (same
            pattern as the verification tags above) so they're in the RAW HTML head. */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="FreeCalcs" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        {/* Google AdSense loader (site-wide, in <head>) — verification/review only,
            no ad units. Rendered as a plain <script> so the literal tag is present
            in the RAW HTML head for AdSense's no-JS site review. (next/script in the
            App Router only emits a preload link + client injection, which a no-JS
            scan can miss.) */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
      </head>
      <body style={{ margin: 0, padding: 0, fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif', background: '#f8fafc' }}>

        {/* Global Nav */}
        <nav style={{ background: '#1e3a5f', borderBottom: '1px solid rgba(255,255,255,.1)', position: 'sticky', top: 0, zIndex: 100 }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 52 }}>
            <a href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}>
              {/* The wordmark PNG carries its own blue "free" pill — do not add any
                  background or padding around it or the pill will double up.
                  Both words are solid white pixels, so this renders identically on
                  any background; don't "restore" the grid icon that used to sit to
                  the right of calcs.io — it was slate-on-navy at 2:1 and read as a
                  stray fragment. The favicon/PWA icon set covers that mark instead.
                  `width`/`height` only declare the aspect ratio (source is 763x163);
                  the rendered size comes from `style`. `loading="eager"` because the
                  logo is above the fold in a sticky nav — note `priority` is
                  deprecated as of Next 16. */}
              <Image
                src="/freecalcs-logo.png"
                alt="FreeCalcs"
                width={131}
                height={28}
                loading="eager"
                style={{ height: 28, width: 'auto' }}
              />
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <a href="/blog" className="nav-link">Blog</a>
              <a href="/about" className="nav-link">About</a>
              <span style={{ color: '#cbd5e1', fontSize: 12, marginLeft: 8, background: 'rgba(255,255,255,.12)', padding: '3px 10px', borderRadius: 20 }}>100% Free</span>
            </div>
          </div>
        </nav>

        {/* Page Content */}
        <main>{children}</main>

        {/* Global Footer */}
        <footer style={{ background: '#0f172a', color: '#94a3b8', marginTop: 60 }}>
          <div style={{ maxWidth: 1100, margin: '0 auto', padding: '48px 16px 32px' }}>

            {/* Top: brand + all calculators */}
            <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: 40, marginBottom: 40 }}>

              {/* Brand */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  {/* Same asset as the nav, rendered smaller to match the previous
                      footer wordmark. Lazy by default here — it's below the fold. */}
                  <Image
                    src="/freecalcs-logo.png"
                    alt="FreeCalcs"
                    width={94}
                    height={20}
                    style={{ height: 20, width: 'auto' }}
                  />
                </div>
                <p style={{ fontSize: 12, lineHeight: 1.6, margin: '0 0 16px', color: '#94a3b8' }}>Free, accurate calculators for money, health, and everyday decisions. No sign-up. No ads blocking results. Always free.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <a href="/blog" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>Blog</a>
                  <a href="/about" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>About</a>
                  <a href="/contact" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>Contact</a>
                  <a href="/privacy" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>Privacy Policy</a>
                  <a href="/terms" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>Terms of Service</a>
                  <a href="/affiliate-disclosure" style={{ color: '#94a3b8', fontSize: 12, textDecoration: 'none' }}>Affiliate Disclosure</a>
                </div>
              </div>

              {/* All Calculators */}
              <div>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '.1em', margin: '0 0 14px' }}>All Calculators</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(170px,1fr))', gap: '6px 12px' }}>
                  {CALCS.map(c => (
                    <a key={c.href} href={c.href} style={{ color: '#94a3b8', fontSize: 13, textDecoration: 'none', padding: '4px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                      {c.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div style={{ borderTop: '1px solid #1e293b', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <p style={{ fontSize: 12, margin: 0, color: '#94a3b8' }}>
                &copy; 2026 FreeCalcs &mdash; Free tools, always.
              </p>
              <p style={{ fontSize: 11, margin: 0, color: '#94a3b8' }}>
                Not financial, tax, or medical advice. For informational purposes only.
              </p>
            </div>
          </div>
        </footer>

        <style>{`
          a:hover{opacity:.85;}
          .nav-link{color:#cbd5e1;font-size:13px;font-weight:500;text-decoration:none;padding:6px 12px;border-radius:8px;transition:background .15s;}
          .nav-link:hover{background:rgba(255,255,255,.1);opacity:1;}
          @media(max-width:680px){
            .footer-grid{grid-template-columns:1fr!important;}
          }
        `}</style>
      </body>
    </html>
  );
}