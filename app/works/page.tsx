'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { projects } from '@/data/projects'

const categories = ['ALL', 'BRANDING', 'PRINT', 'MOTION', 'DIGITAL']

export default function WorksPage() {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 })

  const filteredProjects =
    activeFilter === 'ALL'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <main className="bg-background text-foreground min-h-screen">
      {/* Header */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8 border-b border-border-color">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              href="/"
              className="inline-block mb-8 text-text-secondary hover:text-accent transition-colors"
            >
              ← BACK HOME
            </Link>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl heading-font text-white mb-4">
              ALL WORKS
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl">
              Explore the full collection of design projects across branding, print, motion, and digital mediums.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-border-color py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-3">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 mono-caps text-xs transition-all duration-300 border ${
                activeFilter === cat
                  ? 'bg-accent text-background border-accent font-bold'
                  : 'border-border-color text-text-secondary hover:border-accent'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Results Count */}
      <section className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-text-secondary text-sm">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
      </section>

      {/* Works Grid */}
      <section
        ref={ref}
        className="px-4 sm:px-6 lg:px-8 pb-20"
      >
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.slug}
                  variants={itemVariants}
                  layout
                >
                  <Link href={`/works/${project.slug}`}>
                    <div className="group relative h-96 overflow-hidden bg-card-bg border border-border-color hover:border-accent transition-all duration-300 cursor-pointer">
                      {/* Image */}
                      <Image
                        src={project.coverUrl}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />

                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Content */}
                      <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <h3 className="heading-font text-xl sm:text-2xl text-white mb-3">
                          {project.title}
                        </h3>
                        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                          {project.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs mono-caps text-accent font-bold">
                            {project.category}
                          </span>
                          <span className="text-xs text-text-secondary">
                            {project.year}
                          </span>
                        </div>
                      </div>

                      {/* Featured badge */}
                      {project.featured && (
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-accent text-background text-xs mono-caps font-bold border border-accent">
                          FEATURED
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-text-secondary text-lg mb-4">
                No projects found in this category.
              </p>
              <button
                onClick={() => setActiveFilter('ALL')}
                className="px-6 py-2 border border-accent text-accent hover:bg-accent hover:text-background transition-all duration-300"
              >
                VIEW ALL
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border-color bg-background py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-text-secondary text-sm">
          <p>© 2024 Alex Mora. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
