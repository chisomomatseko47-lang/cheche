'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { inquirySchema } from '@/lib/validators'

interface ContactFormValues {
  name: string
  email: string
  phone: string
  message: string
}

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({ resolver: zodResolver(inquirySchema) })

  const onSubmit = () => {
    reset()
    alert('Your message was captured. We will contact you shortly.')
  }

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <section className="rounded-2xl bg-white p-6 shadow-soft">
        <h1 className="font-heading text-3xl font-bold">Contact Chiseche Logistics</h1>
        <p className="mt-2 text-gray-700">
          Phone: +260 97X XXX XXX | Email: info@chiseche.com | Location: Lusaka, Zambia
        </p>
      </section>

      <div className="grid gap-7 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Send a message</h2>
          <input {...register('name')} placeholder="Name" className="w-full rounded-lg border-gray-300" />
          {errors.name ? <p className="text-xs text-red-600">{errors.name.message}</p> : null}
          <input {...register('email')} placeholder="Email" className="w-full rounded-lg border-gray-300" />
          {errors.email ? <p className="text-xs text-red-600">{errors.email.message}</p> : null}
          <input {...register('phone')} placeholder="Phone" className="w-full rounded-lg border-gray-300" />
          {errors.phone ? <p className="text-xs text-red-600">{errors.phone.message}</p> : null}
          <textarea {...register('message')} rows={4} placeholder="Message" className="w-full rounded-lg border-gray-300" />
          {errors.message ? <p className="text-xs text-red-600">{errors.message.message}</p> : null}
          <button className="rounded-lg bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
            Submit
          </button>
        </form>

        <section className="space-y-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <h2 className="font-heading text-xl font-bold">Lusaka Office Map</h2>
          <div className="aspect-[16/10] overflow-hidden rounded-lg border border-gray-200">
            <iframe
              title="Chiseche location map"
              src="https://maps.google.com/maps?q=Lusaka%20Zambia&t=&z=11&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
          <ul className="space-y-1 text-sm text-gray-700">
            <li>Agro sales: agro@chiseche.com</li>
            <li>Auto sales: auto@chiseche.com</li>
            <li>Imports: import@chiseche.com</li>
            <li>General: info@chiseche.com</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
