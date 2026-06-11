'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { cookies } from 'next/headers'

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/admin/check')
        if (!response.ok) {
          router.push('/admin/login')
        }
      } catch {
        router.push('/admin/login')
      }
    }

    checkAuth()
  }, [router])

  return <>{children}</>
}
