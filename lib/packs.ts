/**
 * Card packs, one per case study. Every line is condensed from the matching
 * file in content/case-studies. Nothing here may say more than the study does.
 */
export type PackMotif = 'link' | 'lens' | 'fork' | 'trip' | 'loop'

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
        head: 'It had to grow without getting harder to use',
        facts: [
          ['Repeat billing', 'Merchants bill the same items repeatedly.'],
          ['Teams', 'Merchants run multi-person teams.'],
          ['Own systems', 'They increasingly wanted to generate links from these.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Snapshot',
        line: 'A product is a template, not a source of truth.',
        head: 'Editing a product never rewrites a sent invoice',
        facts: [
          ['Why', 'Merchants re-typed the same item details on every link.'],
          ['Select', 'A product copies a snapshot into the invoice.'],
          ['Cut', 'Left out of the MVP: images, categories, variants, inventory, tax, and storefront.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'A platform',
        line: 'From a link generator to something merchants integrate with.',
        head: 'Larger merchants can generate links from their own systems',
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
          ['Support', 'Any drop in tickets after splitting the two time limits.'],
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
    cards: [
      {
        kicker: 'The problem',
        big: 'Evidence gaps',
        line: 'The system missed some data that audits typically expect.',
        head: 'An early-stage company with a high audit bar',
        facts: [
          ['Flows', 'Still changing during the period.'],
          ['Evidence', 'Incomplete event capture and inconsistent identifiers.'],
          ['Time', 'Tight, and extended by late submission timing and evidence work.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Map the proof',
        line: 'Link each critical step to the evidence it should leave.',
        head: 'First, agree what counts as evidence',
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
        head: 'Documentation, test strategy, and UAT evidence, packaged',
        facts: [
          ['~6 months', 'Approximate length of the initiative.'],
          ['7 modules', 'In the test strategy, including invoice, payment, and fraud controls.'],
          ['3 methods', 'Debit card, virtual account, and e-wallet, in UAT.'],
        ],
      },
      {
        kicker: 'Next',
        big: 'By design',
        line: 'Evidence should not be assembled after the fact.',
        head: 'Make evidence consistent by design',
        facts: [
          ['Payment Intents', 'Would give one lifecycle across payment methods.'],
          ['Traceability', 'From requirement to control, test case, and evidence.'],
          ['Versions', 'Tag flows and evidence, so reviewers see what changed.'],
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
        big: 'Provider risk',
        line: 'Reliability issues often come from depending on one provider.',
        head: 'Paying money out is high risk',
        facts: [
          ['Limits', 'Fluctuating limits and inconsistent balances are common causes too.'],
          ['By hand', 'So is manual handling when exceptions happen.'],
          ['Coverage', 'Initial bank coverage was limited.'],
        ],
      },
      {
        kicker: 'The decision',
        big: 'Four rules',
        line: 'Active, sufficient limit, sufficient balance, then priority.',
        head: 'Pick the provider the same way every time',
        facts: [
          ['Priority', 'High, medium, or low, checked last.'],
          ['Per business', 'Each rule can be switched on or off.'],
          ['Repeatable', 'Consistent selection means less firefighting.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'Live routing',
        line: 'Multi-provider routing is live.',
        head: 'Routing steers away from providers that fail checks',
        facts: [
          ['Redundancy', 'One business can have multiple active providers.'],
          ['On or off', 'Each provider can be set active or inactive.'],
          ['Account match', 'The payout account must match the registered business account.'],
        ],
      },
      {
        kicker: 'Next',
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
        head: 'Polling can exhaust resources at scale',
        facts: [
          ['5 states', 'Created, pending, paid, failed, expired.'],
          ['Duplicates', 'Handled safely, with the final state written once.'],
          ['Fallback', 'A status query endpoint merchants can call.'],
        ],
      },
      {
        kicker: 'The result',
        big: 'One final state',
        line: 'Verified callbacks, and webhooks that retry.',
        head: 'Designed so each payment reaches one final state',
        facts: [
          ['1 call', 'Creates the payment and returns the redirect.'],
          ['Verified', 'Callback authenticity and payload integrity.'],
          ['3 events', 'payment.paid, payment.failed, payment.expired.'],
        ],
      },
      {
        kicker: 'Next',
        big: 'Show the trail',
        line: 'I would give merchants a timeline for each transaction.',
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
          ['Demand proof', "Rejected. It tells workers we don't trust them."],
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
          ['End of Q1', "I left the team. The rollout numbers come from the team's tracking."],
        ],
      },
    ],
  },
]

export const getPack = (slug: string) => packs.find((p) => p.slug === slug)
