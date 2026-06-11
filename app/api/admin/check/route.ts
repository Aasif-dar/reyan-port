import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin'

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('admin_token')

    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    try {
      const password = atob(token.value)
      if (password === ADMIN_PASSWORD) {
        return NextResponse.json({ authenticated: true })
      }
    } catch {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }

    return NextResponse.json({ authenticated: false }, { status: 401 })
  } catch (error) {
    console.error('[API] GET /admin/check error:', error)
    return NextResponse.json({ authenticated: false }, { status: 401 })
  }
}
