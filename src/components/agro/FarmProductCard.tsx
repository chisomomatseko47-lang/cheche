'use client'

import Image from 'next/image'

import { formatZMW, getWhatsAppLink } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'
import type { FarmProduct } from '@/types'

export default function FarmProductCard({ product }: { product: FarmProduct }) {
  const addCartItem = useAppStore((state) => state.addCartItem)

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative aspect-[4/3] bg-agro-light">
        <Image
          src={product.images[0] || '/images/agro/maize.jpg'}
          alt={product.name}
          fill
          className="object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-agro-primary px-2 py-1 text-xs font-semibold text-white">
          {product.category}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <h3 className="font-heading text-lg font-bold text-zambia-black">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-gray-600">{product.description}</p>
        <p className="text-xl font-bold text-agro-primary">
          {product.price > 0 ? formatZMW(product.price) : 'Contact for Price'}
          {product.price > 0 ? <span className="ml-1 text-sm font-normal text-gray-600">/ {product.unit}</span> : null}
        </p>
        <p className="text-sm text-gray-700">
          Min order: {product.minOrder} {product.unit}
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() =>
              addCartItem({
                productId: product.id,
                name: product.name,
                unit: product.unit,
                price: product.price,
                quantity: product.minOrder,
                image: product.images[0] || '',
              })
            }
            className="rounded-lg border border-agro-primary px-3 py-2 text-sm font-semibold text-agro-primary hover:bg-agro-light"
          >
            Add to Order
          </button>
          <a
            href={getWhatsAppLink(`Hi Chiseche Agro, I want ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-green-700"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}
