"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

// ─────────────────────────────────────────────────────────────────────────────
//  TOOL ICONS – swap out src paths to your own SVGs / PNGs
//  Place your icon files in /public/icons/ and update the paths below.
// ─────────────────────────────────────────────────────────────────────────────
const TOOLS = [
  { name: "Premiere Pro", src: "/icons/premiere.svg", bg: "#9999FF" },
  { name: "After Effects", src: "/icons/aftereffects.svg", bg: "#9999FF" },
  { name: "Illustrator", src: "/icons/illustrator.svg", bg: "#FF9A00" },
  { name: "Cinema 4D", src: "/icons/c4d.svg", bg: "#0B0B0B" },
  { name: "Photoshop", src: "/icons/photoshop.svg", bg: "#31A8FF" },
  { name: "Figma", src: "/icons/figma.svg", bg: "#F24E1E" },
  { name: "Blender", src: "/icons/blender.svg", bg: "#EA7600" },
];
{
  /* <Image
  src="/images/hero-person.png"
  alt="Suhail Doe"
  fill
  className="object-cover object-top"
  priority
/>
<Image src={tool.src} alt={tool.name} width={28} height={28} /> */
}

const SKILLS = [
  { label: "Video Editing (3D UI)", stars: 5 },
  { label: "3D Motion Graphics", stars: 5 },
  { label: "3D Modeling", stars: 5 },
  { label: "Illustration", stars: 5 },
  { label: "Color Grading", stars: 4 },
  { label: "Branding", stars: 5 },
];

export function HeroSection() {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Stagger entrance variants ──────────────────────────────────────────────
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const floatIn = (delay = 0) => ({
    hidden: { opacity: 0, scale: 0.9, y: 16 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  });

  return (
    <section
      ref={containerRef}
      id="hero"
      className="
        relative w-full min-h-screen overflow-x-hidden md:overflow-hidden
        bg-[#F2F2F2] text-[#111111]
        font-sans antialiased selection:bg-black selection:text-white
        flex flex-col
      "
    >
      {/* ── NAVBAR ─────────────────────────────────────────────────────────── */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-8 py-5">
        <span className="text-sm font-black tracking-[0.2em] uppercase text-[#111]">
          Suhail Doe
        </span>
        <div className="hidden md:flex items-center gap-10 text-[11px] font-semibold tracking-[0.25em] uppercase text-[#666]">
          {["about", "services", "works", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="relative text-black  hover:text-[#111] transition-colors duration-200 group py-1"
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

      {/* ── HERO BODY ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-24 pb-8 flex flex-col flex-1 justify-between">
        {/* ── TOP EYEBROW ───────────────────────────────────────────────────── */}
        <motion.p
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate="visible"
          className="text-center text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#555] mb-2 mt-4 md:mt-0"
        >
          Motion Designer &amp;
        </motion.p>

        {/* ── MEGA HEADLINE ─────────────────────────────────────────────────── */}
        <motion.h1
          variants={fadeUp}
          custom={1}
          initial="hidden"
          animate="visible"
          className="text-center font-black mt-2 md:mt-6 uppercase leading-[0.88] tracking-[-0.02em] text-[#111]"
          style={{ fontSize: "clamp(42px, 9vw, 140px)" }}
        >
          Graphic{" "}
          <span className="bg-black text-white px-2 inline-block md:inline">
            {" "}
            Designer
          </span>
        </motion.h1>

        {/* ── CENTRE STAGE: image + floating cards ──────────────────────────── */}
        <div className="relative flex-1 flex flex-col md:flex-row items-center md:items-end justify-center mt-8 md:mt-4 min-h-[400px] gap-6 md:gap-0">
          {/* ── PERSON IMAGE ──────────────────────────────────────────────────
               Recommended: PNG with transparent background, ~600×700px.
           ──────────────────────────────────────────────────────────────────── */}
        <motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
  className="relative order-1 md:order-none z-20
             w-[280px] sm:w-[380px] lg:w-[500px]
             h-[350px] sm:h-[450px] lg:h-[600px]
             select-none pointer-events-none max-md:mt-4"
>
  <Image
    src="/suhail.jpeg"
    alt="Suhail Doe"
    fill
    className="object-cover object-top"
    priority
  />
</motion.div>
          {/* ── MOBILE-FRIENDLY CONTAINER FOR FLOATING CARDS ────────────────── */}
          {/* This wrapper keeps elements static/flex on mobile layout, but turns into an invisible overlay wrapper on screens larger than mobile */}
          <div className="order-2 md:order-none w-full md:w-auto md:contents flex flex-col sm:grid sm:grid-cols-2 md:flex gap-4 px-2">
            {/* ══ FLOATING CARD: Call pill (left) ══════════════════════════════ */}
            <motion.div
              variants={floatIn(0.7)}
              initial="hidden"
              animate="visible"
              className="
                relative md:absolute md:left-2 lg:left-16 md:top-[12%]
                bg-[#111] text-white rounded-full
                flex items-center justify-between md:justify-start gap-3 px-4 py-3
                shadow-2xl z-30
                cursor-pointer w-full md:w-auto
              "
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#666] overflow-hidden flex-shrink-0">
                  <div className="w-full h-full bg-gradient-to-br from-[#888] to-[#444]" />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold">Suhail Doe</p>
                  <p className="text-xs text-[#aaa]">suhail@doe.com</p>
                </div>
              </div>
              <div className="flex items-center gap-2 ml-2">
                <button className="w-7 h-7 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-colors">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                    <path
                      d="M2 2L8 8M8 2L2 8"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
                <button className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 transition-colors">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="white">
                    <path
                      d="M2 5.5C3 7 4.5 8 5 8C5.5 8 8 6 8 5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M6.5 2C7.5 3 7.5 4 7 5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </button>
              </div>
            </motion.div>

            {/* ══ FLOATING CARD: Bio blurb (left lower) ════════════════════════ */}
            <motion.div
              variants={floatIn(0.85)}
              initial="hidden"
              animate="visible"
              className="
                relative md:absolute md:left-2 lg:left-8 md:top-[30%]
                bg-white rounded-2xl p-4 w-full md:w-56
                shadow-md z-30
              "
            >
              <p className="text-xs font-bold text-[#111] mb-2">
                Motion-Driven Visual Designer
              </p>
              <p className="text-xs text-[#666] leading-relaxed">
                I'm a video editor and motion designer with 5+ years of
                experience turning ideas into visuals that move. Working
                strategically from concept development to final cut, I create
                video and graphic content that captures brand identity, captures
                attention, and provides satisfaction to even the most discerning
                clients.
              </p>
              <a
                href="#contact"
                className="mt-3 inline-block text-[11px] font-bold text-[#111] underline underline-offset-2 hover:no-underline"
              >
                Hire Me
              </a>
            </motion.div>

            {/* ══ FLOATING CARD: Skills panel (right) ══════════════════════════ */}
            <motion.div
              variants={floatIn(0.75)}
              initial="hidden"
              animate="visible"
              className="
                relative md:absolute md:right-2 lg:right-12 md:top-[18%]
                bg-[#111] text-white rounded-2xl
                w-full md:w-[230px] overflow-hidden shadow-2xl z-30
              "
            >
              <div className="px-4 pt-4 pb-2 border-b border-white/10">
                <p className="text-[11px] font-bold tracking-widest uppercase text-[#aaa]">
                  Skills
                </p>
              </div>
              <ul className="px-4 py-3 space-y-2">
                {SKILLS.map((skill) => (
                  <li
                    key={skill.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-[11px] text-white/80">
                      {skill.label}
                    </span>
                    <div className="flex gap-[3px]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-[6px] h-[6px] rounded-full ${
                            i < skill.stars ? "bg-white" : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* ══ FLOATING BADGE: website link (right lower) ═══════════════════ */}
            <motion.div
              variants={floatIn(1.0)}
              initial="hidden"
              animate="visible"
              className="
                relative md:absolute md:right-2 lg:right-16 md:bottom-[30%]
                bg-white rounded-full
                flex items-center justify-between md:justify-start gap-2 px-4 py-2
                shadow-lg z-30 w-full md:w-auto
              "
            >
              <span className="text-[10px] font-semibold text-[#555] tracking-wide">
                ↗ brandfolio.com
              </span>
              <div className="w-5 h-5 rounded-full bg-[#111] flex items-center justify-center">
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path
                    d="M1.5 6.5L6.5 1.5M6.5 1.5H2.5M6.5 1.5V5.5"
                    stroke="white"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
        {/* end centre stage */}

        {/* ── TOOL ICONS ROW ─────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center gap-2 sm:gap-4 mt-8 pb-4 flex-wrap"
        >
          {TOOLS.map((tool, i) => (
            <div
              key={tool.name}
              title={tool.name}
              className="
                w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center
                shadow-md hover:scale-110 transition-transform duration-200 cursor-pointer
              "
              style={{ backgroundColor: tool.bg }}
            >
              <span className="text-white text-xs sm:text-base font-black tracking-tight leading-tight text-center px-1">
                {tool.name.slice(0, 2).toUpperCase()}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
      {/* end hero body */}
    </section>
  );
}
