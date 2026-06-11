'use client'

import React, { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// ─────────────────────────────────────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────────────────────────────────────
const services = [
  {
    number: '01',
    title: 'Brand Identity',
    description:
      'Logo design, type systems, color palettes, and comprehensive brand guidelines that define how a company speaks visually.',
    tag: 'IDENTITY SYSTEM',
    svg: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Wordmark skeleton */}
        <rect x="20" y="48" width="80" height="10" rx="2" fill="#111" opacity="0.12" />
        <rect x="20" y="63" width="52" height="6" rx="2" fill="#111" opacity="0.08" />
        {/* Abstract logomark */}
        <circle cx="60" cy="30" r="16" stroke="#111" strokeWidth="2.5" fill="none" />
        <path d="M48 30 Q60 16 72 30 Q60 44 48 30Z" fill="#111" opacity="0.15" />
        <circle cx="60" cy="30" r="4" fill="#111" opacity="0.5" />
        {/* Baseline rule */}
        <line x1="20" y1="80" x2="100" y2="80" stroke="#111" strokeWidth="1" opacity="0.15" />
        {/* Color swatches */}
        <circle cx="32" cy="96" r="6" fill="#111" opacity="0.7" />
        <circle cx="48" cy="96" r="6" fill="#111" opacity="0.35" />
        <circle cx="64" cy="96" r="6" fill="#111" opacity="0.15" />
        <circle cx="80" cy="96" r="6" fill="#111" opacity="0.05" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Print Design',
    description:
      'Editorial layouts, packaging, posters, and large-format print campaigns crafted for maximum shelf presence.',
    tag: 'EDITORIAL & TYPO',
    svg: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Page */}
        <rect x="26" y="18" width="68" height="84" rx="3" stroke="#111" strokeWidth="2" fill="none" opacity="0.15" />
        {/* Headline block */}
        <rect x="34" y="28" width="52" height="8" rx="1.5" fill="#111" opacity="0.5" />
        {/* Sub text lines */}
        <rect x="34" y="42" width="44" height="4" rx="1" fill="#111" opacity="0.15" />
        <rect x="34" y="50" width="38" height="4" rx="1" fill="#111" opacity="0.1" />
        <rect x="34" y="58" width="48" height="4" rx="1" fill="#111" opacity="0.1" />
        {/* Image placeholder */}
        <rect x="34" y="70" width="52" height="22" rx="2" fill="#111" opacity="0.07" />
        <line x1="34" y1="70" x2="86" y2="92" stroke="#111" strokeWidth="1" opacity="0.08" />
        <line x1="86" y1="70" x2="34" y2="92" stroke="#111" strokeWidth="1" opacity="0.08" />
        {/* Column rule */}
        <line x1="60" y1="40" x2="60" y2="66" stroke="#111" strokeWidth="0.8" opacity="0.12" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Motion Graphics',
    description:
      'Kinetic typography, animation systems, and digital motion experiences that bring still identities to life.',
    tag: 'DYNAMIC NARRATIVE',
    svg: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Play button circle */}
        <circle cx="60" cy="55" r="26" stroke="#111" strokeWidth="2" fill="none" opacity="0.15" />
        <path d="M52 44 L52 66 L74 55 Z" fill="#111" opacity="0.45" />
        {/* Motion trail lines */}
        <line x1="20" y1="90" x2="100" y2="90" stroke="#111" strokeWidth="1" opacity="0.1" />
        <rect x="20" y="96" width="24" height="4" rx="2" fill="#111" opacity="0.3" />
        <rect x="50" y="96" width="16" height="4" rx="2" fill="#111" opacity="0.15" />
        <rect x="72" y="96" width="28" height="4" rx="2" fill="#111" opacity="0.1" />
        {/* Speed arcs */}
        <path d="M28 55 Q34 48 40 55" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.2" strokeLinecap="round" />
        <path d="M80 55 Q86 48 92 55" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.2" strokeLinecap="round" />
        {/* Keyframe dots */}
        <circle cx="30" cy="78" r="3" fill="#111" opacity="0.4" />
        <circle cx="50" cy="78" r="3" fill="#111" opacity="0.25" />
        <circle cx="70" cy="78" r="3" fill="#111" opacity="0.15" />
        <circle cx="90" cy="78" r="3" fill="#111" opacity="0.1" />
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Digital Illustration',
    description:
      'Custom artwork, character design, and digital illustrations for brands that want to stand apart from the crowd.',
    tag: 'VECTOR ART',
    svg: (
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Pen nib */}
        <path d="M60 20 L78 52 L60 60 L42 52 Z" stroke="#111" strokeWidth="2" fill="none" opacity="0.2" />
        <path d="M60 60 L56 76 L60 80 L64 76 Z" stroke="#111" strokeWidth="1.5" fill="none" opacity="0.25" />
        <line x1="42" y1="52" x2="60" y2="60" stroke="#111" strokeWidth="1" opacity="0.15" />
        <line x1="78" y1="52" x2="60" y2="60" stroke="#111" strokeWidth="1" opacity="0.15" />
        {/* Bezier path */}
        <path d="M22 100 C35 70 50 95 60 80 C70 65 85 90 98 70" stroke="#111" strokeWidth="2" fill="none" opacity="0.2" strokeLinecap="round" />
        {/* Control point anchors */}
        <circle cx="22" cy="100" r="3.5" fill="none" stroke="#111" strokeWidth="1.5" opacity="0.4" />
        <circle cx="60" cy="80" r="3.5" fill="none" stroke="#111" strokeWidth="1.5" opacity="0.4" />
        <circle cx="98" cy="70" r="3.5" fill="none" stroke="#111" strokeWidth="1.5" opacity="0.4" />
        {/* Dashed handles */}
        <line x1="22" y1="100" x2="35" y2="70" stroke="#111" strokeWidth="1" strokeDasharray="2 2" opacity="0.2" />
        <line x1="60" y1="80" x2="85" y2="90" stroke="#111" strokeWidth="1" strokeDasharray="2 2" opacity="0.2" />
      </svg>
    ),
  },
]

// ─────────────────────────────────────────────────────────────────────────────
//  SERVICE CARD
// ─────────────────────────────────────────────────────────────────────────────
function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0]
  index: number
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)

  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const springCfg = { damping: 18, stiffness: 180, mass: 0.5 }
  const sx = useSpring(mx, springCfg)
  const sy = useSpring(my, springCfg)

  const rotateX = useTransform(sy, [0, 1], [10, -10])
  const rotateY = useTransform(sx, [0, 1], [-10, 10])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    mx.set((e.clientX - left) / width)
    my.set((e.clientY - top) / height)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    mx.set(0.5)
    my.set(0.5)
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
      className="group h-full"
    >
      <motion.div
        style={{
          rotateX: hovered ? rotateX : 0,
          rotateY: hovered ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="
          relative h-full
          bg-white border border-[#D0CCC6]
          rounded-2xl overflow-hidden
          transition-shadow duration-300
          hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]
          hover:border-[#111]
        "
      >
        {/* ── Top half: SVG illustration ─────────────────────────────── */}
        <div
          className="
            relative h-44 w-full
            bg-[#F2F2F2] border-b border-[#E8E4DE]
            flex items-center justify-center
            overflow-hidden
          "
          style={{ transform: 'translateZ(20px)' }}
        >
          {/* Grid dots backdrop */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: 'radial-gradient(circle, #bbb 1px, transparent 1px)',
              backgroundSize: '16px 16px',
            }}
          />

          {/* SVG — scales up on hover */}
          <motion.div
            animate={{ scale: hovered ? 1.08 : 1, y: hovered ? -4 : 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-28 h-28 z-10"
          >
            {service.svg}
          </motion.div>

          {/* Service number — top left */}
          <span
            className="
              absolute top-4 left-4
              font-mono text-[11px] tracking-[0.3em] text-[#bbb]
              group-hover:text-[#888] transition-colors duration-300
            "
            style={{ transform: 'translateZ(25px)' }}
          >
            {service.number}
          </span>

          {/* Tag pill — top right */}
          <span
            className="
              absolute top-4 right-4
              font-mono text-[9px] tracking-widest uppercase text-[#999]
              border border-[#D0CCC6] rounded-full px-2.5 py-1
              group-hover:border-[#111] group-hover:text-[#555]
              transition-all duration-300
            "
            style={{ transform: 'translateZ(25px)' }}
          >
            {service.tag}
          </span>

          {/* Corner bracket */}
          <div
            className="
              absolute bottom-4 right-4
              w-5 h-5 border-b-2 border-r-2
              border-[#D0CCC6] rounded-br-sm
              group-hover:border-[#111] transition-colors duration-300
              pointer-events-none
            "
            style={{ transform: 'translateZ(28px)' }}
          />
        </div>

        {/* ── Bottom half: Text content ───────────────────────────────── */}
        <div
          className="p-6"
          style={{ transform: 'translateZ(15px)' }}
        >
          <h3 className="text-xl font-black tracking-tight text-[#111] mb-3 group-hover:text-[#111] transition-colors">
            {service.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-[#777]">
            {service.description}
          </p>

          {/* Arrow CTA */}
          <div className="mt-5 flex items-center gap-2">
            <motion.div
              animate={{ x: hovered ? 4 : 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="
                flex items-center gap-2
                font-mono text-[10px] tracking-widest uppercase
                text-[#999] group-hover:text-[#111]
                transition-colors duration-300
              "
            >
              <span>Explore</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 7H12M12 7L8 3M12 7L8 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Depth shimmer layer */}
        <div
          className="
            absolute inset-0 rounded-2xl pointer-events-none
            opacity-0 group-hover:opacity-100
            transition-opacity duration-500
          "
          style={{
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 60%)',
            transform: 'translateZ(2px)',
          }}
        />
      </motion.div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  SERVICES SECTION
// ─────────────────────────────────────────────────────────────────────────────
export function ServicesSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  return (
    <section
      ref={ref}
      id="services"
      className="
        relative z-20 min-h-screen
        bg-[#F2F2F2] text-[#111]
        px-4 sm:px-6 lg:px-12
        overflow-hidden
        selection:bg-black selection:text-white
      "
    >
      {/* Shared grid lines */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
        <div className="absolute inset-0 grid grid-cols-4 h-full w-full border-x border-[#111]">
          <div className="border-r border-[#111] h-full" />
          <div className="border-r border-[#111] h-full" />
          <div className="border-r border-[#111] h-full" />
        </div>
      </div>

      {/* Side metadata */}
      <div className="absolute left-6 top-1/3 hidden lg:block pointer-events-none">
        <p
          className="font-mono text-[9px] tracking-[0.3em] text-[#bbb] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          03 / SERVICES // CAPABILITIES
        </p>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── HEADER ────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">
              03 / Services
            </span>
            <div className="h-[1px] w-12 bg-[#D0CCC6]" />
          </div>

          {/* Title */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
              style={{ fontSize: 'clamp(52px, 7vw, 92px)' }}
            >
              Services.
            </h2>
            <p className="max-w-xs text-sm text-[#777] leading-relaxed font-mono">
              End-to-end creative solutions — from first concept to final output.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-8 h-[1px] bg-[#D0CCC6]" />
        </motion.div>

        {/* ── CARDS GRID ────────────────────────────────────────────────── */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={gridVariants}
        >
          {services.map((service, index) => (
            <ServiceCard key={service.number} service={service} index={index} />
          ))}
        </motion.div>

        {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[#D0CCC6] pt-10"
        >
          <p className="text-sm text-[#777] font-mono tracking-wide">
            Need something custom? Let's talk about your project.
          </p>
          <a
            href="#contact"
            className="
              inline-flex items-center gap-3
              bg-[#111] text-white text-[12px] font-bold tracking-[0.15em] uppercase
              px-8 py-3.5 rounded-full
              hover:bg-[#333] transition-colors duration-300
              flex-shrink-0
            "
          >
            Start a Project
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 10L10 2M10 2H4M10 2V8"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-8 right-8 w-5 h-5 border-b border-r border-[#D0CCC6] pointer-events-none" />
    </section>
  )
}