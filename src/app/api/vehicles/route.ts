import { NextResponse } from 'next/server'

import { prisma } from '@/lib/prisma'
import { enforceRateLimit } from '@/lib/rate-limit'
import { vehicleCreateSchema } from '@/lib/validators'

export async function GET() {
  try {
    const dbVehicles = await prisma.vehicle.findMany({
      orderBy: { listedDate: 'desc' },
    })
    return NextResponse.json(dbVehicles)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch vehicles' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    const allowed = enforceRateLimit(`vehicles:${ip}`, 20, 60_000)
    if (!allowed) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })

    const body = await req.json()
    const parsed = vehicleCreateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload', details: parsed.error.flatten() }, { status: 400 })
    }
    const created = await prisma.vehicle.create({ data: parsed.data })
    return NextResponse.json(created, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create vehicle' }, { status: 500 })
  }
}
