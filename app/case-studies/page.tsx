import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getCaseStudy } from '@/lib/markdown'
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

export const metadata: Metadata = {
  title: 'Case Studies - Reza Nur',
  description:
    'Product management case studies covering fintech infrastructure, payments, compliance, and operational systems.',
}

export default function CaseStudiesPage() {
  return (
    <div>
      <h1 className="t-page mb-12">Case Studies</h1>
      <ul className="pack-shelf">
        {packs.map((pack) => (
          <li key={pack.slug}>
            <Link href={`/case-studies/${pack.slug}`} className="block">
              <Image
                src={images[pack.slug]}
                alt=""
                sizes="(max-width: 859px) 45vw, 210px"
                className="h-auto w-full"
              />
              <span className="t-card-desc block px-2">{getCaseStudy(pack.slug).frontmatter.title}</span>
              <span className="t-micro mt-2 block px-2 text-smoke">
                {pack.company}, {pack.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
