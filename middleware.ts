import { NextResponse, type NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

const adminOnly = ['/admin']
const authenticated = ['/dashboard', '/agro/b2b']

export async function middleware(request: NextRequest) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })
  const { pathname } = request.nextUrl

  if (authenticated.some((path) => pathname.startsWith(path)) && !token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (adminOnly.some((path) => pathname.startsWith(path)) && token?.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*', '/agro/b2b/:path*'],
}
