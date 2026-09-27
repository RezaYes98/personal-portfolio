import Link from 'next/link'
import { CoversHover } from '@/components/covers-hover'
import { Reveal } from '@/components/reveal'
import { getCaseStudies } from '@/lib/markdown'
import { format } from 'date-fns'

const COVERS: Record<string, string> = {
  'merchant-payments-platform': '/covers/merchant-cover.svg',
  'pjp2-compliance': '/covers/pjp-cover.svg',
  'disbursement-scaling': '/covers/disbursement-cover.svg',
  'e-wallet-integration': '/covers/ewallet-cover.svg',
  'refunds-experience': '/covers/refunds-cover.svg',
}

export default function HomePage() {
  const caseStudies = getCaseStudies()

  return (
    <div>
      <section className="mb-16 grid gap-8">
        <Reveal>
          <p className="t-display text-ink">
            I'm a product manager and builder. Currently working at{' '}
            <a
              href="https://doitpay.co"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-stone underline-offset-4 transition-colors hover:decoration-smoke"
            >
              Doitpay
            </a>{' '}
            on payment infrastructure.
          </p>
        </Reveal>
        <Reveal index={1}>
          <div>
            <p className="t-body mb-4 text-smoke">
              The work so far: payment gateways, disbursement systems,
              integrations, and the regulatory side of moving other people's
              money. Lately, that's meant preparing Doitpay's Bank Indonesia PJP
              Category 1 Bundle 2 submission.
            </p>
            <p className="t-body text-smoke">
              This site is the record: case studies with the constraints, the
              decisions, and the numbers (including the ones that never got
              measured), plus an essay on product and systems.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mb-16">
        <Reveal index={2}>
          <h2 className="t-page mb-8">Case Studies</h2>
        </Reveal>
        <CoversHover
          items={caseStudies.map((cs) => ({
            imageSrc: COVERS[cs.slug] ?? '/covers/merchant-cover.svg',
            alt: '',
          }))}
        >
          {caseStudies.map((caseStudy, i) => {
            const { frontmatter, slug } = caseStudy
            const href = frontmatter.external_url || `/case-studies/${slug}`
            const isExternal = !!frontmatter.external_url

            return (
              <div key={slug} data-cover-index={i}>
              <Reveal index={3 + i}>
                <article className="card-study transition-colors duration-200 hover:bg-stone">
                  <a
                    href={href}
                    {...(isExternal
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group block"
                  >
                    <div className="mb-2 flex items-baseline justify-between gap-4">
                      <h3 className="t-card-title text-ink">
                        {frontmatter.title}
                      </h3>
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
              </Reveal>
              </div>
            )
          })}
        </CoversHover>
      </section>
    </div>
  )
}
