import { z } from 'zod'

export const inquirySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(8, 'Phone number is required'),
  message: z.string().min(10, 'Please provide more details'),
})

export const sellCarSchema = z.object({
  make: z.string().min(2),
  model: z.string().min(1),
  year: z.coerce.number().min(1990).max(new Date().getFullYear() + 1),
  mileage: z.coerce.number().min(0),
  condition: z.enum(['EXCELLENT', 'GOOD', 'FAIR', 'POOR']),
  contactName: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
})

export const agroOrderSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  address: z.string().min(6),
  deliveryDate: z.string().optional(),
  notes: z.string().optional(),
})

export const financingFormSchema = z.object({
  fullName: z.string().min(2),
  phone: z.string().min(8),
  email: z.string().email(),
  grossIncome: z.coerce.number().min(1),
  preferredVehicleBudget: z.coerce.number().min(1),
})

export const vehicleCreateSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2),
  make: z.string().min(2),
  model: z.string().min(1),
  year: z.number().min(1990).max(new Date().getFullYear() + 1),
  mileage: z.number().min(0),
  price: z.number().min(1),
  category: z.enum(['SEDAN', 'HATCHBACK', 'SUV', 'PICKUP', 'BUS', 'TRUCK', 'COMMERCIAL']),
  fuelType: z.string().min(2),
  transmission: z.string().min(2),
  color: z.string().min(2),
  location: z.string().min(2).default('Lusaka'),
  vin: z.string().min(5),
  condition: z.enum(['NEW', 'USED', 'EX_JAPAN', 'EX_UAE']),
  status: z.enum(['AVAILABLE', 'RESERVED', 'SOLD', 'PENDING']).default('AVAILABLE'),
  description: z.string().optional(),
  images: z.array(z.string().min(1)).min(1),
  featured: z.boolean().default(false),
  inspected: z.boolean().default(true),
  imported: z.boolean().default(false),
  listedDate: z.string().datetime().optional(),
  importDate: z.string().datetime().optional().nullable(),
})

export const farmProductCreateSchema = z.object({
  id: z.string().optional(),
  slug: z.string().min(2),
  name: z.string().min(2),
  category: z.enum(['POULTRY', 'LIVESTOCK', 'AQUACULTURE', 'CROPS', 'ORCHARD', 'FORESTRY']),
  unit: z.string().min(1),
  price: z.number().min(0),
  stockLevel: z.number().min(0),
  minOrder: z.number().min(1),
  availability: z.enum(['IN_STOCK', 'SEASONAL', 'OUT_OF_STOCK', 'PRE_ORDER']).default('IN_STOCK'),
  seasonal: z.boolean().default(false),
  description: z.string().optional(),
  images: z.array(z.string().min(1)).min(1),
})
