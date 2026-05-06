'use client'

import Image from 'next/image'
import Link from 'next/link'
import { notFound, useParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { Calendar, Fuel, Gauge, PhoneCall, Share2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import FinancingCalculator from '@/components/auto/FinancingCalculator'
import VehicleCard from '@/components/auto/VehicleCard'
import { vehicles } from '@/lib/data'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'
import { inquirySchema } from '@/lib/validators'

interface InquiryValues {
  name: string
  email: string
  phone: string
  message: string
}

export default function VehicleDetailsPage() {
  const params = useParams<{ slug: string }>()
  const [activeImage, setActiveImage] = useState(0)
  const [success, setSuccess] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InquiryValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { message: 'Please share full details and availability.' },
  })

  const vehicle = useMemo(() => vehicles.find((item) => item.slug === params.slug), [params.slug])
  if (!vehicle) return notFound()

  const similar = vehicles.filter((item) => item.category === vehicle.category && item.id !== vehicle.id).slice(0, 3)

  const handleShare = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setSuccess('Link copied.')
      window.setTimeout(() => setSuccess(''), 2000)
    } catch {
      setSuccess('Unable to copy link.')
    }
  }

  const onSubmit = (values: InquiryValues) => {
    const msg = [
      `Vehicle inquiry for ${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Message: ${values.message}`,
    ].join('\n')
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer')
    setSuccess('Inquiry sent to WhatsApp.')
  }

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 pb-24 sm:px-6 lg:px-8">
      <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-3">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-gray-200 bg-white">
            <Image src={vehicle.images[activeImage] || vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} fill className="object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {vehicle.images.map((image, index) => (
              <button key={image} onClick={() => setActiveImage(index)} className={`relative aspect-[4/3] overflow-hidden rounded-lg border ${activeImage === index ? 'border-auto-primary' : 'border-gray-200'}`}>
                <Image src={image} alt={`${vehicle.make} thumbnail ${index + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-4">
            <h2 className="font-heading text-xl font-bold">Vehicle specs</h2>
            <div className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-2">
              <p>Make: {vehicle.make}</p>
              <p>Model: {vehicle.model}</p>
              <p>Year: {vehicle.year}</p>
              <p>Mileage: {vehicle.mileage.toLocaleString()} km</p>
              <p>VIN: {vehicle.vin.slice(0, 6)}******</p>
              <p>Engine: {vehicle.engineCapacity || 'N/A'}</p>
              <p>Fuel: {vehicle.fuelType}</p>
              <p>Transmission: {vehicle.transmission}</p>
              <p>Drive: {vehicle.driveType || 'N/A'}</p>
              <p>Color: {vehicle.color}</p>
              <p>Doors: {vehicle.doors ?? 'N/A'}</p>
              <p>Seats: {vehicle.seats ?? 'N/A'}</p>
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-gray-600">{vehicle.category}</p>
            <h1 className="font-heading text-3xl font-bold text-zambia-black">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h1>
            <p className="mt-2 text-3xl font-bold text-auto-primary">{formatZMW(vehicle.price)}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-sm text-gray-600"><Gauge className="h-4 w-4" />{vehicle.mileage.toLocaleString()} km</p>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-gray-600"><Fuel className="h-4 w-4" />{vehicle.fuelType}</p>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-gray-600"><Calendar className="h-4 w-4" />Listed {new Date(vehicle.listedDate).toLocaleDateString()}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href={getWhatsAppLink(`I need details for ${vehicle.year} ${vehicle.make} ${vehicle.model}.`)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-green-700">WhatsApp</a>
              <button onClick={handleShare} className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-semibold text-gray-700">
                <span className="inline-flex items-center gap-1"><Share2 className="h-4 w-4" />Share</span>
              </button>
            </div>
            {success ? <p className="mt-2 text-xs text-green-700">{success}</p> : null}
          </div>

          <FinancingCalculator vehiclePrice={vehicle.price} />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <h3 className="font-heading text-lg font-bold">Schedule test drive or inquiry</h3>
            <input {...register('name')} placeholder="Full Name" className="w-full rounded-lg border-gray-300" />
            {errors.name ? <p className="text-xs text-red-600">{errors.name.message}</p> : null}
            <input {...register('phone')} placeholder="Phone" className="w-full rounded-lg border-gray-300" />
            {errors.phone ? <p className="text-xs text-red-600">{errors.phone.message}</p> : null}
            <input {...register('email')} placeholder="Email" className="w-full rounded-lg border-gray-300" />
            {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}
            <textarea {...register('message')} rows={3} className="w-full rounded-lg border-gray-300" />
            {errors.message ? <p className="text-xs text-red-600">{errors.message.message}</p> : null}
            <button className="w-full rounded-lg bg-auto-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Send inquiry</button>
          </form>
        </aside>
      </div>

      <section className="space-y-4">
        <h2 className="font-heading text-2xl font-bold text-zambia-black">Similar vehicles</h2>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {similar.map((item) => (
            <VehicleCard key={item.id} vehicle={item} />
          ))}
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white p-3 shadow-soft lg:hidden">
        <div className="grid grid-cols-3 gap-2">
          <a href={getWhatsAppLink(`I want to buy ${vehicle.year} ${vehicle.make} ${vehicle.model}.`)} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-green-600 px-3 py-2 text-center text-xs font-semibold text-white">WhatsApp</a>
          <a href="tel:+260970000000" className="rounded-lg border border-gray-300 px-3 py-2 text-center text-xs font-semibold text-gray-700"><span className="inline-flex items-center gap-1"><PhoneCall className="h-3.5 w-3.5" />Call</span></a>
          <Link href="#" className="rounded-lg border border-auto-primary px-3 py-2 text-center text-xs font-semibold text-auto-primary">Test Drive</Link>
        </div>
      </div>
    </main>
  )
}
