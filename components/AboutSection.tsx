'use client'

import React, { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'

// ─────────────────────────────────────────────────────────────────────────────
//  TYPES & CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────
interface SkillItem {
  id: string
  name: string
  tag: string
  description: string
}

const SKILLS: SkillItem[] = [
  {
    id: '01',
    name: 'BRANDING',
    tag: 'IDENTITY SYSTEM',
    description: 'Logo marks, visual systems, brand guidelines end-to-end.',
  },
  {
    id: '02',
    name: 'PRINT',
    tag: 'EDITORIAL & TYPO',
    description: 'Magazines, lookbooks, posters — print-ready layouts.',
  },
  {
    id: '03',
    name: 'MOTION',
    tag: 'DYNAMIC NARRATIVE',
    description: 'After Effects, CGI motion, title sequences & reels.',
  },
  {
    id: '04',
    name: 'ILLUSTRATION',
    tag: 'VECTOR ART',
    description: 'Custom vector illustration, icon systems & artwork.',
  },
]

const STATS = [
  { value: '5+', label: 'Years Experience' },
  { value: '80+', label: 'Projects Delivered' },
  { value: '40+', label: 'Happy Clients' },
  { value: '12', label: 'Industry Awards' },
]

// ─────────────────────────────────────────────────────────────────────────────
//  SKILL CARD
// ─────────────────────────────────────────────────────────────────────────────
function SkillCard({ skill, index }: { skill: SkillItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const x = useSpring(mouseX, { damping: 20, stiffness: 200, mass: 0.5 })
  const y = useSpring(mouseY, { damping: 20, stiffness: 200, mass: 0.5 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const { left, top, width, height } = cardRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - left - width / 2) * 0.1)
    mouseY.set((e.clientY - top - height / 2) * 0.1)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="
        group relative overflow-hidden
        border border-[#D0CCC6] bg-white
        p-6 rounded-2xl
        transition-all duration-300
        hover:border-[#111] hover:shadow-[0_8px_32px_rgba(0,0,0,0.1)]
        cursor-default
      "
    >
      {/* Corner marker */}
      <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-[#ccc] group-hover:border-[#111] transition-colors duration-300 rounded-tr-sm" />

      {/* Number */}
      <span className="block font-mono text-[10px] tracking-[0.3em] text-[#999] mb-4 group-hover:text-[#555] transition-colors duration-300">
        {skill.id}
      </span>

      {/* Name */}
      <h4 className="text-xl font-black tracking-tight text-[#111] mb-1">
        {skill.name}
      </h4>

      {/* Tag */}
      <p className="font-mono text-[10px] tracking-widest text-[#999] uppercase mb-3 group-hover:text-[#555] transition-colors">
        {skill.tag}
      </p>

      {/* Description — reveals on hover */}
      <p className="text-[12px] text-[#666] leading-relaxed opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-20 transition-all duration-500 overflow-hidden">
        {skill.description}
      </p>

      {/* Bottom available tag */}
      <div className="mt-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
        <span className="font-mono text-[9px] tracking-widest text-[#555] uppercase">Available</span>
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  ABOUT SECTION
// ─────────────────────────────────────────────────────────────────────────────
export function AboutSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { ref: inViewRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const imageParallax = useTransform(scrollYProgress, [0, 1], [-30, 30])

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  })

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  }

  const lineReveal = {
    hidden: { y: '100%' },
    visible: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  }

  return (
    <section
      ref={containerRef}
      id="about"
      className="
        relative z-20 min-h-screen overflow-hidden
        bg-[#F2F2F2] text-[#111]
        px-4 sm:px-6 lg:px-12
        selection:bg-black selection:text-white
      "
    >
      {/* Subtle grid lines — same as hero */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]">
        <div className="absolute inset-0 grid grid-cols-4 h-full w-full border-x border-[#111]">
          <div className="border-r border-[#111] h-full" />
          <div className="border-r border-[#111] h-full" />
          <div className="border-r border-[#111] h-full" />
        </div>
      </div>

      {/* Side metadata tag */}
      <div className="absolute right-6 top-1/3 hidden lg:block pointer-events-none">
        <p
          className="font-mono text-[9px] tracking-[0.3em] text-[#bbb] uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          INDEX C-2026 // VISUAL INFRASTRUCTURE
        </p>
      </div>

      <div ref={inViewRef} className="max-w-7xl mx-auto relative z-10">

        {/* ── SECTION EYEBROW ─────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp(0)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">
            02 / About
          </span>
          <div className="h-[1px] w-16 bg-[#ccc]" />
        </motion.div>

        {/* ── MAIN GRID ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">

          {/* ── LEFT: Portrait ──────────────────────────────────────────── */}
          <div className="lg:col-span-5 flex justify-center lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative w-full max-w-md group"
            >
              {/* Portrait frame */}
              <div
                className="
                  relative aspect-[4/5] overflow-hidden rounded-3xl
                  border border-[#D0CCC6]
                  bg-[#E8E4DE]
                  shadow-[0_24px_60px_rgba(0,0,0,0.1)]
                "
              >
                {/* Corner brackets */}
                <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-[#999] rounded-tl-sm z-10" />
                <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-[#999] rounded-tr-sm z-10" />
                <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-[#999] rounded-bl-sm z-10" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-[#999] rounded-br-sm z-10" />

                {/* Image with parallax */}
                <motion.div
                  style={{ y: imageParallax }}
                  className="absolute -inset-y-8 w-full h-[calc(100%+4rem)]"
                >
                  {/*
                    Replace src below with your own photo path:
                    src="/images/about-portrait.jpg"
                  */}
                  <Image
                    src="https://picsum.photos/seed/designer/600/750"
                    alt="Suhail Doe — Creative Designer"
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    priority
                    className="
                      object-cover object-top
                      grayscale contrast-[1.1] brightness-95
                      transition-all duration-700
                      group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-[1.03]
                    "
                  />
                </motion.div>

                {/* Bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#F2F2F2]/60 to-transparent z-10 pointer-events-none" />
              </div>

              {/* Portrait caption */}
              <motion.div
                variants={fadeUp(0.5)}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="mt-4 flex items-center justify-between px-1"
              >
                <div>
                  <p className="text-[13px] font-bold text-[#111]">Suhail Doe</p>
                  <p className="font-mono text-[10px] text-[#888] tracking-widest uppercase mt-0.5">
                    Graphic Designer &amp; Visual Artist
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-mono text-[9px] text-[#888] tracking-widest uppercase">
                    Open to work
                  </span>
                </div>
              </motion.div>

              {/* Stats row */}
              <motion.div
                variants={fadeUp(0.65)}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="mt-6 grid grid-cols-4 divide-x divide-[#D0CCC6] border border-[#D0CCC6] rounded-2xl overflow-hidden bg-white"
              >
                {STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center py-4 px-2 text-center">
                    <span className="text-lg font-black text-[#111] leading-none">{stat.value}</span>
                    <span className="font-mono text-[8px] text-[#999] tracking-wide uppercase mt-1 leading-tight">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </motion.div>
          </div>

          {/* ── RIGHT: Content ──────────────────────────────────────────── */}
          <div className="lg:col-span-7 space-y-14">

            {/* Headline */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-5"
            >
              <div className="overflow-hidden">
                <motion.h2
                  variants={lineReveal}
                  className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
                  style={{ fontSize: 'clamp(52px, 7vw, 92px)' }}
                >
                  About Me.
                </motion.h2>
              </div>

              <div className="overflow-hidden">
                <motion.p variants={lineReveal} className="text-lg font-light leading-relaxed text-[#444] max-w-2xl">
                  I craft bold visual identities and immersive design environments. Based in New York, collaborating globally on projects requiring exceptional spatial reasoning, creative excellence, and a high degree of intent.
                </motion.p>
              </div>

              <div className="overflow-hidden">
                <motion.p variants={lineReveal} className="text-sm leading-relaxed text-[#777] font-mono max-w-2xl">
                  My design vectors cover end-to-end branding pipelines, typographic design arrays, structural motion frameworks, and digital interaction systems — pushing programmatic aesthetics while upholding strategic constraints.
                </motion.p>
              </div>

              {/* CTA row */}
              <motion.div
                variants={fadeUp(0.5)}
                initial="hidden"
                animate={inView ? 'visible' : 'hidden'}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <a
                  href="#contact"
                  className="
                    inline-flex items-center gap-2
                    bg-[#111] text-white text-[12px] font-bold tracking-[0.15em] uppercase
                    px-7 py-3 rounded-full
                    hover:bg-[#333] transition-colors duration-300
                  "
                >
                  Hire Me
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 10L10 2M10 2H4M10 2V8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </a>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex items-center gap-2
                    border border-[#D0CCC6] text-[#111] text-[12px] font-bold tracking-[0.15em] uppercase
                    px-7 py-3 rounded-full
                    hover:border-[#111] transition-colors duration-300
                  "
                >
                  Download CV
                </a>
              </motion.div>
            </motion.div>

            {/* Divider */}
            <div className="flex items-center gap-4">
              <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">
                Capabilities
              </span>
              <div className="h-[1px] flex-1 bg-[#D0CCC6]" />
            </div>

            {/* Skills bento grid */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              variants={stagger}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              {SKILLS.map((skill, i) => (
                <SkillCard key={skill.id} skill={skill} index={i} />
              ))}
            </motion.div>

            {/* Bottom tool list */}
            <motion.div
              variants={fadeUp(0.8)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="border-t border-[#D0CCC6] pt-8"
            >
              <p className="font-mono text-[10px] tracking-[0.3em] text-[#999] uppercase mb-4">
                Tools &amp; Software
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Figma', 'After Effects', 'Premiere Pro',
                  'Photoshop', 'Illustrator', 'Cinema 4D',
                  'Blender', 'WebGL / GLSL', 'Next.js',
                ].map((tool) => (
                  <span
                    key={tool}
                    className="
                      text-[11px] font-semibold text-[#444]
                      border border-[#D0CCC6] rounded-full px-4 py-1.5
                      hover:border-[#111] hover:text-[#111]
                      transition-colors duration-200 cursor-default
                    "
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}