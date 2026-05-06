'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Gauge, Heart, ShieldCheck, Star } from 'lucide-react'

import { isNewArrival } from '@/lib/utils'
import { formatZMW, getWhatsAppLink } from '@/lib/utils'
import { useAppStore } from '@/store/useAppStore'
import type { Vehicle } from '@/types'

interface VehicleCardProps {
  vehicle: Vehicle
}

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  const favorites = useAppStore((state) => state.favoriteVehicleIds)
  const compareIds = useAppStore((state) => state.compareVehicleIds)
  const toggleFavorite = useAppStore((state) => state.toggleFavorite)
  const toggleCompare = useAppStore((state) => state.toggleCompare)

  const isFavorite = favorites.includes(vehicle.id)
  const isCompared = compareIds.includes(vehicle.id)
  const compareBlocked = compareIds.length >= 3 && !isCompared

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="relative aspect-[16/10] bg-auto-light">
        <Image
          src={vehicle.images[0] || '/images/auto/sedan-thumb.png'}
          alt={`${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          {vehicle.inspected ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-xs font-semibold text-brand-blue">
              <ShieldCheck className="h-3.5 w-3.5" />
              Inspected
            </span>
          ) : null}
          {isNewArrival(vehicle.listedDate) ? (
            <span className="rounded-full bg-brand-orange px-2 py-1 text-xs font-semibold text-white">New Arrival</span>
          ) : null}
        </div>
        <button
          onClick={() => toggleFavorite(vehicle.id)}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90"
          aria-label="Save vehicle"
        >
          <Heart className={`h-4.5 w-4.5 ${isFavorite ? 'fill-brand-orange text-brand-orange' : 'text-zambia-black'}`} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-bold text-zambia-black">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </h3>
            <p className="text-sm text-gray-600">
              {vehicle.category} / {vehicle.location}
            </p>
          </div>
          <div className="text-right">
            <p className="font-heading text-2xl font-bold text-auto-primary">{formatZMW(vehicle.price)}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
          <p className="inline-flex items-center gap-1">
            <Gauge className="h-4 w-4 text-gray-500" />
            {vehicle.mileage.toLocaleString()} km
          </p>
          <p>{vehicle.fuelType}</p>
          <p>{vehicle.transmission}</p>
          <p>{vehicle.condition.replace('_', ' ')}</p>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={isCompared}
            disabled={compareBlocked}
            onChange={() => toggleCompare(vehicle.id)}
            className="rounded border-gray-300"
          />
          Compare (up to 3)
        </label>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={getWhatsAppLink(
              `Hello Chiseche Auto. I am interested in ${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.vin}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-green-700"
          >
            Enquire Now
          </a>
          <Link
            href={`/auto/vehicle/${vehicle.slug}`}
            className="rounded-lg border border-auto-primary px-3 py-2 text-center text-sm font-semibold text-auto-primary hover:bg-auto-light"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}
