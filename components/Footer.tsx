'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="relative z-20 bg-background border-t border-border-color py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <motion.p
          className="mono-caps text-xs text-text-secondary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          © 2025 ALEX MORA — ALL RIGHTS RESERVED
        </motion.p>
        <motion.p
          className="mono-caps text-xs text-text-secondary"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          DESIGNED & DEVELOPED
        </motion.p>
      </div>
    </footer>
  )
}
