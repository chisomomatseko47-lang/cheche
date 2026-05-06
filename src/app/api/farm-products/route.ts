import { NextResponse } from 'next/server'

import { prisma } from '@/lib/prisma'
import { enforceRateLimit } from '@/lib/rate-limit'
import { farmProductCreateSchema } from '@/lib/validators'

export async function GET() {
  try {
    const dbProducts = await prisma.farmProduct.findMany({ orderBy: { name: 'asc' } })
    return NextResponse.json(dbProducts)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch farm products' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown'
    const allowed = enforceRateLimit(`farm-products:${ip}`, 20, 60_000)
    if (!allowed) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 })

    const body = await req.json()
    const parsed = farmProductCreateSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid payload', details: parsed.error.flatten() }, { status: 400 })
    }
    const created = await prisma.farmProduct.create({ data: parsed.data })
    return NextResponse.json(created, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Failed to create farm product' }, { status: 500 })
  }
}
