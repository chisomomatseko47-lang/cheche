import { PrismaClient } from '@prisma/client'

import { farmProducts, vehicles } from '../src/lib/data'

const prisma = new PrismaClient()

async function main() {
  await prisma.vehicle.deleteMany()
  await prisma.farmProduct.deleteMany()

  await prisma.vehicle.createMany({
    data: vehicles.map((vehicle) => ({
      id: vehicle.id,
      slug: vehicle.slug,
      make: vehicle.make,
      model: vehicle.model,
      year: vehicle.year,
      mileage: vehicle.mileage,
      price: vehicle.price,
      category: vehicle.category,
      fuelType: vehicle.fuelType,
      transmission: vehicle.transmission,
      engineCapacity: vehicle.engineCapacity,
      driveType: vehicle.driveType,
      color: vehicle.color,
      doors: vehicle.doors,
      seats: vehicle.seats,
      location: vehicle.location,
      vin: vehicle.vin,
      condition: vehicle.condition,
      status: vehicle.status,
      description: vehicle.description,
      images: vehicle.images,
      featured: vehicle.featured,
      inspected: vehicle.inspected,
      imported: vehicle.imported,
      listedDate: new Date(vehicle.listedDate),
      importDate: vehicle.importDate ? new Date(vehicle.importDate) : null,
      videoUrl: vehicle.videoUrl,
      inspectionReport: vehicle.inspectionReport ?? undefined,
    })),
  })

  await prisma.farmProduct.createMany({
    data: farmProducts.map((product) => ({
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      unit: product.unit,
      price: product.price,
      stockLevel: product.stockLevel,
      minOrder: product.minOrder,
      availability: product.availability,
      seasonal: product.seasonal,
      description: product.description,
      images: product.images,
    })),
  })

  console.log('Seed complete')
}

main()
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
