'use client'

import Image from 'next/image'

import WhatsAppOrderForm from '@/components/agro/WhatsAppOrderForm'
import SectionTitle from '@/components/shared/SectionTitle'
import { formatZMW } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'

export default function AgroOrderPage() {
  const cartItems = useAppStore((state) => state.cartItems)
  const updateQty = useAppStore((state) => state.updateCartItemQty)
  const remove = useAppStore((state) => state.removeCartItem)

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0)

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <SectionTitle title="WhatsApp Order Checkout" subtitle="Review items, set delivery details, and send your order directly on WhatsApp." />
      <div className="grid gap-7 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="space-y-3">
          {cartItems.length ? (
            cartItems.map((item) => (
              <article key={item.productId} className="flex gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                <div className="relative h-20 w-24 overflow-hidden rounded">
                  <Image src={item.image || '/images/agro/maize.jpg'} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-zambia-black">{item.name}</p>
                  <p className="text-sm text-gray-600">{formatZMW(item.price)} / {item.unit}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <input type="number" min={1} value={item.quantity} onChange={(e) => updateQty(item.productId, Number(e.target.value))} className="w-20 rounded border-gray-300 text-sm" />
                    <button onClick={() => remove(item.productId)} className="rounded border border-gray-300 px-2 py-1 text-xs font-semibold text-gray-700">Remove</button>
                  </div>
                </div>
                <p className="text-sm font-semibold text-zambia-black">{formatZMW(item.price * item.quantity)}</p>
              </article>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-600">Your cart is empty. Add products from the Agro catalog.</div>
          )}
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-600">Order total</p>
            <p className="font-heading text-2xl font-bold text-agro-primary">{formatZMW(total)}</p>
          </div>
        </section>
        <WhatsAppOrderForm items={cartItems} />
      </div>
    </main>
  )
}
