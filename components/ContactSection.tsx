'use client'

import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

// ─────────────────────────────────────────────────────────────────────────────
//  MAGNETIC SOCIAL LINK
// ─────────────────────────────────────────────────────────────────────────────
function MagneticSocialLink({ href, label }: { href: string; label: string }) {
  const linkRef = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { damping: 15, stiffness: 300, mass: 0.6 })
  const springY = useSpring(y, { damping: 15, stiffness: 300, mass: 0.6 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!linkRef.current) return
    const rect = linkRef.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3)
  }

  return (
    <motion.a
      ref={linkRef}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ x: springX, y: springY }}
      className="
        group relative inline-flex items-center gap-2
        font-mono text-[11px] tracking-[0.2em] uppercase
        text-[#777] hover:text-[#111]
        transition-colors duration-200
      "
    >
      <span className="relative">
        {label}
        <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#111] transition-all duration-300 group-hover:w-full" />
      </span>
      <svg
        width="10" height="10" viewBox="0 0 10 10" fill="none"
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-y-0.5"
      >
        <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </motion.a>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  FLOATING INFO CARD
// ─────────────────────────────────────────────────────────────────────────────
function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3 p-4 bg-white border border-[#D0CCC6] rounded-2xl hover:border-[#111] transition-colors duration-300 group">
      <div className="w-8 h-8 rounded-xl bg-[#F2F2F2] border border-[#E0DCD6] flex items-center justify-center flex-shrink-0 group-hover:bg-[#111] group-hover:border-[#111] transition-all duration-300">
        <span className="text-[#555] group-hover:text-white transition-colors duration-300">{icon}</span>
      </div>
      <div>
        <p className="font-mono text-[9px] tracking-widest uppercase text-[#999] mb-0.5">{label}</p>
        <p className="text-[13px] font-semibold text-[#111]">{value}</p>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  INPUT FIELD
// ─────────────────────────────────────────────────────────────────────────────
function Field({
  label,
  name,
  type = 'text',
  value,
  onChange,
  required = true,
}: {
  label: string
  name: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
}) {
  return (
    <div className="relative flex flex-col-reverse group">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete="off"
        placeholder=" "
        className="
          peer w-full py-3 px-0
          bg-transparent
          border-b border-[#D0CCC6]
          text-[#111] text-sm
          placeholder-transparent
          focus:outline-none focus:border-[#111]
          transition-colors duration-300
        "
      />
      <label className="
        font-mono text-[10px] uppercase tracking-widest
        text-[#999] peer-focus:text-[#111]
        transition-colors duration-300 mb-1
      ">
        {label}
      </label>
      {/* animated underline */}
      <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#111] peer-focus:w-full transition-all duration-400 pointer-events-none" />
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
//  CONTACT SECTION
// ─────────────────────────────────────────────────────────────────────────────
export function ContactSection() {
  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: '',
  })

  const formRef = useRef<HTMLFormElement>(null)
  const btnX = useMotionValue(0)
  const btnY = useMotionValue(0)
  const sBtnX = useSpring(btnX, { damping: 20, stiffness: 300 })
  const sBtnY = useSpring(btnY, { damping: 20, stiffness: 300 })

  const { ref: sectionRef, inView } = useInView({ triggerOnce: true, threshold: 0.15 })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setFormData({ name: '', email: '', projectType: '', message: '' })
    }, 4500)
  }

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { delay, duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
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
      ref={sectionRef}
      id="contact"
      className="
        relative z-20 min-h-screen
        bg-[#F2F2F2] text-[#111]
        py-24 px-4 sm:px-6 lg:px-12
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
          05 / CONTACT // COMMUNICATIONS
        </p>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">
              05 / Contact
            </span>
            <div className="h-[1px] w-12 bg-[#D0CCC6]" />
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="space-y-1"
          >
            {["Let's Make", "Something."].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h2
                  variants={lineReveal}
                  className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
                  style={{ fontSize: 'clamp(52px, 7vw, 92px)' }}
                >
                  {line}
                </motion.h2>
              </div>
            ))}
          </motion.div>

          <div className="mt-8 h-[1px] bg-[#D0CCC6]" />
        </motion.div>

        {/* ── MAIN GRID ───────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 xl:gap-24 items-start">

          {/* ── LEFT: Info column ───────────────────────────────────── */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-28">

            <motion.p
              variants={fadeUp(0.2)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="text-sm text-[#666] leading-relaxed font-light"
            >
              Available for freelance projects, brand collaborations, and full-time creative roles. Let's talk about what you're building.
            </motion.p>

            {/* Info cards */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="space-y-3"
            >
              {[
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 3.5L7 8L13 3.5M1 3.5H13V11.5H1V3.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  ),
                  label: 'Email',
                  value: 'suhail@doe.com',
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="6" r="2" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M7 1C4.24 1 2 3.24 2 6C2 9.5 7 13 7 13C7 13 12 9.5 12 6C12 3.24 9.76 1 7 1Z" stroke="currentColor" strokeWidth="1.2"/>
                    </svg>
                  ),
                  label: 'Location',
                  value: 'Tokyo / New York',
                },
                {
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.2"/>
                      <path d="M7 4V7L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'Response time',
                  value: 'Within 24 hours',
                },
              ].map((item) => (
                <motion.div key={item.label} variants={fadeUp()}>
                  <InfoCard {...item} />
                </motion.div>
              ))}
            </motion.div>

            {/* Availability badge */}
            <motion.div
              variants={fadeUp(0.6)}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="flex items-center gap-3 p-4 bg-white border border-[#D0CCC6] rounded-2xl"
            >
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              <div>
                <p className="font-mono text-[9px] tracking-widest uppercase text-[#999]">Current status</p>
                <p className="text-[13px] font-bold text-[#111]">Open to new projects</p>
              </div>
            </motion.div>
          </div>

          {/* ── RIGHT: Form ─────────────────────────────────────────── */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  ref={formRef}
                  key="contact-form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
                  className="space-y-10"
                >
                  {/* Name + Email row */}
                  <motion.div
                    variants={stagger}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-8"
                  >
                    <motion.div variants={fadeUp()}>
                      <Field
                        label="Your Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                      />
                    </motion.div>
                    <motion.div variants={fadeUp()}>
                      <Field
                        label="Email Address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </motion.div>
                  </motion.div>

                  {/* Project type select */}
                  <motion.div
                    variants={fadeUp(0.3)}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    className="relative flex flex-col-reverse group"
                  >
                    <select
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      required
                      className="
                        peer w-full py-3 px-0
                        bg-transparent
                        border-b border-[#D0CCC6]
                        text-[#111] text-sm
                        focus:outline-none focus:border-[#111]
                        appearance-none cursor-pointer
                        transition-colors duration-300
                      "
                    >
                      <option value="" disabled>Select a service type</option>
                      <option value="branding">Brand Identity System</option>
                      <option value="print">Print & Editorial</option>
                      <option value="motion">Motion Graphics</option>
                      <option value="illustration">Digital Illustration</option>
                      <option value="other">Other / Let's Explore</option>
                    </select>
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#999] peer-focus:text-[#111] transition-colors duration-300 mb-1">
                      Project Type
                    </label>
                    <div className="absolute right-0 bottom-3.5 pointer-events-none text-[#999] font-mono text-xs">↓</div>
                    <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#111] peer-focus:w-full transition-all duration-400 pointer-events-none" />
                  </motion.div>

                  {/* Message textarea */}
                  <motion.div
                    variants={fadeUp(0.4)}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    className="relative flex flex-col-reverse group"
                  >
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder=" "
                      className="
                        peer w-full py-3 px-0
                        bg-transparent
                        border-b border-[#D0CCC6]
                        text-[#111] text-sm
                        placeholder-transparent
                        focus:outline-none focus:border-[#111]
                        resize-none
                        transition-colors duration-300
                      "
                    />
                    <label className="font-mono text-[10px] uppercase tracking-widest text-[#999] peer-focus:text-[#111] transition-colors duration-300 mb-1">
                      Tell me about your project
                    </label>
                    <div className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#111] peer-focus:w-full transition-all duration-400 pointer-events-none" />
                  </motion.div>

                  {/* Submit */}
                  <motion.div
                    variants={fadeUp(0.5)}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    className="flex items-center justify-between pt-2"
                  >
                    <p className="font-mono text-[10px] text-[#bbb] tracking-widest uppercase hidden sm:block">
                      Encrypted · TLS 2.3
                    </p>
                    <motion.button
                      type="submit"
                      onMouseMove={(e) => {
                        const r = e.currentTarget.getBoundingClientRect()
                        btnX.set((e.clientX - r.left - r.width / 2) * 0.25)
                        btnY.set((e.clientY - r.top - r.height / 2) * 0.25)
                      }}
                      onMouseLeave={() => { btnX.set(0); btnY.set(0) }}
                      style={{ x: sBtnX, y: sBtnY }}
                      className="
                        inline-flex items-center gap-3
                        bg-[#111] text-white
                        font-mono text-[11px] font-bold tracking-[0.2em] uppercase
                        px-8 py-4 rounded-full
                        hover:bg-[#333]
                        transition-colors duration-300
                      "
                    >
                      Send Message
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M1 7H13M13 7L8 2M13 7L8 12" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.button>
                  </motion.div>
                </motion.form>
              ) : (
                /* ── SUCCESS STATE ─────────────────────────────────── */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="
                    flex flex-col items-start justify-center
                    h-64 space-y-6
                    border border-[#D0CCC6] rounded-2xl
                    bg-white p-10
                  "
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 border border-green-200 flex items-center justify-center">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 7L5.5 10.5L12 3.5" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    <h3 className="text-xl font-black tracking-tight text-[#111]">
                      Message sent!
                    </h3>
                  </div>
                  <p className="font-mono text-[11px] text-[#888] tracking-wide leading-relaxed max-w-sm">
                    Got it — I'll be in touch within 24 hours. Looking forward to hearing more about your project.
                  </p>
                  {/* Progress bar */}
                  <div className="w-48 h-[2px] bg-[#E8E4DE] rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-[#111] rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 4.5, ease: 'linear' }}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── FOOTER BAR ──────────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp(0.7)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="
            mt-24 pt-10 border-t border-[#D0CCC6]
            flex flex-col sm:flex-row gap-8 sm:gap-0
            justify-between items-start sm:items-center
          "
        >
          {/* Social links */}
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#bbb] mb-4">
              Find me online
            </p>
            <div className="flex flex-wrap gap-6 sm:gap-10">
              {[
                { label: 'Instagram', href: '#' },
                { label: 'Behance', href: '#' },
                { label: 'LinkedIn', href: '#' },
                { label: 'Dribbble', href: '#' },
              ].map((s) => (
                <MagneticSocialLink key={s.label} href={s.href} label={s.label} />
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="text-right">
            <p className="font-mono text-[9px] tracking-widest text-[#bbb] uppercase">
              © 2026 Suhail Doe
            </p>
            <p className="font-mono text-[9px] tracking-widest text-[#ccc] uppercase mt-1">
              Visual Creative Directory
            </p>
          </div>
        </motion.div>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-8 right-8 w-5 h-5 border-b border-r border-[#D0CCC6] pointer-events-none" />
    </section>
  )
}