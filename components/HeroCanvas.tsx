'use client'

import { useEffect, useState, useRef, Suspense } from 'react'

export function HeroCanvas() {
  const [isClient, setIsClient] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsClient(true)
    
    // Dynamically load React Three Fiber only on client
    const loadCanvas = async () => {
      try {
        const { Canvas } = await import('@react-three/fiber')
        const { Mesh } = await import('three')
        const { Bloom, DepthOfField } = await import('@react-three/postprocessing')

        // This is a simplified 3D setup - the actual 3D rendering
        // would happen here in a real scenario
      } catch (error) {
        console.error('Failed to load 3D canvas', error)
      }
    }

    loadCanvas()
  }, [])

  // Render a static gradient fallback instead of trying to load R3F
  // which has context issues in Next.js
  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100vh',
        position: 'absolute',
        top: 0,
        background: `linear-gradient(135deg, 
          rgba(10, 10, 10, 1) 0%, 
          rgba(20, 20, 30, 1) 50%, 
          rgba(10, 10, 10, 1) 100%)`,
        overflow: 'hidden',
      }}
      className="hero-canvas-container"
    >
      {/* Animated gradient orbs - CSS-based fallback */}
      <div
        style={{
          position: 'absolute',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(232, 255, 0, 0.3) 0%, rgba(232, 255, 0, 0) 70%)',
          borderRadius: '50%',
          top: '20%',
          left: '10%',
          filter: 'blur(80px)',
          animation: 'float 15s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(100, 200, 255, 0.2) 0%, rgba(100, 200, 255, 0) 70%)',
          borderRadius: '50%',
          bottom: '10%',
          right: '5%',
          filter: 'blur(100px)',
          animation: 'float 20s ease-in-out infinite reverse',
        }}
      />
      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -50px) scale(1.1); }
        }
      `}</style>
    </div>
  )
}
