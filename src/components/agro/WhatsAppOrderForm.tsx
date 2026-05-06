'use client'

import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { agroOrderSchema } from '@/lib/validators'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'
import type { CartItem } from '@/types'
import { useAppStore } from '@/store/useAppStore'

interface OrderFormValues {
  name: string
  phone: string
  address: string
  deliveryDate?: string
  notes?: string
}

export default function WhatsAppOrderForm({ items }: { items: CartItem[] }) {
  const [submitted, setSubmitted] = useState(false)
  const clearCart = useAppStore((state) => state.clearCart)

  const total = useMemo(
    () => items.reduce((acc, item) => acc + item.quantity * item.price, 0),
    [items]
  )

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrderFormValues>({
    resolver: zodResolver(agroOrderSchema),
  })

  const onSubmit = (values: OrderFormValues) => {
    const lines = items
      .map((item) => `- ${item.name}: ${item.quantity} ${item.unit} = ${formatZMW(item.quantity * item.price)}`)
      .join('\n')

    const message = [
      'Hello Chiseche Agro, I would like to order:',
      lines,
      '',
      `Delivery to: ${values.address}`,
      `Preferred date: ${values.deliveryDate || 'ASAP'}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.notes ? `Notes: ${values.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
    clearCart()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-5">
        <p className="font-semibold text-green-700">Order sent successfully. Our team will confirm via WhatsApp.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h3 className="font-heading text-xl font-bold text-zambia-black">Delivery details</h3>
      <input
        {...register('name')}
        placeholder="Full Name"
        className="w-full rounded-lg border-gray-300"
      />
      {errors.name ? <p className="text-xs text-red-600">{errors.name.message}</p> : null}

      <input
        {...register('phone')}
        placeholder="+260 97X XXX XXX"
        className="w-full rounded-lg border-gray-300"
      />
      {errors.phone ? <p className="text-xs text-red-600">{errors.phone.message}</p> : null}

      <input
        {...register('address')}
        placeholder="Delivery Address"
        className="w-full rounded-lg border-gray-300"
      />
      {errors.address ? <p className="text-xs text-red-600">{errors.address.message}</p> : null}

      <input {...register('deliveryDate')} type="date" className="w-full rounded-lg border-gray-300" />
      <textarea {...register('notes')} rows={3} placeholder="Order notes" className="w-full rounded-lg border-gray-300" />

      <button
        type="submit"
        disabled={!items.length}
        className="w-full rounded-lg bg-green-600 px-4 py-2.5 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send order via WhatsApp ({formatZMW(total)})
      </button>
    </form>
  )
}
