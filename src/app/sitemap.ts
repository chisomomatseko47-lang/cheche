import type { MetadataRoute } from 'next'

import { farmProducts, vehicles } from '@/lib/data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  const staticRoutes = ['', '/auto/browse', '/auto/import', '/auto/financing', '/auto/sell-your-car', '/agro/products', '/agro/order', '/agro/subscription', '/agro/b2b', '/agro/farm', '/blog', '/about', '/contact'].map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.7,
  }))

  const vehicleRoutes = vehicles.map((vehicle) => ({
    url: `${baseUrl}/auto/vehicle/${vehicle.slug}`,
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }))

  const productRoutes = farmProducts.map((product) => ({
    url: `${baseUrl}/agro/products#${product.slug}`,
    changeFrequency: 'daily' as const,
    priority: 0.7,
  }))

  return [...staticRoutes, ...vehicleRoutes, ...productRoutes]
}
