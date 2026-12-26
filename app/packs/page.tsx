import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { packs } from '@/lib/packs'
import merchant from '@/public/packs/merchant-payments-platform.png'
import compliance from '@/public/packs/pjp2-compliance.png'
import payouts from '@/public/packs/disbursement-scaling.png'
import ewallet from '@/public/packs/e-wallet-integration.png'
import refunds from '@/public/packs/refunds-experience.png'
import './packs.css'

// Imported, not referenced by path, so a redrawn pack gets a new URL.
const images: Record<string, typeof merchant> = {
  'merchant-payments-platform': merchant,
  'pjp2-compliance': compliance,
  'disbursement-scaling': payouts,
  'e-wallet-integration': ewallet,
  'refunds-experience': refunds,
}

export const metadata: Metadata = {
  title: 'Packs - Reza Nur',
  description: 'Five case studies as card packs.',
}

export default function PacksPage() {
  return (
    <div>
      <h1 className="t-page mb-12">Packs</h1>
      <ul className="pack-shelf">
        {packs.map((pack) => (
          <li key={pack.slug}>
            <Link href={`/packs/${pack.slug}`} className="block">
              <Image
                src={images[pack.slug]}
                alt=""
                sizes="(max-width: 859px) 45vw, 210px"
                className="h-auto w-full"
              />
              <span className="t-card-title block text-center">{pack.name}</span>
              <span className="t-micro block text-center text-smoke">
                {pack.company}, {pack.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
