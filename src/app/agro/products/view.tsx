'use client'

import { useMemo, useState } from 'react'

import FarmProductCard from '@/components/agro/FarmProductCard'
import SectionTitle from '@/components/shared/SectionTitle'
import { farmProducts } from '@/lib/data'
import type { ProductCategory } from '@/types'

const categories: { value: 'ALL' | ProductCategory; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'POULTRY', label: 'Poultry' },
  { value: 'LIVESTOCK', label: 'Livestock' },
  { value: 'AQUACULTURE', label: 'Aquaculture' },
  { value: 'CROPS', label: 'Crops' },
  { value: 'ORCHARD', label: 'Orchard' },
  { value: 'FORESTRY', label: 'Forestry' },
]

export default function AgroProductsClient({ query }: { query: string }) {
  const [active, setActive] = useState<'ALL' | ProductCategory>('ALL')

  const filtered = useMemo(
    () =>
      farmProducts
        .filter((item) => (active === 'ALL' ? true : item.category === active))
        .filter((item) => item.name.toLowerCase().includes(query.toLowerCase())),
    [active, query]
  )

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-agro-primary p-8 text-white shadow-soft">
        <SectionTitle title="Farm Fresh Products" subtitle="Direct from our Lusaka operations with WhatsApp-integrated ordering." />
      </section>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => (
          <button key={category.value} onClick={() => setActive(category.value)} className={`rounded-full px-4 py-2 text-sm font-semibold ${active === category.value ? 'bg-agro-primary text-white' : 'bg-white text-gray-700 border border-gray-200'}`}>
            {category.label}
          </button>
        ))}
      </div>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <FarmProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  )
}
