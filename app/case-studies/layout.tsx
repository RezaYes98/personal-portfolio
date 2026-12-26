import type { ReactNode } from 'react'
import { QueueShell } from '@/components/pack/queue'
import { packImages } from '@/lib/pack-images'
import { packs } from '@/lib/packs'
import '@/components/pack/pack.css'

const items = packs.map(({ slug, name, company, year }) => ({ slug, name, company, year, image: packImages[slug] }))

// A layout, so the list stays in place while the study beside it changes.
export default function CaseStudiesLayout({ children }: { children: ReactNode }) {
  return <QueueShell items={items}>{children}</QueueShell>
}
