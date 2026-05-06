import { ShieldCheck } from 'lucide-react'

import type { TrustBadge } from '@/types'

export default function TrustBadgeGrid({ badges }: { badges: TrustBadge[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {badges.map((badge) => (
        <div key={badge.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-sky">
            <ShieldCheck className="h-5 w-5 text-brand-blue" />
          </div>
          <p className="font-semibold text-zambia-black">{badge.title}</p>
          <p className="text-sm text-gray-600">{badge.subtitle}</p>
        </div>
      ))}
    </div>
  )
}
