import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PackViewer } from '@/components/pack/pack-viewer'
import { getCaseStudy } from '@/lib/markdown'
import { getPack, packs } from '@/lib/packs'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return packs.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  if (!getPack(slug)) return { title: 'Case Study Not Found' }
  const { title, description, date, tags } = getCaseStudy(slug).frontmatter

  return {
    title: `${title} - Reza Nur`,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: date,
      authors: ['Reza Nur'],
      tags,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const pack = getPack(slug)
  if (!pack) notFound()
  const { title, description } = getCaseStudy(slug).frontmatter
  const next = packs[packs.indexOf(pack) + 1]

  return (
    <PackViewer
      key={slug}
      pack={pack}
      title={title}
      description={description}
      next={next ? { slug: next.slug, name: next.name } : null}
    />
  )
}
