'use client'

import { motion } from 'framer-motion'

const stats = [
  { label: 'Broiler Capacity', value: '2,000+ birds / cycle' },
  { label: 'Vehicle Inventory', value: '15+ vehicles' },
  { label: 'Company Ownership', value: '100% Zambian' },
]

export default function StatsCounter() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.08 }}
          className="rounded-xl border border-gray-200 bg-white p-4 text-center shadow-sm"
        >
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-blue">{stat.label}</p>
          <p className="mt-2 font-heading text-2xl font-bold text-zambia-black">{stat.value}</p>
        </motion.div>
      ))}
    </div>
  )
}
