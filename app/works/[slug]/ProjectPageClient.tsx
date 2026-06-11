

"use client";

import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";

interface GalleryItem {
  image: string;
  alt?: string;
  title?: string;
  description?: string;
}

interface Project {
  title: string;
  description: string;
  year: string;
  thumbnail: string;
  gallery?: GalleryItem[];
  tags?: string[];
  client?: string;
  role?: string;
  tools?: string[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Page Component
// ─────────────────────────────────────────────────────────────────────────────
export function ProjectPageClient({ project }: { project: Project | null }) {
  if (!project) notFound();

  return (
    <main
      className="
        min-h-screen bg-[#F2F2F2] text-[#111111]
        font-sans antialiased selection:bg-black selection:text-white
      "
    >
      {/* ── NAVBAR (mirrors HeroSection) ──────────────────────────────────── */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-8 py-5 bg-[#F2F2F2]/90 backdrop-blur-sm border-b border-black/5">
        <a
          href="/"
          className="text-sm font-black tracking-[0.2em] uppercase text-[#111] hover:opacity-60 transition-opacity"
        >
          Suhail Doe
        </a>
        <div className="hidden md:flex items-center gap-10 text-[11px] font-semibold tracking-[0.25em] uppercase text-[#666]">
          {["about", "services", "works", "contact"].map((item) => (
            <a
              key={item}
              href={`/#${item}`}
              className="relative text-black hover:text-[#111] transition-colors duration-200 group py-1"
            >
              {item}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#eb0c0c] transition-all duration-300 ease-out group-hover:w-full" />
            </a>
          ))}
        </div>
        <a
          href="mailto:suhail@doe.com"
          className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#111] border border-[#111] rounded-full px-5 py-2 hover:bg-[#111] hover:text-white transition-all duration-300"
        >
          Hire Me
        </a>
      </nav>

      {/* ── PAGE BODY ────────────────────────────────────────────────────────── */}
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-14 pb-24">

        {/* ── BACK LINK ──────────────────────────────────────────────────────── */}
        <motion.a
          href="/works"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
          className="
            inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em]
            uppercase text-[#666] hover:text-[#111] transition-colors mb-12 group
          "
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="group-hover:-translate-x-1 transition-transform duration-200"
          >
            <path
              d="M10 3L5 8L10 13"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          All Works
        </motion.a>

        {/* ── HERO HEADER ────────────────────────────────────────────────────── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-12">
          {/* Left: title */}
          <div className="flex-1">
            <motion.p
              variants={fadeUp}
              custom={1}
              initial="hidden"
              animate="visible"
              className="text-xs font-semibold tracking-[0.35em] uppercase text-[#555] mb-3"
            >
              {project.year}
              {project.client && (
                <span className="ml-4 text-[#aaa]">/ {project.client}</span>
              )}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              custom={2}
              initial="hidden"
              animate="visible"
              className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
              style={{ fontSize: "clamp(36px, 6vw, 96px)" }}
            >
              {project.title}
            </motion.h1>
          </div>

          {/* Right: meta card */}
          <motion.div
            variants={fadeUp}
            custom={3}
            initial="hidden"
            animate="visible"
            className="bg-[#111] text-white rounded-2xl p-5 w-full lg:w-64 flex-shrink-0"
          >
            {project.role && (
              <div className="mb-4">
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#666] mb-1">
                  Role
                </p>
                <p className="text-sm font-semibold">{project.role}</p>
              </div>
            )}
            {project.tools && project.tools.length > 0 && (
              <div className="mb-4">
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#666] mb-2">
                  Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[10px] font-semibold tracking-wide bg-white/10 rounded-full px-3 py-1"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {project.tags && project.tags.length > 0 && (
              <div>
                <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#666] mb-2">
                  Tags
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-semibold tracking-wide border border-white/20 rounded-full px-3 py-1 text-[#aaa]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* ── DESCRIPTION ────────────────────────────────────────────────────── */}
        <motion.p
          variants={fadeUp}
          custom={4}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-[#555] text-base sm:text-lg leading-relaxed mb-16"
        >
          {project.description}
        </motion.p>

        {/* ── MAIN THUMBNAIL ─────────────────────────────────────────────────── */}
        <motion.div
          variants={fadeIn(0.5)}
          initial="hidden"
          animate="visible"
          className="relative w-full aspect-video rounded-2xl overflow-hidden mb-24 shadow-2xl"
        >
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
          {/* Year stamp overlay */}
          <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-4 py-1.5">
            <span className="text-white text-[11px] font-bold tracking-[0.2em] uppercase">
              {project.year}
            </span>
          </div>
        </motion.div>

        {/* ── GALLERY ────────────────────────────────────────────────────────── */}
        {project.gallery && project.gallery.length > 0 && (
          <div className="space-y-28 sm:space-y-40">
            {project.gallery.map((item, index) => (
              <GalleryBlock key={index} item={item} index={index} projectTitle={project.title} />
            ))}
          </div>
        )}

        {/* ── FOOTER CTA ─────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-32 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-12 border-t border-black/10"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.35em] uppercase text-[#555] mb-2">
              Like what you see?
            </p>
            <p
              className="font-black uppercase leading-tight text-[#111]"
              style={{ fontSize: "clamp(28px, 4vw, 56px)" }}
            >
              Let's work together.
            </p>
          </div>
          <a
            href="mailto:suhail@doe.com"
            className="
              flex-shrink-0 flex items-center gap-2 text-[11px] font-semibold
              tracking-[0.2em] uppercase bg-[#111] text-white rounded-full px-7 py-4
              hover:bg-[#eb0c0c] transition-colors duration-300
            "
          >
            Get in touch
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
    </main>
  );
}
function GalleryBlock({
  item,
  index,
  projectTitle,
}: {
  item: GalleryItem;
  index: number;
  projectTitle: string;
}) {
  const isEven = index % 2 === 0;
  const hasText = item.title || item.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`
        flex flex-col ${hasText ? "lg:flex-row" : ""}
        ${hasText && !isEven ? "lg:flex-row-reverse" : ""}
        items-start gap-8 lg:gap-16
      `}
    >
      {/* Image */}
      <div
        className={`
          relative overflow-hidden rounded-2xl w-full
          ${hasText ? "lg:w-[58%]" : "w-full"}
          aspect-video shadow-lg
        `}
      >
        <Image
          src={item.image}
          alt={item.alt || projectTitle}
          fill
          className="object-cover hover:scale-[1.03] transition-transform duration-700 ease-out"
        />
        {/* Index marker */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm rounded-full w-9 h-9 flex items-center justify-center">
          <span className="text-white text-[10px] font-black">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </div>

      {/* Text */}
      {hasText && (
        <div className="flex-1 flex flex-col justify-center">
          {item.title && (
            <h2
              className="font-black uppercase leading-tight tracking-[-0.01em] text-[#111] mb-4"
              style={{ fontSize: "clamp(22px, 3vw, 42px)" }}
            >
              {item.title}
            </h2>
          )}
          {item.description && (
            <p className="text-[#555] text-sm sm:text-base leading-relaxed">
              {item.description}
            </p>
          )}
          {/* Decorative line */}
          <div className="mt-6 w-12 h-[2px] bg-[#eb0c0c]" />
        </div>
      )}
    </motion.div>
  );
}