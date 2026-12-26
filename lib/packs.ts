/**
 * The case studies, told as card packs. This is the copy visitors read.
 * Every line comes from the matching file in content/case-studies, which stays
 * as the long source. Nothing here may say more than the source does.
 */
export type PackMotif = 'link' | 'lens' | 'fork' | 'trip' | 'loop'

/** A number is a state of the pack's own symbol: broken, becoming, whole, unfinished. */
export type CardArt =
  | 0
  | 1
  | 2
  | 3
  | 'page'
  | 'clocks'
  | 'copies'
  | 'code'
  | 'key'
  | 'route'
  | 'list'
  | 'shield'
  | 'toggle'
  | 'filter'
  | 'alert'
  | 'lock'
  | 'dots'
  | 'signal'
  | 'record'
  | 'phone'
  | 'stairs'
  | 'bars'

export type Fact = [term: string, text: string]

export interface PackFigure {
  src: string
  width: number
  height: number
  caption: string
}

export interface PackCard {
  /** On the card */
  kicker: string
  big: string
  line: string
  art: CardArt
  /** Beside the card */
  head: string
  body: string[]
  facts?: Fact[]
  figure?: PackFigure
  next?: Fact[]
}

export interface Pack {
  slug: string
  name: string
  company: string
  year: string
  color: string
  motif: PackMotif
  meta: Fact[]
  note?: string
  cards: PackCard[]
}

const dir = '/case-studies/'

export const packs: Pack[] = [
  {
    slug: 'merchant-payments-platform',
    name: 'Payments',
    company: 'Doitpay',
    year: '2026',
    color: '#1f7d55',
    motif: 'link',
    meta: [
      ['Role', 'Product Manager, sole PM on the surface'],
      ['Scope', 'Product strategy, checkout and dashboard UX, public API, roles and permissions, and data export'],
      ['Users', 'UMKM, gaming and top-up, and travel merchants, mostly non-technical operators'],
      ['Status', 'Live in production'],
    ],
    note: 'All interface visuals are illustrative mockups with placeholder data only.',
    cards: [
      {
        kicker: 'The problem',
        big: 'One-shot tool',
        line: 'Type in an amount, generate a link, send it.',
        art: 0,
        head: 'It had to grow without getting harder to use',
        body: [
          "Payment Link is Doitpay's tool for merchants to collect payments: an invoice generator plus a hosted checkout page they send to customers. It started as a one-shot tool.",
          "That's fine for an occasional invoice. But the product had to grow from a feature into infrastructure, without losing the simplicity that made it usable for non-technical merchants.",
        ],
        facts: [
          ['Repeat billing', 'Merchants bill the same items repeatedly.'],
          ['Teams', 'Merchants run multi-person teams.'],
          ['Own systems', 'They increasingly wanted to generate links from their own systems, not the dashboard.'],
        ],
      },
      {
        kicker: 'Checkout',
        big: 'No dead options',
        line: 'Each merchant shows only the payment methods they are enabled for.',
        art: 'page',
        head: 'A hosted page merchants can trust',
        body: [
          "The checkout is the one screen a merchant's customer actually sees. It had to feel legitimate and work across every payment method Doitpay supports.",
          'I specced modular payment-method enforcement, so each merchant only exposes the methods they are enabled for. No dead options, and no failed attempts at the last step.',
        ],
        figure: {
          src: `${dir}merchant-payments-fig-1-checkout.svg`,
          width: 624,
          height: 430,
          caption: 'Fig. 1. Hosted checkout, only enabled payment methods render. Illustrative mockup, amounts and merchant redacted.',
        },
      },
      {
        kicker: 'Time limits',
        big: 'Two clocks',
        line: 'One field was quietly doing two different jobs.',
        art: 'clocks',
        head: 'A short payment window killed a still-valid invoice',
        body: [
          'One "Expired Time" field controlled both how long an invoice stays valid and how long a customer has to complete payment once they start.',
          'I split it into two independent controls. That removed a whole class of merchant confusion about why links expired "early".',
        ],
        figure: {
          src: `${dir}merchant-payments-fig-2-expired-time.svg`,
          width: 624,
          height: 132,
          caption: 'Fig. 2. Decomposing one overloaded field into two intents. Illustrative diagram.',
        },
      },
      {
        kicker: 'Reusable products',
        big: 'Snapshot',
        line: 'A product is a template, not a source of truth.',
        art: 'copies',
        head: 'Editing a product never rewrites a sent invoice',
        body: [
          'Merchants re-typed the same item details on every link, so I let them save products and reuse them.',
          'One architectural call kept it safe. Selecting a product copies a snapshot into the invoice, so later edits never reach invoices already sent to customers.',
        ],
        facts: [
          ['MVP scope', 'I cut images, categories, variants, inventory, tax, and storefront to ship the core value first.'],
          ['Adoption', 'Designed so a non-technical merchant needs no training.'],
        ],
        figure: {
          src: `${dir}merchant-payments-fig-3-products.svg`,
          width: 624,
          height: 314,
          caption: 'Fig. 3. Product catalog. Illustrative mockup, prices redacted.',
        },
      },
      {
        kicker: 'Public API',
        big: 'Feature to API',
        line: "Programmatic access, built on Indonesia's SNAP standard.",
        art: 'code',
        head: 'Larger merchants can generate links from their own systems',
        body: [
          "I took Payment Link from a dashboard-only feature to a programmable product: a public API built on Indonesia's SNAP standard, with RSA-SHA256 signed B2B tokens.",
        ],
        facts: [
          ['Enablement', 'I built a demo brief so Finance, Operations, Business, and CS could grasp the API without reading code.'],
          ['Data export', 'A merchant Data Export API lets merchants pull their own transactions for reporting and reconciliation.'],
        ],
        figure: {
          src: `${dir}merchant-payments-fig-4-snap-api.svg`,
          width: 624,
          height: 368,
          caption: 'Fig. 4. SNAP-style API call. Illustrative, signatures and IDs redacted.',
        },
      },
      {
        kicker: 'Access and roles',
        big: 'Who can do what',
        line: 'Access control for merchant teams.',
        art: 'key',
        head: 'As merchant teams grew, permissions mattered',
        body: ['I reshaped access control for multi-user merchant teams.'],
        facts: [
          ['Clear names', 'The misleading "Admin" role became "Operations".'],
          ['Consent', 'Asked for before someone is added to a business.'],
          ['Payment Links', 'Defined who can create them and who can view them.'],
        ],
        figure: {
          src: `${dir}merchant-payments-fig-5-roles.svg`,
          width: 624,
          height: 352,
          caption: 'Fig. 5. Role permission matrix. Illustrative, structure only.',
        },
      },
      {
        kicker: 'The outcome',
        big: 'A platform',
        line: 'Merchants use it daily and integrate with it programmatically.',
        art: 2,
        head: 'From a single-purpose link generator to a platform',
        body: ['Invoicing and hosted checkout are live in production.'],
        facts: [
          ['Products', 'Removed repetitive entry.'],
          ['Time controls', 'Removed a recurring support complaint.'],
          ['SNAP API', 'Opened programmatic access.'],
          ['Roles', 'Made the product safe for real teams.'],
        ],
        next: [
          ['Measure sooner', 'I would instrument adoption earlier, with the numbers defined before shipping.'],
          ['Which numbers', 'Product reuse rate, API-generated link share, and any drop in support tickets after the time-limit split.'],
        ],
      },
    ],
  },
  {
    slug: 'pjp2-compliance',
    name: 'Compliance',
    company: 'Doitpay',
    year: '2025',
    color: '#2c55b0',
    motif: 'lens',
    meta: [
      ['Role', 'Product Manager, leading delivery across Compliance, Engineering, QA, and Operations'],
      ['Initiative', 'Bank Indonesia PJP Category 1 Bundle 2 submission readiness'],
      ['Duration', 'Approximately 6 months'],
      ['Status', 'Submitted and currently under review'],
    ],
    cards: [
      {
        kicker: 'The problem',
        big: 'Evidence gaps',
        line: 'The system missed some data that audits typically expect.',
        art: 0,
        head: 'An early-stage company with a high audit bar',
        body: [
          'Doitpay needed to demonstrate PJP operational readiness in a way that auditors could review efficiently. Describing product behavior was not enough.',
          'It required clear service flows, repeatable testing, and defensible evidence that links scenarios to system outcomes.',
        ],
        facts: [
          ['Flows', 'Product and operational flows were still changing during the period.'],
          ['Evidence', 'Incomplete event capture and inconsistent identifiers left gaps.'],
          ['Time', 'Tight timelines, extended by late submission timing and evidence work.'],
        ],
      },
      {
        kicker: 'Service flow',
        big: 'Follow the money',
        line: 'Who acts at each step, and where evidence should exist.',
        art: 'route',
        head: 'One document aligned Compliance, Engineering, QA, and Ops',
        body: [
          'I delivered an end to end QRIS service flow that documents actors, boundaries, and state transitions. It became the source of truth across the four teams.',
          'It also surfaced observability gaps early, which reduced surprises during evidence collection.',
        ],
        facts: [
          ['Exceptions', 'Explicit paths for timeouts, duplicate notifications, and status mismatches.'],
          ['Evidence hooks', 'Where logs, IDs, and reconciliation references should be available.'],
        ],
        figure: {
          src: `${dir}QRIS%20FLow.svg`,
          width: 2508,
          height: 2102,
          caption: 'QRIS service flow, from payment request to records. Select to enlarge.',
        },
      },
      {
        kicker: 'Test strategy',
        big: 'Seven modules',
        line: 'Compliance expectations, turned into an executable testing program.',
        art: 'list',
        head: 'Agree what passes before testing starts',
        body: [
          'The strategy set entry and exit criteria, and what counts as acceptable evidence for each scenario. It covered both merchant-facing and admin-facing modules.',
          'Scope stayed on payment readiness to reduce risk and ambiguity.',
        ],
        facts: [
          ['Modules', 'Invoice, payment, dashboard, fraud detection controls, user management, and reporting.'],
          ['Internal control', 'Adjustment balance.'],
          ['Operating model', 'Testing tools and ways of working were defined too.'],
        ],
        figure: {
          src: `${dir}Screenshot%202026-01-17%20at%2019.30.16.png`,
          width: 907,
          height: 518,
          caption: 'Test cases for merchant, admin, and API flows, positive and negative.',
        },
      },
      {
        kicker: 'Fraud detection',
        big: 'Four rules',
        line: 'Volume spikes, odd hours, dormant merchants, and high-value payouts.',
        art: 'shield',
        head: 'Each fraud rule has a code, a condition, and a trigger',
        body: [
          'Fraud detection controls were part of the test strategy. Two rules run in real time, one in a daily batch, and one 30 minutes before closing.',
        ],
        facts: [
          ['VEL_SPIKE', "A sudden surge in a merchant's transaction volume, relative to its history and average amount. Real-time."],
          ['ODD_HOURS', 'Follows the VEL_SPIKE rules, using average times from history. Real-time.'],
          ['DORMANT', 'A merchant inactive for 6 months or more. Daily batch.'],
          ['HIGH_VALUE_DISB', 'Payouts to the same beneficiary account that add up to IDR 500 million or more in a day. 30 minutes before closing.'],
        ],
        figure: {
          src: `${dir}Screenshot%202026-01-17%20at%2019.32.52.png`,
          width: 631,
          height: 626,
          caption: 'Who is responsible, accountable, consulted, and informed for each fraud activity.',
        },
      },
      {
        kicker: 'UAT',
        big: 'Evidence pack',
        line: 'Scenarios and proof, prepared for audit review.',
        art: 'record',
        head: 'Every test case points to its evidence',
        body: ['The goal was a set of UAT scenarios and an evidence pack that could withstand audit review.'],
        facts: [
          ['Coverage', 'Debit card, virtual account, and e-wallet flows, with positive and negative scenarios.'],
          ['Scenario index', 'Links each test case to preconditions, steps, expected results, and actual results.'],
          ['Evidence', 'Sanitized screenshots and API logs, where appropriate.'],
          ['Defects', 'Deviations are referenced, with resolution notes.'],
        ],
        figure: {
          src: `${dir}uat-evidence-redacted.png`,
          width: 1016,
          height: 319,
          caption: 'UAT evidence pack: expected result, actual result, and status for each case. Form values covered.',
        },
      },
      {
        kicker: 'The hardest part',
        big: 'Map the proof',
        line: 'Link each critical step to the evidence it should leave.',
        art: 1,
        head: 'First, agree what counts as evidence',
        body: [
          'Some flows did not consistently generate what auditors typically expect, such as stable IDs, complete event logs, or reliable state transitions. I made three moves.',
        ],
        facts: [
          ['Standardize', 'By scenario type, such as UI proof, API proof, and log proof.'],
          ['Map', 'Link each critical step to its expected evidence, then mark whether it exists and what needs fixing.'],
          ['Prioritize', 'Evidence gaps became a prioritized observability backlog.'],
        ],
      },
      {
        kicker: 'The outcome',
        big: 'Under review',
        line: 'Submitted to Bank Indonesia. The review is ongoing.',
        art: 3,
        head: 'Submitted, with a roadmap for the gaps',
        body: [
          'The submission documentation, testing strategy, and UAT evidence were packaged for PJP review.',
          'Shared reference artifacts reduced ambiguity across teams. Missing evidence points were identified and prioritized into a roadmap.',
        ],
        next: [
          ['Payment Intents', 'Would give one lifecycle across payment methods, including asynchronous flows.'],
          ['Evidence by design', 'Make evidence a product requirement, not something assembled after the fact.'],
          ['Traceability', 'A matrix from requirement to control, test cases, and evidence.'],
          ['Versions', 'Tag flows and evidence, so reviewers understand changes over time.'],
        ],
      },
    ],
  },
  {
    slug: 'disbursement-scaling',
    name: 'Payouts',
    company: 'Doitpay',
    year: '2025',
    color: '#c07a12',
    motif: 'fork',
    meta: [
      ['Role', 'Product Manager, leading delivery across Engineering, Operations, and Compliance'],
      ['Theme', 'Making payouts reliable and controllable as volume grows'],
      ['Success metrics', 'Reliability and success rate'],
      ['Status', 'Multi-provider routing is live'],
    ],
    cards: [
      {
        kicker: 'The problem',
        big: 'Provider risk',
        line: 'Reliability issues often come from depending on one provider.',
        art: 0,
        head: 'Paying money out is high risk',
        body: [
          'In early-stage systems, payout reliability issues often come from single-provider dependency, fluctuating limits, inconsistent balances, and manual handling when exceptions happen.',
          'The goal was to increase reliability while keeping operations in control, and data structures clean enough to audit and evolve.',
        ],
        facts: [
          ['Coverage', 'Initial provider coverage and capacity were limited.'],
          ['Selection', 'Choosing a provider had to be deterministic and explainable.'],
          ['Exceptions', 'Operations needed safe handling when automation cannot resolve a case.'],
        ],
      },
      {
        kicker: 'Activation',
        big: 'More than one',
        line: 'A business can have multiple active payout providers.',
        art: 'toggle',
        head: 'Redundancy starts with configuration',
        body: [
          'The configuration model that shipped lets one business have multiple active disbursement providers.',
          'It was the foundation for the reliability work, because routing could now shift based on provider readiness and capacity.',
        ],
        facts: [
          ['On or off', 'A simple toggle sets each provider active or inactive.'],
          ['Admin workflow', 'A clear way to view and maintain provider configuration per business.'],
        ],
        figure: {
          src: `${dir}activation%20provider%20flow.png`,
          width: 2277,
          height: 1440,
          caption: 'Provider activation flow, with validation and an audit trail. Select to enlarge.',
        },
      },
      {
        kicker: 'Routing',
        big: 'Four rules',
        line: 'Active, sufficient limit, sufficient balance, then priority.',
        art: 'filter',
        head: 'Pick the provider the same way every time',
        body: [
          'Routing checks four rules in order. Each rule can be switched on or off per business, and routing bypasses any rule that is off.',
          'Consistent, repeatable selection reduces operational firefighting.',
        ],
        facts: [
          ['1. Active', 'The provider is active for the business.'],
          ['2. Limit', 'Its limit covers the payout.'],
          ['3. Balance', 'Its balance covers the payout.'],
          ['4. Priority', 'High, medium, or low, among the providers left.'],
          ['No match', 'If no provider is eligible, the router returns an error.'],
        ],
        figure: {
          src: `${dir}routing%20logic.png`,
          width: 2277,
          height: 1440,
          caption: 'Routing logic, including the case where no provider is eligible. Select to enlarge.',
        },
      },
      {
        kicker: 'Exceptions',
        big: 'By hand, safely',
        line: 'A controlled way for operations to resolve payout exceptions.',
        art: 'alert',
        head: 'Payout exceptions are inevitable',
        body: [
          'The work included an internal reconciliation workflow, aligned to how operations triage cases. It is meant to reduce time to resolution while keeping changes structured and reviewable.',
        ],
        facts: [
          ['Three tabs', 'Pending Disbursement, Disbursement Approval, and Disbursement History.'],
          ['Four statuses', 'Pending, In Review, Success, and Failed.'],
        ],
      },
      {
        kicker: 'Policy and data',
        big: 'Account match',
        line: 'Payouts must go to the registered business bank account.',
        art: 'lock',
        head: 'Fewer ways to misdirect a payout',
        body: ['The payout bank account must match the registered business bank account. The policy reduces fraud and the room for operational error.'],
        facts: [
          ['Room to grow', 'One provider can have multiple source accounts, so growth needs no workarounds.'],
          ['Restricted changes', 'Source accounts can be created, read, and updated. No delete and no bulk import, to preserve control and auditability.'],
        ],
      },
      {
        kicker: 'The outcome',
        big: 'Live routing',
        line: 'Multi-provider routing is live.',
        art: 2,
        head: 'Routing steers away from providers that fail checks',
        body: ['The work set out to improve payout reliability and reduce single-provider dependency.'],
        facts: [
          ['Reliability', 'Increased through redundancy and deterministic routing across providers.'],
          ['Success rate', 'Improved by routing away from providers that fail eligibility checks.'],
          ['Operations', 'Less ambiguity, with a clear internal workflow for exceptions and status resolution.'],
        ],
        next: [
          ['Explain routing', 'Show which provider was selected and which rules applied.'],
          ['Decision log', 'One routing record per payout attempt, with correlation ID, selected provider, rule outcomes, and timestamps.'],
          ['Automation', 'Reconcile common mismatches automatically, and keep manual handling for true exceptions.'],
        ],
      },
    ],
  },
  {
    slug: 'e-wallet-integration',
    name: 'E-wallet',
    company: 'Doitpay',
    year: '2025',
    color: '#8d3a78',
    motif: 'trip',
    meta: [
      ['Role', 'Product Manager, leading delivery across Engineering, QA, Operations, and Compliance'],
      ['Theme', 'A reliable e-wallet checkout with strong status consistency'],
      ['Checkout', 'Redirect and jump-app only'],
      ['Confirmation', 'Provider callback and merchant webhooks, without polling'],
    ],
    cards: [
      {
        kicker: 'The problem',
        big: 'Out of sight',
        line: 'The customer leaves checkout to authorize in another app.',
        art: 0,
        head: 'The customer leaves, and the status has to follow',
        body: [
          'E-wallet payments are asynchronous and user driven. The customer authorizes payment in a provider app, then the system must converge to a final status reliably.',
        ],
        facts: [
          ['Callbacks', 'Provider callbacks can be delayed, duplicated, or missing.'],
          ['Timing', 'Confirmation happens outside merchant control.'],
          ['Merchants', 'Some expect near real-time updates, so webhook delivery has to be reliable.'],
        ],
      },
      {
        kicker: 'Checkout',
        big: 'One call',
        line: 'A single create payment call returns the redirect.',
        art: 1,
        head: 'An integration pattern that can scale across providers',
        body: ['I standardized the redirect checkout, so merchants get one consistent integration pattern.'],
        facts: [
          ['Redirect', 'One create payment call returns a redirect to the e-wallet app.'],
          ['Reference', 'Merchants get back a stable internal transaction reference.'],
          ['Expiry', 'Clear behavior, so merchants can guide customers when a payment is no longer valid.'],
        ],
        figure: {
          src: `${dir}image-20241115-085811.png`,
          width: 769,
          height: 842,
          caption: 'E-wallet payment flow, from access token to payment status. Select to enlarge.',
        },
      },
      {
        kicker: 'State model',
        big: 'Five states',
        line: 'Created, pending, paid, failed, and expired.',
        art: 'dots',
        head: 'Fewer states, less edge case confusion',
        body: ['I enforced a small set of canonical states to reduce ambiguity: CREATED, PENDING, PAID, FAILED, and EXPIRED.'],
        facts: [
          ['Merchants', 'Can build simpler logic.'],
          ['Operations', 'Can reason about stuck payments faster.'],
        ],
      },
      {
        kicker: 'Confirmation',
        big: 'No polling',
        line: 'Provider callbacks and merchant webhooks instead.',
        art: 'signal',
        head: 'Polling can exhaust resources at scale',
        body: ['A webhook-based approach reduces system load while still delivering reliable status convergence.'],
        facts: [
          ['Verify', 'Check callback authenticity and payload integrity.'],
          ['Duplicates', 'Idempotency handles them safely, and the final state is written once.'],
          ['Notify', 'Merchants get payment.paid, payment.failed, or payment.expired, with retries, backoff, and replay-safe delivery.'],
          ['Fallback', 'A status query endpoint for checks the merchant starts.'],
        ],
      },
      {
        kicker: 'Operations',
        big: 'A paper trail',
        line: 'The same three identifiers on every transition.',
        art: 'record',
        head: 'An evidence contract for each transition',
        body: ['To support troubleshooting and audit evidence, I aligned on what every transition should leave behind.'],
        facts: [
          ['Identifiers', 'order_id, txn_id, and provider_ref.'],
          ['Alerts', 'Pending payments older than a threshold.'],
          ['Signals', 'Callback verification failures and mismatches.'],
          ['Search', 'Dashboard lookup by txn_id and provider_ref.'],
        ],
      },
      {
        kicker: 'The outcome',
        big: 'One final state',
        line: 'Verified callbacks, and webhooks that retry.',
        art: 2,
        head: 'Designed so each payment reaches one final state',
        body: ['The design assumes provider callbacks can be delayed, duplicated, or missing.'],
        facts: [
          ['Reliability', 'Improved through verified provider callbacks and reliable webhook delivery.'],
          ['Duplicates', 'Lower risk of double processing, with idempotent updates keyed by provider references.'],
          ['Integration', 'A consistent redirect flow with clear terminal states.'],
        ],
        next: [
          ['Merchant timeline', 'Show key checkpoints and webhook delivery attempts for each transaction.'],
          ['Event record', 'Emit a structured record for every status change, with its reason and source.'],
          ['Reconciliation', 'Run periodic checks for cases where provider and internal status diverge.'],
        ],
      },
    ],
  },
  {
    slug: 'refunds-experience',
    name: 'Refunds',
    company: 'Kanggo',
    year: '2023',
    color: '#e2512a',
    motif: 'loop',
    meta: [
      ['Role', 'Product Manager: scoped the MVP, defined the launch bar with design and engineering, and planned the staged rollout with Customer Support'],
      ['Success metrics', 'Worker likelihood to continue and retention, and support cost per refund case'],
      ['Status', 'Shipped, the dominant refunds channel within 2 weeks of full rollout'],
    ],
    note: "I can't show the graphs. That data stays with Kanggo. Happy to describe the numbers at a high level.",
    cards: [
      {
        kicker: 'The problem',
        big: 'Email only',
        line: 'When a project went bad, workers had to email for a refund.',
        art: 0,
        head: 'Refunds were slow, inconsistent, and stingy',
        body: [
          'On Kanggo, workers find projects through the marketplace. A project can go bad when the customer cancels, the same lead reaches two workers, the brief changes, or it breaks our terms.',
          'The only way to ask for a refund was to email support.',
        ],
        facts: [
          ['Workers', "Didn't get refunded for many bad projects, even some where the customer never viewed their response. The policy read as unfair."],
          ['Support agents', 'Felt they had to grant refunds even when the policy said no. Their performance reviews were tied to it.'],
          ['The company', 'Saw low likelihood to continue and high chargebacks. No central team owned refund evaluation.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Yes by default',
        line: 'Grant refunds by default, and watch for abuse.',
        art: 1,
        head: 'We picked refunds by default',
        body: ["We weighed three options. The MVP's job was to build the infrastructure that made the third one real."],
        facts: [
          ['Stay stingy', 'Rejected. Workers already saw the policy as unfair, and scrutinizing every case cost ops time.'],
          ['Demand proof', "Rejected. It tells workers we don't trust them, and agents still go through every case by hand."],
          ['Default to yes', 'Picked. More refunds go out. In exchange, less ops time, and a frustration point turned into a way to retain workers.'],
        ],
      },
      {
        kicker: 'What I delivered',
        big: 'In the app',
        line: 'Refund requests moved from email into the mobile app.',
        art: 'phone',
        head: 'An in-product flow and a semi-automated review',
        body: ['Kickoff was in November, and full rollout came by early March. End to end, it took about four months.'],
        facts: [
          ['Team', 'A five-person workstream across engineering, design, and legal built the refund flow.'],
          ['Tracking', 'A new backend for refunds and their status, wired to Qontak so support could track cases.'],
          ['Review', 'A dedicated refunds team, aligned with Trust & Safety, and a V0 policy that leadership signed off on.'],
          ['Training', 'Agents were trained before rollout.'],
        ],
      },
      {
        kicker: 'Challenges',
        big: '5% to 100%',
        line: 'Four stages, so support could watch volume and adjust staffing.',
        art: 'stairs',
        head: 'Getting to a launch that support could staff',
        body: ['Customer Support worried about refund volume after launch. We rolled out at 5%, 25%, 50%, then 100%.'],
        facts: [
          ['Design speed', 'The Q4 launch needed designs fast, so we tested MVP designs with a field officer instead of workers.'],
          ['Safety review', "Trust & Safety reviews all free-text responses, which we hadn't scoped. A working session settled process and SLA, with no new headcount."],
          ['Launch bar', 'With no frontend tech lead, nothing clearly defined what blocked launch. I set bug levels with design and engineering, from P0 to P2.'],
        ],
      },
      {
        kicker: 'The result',
        big: '53% vs 47%',
        line: 'Likelihood to continue, in-product vs email refunds.',
        art: 'bars',
        head: 'The dominant refunds channel within 2 weeks of full rollout',
        body: ['Worker likelihood to continue was 53% with in-product refunds and 47% with email refunds, at comparable grant rates.'],
        facts: [
          ['80%', 'Funnel completion.'],
          ['5+ a week', 'Refund requests.'],
          ['Guardrail', 'The revenue guardrail was not crossed.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'Only estimated',
        line: 'Support cost per refund case was never fully measured.',
        art: 3,
        head: 'We estimated the savings instead',
        body: ["I left the team at the end of Q1, so the rollout numbers come from the team's tracking."],
        facts: [
          ['~IDR 50M', 'A year in estimated savings. Small, because the company and the market were both early.'],
          ['Retention', 'Not examined at launch. It rose ~5% after a later, significant policy change (price assurance).'],
        ],
        next: [
          ['Scope', 'Define the MVP with engineering earlier, before committing.'],
          ['Feedback', 'Run product review earlier, with the broader product development team.'],
          ['Analytics', 'Get the resources to measure outcomes properly, instead of estimating them.'],
        ],
      },
    ],
  },
]

export const getPack = (slug: string) => packs.find((p) => p.slug === slug)
