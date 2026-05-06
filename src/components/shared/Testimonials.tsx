import { Quote } from 'lucide-react'

import type { Testimonial } from '@/types'

export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {items.map((testimonial) => (
        <article key={testimonial.id} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <Quote className="h-5 w-5 text-brand-orange" />
          <p className="mt-3 text-sm leading-6 text-gray-700">{testimonial.quote}</p>
          <p className="mt-4 font-semibold text-zambia-black">{testimonial.name}</p>
          <p className="text-sm text-gray-500">{testimonial.role}</p>
        </article>
      ))}
    </div>
  )
}
