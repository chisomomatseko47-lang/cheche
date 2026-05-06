import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatZMW(amount: number): string {
  return new Intl.NumberFormat('en-ZM', {
    style: 'currency',
    currency: 'ZMW',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getWhatsAppLink(message: string, phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
  return `https://wa.me/${phone ?? ''}?text=${encodeURIComponent(message)}`
}

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')
}

export function isNewArrival(isoDate: string): boolean {
  const listed = new Date(isoDate).getTime()
  const now = Date.now()
  const sevenDays = 7 * 24 * 60 * 60 * 1000
  return now - listed <= sevenDays
}
