export type VehicleCategory =
  | 'SEDAN'
  | 'HATCHBACK'
  | 'SUV'
  | 'PICKUP'
  | 'BUS'
  | 'TRUCK'
  | 'COMMERCIAL'

export type VehicleCondition = 'NEW' | 'USED' | 'EX_JAPAN' | 'EX_UAE'
export type VehicleStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD' | 'PENDING'

export interface Vehicle {
  id: string
  slug: string
  make: string
  model: string
  year: number
  mileage: number
  price: number
  category: VehicleCategory
  fuelType: string
  transmission: string
  engineCapacity?: string
  driveType?: string
  color: string
  doors?: number
  seats?: number
  location: string
  vin: string
  condition: VehicleCondition
  status: VehicleStatus
  description?: string
  images: string[]
  featured: boolean
  inspected: boolean
  imported: boolean
  listedDate: string
  importDate?: string
  videoUrl?: string
  inspectionReport?: {
    engine: string
    transmission: string
    bodyPaint: string
    tires: string
    interior: string
    electrical: string
    serviceHistory: string
  }
}

export type ProductCategory =
  | 'POULTRY'
  | 'LIVESTOCK'
  | 'AQUACULTURE'
  | 'CROPS'
  | 'ORCHARD'
  | 'FORESTRY'

export type ProductAvailability = 'IN_STOCK' | 'SEASONAL' | 'OUT_OF_STOCK' | 'PRE_ORDER'

export interface FarmProduct {
  id: string
  slug: string
  name: string
  category: ProductCategory
  unit: string
  price: number
  stockLevel: number
  minOrder: number
  availability: ProductAvailability
  seasonal: boolean
  description?: string
  images: string[]
}

export interface Testimonial {
  id: string
  name: string
  role: string
  quote: string
}

export interface TrustBadge {
  id: string
  title: string
  subtitle: string
}

export interface BlogPostPreview {
  id: string
  title: string
  slug: string
  excerpt: string
  category: 'FARMING_TIPS' | 'CAR_BUYING_GUIDE' | 'CHISECHE_STORIES' | 'MARKET_NEWS' | 'SUSTAINABILITY'
  coverImage: string
  publishedAt: string
}

export interface CartItem {
  productId: string
  name: string
  unit: string
  price: number
  quantity: number
  image: string
}
