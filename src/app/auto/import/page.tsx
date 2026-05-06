'use client'

import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'

import SectionTitle from '@/components/shared/SectionTitle'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'

interface ImportRequestValues {
  makeModel: string
  budget: number
  preferredYear: number
  intendedUse: string
  name: string
  phone: string
}

export default function ImportServicePage() {
  const [vehiclePrice, setVehiclePrice] = useState(180000)
  const [vehicleType, setVehicleType] = useState<'SEDAN' | 'SUV' | 'PICKUP' | 'BUS'>('SEDAN')

  const shipping = useMemo(() => ({ SEDAN: 42000, SUV: 58000, PICKUP: 65000, BUS: 92000 }[vehicleType]), [vehicleType])
  const duty = useMemo(() => Math.round(vehiclePrice * 0.28), [vehiclePrice])
  const clearing = 15000
  const total = vehiclePrice + shipping + duty + clearing

  const { register, handleSubmit } = useForm<ImportRequestValues>()

  const onSubmit = (values: ImportRequestValues) => {
    const message = [
      'Import request from website:',
      `Desired vehicle: ${values.makeModel}`,
      `Budget: ${formatZMW(values.budget)}`,
      `Preferred year: ${values.preferredYear}`,
      `Use: ${values.intendedUse}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
    ].join('\n')
    window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-auto-primary p-8 text-white shadow-soft">
        <SectionTitle title="Direct from Japan to Your Driveway" subtitle="From source yard to Lusaka delivery in 5-7 weeks." />
      </section>

      <section className="grid gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm md:grid-cols-5">
        {['Japan Day 0', 'Shipping 24-34 Days', 'Customs & Clearing', 'Delivery 7-14 Days', 'Lusaka Handover'].map((step) => (
          <div key={step} className="rounded-lg border border-gray-200 p-3 text-center text-sm font-semibold text-gray-700">
            {step}
          </div>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Import cost calculator</h2>
          <label className="block text-sm font-semibold text-gray-700">
            Vehicle type
            <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value as typeof vehicleType)} className="mt-1 w-full rounded-lg border-gray-300">
              <option value="SEDAN">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="PICKUP">Pickup</option>
              <option value="BUS">Bus / Van</option>
            </select>
          </label>
          <label className="block text-sm font-semibold text-gray-700">
            Vehicle price (ZMW)
            <input type="number" value={vehiclePrice} onChange={(e) => setVehiclePrice(Number(e.target.value))} className="mt-1 w-full rounded-lg border-gray-300" />
          </label>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>Vehicle price: {formatZMW(vehiclePrice)}</li>
            <li>Estimated shipping: {formatZMW(shipping)}</li>
            <li>Estimated duties: {formatZMW(duty)}</li>
            <li>Clearing fees: {formatZMW(clearing)}</li>
          </ul>
          <p className="text-lg font-bold text-auto-primary">Estimated total: {formatZMW(total)}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Request your car</h2>
          <input {...register('makeModel', { required: true })} placeholder="Desired make and model" className="w-full rounded-lg border-gray-300" />
          <input type="number" {...register('budget', { valueAsNumber: true, required: true })} placeholder="Budget (ZMW)" className="w-full rounded-lg border-gray-300" />
          <input type="number" {...register('preferredYear', { valueAsNumber: true, required: true })} placeholder="Preferred year" className="w-full rounded-lg border-gray-300" />
          <select {...register('intendedUse', { required: true })} className="w-full rounded-lg border-gray-300">
            <option value="Personal">Personal</option>
            <option value="Commercial">Commercial</option>
            <option value="Fleet">Fleet</option>
          </select>
          <input {...register('name', { required: true })} placeholder="Your name" className="w-full rounded-lg border-gray-300" />
          <input {...register('phone', { required: true })} placeholder="Phone" className="w-full rounded-lg border-gray-300" />
          <button className="w-full rounded-lg bg-auto-primary px-4 py-2.5 font-semibold text-white hover:bg-blue-700">Submit request on WhatsApp</button>
          <p className="text-sm text-gray-600">Partner sources: Be Forward, TCV, UAE dealers, UK channels, South African channels.</p>
        </form>
      </section>
    </main>
  )
}
