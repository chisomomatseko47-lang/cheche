'use client'

import Link from 'next/link'

import { vehicles } from '@/lib/data'
import { useAppStore } from '@/store/useAppStore'

export default function DashboardPage() {
  const favoriteVehicleIds = useAppStore((state) => state.favoriteVehicleIds)
  const cartItems = useAppStore((state) => state.cartItems)
  const favoriteVehicles = vehicles.filter((vehicle) => favoriteVehicleIds.includes(vehicle.id))

  return (
    <main className="mx-auto max-w-7xl space-y-7 px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-heading text-3xl font-bold">User Dashboard</h1>
      <div className="grid gap-5 md:grid-cols-3">
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">Saved vehicles</p>
          <p className="mt-1 text-3xl font-bold text-auto-primary">{favoriteVehicles.length}</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">Agro items in cart</p>
          <p className="mt-1 text-3xl font-bold text-agro-primary">{cartItems.length}</p>
        </article>
        <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-600">Loyalty points</p>
          <p className="mt-1 text-3xl font-bold text-brand-orange">120</p>
        </article>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
        <h2 className="font-heading text-xl font-bold">Saved vehicle list</h2>
        <ul className="mt-3 space-y-2">
          {favoriteVehicles.length ? (
            favoriteVehicles.map((vehicle) => (
              <li key={vehicle.id} className="flex items-center justify-between border-b border-gray-100 pb-2 text-sm">
                <span>
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </span>
                <Link href={`/auto/vehicle/${vehicle.slug}`} className="font-semibold text-auto-primary">
                  View
                </Link>
              </li>
            ))
          ) : (
            <li className="text-sm text-gray-600">No saved vehicles yet.</li>
          )}
        </ul>
      </section>
    </main>
  )
}
