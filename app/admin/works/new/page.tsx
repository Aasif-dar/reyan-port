'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Upload, Trash2, Plus } from 'lucide-react'
import Image from 'next/image'
import { toast } from 'sonner'
interface WorkForm {
  title: string
  slug: string
  description: string
  category: string
  year: number
  featured: boolean
  images: any[]
}

const CATEGORIES = ['BRANDING', 'PRINT', 'MOTION', 'DIGITAL', 'ILLUSTRATION']

export default function AdminWorkForm() {
  const router = useRouter()
  const params = useParams()
  const slug = params.slug as string
  const isNew = slug === 'new'

  const [form, setForm] = useState<WorkForm>({
    title: '',
    slug: '',
    description: '',
    category: 'BRANDING',
    year: new Date().getFullYear(),
    featured: false,
    images: [],
  })

  const [loading, setLoading] = useState(!isNew)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [authenticated, setAuthenticated] = useState(false)

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (!isNew) {
      fetchWork()
    }
  }, [slug, isNew])

  const checkAuth = async () => {
    const response = await fetch('/api/admin/check')
    if (response.ok) {
      setAuthenticated(true)
    } else {
      router.push('/admin/login')
    }
  }

  const fetchWork = async () => {
    try {
      const response = await fetch(`/api/works/${slug}`)
      if (response.ok) {
        const data = await response.json()
        setForm(data)
      }
    } catch (error) {
      console.error('Failed to fetch work:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: any) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImage(true)
    try {
      const formData = new FormData()
      formData.append('file', file)

      const endpoint = isNew
        ? `/api/works/${form.slug}/images`
        : `/api/works/${slug}/images`

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'x-admin-password': atob(localStorage.getItem('admin_token') || '') },
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        setForm((prev) => ({
          ...prev,
          images: data.images,
        }))
      }
    } catch (error) {
      console.error('Failed to upload image:', error)
    } finally {
      setUploadingImage(false)
    }
  }

  const handleDeleteImage = async (imageUrl: string) => {
    try {
      const endpoint = isNew ? `/api/works/${form.slug}/images` : `/api/works/${slug}/images`

      const response = await fetch(endpoint, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': atob(localStorage.getItem('admin_token') || ''),
        },
        body: JSON.stringify({ imageUrl }),
      })

      if (response.ok) {
        const data = await response.json()
        setForm((prev) => ({
          ...prev,
          images: data.images,
        }))
      }
    } catch (error) {
      console.error('Failed to delete image:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const password = atob(localStorage.getItem('admin_token') || '')

      if (isNew) {
        const response = await fetch('/api/works', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': password,
          },
          body: JSON.stringify(form),
        })

        if (response.ok) {
          const data = await response.json()
          router.push(`/admin/works/${data.slug}`)
        }
      } else {
        const response = await fetch(`/api/works/${slug}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': password,
          },
          body: JSON.stringify(form),
        })

        if (response.ok) {
          router.push('/admin/works')
        }
      }
    } catch (error) {
      console.error('Failed to save work:', error)
    } finally {
      setSaving(false)
    }
  }

  if (!authenticated) {
    return null
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    )
  }

  return (
  <div className="min-h-screen bg-slate-50 text-slate-900 pb-12">
  {/* Header */}
  <div className="border-b border-slate-200 sticky top-0 z-50 bg-white shadow-sm shadow-blue-100/20">
    <div className="max-w-4xl mx-auto px-4 py-6 flex items-center gap-4">
      <button
        onClick={() => router.back()}
        className="p-2 text-slate-600 hover:bg-slate-100 rounded transition"
      >
        <ArrowLeft size={20} />
      </button>
      <h1 className="text-2xl font-heading font-bold text-blue-600">
        {isNew ? 'CREATE WORK' : 'EDIT WORK'}
      </h1>
    </div>
  </div>

  {/* Form */}
  <div className="max-w-4xl mx-auto px-4 py-8">
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Basic Info */}
      <div className="border border-slate-200 bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-heading font-bold text-blue-600 mb-4">
          BASIC INFORMATION
        </h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-mono text-slate-500 mb-2">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-mono text-slate-500 mb-2">Slug *</label>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => handleInputChange('slug', e.target.value)}
              className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400"
              required
              disabled={!isNew}
            />
          </div>

          <div>
            <label className="block text-sm font-mono text-slate-500 mb-2">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={4}
              className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-mono text-slate-500 mb-2">Category *</label>
              <select
                value={form.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-mono text-slate-500 mb-2">Year</label>
              <input
                type="number"
                value={form.year}
                onChange={(e) => handleInputChange('year', parseInt(e.target.value))}
                className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <label className="flex items-center gap-3 cursor-pointer mt-2 select-none">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => handleInputChange('featured', e.target.checked)}
              className="w-4 h-4 cursor-pointer accent-blue-600 rounded border-slate-300 focus:ring-blue-500"
            />
            <span className="text-sm font-mono text-slate-700">Mark as featured</span>
          </label>
        </div>
      </div>

      {/* Images */}
      <div className="border border-slate-200 bg-white rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-heading font-bold text-blue-600 mb-4">
          GALLERY IMAGES ({form.images.length})
        </h2>

        {/* Upload */}
        <div className="mb-6">
          <label className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/30 transition block">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              disabled={uploadingImage}
              className="hidden"
            />
            <Upload className="mx-auto mb-2 text-blue-500" size={24} />
            <div className="text-sm font-mono text-slate-600">
              {uploadingImage ? 'UPLOADING...' : 'CLICK OR DROP IMAGES HERE'}
            </div>
          </label>
        </div>

        {/* Image Grid */}
        {form.images.length > 0 && (
          <div className="grid grid-cols-3 gap-4">
            <AnimatePresence>
              {form.images.map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative group aspect-square"
                >
                  <img
                    src={image.url}
                    alt={`Gallery ${index}`}
                    className="w-full h-40 object-cover rounded-lg border border-slate-200 shadow-sm"
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDeleteImage(image.url)}
                    className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-md shadow-md opacity-0 group-hover:opacity-100 transition duration-200"
                    type="button"
                  >
                    <Trash2 size={16} />
                  </motion.button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Submit / Cancel Actions */}
      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={saving}
          className="flex-1 bg-blue-600 text-white font-heading font-bold py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50 shadow-md shadow-blue-200"
        >
          {saving ? 'SAVING...' : isNew ? 'CREATE WORK' : 'UPDATE WORK'}
        </motion.button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 bg-slate-200 text-slate-700 font-heading font-bold py-3 rounded-lg hover:bg-slate-300 transition"
        >
          CANCEL
        </button>
      </div>
    </form>
  </div>
</div>
  )
}
