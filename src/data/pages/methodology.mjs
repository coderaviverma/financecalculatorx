export default {
  slug: "methodology",
  title: "Calculation Methodology",
  metaTitle: "Calculation Methodology — How Our Calculators Work",
  metaDescription:
    "How Finance Calculator X computes results: standard financial formulas, documented assumptions, cent-level rounding rules, automated tests and versioning.",
  lede: "The formulas, conventions and software checks behind the calculator results.",
  lastUpdated: "2026-11-29",
  bodyHtml: `
    <h2>Standard formulas, shown on every page</h2>
    <p>Every calculator uses published, industry-standard financial mathematics: level-payment amortization for loans and mortgages, compound growth and annuity formulas for savings and investing, discounting for present value, and month-by-month simulation where no closed form exists (multi-debt payoff, rent-vs-buy). Each calculator page has a <strong>Formula and methodology</strong> section that states the formula it uses, defines every variable, and explains the calculation order — so you can reproduce any result by hand or in a spreadsheet.</p>

    <h2>Core conventions</h2>
    <ul>
      <li><strong>Loan interest</strong> is modeled as accruing monthly on the reducing (remaining) balance: monthly rate = annual rate ÷ 12, with payments at the end of each period. This is a common convention for fixed-payment examples, but it is not universal. Daily accrual, fees, compounding rules, day-count conventions and payment rounding can produce different lender figures.</li>
      <li><strong>Compound growth</strong> supports daily, monthly, quarterly, half-yearly and yearly compounding. When contribution frequency differs from compounding frequency, the periodic rate is converted exactly: i = (1 + r/m)<sup>m/p</sup> − 1.</li>
      <li><strong>Rounding:</strong> calculations run in full floating-point precision; displayed currency values are rounded to the smallest unit (cent/paisa). In this site's amortization model, the final payment is adjusted by the leftover cents so the calculated balance closes at zero. A lender's statement may use different payment-rounding or accrual rules.</li>
      <li><strong>Dates</strong> (payoff dates, goal dates) assume the first period begins one month from today and no payments are missed.</li>
      <li><strong>Currency selection changes formatting only.</strong> Choosing ₹ or € does not convert amounts at an exchange rate; the mathematics of rates and periods is currency-independent.</li>
    </ul>

    <h2>Automated testing</h2>
    <p>The calculation library is separated from the interface and covered by an automated test suite that runs before any release. Tests check results against independently known reference values (for example, a $250,000 loan at 6.5% over 30 years must produce a $1,580.17 monthly payment), verify edge cases (zero interest rates, very small and very large amounts, payments that fail to cover interest), and confirm that schedules internally reconcile — principal portions must sum to the loan, balances must close at zero.</p>

    <h2 id="verification">Current verification evidence</h2>
    <p>At the review date above, the release passes 52 automated calculation checks covering the shared financial-math library and all 30 calculator configurations. The complete Node suite passes 72 tests, including privacy, sharing, analytics, accessibility and delivery controls. A separate boundary runner executes 430 single-input cases across all 30 calculators; 403 produce finite results and 27 intentionally invalid combinations return a validation message, with no unexpected failures. These boundary cases are useful regression evidence, not exhaustive input combinations or independent professional certification.</p>
    <ul>
      <li>The $250,000, 6.5%, 360-month payment reference resolves to $1,580.17 within a one-cent tolerance.</li>
      <li>Zero-rate loans resolve to principal divided by payment count without dividing by zero.</li>
      <li>Amortization schedules reconcile principal, interest and remaining balance, and close at zero after final-payment rounding.</li>
      <li>Extra-payment cases shorten the schedule and reduce total interest, while non-amortizing payments are rejected.</li>
      <li>Investment, savings, mortgage, affordability, refinance, debt-payoff and rent-versus-buy outputs are cross-checked against independent formulas or accounting identities in the test code.</li>
    </ul>
    <p>These checks are independently reproducible: the complete source code, including the calculation library (<code>src/assets/js/finance.js</code>) and the full test suite (<code>tests/</code>), is public at <a href="https://github.com/coderaviverma/financecalculatorx" rel="noopener">github.com/coderaviverma/financecalculatorx</a>. Anyone can clone the repository and run <code>node --test tests/*.test.mjs</code> to reproduce every check above — no build step or dependencies required.</p>
    <p>They are repeatable software checks, not an independent professional certification. The site's <a href="/editorial-policy/">editorial policy</a> states the current review boundary.</p>

    <h2>Simulation-based tools</h2>
    <p>Three calculators use explicit month-by-month or year-by-year simulation rather than a single formula, because their questions have no closed-form answer: the <a href="/debt-payoff-calculator/">Debt Payoff Calculator</a> (multiple debts with rolling minimums), the <a href="/rent-vs-buy-calculator/">Rent vs Buy Calculator</a> (interacting growth rates and transaction costs), and goal-timing calculations in the savings tools. Their pages document each simulation step in order, and the same honesty applies: assumptions you can see, defaults you can change.</p>

    <h2>Reference sources</h2>
    <p>The formulas here are not ours — they are the standard results of financial mathematics, and you can check them against independent sources:</p>
    <ul>
      <li><strong>Time-value-of-money and annuity formulas</strong> (payment, future value, present value) follow the closed forms published in standard corporate-finance texts such as Ross, Westerfield &amp; Jordan, <em>Fundamentals of Corporate Finance</em>, and Brealey, Myers &amp; Allen, <em>Principles of Corporate Finance</em>.</li>
      <li><strong>Amortization and APR concepts</strong> match the definitions used by the U.S. Consumer Financial Protection Bureau — for example its explainer on <a href="https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-mortgage-interest-rate-and-an-apr-en-135/" rel="noopener">interest rate vs APR</a>.</li>
      <li><strong>Compound-interest concepts and examples</strong> can be cross-checked against the U.S. Federal Deposit Insurance Corporation's <a href="https://www.fdic.gov/consumer-resource-center/chapter-5-compound-interest" rel="noopener">compound-interest learning material</a>.</li>
      <li><strong>EMI and other reducing-balance results</strong> use the monthly-rate, equal-payment convention stated above. The label does not imply that every Indian or international loan follows this exact accrual, fee or rounding model; the provider's documents control the real product.</li>
    </ul>
    <p>Where a guide or calculator page relies on a specific external rule or definition, that page links its own source in context.</p>

    <h2>Versioning and review</h2>
    <p>Every calculator page shows a <strong>formula version</strong> and a <strong>last reviewed</strong> date. If a formula, assumption or default changes materially, the version increments and the review date updates. Corrections follow the <a href="/corrections-policy/">corrections policy</a>.</p>

    <h2>What methodology cannot fix</h2>
    <p>A correct formula cannot turn an uncertain assumption into a prediction. Investment returns vary, and lender quotes can include fees, timing and underwriting details that a public calculator does not know. Treat the output as an estimate under the stated assumptions, and compare important results with the provider's documents. The <a href="/disclaimer/">disclaimer</a> explains that boundary.</p>
  `,
};
