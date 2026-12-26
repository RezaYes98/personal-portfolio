import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/reveal'
import { getCaseStudies } from '@/lib/markdown'
import { packImages } from '@/lib/pack-images'
import { format } from 'date-fns'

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
        <div className="space-y-4 sm:space-y-6">
          {caseStudies.map((caseStudy, i) => {
            const { frontmatter, slug } = caseStudy
            const href = frontmatter.external_url || `/case-studies/${slug}`
            const isExternal = !!frontmatter.external_url
            const image = packImages[slug]

            return (
              <Reveal key={slug} index={3 + i}>
                <article className="group card-study card-pack transition-colors duration-200 hover:bg-stone">
                  <Link
                    href={href}
                    {...(isExternal
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="flex items-center gap-4 rounded-[20px] p-4 sm:gap-6 sm:p-6"
                  >
                    {image && (
                      <Image
                        src={image}
                        alt=""
                        sizes="(max-width: 639px) 96px, 128px"
                        className="card-pack-image h-auto w-24 shrink-0 sm:w-32"
                      />
                    )}
                    <div className="min-w-0">
                      <time className="t-micro mb-2 block text-smoke">
                        {format(new Date(frontmatter.date), 'MMM yyyy')}
                      </time>
                      <h3 className="t-card-title mb-2 text-ink">
                        {frontmatter.title}
                      </h3>
                      <p className="t-card-desc text-smoke">
                        {frontmatter.description}
                      </p>
                    </div>
                  </Link>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
