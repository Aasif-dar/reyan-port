"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useInView } from "react-intersection-observer";

// ─────────────────────────────────────────────────────────────────────────────
//  TYPES
// ─────────────────────────────────────────────────────────────────────────────
interface Project {
  _id: string;
  slug: string;
  title: string;
  thumbnail: string;
  description: string;
  year: number;
  featured: boolean;
  category?: string;
}

// ─────────────────────────────────────────────────────────────────────────────
//  FALLBACK DEMO DATA (used while API loads or if it fails)
// ─────────────────────────────────────────────────────────────────────────────
const DEMO_PROJECTS: Project[] = [
  { _id: "1", slug: "brand-nova", title: "Brand Nova", thumbnail: "https://picsum.photos/seed/p1/800/600", description: "Full brand identity system for a fintech startup.", year: 2024, featured: true, category: "Branding" },
  { _id: "2", slug: "motion-reel", title: "Motion Reel", thumbnail: "https://picsum.photos/seed/p2/800/1000", description: "Kinetic typography showreel for a creative agency.", year: 2024, featured: false, category: "Motion" },
  { _id: "3", slug: "print-editorial", title: "Void Editorial", thumbnail: "https://picsum.photos/seed/p3/800/600", description: "A 64-page editorial magazine layout for a fashion house.", year: 2023, featured: true, category: "Print" },
  { _id: "4", slug: "vector-series", title: "Vector Series", thumbnail: "https://picsum.photos/seed/p4/800/900", description: "Custom illustration series for a global tech brand.", year: 2023, featured: false, category: "Illustration" },
  { _id: "5", slug: "packaging-arc", title: "Packaging Arc", thumbnail: "https://picsum.photos/seed/p5/800/600", description: "Premium packaging design for a luxury cosmetics line.", year: 2022, featured: false, category: "Print" },
  { _id: "6", slug: "identity-shift", title: "Identity Shift", thumbnail: "https://picsum.photos/seed/p6/800/700", description: "Rebranding and visual system for a heritage fashion label.", year: 2022, featured: true, category: "Branding" },
];

const CATEGORIES = ["All", "Branding", "Motion", "Print", "Illustration"];

// ─────────────────────────────────────────────────────────────────────────────
//  PROJECT CARD — 3D tilt on hover
// ─────────────────────────────────────────────────────────────────────────────
function ProjectCard({
  project,
  index,
  size = "normal",
}: {
  project: Project;
  index: number;
  size?: "normal" | "tall" | "wide";
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const springCfg = { damping: 18, stiffness: 180, mass: 0.4 };
  const sx = useSpring(mx, springCfg);
  const sy = useSpring(my, springCfg);
  const rotateX = useTransform(sy, [0, 1], [8, -8]);
  const rotateY = useTransform(sx, [0, 1], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - left) / width);
    my.set((e.clientY - top) / height);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mx.set(0.5);
    my.set(0.5);
  };

  const heightClass =
    size === "tall"
      ? "h-[520px]"
      : size === "wide"
      ? "h-[320px]"
      : "h-[400px]";

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { delay: index * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className="group"
    >
      
       <motion.div
  onClick={() =>
    window.open(
      `/works/${project.slug}`,
      "_blank"
    )
  }
  style={{
    rotateX: hovered ? rotateX : 0,
    rotateY: hovered ? rotateY : 0,
    transformStyle: "preserve-3d",
  }}
  className={`
    relative ${heightClass} w-full
    bg-white border border-[#D0CCC6] rounded-2xl
    overflow-hidden
    transition-shadow duration-300
    hover:shadow-[0_24px_64px_rgba(0,0,0,0.13)]
    hover:border-[#111]
    cursor-pointer
  `}
>
        {/* ── Image ──────────────────────────────────────────────────── */}
        <div className="absolute inset-0" style={{ transform: "translateZ(0px)" }}>
          <Image
            src={project.thumbnail}
            alt={project.title}
            fill
            draggable={false}
            className="
              object-cover
              grayscale contrast-[1.05]
              group-hover:grayscale-0
              group-hover:scale-[1.04]
              transition-all duration-700
              pointer-events-none
            "
            sizes="(max-width:768px) 100vw, 50vw"
          />
          {/* Bottom gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/30 to-transparent" />
        </div>

        {/* ── Top badges ─────────────────────────────────────────────── */}
        <div
          className="absolute top-4 left-4 right-4 flex items-start justify-between z-10"
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Index */}
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#999] bg-white/80 backdrop-blur-sm border border-[#E0DCD6] rounded-full px-2.5 py-1">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-2">
            {/* Category pill */}
            {project.category && (
              <span className="font-mono text-[9px] tracking-widest uppercase text-[#555] bg-white/80 backdrop-blur-sm border border-[#D0CCC6] rounded-full px-2.5 py-1">
                {project.category}
              </span>
            )}
            {/* Featured badge */}
            {project.featured && (
              <span className="font-mono text-[9px] tracking-widest uppercase text-white bg-[#111] rounded-full px-2.5 py-1">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* ── Bottom content ─────────────────────────────────────────── */}
        <div
          className="absolute bottom-0 left-0 right-0 p-5 z-10"
          style={{ transform: "translateZ(35px)" }}
        >
          <div className="flex items-end justify-between gap-4">
            <div className="flex-1 min-w-0">
              <p className="font-mono text-[10px] tracking-widest text-[#999] mb-1">
                {project.year}
              </p>
              <h3 className="text-xl font-black tracking-tight text-[#111] leading-tight">
                {project.title}
              </h3>
              <p className="text-[12px] text-[#666] leading-relaxed mt-1.5 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {project.description}
              </p>
            </div>

            {/* Arrow button */}
            <Link
              href={`/works/${project.slug}`}
              draggable={false}
              onClick={(e) => e.stopPropagation()}
              className="
                flex-shrink-0
                w-10 h-10 rounded-full
                bg-[#111] text-white
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                translate-y-2 group-hover:translate-y-0
                transition-all duration-300
                hover:bg-[#333]
              "
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M2 12L12 2M12 2H4M12 2V10"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Corner bracket TL */}
        <div
          className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#D0CCC6] group-hover:border-[#111] transition-colors duration-300 pointer-events-none rounded-tl-sm"
          style={{ transform: "translateZ(40px)" }}
        />
        {/* Corner bracket BR */}
        <div
          className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#D0CCC6] group-hover:border-[#111] transition-colors duration-300 pointer-events-none rounded-br-sm"
          style={{ transform: "translateZ(40px)" }}
        />

        {/* Depth shimmer */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)",
            transform: "translateZ(2px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
//  WORKS SECTION
// ─────────────────────────────────────────────────────────────────────────────
export function WorksSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  const { ref: sectionRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects", { cache: "no-store" });
        const data = await res.json();
        if (data.success) {
          setProjects(data.data);
        } else {
          setProjects(DEMO_PROJECTS);
        }
      } catch {
        setProjects(DEMO_PROJECTS);
      } finally {
        setLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  // Assign layout sizes for the masonry-style feel
  const getSizeForIndex = (i: number): "normal" | "tall" | "wide" => {
    const pattern = [
      "tall", "normal",   // row 1: col1 tall, col2 normal
      "normal", "tall",   // row 2: col1 normal, col2 tall
      "normal", "normal", // row 3: even
    ];
    return (pattern[i % pattern.length] as "normal" | "tall" | "wide") ?? "normal";
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  };

  // ── Loading skeleton ──────────────────────────────────────────────────────
  if (loading) {
    return (
      <section className="min-h-screen py-24 bg-[#F2F2F2] px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-16">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">04 / Works</span>
            <div className="h-[1px] w-12 bg-[#D0CCC6]" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-[400px] rounded-2xl bg-[#E8E4DE] animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="works"
      className="
        relative z-20 min-h-screen overflow-hidden
        bg-[#F2F2F2] text-[#111]
        py-24 px-4 sm:px-6 lg:px-12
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
      <div className="absolute right-6 top-1/3 hidden lg:block pointer-events-none">
        <p
          className="font-mono text-[9px] tracking-[0.3em] text-[#bbb] uppercase"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          04 / CATALOG // SELECTED WORKS
        </p>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* ── HEADER ──────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-[10px] tracking-[0.35em] text-[#999] uppercase">
              04 / Works
            </span>
            <div className="h-[1px] w-12 bg-[#D0CCC6]" />
          </div>

          {/* Title + count */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              className="font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
              style={{ fontSize: "clamp(52px, 7vw, 92px)" }}
            >
              Selected<br className="sm:hidden" /> Works.
            </h2>
            <div className="flex flex-col items-start sm:items-end gap-1 pb-2">
              <span className="font-mono text-[10px] tracking-widest text-[#999] uppercase">
                Total Projects
              </span>
              <span className="font-black text-4xl text-[#111] leading-none">
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <div className="mt-8 h-px bg-[#D0CCC6]" />
        </motion.div>

        {/* ── CATEGORY FILTER ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                font-mono text-[10px] tracking-widest uppercase
                px-4 py-2 rounded-full border
                transition-all duration-200
                ${
                  activeCategory === cat
                    ? "bg-[#111] text-white border-[#111]"
                    : "bg-transparent text-[#777] border-[#D0CCC6] hover:border-[#111] hover:text-[#111]"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* ── MASONRY-STYLE GRID ──────────────────────────────────────── */}
        <motion.div
          key={activeCategory}
          variants={gridVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start"
        >
          {filtered.map((project, index) => (
            <ProjectCard
              key={project._id}
              project={project}
              index={index}
              size={getSizeForIndex(index)}
            />
          ))}
        </motion.div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-mono text-[12px] tracking-widest text-[#999] uppercase">
              No projects in this category yet.
            </p>
          </div>
        )}

        {/* ── BOTTOM CTA ──────────────────────────────────────────────── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-[#D0CCC6] pt-10"
        >
          <p className="font-mono text-[11px] tracking-wide text-[#999] uppercase">
            Showing {filtered.length} of {projects.length} projects
          </p>
          <Link
            href="/works"
            className="
              inline-flex items-center gap-3
              bg-[#111] text-white text-[12px] font-bold tracking-[0.15em] uppercase
              px-8 py-3.5 rounded-full
              hover:bg-[#333] transition-colors duration-300
              flex-shrink-0
            "
          >
            View Full Archive
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 10L10 2M10 2H4M10 2V8"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div> */}
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-8 left-8 w-5 h-5 border-b border-l border-[#D0CCC6] pointer-events-none" />
    </section>
  );
}