'use client'

import { useMemo, useState } from 'react'

import SectionTitle from '@/components/shared/SectionTitle'
import { farmProducts } from '@/lib/data'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'

export default function AgroSubscriptionPage() {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [frequency, setFrequency] = useState<'WEEKLY' | 'BI_WEEKLY' | 'MONTHLY'>('WEEKLY')

  const selectedProducts = farmProducts.filter((product) => selectedIds.includes(product.id))
  const subtotal = useMemo(() => selectedProducts.reduce((acc, item) => acc + Math.max(0, item.price), 0), [selectedProducts])
  const discountRate = 0.1
  const total = subtotal * (1 - discountRate)

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]))
  }

  const sendSubscription = () => {
    const lines = selectedProducts.map((item) => `- ${item.name}`).join('\n')
    const message = `Subscription request\nFrequency: ${frequency}\nItems:\n${lines}\nEstimated box value: ${formatZMW(total)}`
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <SectionTitle title="Build Your Weekly Box" subtitle="Select products, set your delivery frequency, and activate subscription support." />
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {farmProducts.map((product) => (
            <button
              key={product.id}
              onClick={() => toggleProduct(product.id)}
              className={`rounded-xl border p-3 text-left ${selectedIds.includes(product.id) ? 'border-agro-primary bg-agro-light' : 'border-gray-200 bg-white'}`}
            >
              <p className="font-semibold">{product.name}</p>
              <p className="text-sm text-gray-600">{product.category}</p>
            </button>
          ))}
        </section>

        <aside className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h3 className="font-heading text-xl font-bold">Subscription summary</h3>
          <label className="block text-sm text-gray-700">
            Frequency
            <select value={frequency} onChange={(e) => setFrequency(e.target.value as typeof frequency)} className="mt-1 w-full rounded-lg border-gray-300">
              <option value="WEEKLY">Weekly</option>
              <option value="BI_WEEKLY">Bi-weekly</option>
              <option value="MONTHLY">Monthly</option>
            </select>
          </label>
          <p className="text-sm text-gray-600">Subscriber discount: 10%</p>
          <p className="text-sm text-gray-600">Selected items: {selectedProducts.length}</p>
          <p className="font-heading text-2xl font-bold text-agro-primary">{formatZMW(total)}</p>
          <button onClick={sendSubscription} disabled={!selectedProducts.length} className="w-full rounded-lg bg-green-600 px-4 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50">
            Start Subscription via WhatsApp
          </button>
        </aside>
      </div>
    </main>
  )
}
