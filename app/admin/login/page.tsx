'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (response.ok) {
        localStorage.setItem('admin_token', btoa(password))
        router.push('/admin/works')
      } else {
        setError('Invalid password')
      }
    } catch (err) {
      setError('Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
   <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4">
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="w-full max-w-md"
  >
    <div className="border border-blue-500 rounded-lg p-8 bg-white shadow-xl shadow-blue-100/50">
      <h1 className="text-3xl font-heading font-bold mb-2 text-blue-600">ADMIN</h1>
      <p className="text-slate-400 mb-6 font-mono text-sm">Enter password to continue</p>

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full bg-white border border-slate-300 rounded px-4 py-2 text-slate-900 font-mono placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          disabled={loading}
        />

        {error && <div className="text-red-500 font-mono text-sm">{error}</div>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white font-heading font-bold py-3 rounded hover:bg-blue-700 transition disabled:opacity-50 shadow-md shadow-blue-200"
        >
          {loading ? 'LOGGING IN...' : 'LOGIN'}
        </button>
      </form>
    </div>
  </motion.div>
</div>
  )
}
