'use client'

import { useMemo, useState } from 'react'

import VehicleCard from '@/components/auto/VehicleCard'
import SectionTitle from '@/components/shared/SectionTitle'
import { vehicleCategories, vehicles } from '@/lib/data'

type SortOption = 'NEWEST' | 'PRICE_LOW' | 'PRICE_HIGH' | 'MILEAGE' | 'YEAR'

export default function AutoBrowseClient({ initialQuery }: { initialQuery: string }) {
  const [search, setSearch] = useState(initialQuery)
  const [category, setCategory] = useState<(typeof vehicleCategories)[number]['value']>('ALL')
  const [make, setMake] = useState('ALL')
  const [priceMin, setPriceMin] = useState(50000)
  const [priceMax, setPriceMax] = useState(500000)
  const [yearMin, setYearMin] = useState(2010)
  const [mileageMax, setMileageMax] = useState(200000)
  const [location, setLocation] = useState('ALL')
  const [sort, setSort] = useState<SortOption>('NEWEST')
  const [page, setPage] = useState(1)

  const makes = useMemo(() => ['ALL', ...Array.from(new Set(vehicles.map((item) => item.make)))], [])
  const locations = useMemo(() => ['ALL', ...Array.from(new Set(vehicles.map((item) => item.location)))], [])

  const filtered = useMemo(() => {
    const base = vehicles
      .filter((item) => `${item.make} ${item.model}`.toLowerCase().includes(search.toLowerCase()))
      .filter((item) => (category === 'ALL' ? true : item.category === category))
      .filter((item) => (make === 'ALL' ? true : item.make === make))
      .filter((item) => (location === 'ALL' ? true : item.location === location))
      .filter((item) => item.price >= priceMin && item.price <= priceMax)
      .filter((item) => item.year >= yearMin)
      .filter((item) => item.mileage <= mileageMax)

    const sorted = [...base]
    if (sort === 'PRICE_LOW') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'PRICE_HIGH') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'MILEAGE') sorted.sort((a, b) => a.mileage - b.mileage)
    if (sort === 'YEAR') sorted.sort((a, b) => b.year - a.year)
    if (sort === 'NEWEST') sorted.sort((a, b) => +new Date(b.listedDate) - +new Date(a.listedDate))
    return sorted
  }, [category, location, make, mileageMax, priceMax, priceMin, search, sort, yearMin])

  const pageSize = 6
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-2xl bg-auto-primary p-6 text-white shadow-soft">
        <SectionTitle
          title="Browse Quality Vehicles"
          subtitle="Sedans, SUVs, pickups, and commercial units with inspection transparency."
        />
      </div>

      <section className="grid gap-4 rounded-xl border border-gray-200 bg-white p-4 md:grid-cols-4">
        <input
          value={search}
          onChange={(event) => {
            setSearch(event.target.value)
            setPage(1)
          }}
          placeholder="Search make or model"
          className="rounded-lg border-gray-300"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value as typeof category)} className="rounded-lg border-gray-300">
          {vehicleCategories.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        <select value={make} onChange={(e) => setMake(e.target.value)} className="rounded-lg border-gray-300">
          {makes.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <select value={location} onChange={(e) => setLocation(e.target.value)} className="rounded-lg border-gray-300">
          {locations.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">Price Min ({priceMin.toLocaleString()})</label>
          <input type="range" min={50000} max={500000} step={10000} value={priceMin} onChange={(e) => setPriceMin(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">Price Max ({priceMax.toLocaleString()})</label>
          <input type="range" min={50000} max={500000} step={10000} value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">Year Min ({yearMin})</label>
          <input type="range" min={2005} max={2026} value={yearMin} onChange={(e) => setYearMin(Number(e.target.value))} className="w-full" />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">Mileage Max ({mileageMax.toLocaleString()})</label>
          <input type="range" min={10000} max={300000} step={5000} value={mileageMax} onChange={(e) => setMileageMax(Number(e.target.value))} className="w-full" />
        </div>
      </section>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">{filtered.length} vehicle(s) found</p>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortOption)} className="rounded-lg border-gray-300 text-sm">
          <option value="NEWEST">Sort: Newest</option>
          <option value="PRICE_LOW">Sort: Price Low to High</option>
          <option value="PRICE_HIGH">Sort: Price High to Low</option>
          <option value="MILEAGE">Sort: Mileage</option>
          <option value="YEAR">Sort: Year</option>
        </select>
      </div>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {paginated.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </section>

      <div className="flex items-center justify-center gap-2">
        <button onClick={() => setPage((prev) => Math.max(1, prev - 1))} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold">
          Previous
        </button>
        <span className="text-sm text-gray-600">
          Page {page} / {totalPages}
        </span>
        <button onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))} className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold">
          Next
        </button>
      </div>
    </main>
  )
}
