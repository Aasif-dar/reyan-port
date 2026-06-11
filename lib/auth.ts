import { cookies } from 'next/headers'

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin'

export async function setAdminAuth(password: string) {
  const cookieStore = await cookies()
  if (password === ADMIN_PASSWORD) {
    cookieStore.set('admin_auth', btoa(password), {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 24 hours
    })
    return true
  }
  return false
}

export async function getAdminAuth() {
  const cookieStore = await cookies()
  const auth = cookieStore.get('admin_auth')
  if (!auth) return null

  try {
    const password = atob(auth.value)
    return password === ADMIN_PASSWORD ? password : null
  } catch {
    return null
  }
}

export async function clearAdminAuth() {
  const cookieStore = await cookies()
  cookieStore.delete('admin_auth')
}
