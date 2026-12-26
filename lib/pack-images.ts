import type { StaticImageData } from 'next/image'
import merchant from '@/public/packs/merchant-payments-platform.png'
import compliance from '@/public/packs/pjp2-compliance.png'
import payouts from '@/public/packs/disbursement-scaling.png'
import ewallet from '@/public/packs/e-wallet-integration.png'
import refunds from '@/public/packs/refunds-experience.png'

// Sealed packs, rendered from the real 3D scene. Imported, not referenced by
// path, so a redrawn pack gets a new URL.
export const packImages: Record<string, StaticImageData> = {
  'merchant-payments-platform': merchant,
  'pjp2-compliance': compliance,
  'disbursement-scaling': payouts,
  'e-wallet-integration': ewallet,
  'refunds-experience': refunds,
}
