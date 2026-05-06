'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Menu, Search, X } from 'lucide-react'

import { popularSearches } from '@/lib/data'

const links = [
  { href: '/', label: 'Home' },
  { href: '/auto/browse', label: 'Auto' },
  { href: '/agro/products', label: 'Agro' },
  { href: '/auto/import', label: 'Import' },
  { href: '/agro/subscription', label: 'Subscription' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  const quickMatches = useMemo(
    () =>
      query.trim()
        ? popularSearches.filter((item) => item.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
        : popularSearches.slice(0, 4),
    [query]
  )

  const globalHref = query.toLowerCase().includes('chicken') || query.toLowerCase().includes('tilapia')
    ? `/agro/products?q=${encodeURIComponent(query)}`
    : `/auto/browse?q=${encodeURIComponent(query)}`

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/brand/logo.jpg" alt="Chiseche Logistics logo" width={42} height={42} className="rounded" />
          <div className="leading-tight">
            <p className="font-heading text-sm font-bold text-brand-blue">CHISECHE LOGISTICS</p>
            <p className="text-xs text-gray-600">Rooted in Zambia. Growing Across Africa.</p>
          </div>
        </Link>

        <nav className="ml-auto hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-gray-700 transition-colors hover:text-brand-blue">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="relative hidden w-64 xl:block">
          <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search vehicles or products"
              className="w-full border-0 p-0 text-sm focus:ring-0"
            />
            <Link href={globalHref} className="text-xs font-semibold text-brand-blue">
              Go
            </Link>
          </div>
          <div className="absolute left-0 right-0 top-full mt-2 rounded-lg border border-gray-200 bg-white p-2 shadow-soft">
            {quickMatches.map((item) => (
              <Link
                key={item}
                href={item.toLowerCase().includes('chicken') ? '/agro/products' : '/auto/browse'}
                className="block rounded px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-100"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>

        <button
          aria-label="Toggle menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-gray-200 bg-white px-4 py-4 lg:hidden">
          <div className="mb-4 flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2">
            <Search className="h-4 w-4 text-gray-500" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
              className="w-full border-0 p-0 text-sm focus:ring-0"
            />
          </div>
          <div className="space-y-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-md px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  )
}
