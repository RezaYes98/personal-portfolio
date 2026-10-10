import { getCaseStudies } from '@/lib/markdown'
import { format } from 'date-fns'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Case Studies - Reza Nur',
  description:
    'Product management case studies covering fintech infrastructure, payments, compliance, and operational systems.',
}

export default function CaseStudiesPage() {
  const caseStudies = getCaseStudies()

  return (
    <div>
      <h1 className="t-page mb-12">Case Studies</h1>
      <div className="space-y-8">
        {caseStudies.map((caseStudy) => {
          const { frontmatter, slug } = caseStudy
          const href = frontmatter.external_url || `/case-studies/${slug}`
          const isExternal = !!frontmatter.external_url

          return (
            <article key={slug} className="card-study transition-colors duration-200 hover:bg-stone">
              <a
                href={href}
                {...(isExternal
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="group block"
              >
                <div className="mb-2 flex items-baseline justify-between gap-4">
                  <h2 className="t-card-title text-ink">{frontmatter.title}</h2>
                  <time className="t-micro shrink-0 text-smoke">
                    {format(new Date(frontmatter.date), 'MMM yyyy')}
                  </time>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <p className="t-card-desc text-smoke">
                    {frontmatter.description}
                  </p>
                  <span className="shrink-0 text-smoke transition-colors group-hover:text-graphite">
                    →
                  </span>
                </div>
              </a>
            </article>
          )
        })}
      </div>
    </div>
  )
}
