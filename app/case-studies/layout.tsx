import type { ReactNode } from 'react'
import { QueueShell } from '@/components/pack/queue'
import { packs } from '@/lib/packs'
import merchant from '@/public/packs/merchant-payments-platform.png'
import compliance from '@/public/packs/pjp2-compliance.png'
import payouts from '@/public/packs/disbursement-scaling.png'
import ewallet from '@/public/packs/e-wallet-integration.png'
import refunds from '@/public/packs/refunds-experience.png'
import '@/components/pack/pack.css'

// Imported, not referenced by path, so a redrawn pack gets a new URL.
const images: Record<string, typeof merchant> = {
  'merchant-payments-platform': merchant,
  'pjp2-compliance': compliance,
  'disbursement-scaling': payouts,
  'e-wallet-integration': ewallet,
  'refunds-experience': refunds,
}

const items = packs.map(({ slug, name, company, year }) => ({ slug, name, company, year, image: images[slug] }))

// A layout, so the list stays in place while the study beside it changes.
export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return <QueueShell items={items}>{children}</QueueShell>
}
