'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import SectionTitle from '@/components/shared/SectionTitle'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'
import { sellCarSchema } from '@/lib/validators'

interface SellCarFormValues {
  make: string
  model: string
  year: number
  mileage: number
  condition: 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR'
  contactName: string
  phone: string
  email: string
}

export default function SellYourCarPage() {
  const [estimate, setEstimate] = useState<{ min: number; max: number } | null>(null)

  const { register, handleSubmit } = useForm<SellCarFormValues>({
    resolver: zodResolver(sellCarSchema),
    defaultValues: { condition: 'GOOD' },
  })

  const onSubmit = (values: SellCarFormValues) => {
    const ageFactor = Math.max(0.35, 1 - (new Date().getFullYear() - values.year) * 0.05)
    const mileagePenalty = Math.max(0.6, 1 - values.mileage / 300000)
    const conditionFactor = { EXCELLENT: 1.0, GOOD: 0.9, FAIR: 0.78, POOR: 0.65 }[values.condition]
    const base = 260000 * ageFactor * mileagePenalty * conditionFactor
    setEstimate({ min: Math.round(base * 0.88), max: Math.round(base * 1.05) })
  }

  return (
    <main className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-auto-primary p-8 text-white shadow-soft">
        <SectionTitle title="Sell Your Car Today. Get Paid Fast." subtitle="Contact us, we assess, and you get paid." />
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-2xl font-bold">Instant valuation form</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input {...register('make')} placeholder="Make" className="rounded-lg border-gray-300" />
            <input {...register('model')} placeholder="Model" className="rounded-lg border-gray-300" />
            <input type="number" {...register('year', { valueAsNumber: true })} placeholder="Year" className="rounded-lg border-gray-300" />
            <input type="number" {...register('mileage', { valueAsNumber: true })} placeholder="Mileage" className="rounded-lg border-gray-300" />
            <select {...register('condition')} className="rounded-lg border-gray-300">
              <option value="EXCELLENT">Excellent</option>
              <option value="GOOD">Good</option>
              <option value="FAIR">Fair</option>
              <option value="POOR">Poor</option>
            </select>
            <input type="file" multiple className="rounded-lg border border-gray-300 p-2 text-sm" />
            <input {...register('contactName')} placeholder="Your Name" className="rounded-lg border-gray-300" />
            <input {...register('phone')} placeholder="Phone" className="rounded-lg border-gray-300" />
            <input {...register('email')} placeholder="Email" className="rounded-lg border-gray-300 sm:col-span-2" />
          </div>
          <button className="rounded-lg bg-auto-primary px-4 py-2.5 font-semibold text-white hover:bg-blue-700">Calculate estimate</button>
        </form>

        <aside className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h3 className="font-heading text-lg font-bold">Estimated range</h3>
            {estimate ? (
              <p className="mt-2 text-2xl font-bold text-auto-primary">
                {formatZMW(estimate.min)} - {formatZMW(estimate.max)}
              </p>
            ) : (
              <p className="mt-2 text-sm text-gray-600">Fill the form to get an instant estimate.</p>
            )}
            <a href={getWhatsAppLink('I want to sell my vehicle and need a valuation.')} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700">Continue on WhatsApp</a>
          </div>
        </aside>
      </section>
    </main>
  )
}
