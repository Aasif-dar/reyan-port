'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, LogOut, Edit2, Trash2 } from 'lucide-react'

interface Work {
  _id: string
  title: string
  slug: string
  category: string
  year: number
  featured: boolean
  images: string[]
}

export default function AdminWorks() {
  const router = useRouter()

  const [works, setWorks] = useState<Work[]>([])
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/admin/check')

      if (!response.ok) {
        router.push('/admin/login')
        return
      }

      setAuthenticated(true)
      await fetchWorks()
    } catch (error) {
      console.error(error)
      router.push('/admin/login')
    }
  }

  const fetchWorks = async () => {
    try {
      setLoading(true)

      const response = await fetch('/api/projects/display')

      if (!response.ok) {
        throw new Error('Failed to fetch works')
      }

      const data: Work[] = await response.json()
      console.log('Works data:', data)
      setWorks(data)
    } catch (error) {
      console.error('Failed to fetch works:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    localStorage.removeItem('admin_token')

    await fetch('/api/admin/logout', {
      method: 'POST',
    })

    router.push('/admin/login')
  }

  const handleDelete = async (slug: string) => {
    if (!confirm('Are you sure you want to delete this work?')) {
      return
    }

    try {
      const response = await fetch(`/api/works/${slug}`, {
        method: 'DELETE',
        headers: {
          'x-admin-password': atob(
            localStorage.getItem('admin_token') || ''
          ),
        },
      })

      if (!response.ok) {
        throw new Error('Delete failed')
      }

      setWorks((prev) => prev.filter((work) => work.slug !== slug))
    } catch (error) {
      console.error('Failed to delete work:', error)
    }
  }

  if (!authenticated || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-blue-600">
              ADMIN
            </h1>
            <p className="text-slate-500 text-sm">
              Manage your works
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
          >
            <LogOut size={18} />
            LOGOUT
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => router.push('/admin/works/new')}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded mb-8"
        >
          <Plus size={20} />
          CREATE NEW WORK
        </motion.button>

        {works.length === 0 ? (
          <div className="text-center text-slate-400 py-12">
            No works created yet
          </div>
        ) : (
          <div className="grid gap-4">
            <AnimatePresence>
              {works.map((work, index) => (
                <motion.div
                  key={work._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{
                    delay: index * 0.05,
                  }}
                  className="border border-slate-200 bg-white rounded p-6 shadow-sm"
                >
                  <div className="flex items-start justify-between">

                    <div className="flex items-center gap-4">

                      {work.images?.length > 0 && (
                        <img
                          src={work.images[0]}
                          alt={work.title}
                          className="w-20 h-20 rounded object-cover"
                        />
                      )}

                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-xl font-bold text-blue-600">
                            {work.title}
                          </h2>

                          {work.featured && (
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded">
                              FEATURED
                            </span>
                          )}
                        </div>

                        <p className="text-slate-500 text-sm">
                          {work.slug} • {work.category} • {work.year}
                        </p>

                        <p className="text-slate-400 text-sm mt-2">
                          {work.images?.length || 0} images
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          router.push(`/admin/works/${work.slug}`)
                        }
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded"
                      >
                        <Edit2 size={20} />
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDelete(work.slug)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={20} />
                      </motion.button>
                    </div>

                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}