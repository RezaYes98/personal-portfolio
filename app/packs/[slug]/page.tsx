import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PackViewer } from '@/components/pack/pack-viewer'
import { getCaseStudy } from '@/lib/markdown'
import { getPack, packs } from '@/lib/packs'
import '../packs.css'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return packs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pack = getPack(slug)
  if (!pack) return {}
  return {
    title: `${pack.name} pack - Reza Nur`,
    description: getCaseStudy(slug).frontmatter.description,
  }
}

export default async function PackPage({ params }: Props) {
  const { slug } = await params
  const pack = getPack(slug)
  if (!pack) notFound()
  const { title, description } = getCaseStudy(slug).frontmatter
  const next = packs[(packs.indexOf(pack) + 1) % packs.length]

  return (
    <PackViewer
      key={slug}
      pack={pack}
      title={title}
      description={description}
      next={{ slug: next.slug, name: next.name }}
    />
  )
}
