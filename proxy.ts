// proxy.ts  ✅  project root (same level as middleware.ts was)
import { NextRequest, NextResponse } from 'next/server'

const protectedRoutes = [
  '/about',
  '/dashboard',
  '/profile',
  '/settings',
  '/sales',
  '/report',
  '/contact',
  '/documents',
]

const authRoutes = [
  '/login',
  '/signup',
  '/reset-password',
  '/forgot-password',
]

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('authToken')?.value

  if (token && authRoutes.some(r => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (!token && protectedRoutes.some(r => pathname.startsWith(r))) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
}