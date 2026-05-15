// app/proxy.ts  (must be INSIDE app folder!)
import { NextRequest, NextResponse } from 'next/server'

const protectedRoutes = ['/Dashboard',  '/Sales', '/Report','Contact','Documents','Settings']
const authRoutes = ['/Login', '/SignUp','/Reset-Password','/Forgot-Password']

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const token = request.cookies.get('authToken')?.value

  if (token && authRoutes.some(r => pathname.startsWith(r))) {
    return NextResponse.redirect(new URL('/dashboard', request.url))
  }

  if (!token && protectedRoutes.some(r => pathname.startsWith(r))) {
    const loginUrl = new URL('/Login', request.url)
    loginUrl.searchParams.set('redirect', pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
}