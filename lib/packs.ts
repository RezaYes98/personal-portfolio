/**
 * Card packs, one per case study. Every line is condensed from the matching
 * file in content/case-studies; nothing here may say more than the study does.
 */
export type PackMotif = 'link' | 'check' | 'fork' | 'trip' | 'loop'

export interface PackCard {
  kicker: string
  big: string
  line: string
  head: string
  facts: [string, string][]
}

export interface Pack {
  slug: string
  name: string
  company: string
  year: string
  color: string
  motif: PackMotif
  cards: PackCard[]
}

export const packs: Pack[] = [
  {
    slug: 'merchant-payments-platform',
    name: 'Payments',
    company: 'Doitpay',
    year: '2026',
    color: '#1f7d55',
    motif: 'link',
    cards: [
      {
        kicker: 'The problem',
        big: 'One-shot tool',
        line: 'Type in an amount, generate a link, send it.',
        head: 'Payment Link started as a one-shot tool',
        facts: [
          ['Repeat billing', 'Merchants bill the same items repeatedly.'],
          ['Teams', 'Merchants run multi-person teams.'],
          ['Own systems', 'They wanted to generate links outside the dashboard.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Snapshot',
        line: 'A product is a template, not a source of truth.',
        head: 'Editing a product never rewrites a sent invoice',
        facts: [
          ['Select', 'A product copies a snapshot into the invoice.'],
          ['Edit', 'Invoices already sent to customers stay as they were.'],
          ['Cut', 'Images, categories, variants, inventory, tax, and storefront.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'A platform',
        line: 'From a link generator to something merchants integrate with.',
        head: 'From a link generator to a platform',
        facts: [
          ['Live', 'Invoicing and hosted checkout, in production.'],
          ['10+', 'Platform specs owned: checkout, API, roles, exports.'],
          ['SNAP', 'A public API on the Bank Indonesia standard.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'Measure sooner',
        line: 'I would instrument adoption earlier.',
        head: 'The numbers I would define before shipping',
        facts: [
          ['Reuse', 'Product reuse rate.'],
          ['API share', 'The share of links generated through the API.'],
          ['Support', 'Fewer tickets after the time-limit split.'],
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
    motif: 'check',
    cards: [
      {
        kicker: 'The problem',
        big: 'Evidence gaps',
        line: 'The system did not yet capture all the data audits expect.',
        head: 'An early-stage product, a high bar for audit',
        facts: [
          ['Flows', 'Still changing during the period.'],
          ['Evidence', 'Incomplete event capture and inconsistent identifiers.'],
          ['Time', 'Tight timelines, extended by evidence readiness work.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Map the proof',
        line: 'Link each critical step to the evidence it should leave.',
        head: 'Link each critical step to its evidence',
        facts: [
          ['Standard', 'UI proof, API proof, or log proof, by scenario type.'],
          ['Map', 'Mark whether the evidence exists, and what to fix.'],
          ['Backlog', 'Gaps became a prioritized observability backlog.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'Submitted',
        line: 'Submitted to Bank Indonesia and currently under review.',
        head: 'Submitted, and currently under review',
        facts: [
          ['~6 months', 'From start to submission readiness.'],
          ['7 modules', 'In the test strategy, from invoice to reporting.'],
          ['3 methods', 'Debit card, virtual account, and e-wallet, in UAT.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'By design',
        line: 'Evidence should not be assembled after the fact.',
        head: 'Make evidence consistent by design',
        facts: [
          ['Payment Intents', 'One lifecycle across payment methods.'],
          ['Traceability', 'From requirement to control, test case, and evidence.'],
          ['Versions', 'Tagged flows, so reviewers see what changed.'],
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
    cards: [
      {
        kicker: 'The problem',
        big: 'One provider',
        line: 'Reliability issues often come from depending on one provider.',
        head: 'Money out, with a single point of failure',
        facts: [
          ['Limits', 'Provider limits fluctuate and balances are inconsistent.'],
          ['Coverage', 'Initial bank coverage was limited.'],
          ['By hand', 'Exceptions needed manual handling.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Four rules',
        line: 'Active, sufficient limit, sufficient balance, then priority.',
        head: 'Pick the provider the same way every time',
        facts: [
          ['In order', 'Active, limit, balance, then priority.'],
          ['Per business', 'Each rule can be switched on or off.'],
          ['Repeatable', 'Consistent selection means less firefighting.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'Live routing',
        line: 'Multi-provider routing is live.',
        head: 'Multi-provider routing is live',
        facts: [
          ['Redundancy', 'One business can have multiple active providers.'],
          ['Eligibility', 'Payouts avoid providers that fail the checks.'],
          ['Exceptions', 'Pending, approval, and history, in one workflow.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'Show the why',
        line: 'The admin UI should explain which provider was selected.',
        head: 'Routing should explain itself',
        facts: [
          ['Admin UI', 'Show the provider selected and the rules applied.'],
          ['Decision log', 'One record per disbursement attempt.'],
          ['Automation', 'Keep manual handling for true exceptions.'],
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
    cards: [
      {
        kicker: 'The problem',
        big: 'Out of sight',
        line: 'The customer leaves checkout to authorize in another app.',
        head: 'The customer leaves, and the status has to follow',
        facts: [
          ['Callbacks', 'Can be delayed, duplicated, or missing.'],
          ['Timing', 'Outside merchant control.'],
          ['Merchants', 'Some expect near real-time updates.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'No polling',
        line: 'Provider callbacks and merchant webhooks instead.',
        head: 'Confirm by webhook, without polling',
        facts: [
          ['5 states', 'Created, pending, paid, failed, expired.'],
          ['Duplicates', 'Handled safely, with the final state written once.'],
          ['Fallback', 'A status query endpoint merchants can call.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'One final state',
        line: 'Verified callbacks and reliable webhook delivery.',
        head: 'Every payment converges on one final state',
        facts: [
          ['1 call', 'Creates the payment and returns the redirect.'],
          ['Verified', 'Callback authenticity and payload integrity.'],
          ['3 events', 'payment.paid, payment.failed, payment.expired.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'Show the trail',
        line: 'Merchants need a timeline for each transaction.',
        head: 'Make each transaction easier to debug',
        facts: [
          ['Record', 'A structured event for every status change.'],
          ['Timeline', 'Key checkpoints and webhook delivery attempts.'],
          ['Reconcile', 'Periodically, where provider and internal status diverge.'],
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
    cards: [
      {
        kicker: 'The problem',
        big: 'Email only',
        line: 'When a project went bad, workers had to email for a refund.',
        head: 'Slow, inconsistent, and stingy',
        facts: [
          ['Workers', 'Had no easy way to ask, and the policy read as unfair.'],
          ['Support', 'Felt they had to grant refunds even when the policy said no.'],
          ['The company', 'Saw low likelihood to continue and high chargebacks.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Yes by default',
        line: 'Grant refunds by default, and watch for abuse.',
        head: 'We picked refunds by default',
        facts: [
          ['Stay stingy', 'Rejected. Workers already saw the policy as unfair.'],
          ['Demand proof', 'Rejected. It tells workers we don\u2019t trust them.'],
          ['Default to yes', 'Picked. More refunds go out, for less ops time.'],
        ],
      },
      {
        kicker: 'The result',
        big: '53% vs 47%',
        line: 'Likelihood to continue, in-product vs email refunds.',
        head: 'The dominant refunds channel within 2 weeks of full rollout',
        facts: [
          ['Comparable', 'Grant rates in both groups.'],
          ['80%', 'Funnel completion.'],
          ['5+ a week', 'Refund requests.'],
        ],
      },
      {
        kicker: 'The gap',
        big: 'Only estimated',
        line: 'Support cost per refund case was never fully measured.',
        head: 'We estimated the savings instead',
        facts: [
          ['~IDR 50M', 'A year in savings. An estimate, not a measurement.'],
          ['Retention', 'Not examined at launch. It rose ~5% after a later, significant policy change.'],
          ['End of Q1', 'I left the team. The rollout numbers come from the team\u2019s tracking.'],
        ],
      },
    ],
  },
]

export const getPack = (slug: string) => packs.find((p) => p.slug === slug)
