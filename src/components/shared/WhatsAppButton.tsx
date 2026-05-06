'use client'

import { MessageCircle } from 'lucide-react'

import { getWhatsAppLink } from '@/lib/utils'

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppLink('Hi Chiseche Logistics, I need help with agro and auto options.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-white shadow-soft transition hover:scale-105 hover:bg-green-700"
      aria-label="Open WhatsApp chat"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  )
}
