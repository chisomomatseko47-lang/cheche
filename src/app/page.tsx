'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import FarmProductCard from '@/components/agro/FarmProductCard'
import VehicleCard from '@/components/auto/VehicleCard'
import SectionTitle from '@/components/shared/SectionTitle'
import StatsCounter from '@/components/shared/StatsCounter'
import Testimonials from '@/components/shared/Testimonials'
import TrustBadgeGrid from '@/components/shared/TrustBadgeGrid'
import { farmProducts, testimonials, trustBadges, vehicles } from '@/lib/data'

export default function HomePage() {
  return (
    <main>
      <section className="relative">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-4 px-4 py-6 md:grid-cols-2 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-agro-primary p-8 text-white shadow-soft"
          >
            <Image src="/images/agro/avocado.jpg" alt="Chiseche Agro orchard" fill className="object-cover opacity-35" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="font-semibold uppercase tracking-wide">Chiseche Agro</p>
                <h1 className="mt-3 font-heading text-4xl font-bold md:text-5xl">Farm Fresh. Direct to You.</h1>
                <p className="mt-3 max-w-md text-white/90">
                  Poultry, livestock, aquaculture, crops, orchard, and forestry products sourced directly from our operations.
                </p>
              </div>
              <Link href="/agro/products" className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-agro-primary hover:bg-agro-light">
                Explore Agro
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-2xl bg-auto-primary p-8 text-white shadow-soft"
          >
            <Image src="/images/auto/hilux.jpg" alt="Chiseche Auto vehicle inventory" fill className="object-cover opacity-35" />
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="font-semibold uppercase tracking-wide">Chiseche Auto</p>
                <h1 className="mt-3 font-heading text-4xl font-bold md:text-5xl">Quality Vehicles. Trusted Deals.</h1>
                <p className="mt-3 max-w-md text-white/90">
                  Local and imported inventory with inspection transparency, financing support, and WhatsApp-first service.
                </p>
              </div>
              <Link href="/auto/browse" className="mt-8 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-auto-primary hover:bg-auto-light">
                Browse Vehicles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Rooted in Zambia. Growing Across Africa."
            subtitle="Dual-division execution across food security and mobility, backed by disciplined operations in Lusaka."
            align="center"
          />
          <TrustBadgeGrid badges={trustBadges} />
          <StatsCounter />
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Featured Vehicles" subtitle="Top picks from the Chiseche Auto marketplace." />
          <div className="grid gap-5 lg:grid-cols-3">
            {vehicles.slice(0, 3).map((vehicle) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Featured Farm Products" subtitle="Farm-direct products for households and business buyers." />
          <div className="grid gap-5 lg:grid-cols-3">
            {farmProducts.slice(0, 3).map((product) => (
              <FarmProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
          <SectionTitle title="Customer Testimonials" subtitle="What customers across Lusaka are saying." />
          <Testimonials items={testimonials} />
        </div>
      </section>
    </main>
  )
}
