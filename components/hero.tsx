"use client"

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion"
import { Github, Youtube, Linkedin, FileText, Download, Mail } from "lucide-react"
import Image from "next/image"
import { DevfolioIcon, CodolioIcon } from "./custom-icons"
import { incomingExperience } from "@/data/portfolio"

const socialLinks = [
  { href: "https://github.com/AmanVerma1067", icon: Github, label: "GitHub" },
  { href: "https://www.youtube.com/@AmanVerma1067yt", icon: Youtube, label: "YouTube" },
  { href: "https://www.linkedin.com/in/amanverma1067/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://devfolio.co/@Aman1067", icon: DevfolioIcon, label: "Devfolio" },
  { href: "https://codolio.com/profile/aman1067", icon: CodolioIcon, label: "Codolio" },
]

export default function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 180, damping: 24, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 180, damping: 24, mass: 0.6 })

  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7])
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7])
  const ringParallaxX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const ringParallaxY = useTransform(smoothY, [-0.5, 0.5], [14, -14])

  const handlePortraitPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType === "touch") return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePortraitPointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(1,118,211,0.12),transparent_32%),linear-gradient(135deg,rgba(248,251,255,0.48)_0%,rgba(234,244,255,0.55)_100%)] pt-24 pb-12 md:pb-16 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.12),transparent_30%),linear-gradient(135deg,rgba(5,13,30,0.52)_0%,rgba(12,29,61,0.58)_100%)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(1,118,211,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(1,118,211,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50 dark:opacity-25" />

      <div className="container relative mx-auto px-5 sm:px-6">
        <div className="grid items-center gap-7 md:min-h-[calc(100svh-10rem)] md:grid-cols-[1.25fr_1fr] md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="min-w-0 max-w-2xl space-y-6 text-center md:text-left lg:space-y-8"
          >
            <div className="space-y-3 lg:space-y-5">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#0176D3]/20 bg-white/85 px-3 py-2 text-xs lg:text-sm font-medium text-[#032D60] shadow-sm backdrop-blur dark:border-sky-400/20 dark:bg-[#0D1B36]/80 dark:text-slate-200 md:mx-0">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)]" />
                {incomingExperience.role} at {incomingExperience.company}
              </div>

              <h1 className="text-[clamp(2.5rem,12vw,3.75rem)] font-extrabold leading-[1.12] tracking-tight text-[#032D60] dark:text-white md:text-[3.25rem] lg:text-[4rem] xl:text-7xl">
                Aman{" "}
                <span className="bg-gradient-to-r from-[#0176D3] via-[#00A1E0] to-indigo-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-300">
                  Verma
                </span>
              </h1>

              <p className="text-lg font-bold leading-snug text-brand-navy dark:text-slate-100 lg:text-2xl">
                Software developer focused on backend systems and data engineering
              </p>
              <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-slate-700 dark:text-slate-300 md:mx-0 lg:text-lg">
                I built APIs for a multi-tenant platform at DigiFlute. Now I’m working on
                financial data and transaction integrity with SpendWise while finishing my B.Tech at JIIT Noida in 2027.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start sm:gap-3">
              <div className="inline-flex items-center rounded-full bg-brand-blue text-white shadow-md shadow-blue-600/15 dark:bg-sky-400 dark:text-slate-950">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-l-full px-3 text-sm font-semibold hover:bg-black/10 sm:px-5"
                >
                  <FileText size={16} /> View Resume
                </a>
                <a
                  href="/resume.pdf"
                  download="Aman_Verma_Resume.pdf"
                  aria-label="Download Resume"
                  title="Download Resume"
                  className="grid size-11 place-items-center rounded-r-full border-l border-white/30 hover:bg-black/10 dark:border-slate-900/20"
                >
                  <Download size={17} />
                </a>
              </div>
              <a href="#contact" className="secondary-btn min-h-11 px-3 py-2 sm:px-5">
                <Mail size={16} className="hidden min-[360px]:block" />
                Contact
              </a>
            </div>

            <div className="flex justify-center gap-2 md:justify-start sm:gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  whileHover={{ scale: 1.18 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="rounded-2xl border border-[#DCE7F7] bg-white/80 p-3 text-[#032D60] shadow-sm backdrop-blur transition-colors duration-300 hover:border-[#0176D3]/40 hover:text-[#0176D3] dark:border-white/10 dark:bg-[#0D1B36]/75 dark:text-slate-300 dark:hover:text-sky-300"
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Animated Floating Portrait Section (Morphing Squircle Portal + 3D Depth) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            onPointerMove={handlePortraitPointerMove}
            onPointerLeave={handlePortraitPointerLeave}
            style={{ perspective: 1100 }}
            className="relative order-first flex items-center justify-center justify-self-center md:order-last"
          >
            {/* Ambient radial aura behind the portrait (tuned for light & dark contrast) */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[96%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(1,118,211,0.22)_0%,rgba(0,161,224,0.14)_44%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(99,102,241,0.16)_46%,transparent_74%)]" />

            {/* Parallax technical geometric framing rings */}
            <motion.div
              style={shouldReduceMotion ? undefined : { x: ringParallaxX, y: ringParallaxY }}
              className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[114%] -translate-x-1/2 -translate-y-1/2"
            >
              <svg
                viewBox="0 0 420 420"
                aria-hidden="true"
                className="h-full w-full text-[#0176D3]/35 dark:text-sky-400/30"
              >
                <g className="tech-spin-cw origin-center">
                  <circle
                    cx="210"
                    cy="210"
                    r="196"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.1"
                    strokeDasharray="10 8 2 8"
                  />
                  <circle cx="210" cy="14" r="3.5" fill="currentColor" />
                  <circle cx="210" cy="406" r="3.5" fill="currentColor" />
                </g>
                <g className="tech-spin-ccw origin-center">
                  <polygon
                    points="210,30 337,83 390,210 337,337 210,390 83,337 30,210 83,83"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeOpacity="0.45"
                    strokeDasharray="18 10"
                  />
                  <path
                    d="M210 22v10M210 388v10M22 210h10M388 210h10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </motion.div>

            {/* Floating Sculpted Squircle Portrait Portal */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -11, -3, -13, 0],
                      rotate: [0, 0.65, 0, -0.55, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 7.5, repeat: Infinity, ease: "easeInOut" }
              }
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : { scale: 1.02, transition: { type: "spring", stiffness: 280, damping: 20 } }
              }
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX: tiltRotateX, rotateY: tiltRotateY, transformStyle: "preserve-3d" }
              }
              className="group relative z-10 aspect-square w-[10rem] min-[380px]:w-[12rem] drop-shadow-[0_24px_40px_rgba(3,45,96,0.18)] sm:w-[14rem] md:w-[18rem] lg:w-[24.5rem] xl:w-[26rem] dark:drop-shadow-[0_26px_46px_rgba(2,8,23,0.74)]"
            >
              {/* Gradient hairline portal rim */}
              <div className="hero-portal-shape relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0176D3]/50 via-[#00A1E0]/35 to-indigo-500/45 p-[2px] dark:from-sky-400/45 dark:via-cyan-300/30 dark:to-indigo-400/45">
                <div className="hero-portal-shape relative isolate h-full w-full overflow-hidden bg-[radial-gradient(circle_at_50%_28%,rgba(255,255,255,0.92)_0%,rgba(234,244,255,0.76)_56%,rgba(1,118,211,0.16)_100%)] dark:bg-[radial-gradient(circle_at_50%_28%,rgba(22,49,96,0.86)_0%,rgba(10,25,54,0.9)_62%,rgba(5,13,30,0.96)_100%)]">
                  <div className="hero-portrait-mask relative h-full w-full">
                    <Image
                      src="/images/profile.png"
                      alt="Aman Verma profile portrait"
                      fill
                      sizes="(max-width: 639px) 192px, (max-width: 767px) 224px, (max-width: 1023px) 288px, 416px"
                      priority
                      fetchPriority="high"
                      className="object-cover object-[50%_5%] transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  </div>
                  {/* Subtle studio rim & cool atmospheric glaze */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0176D3]/10 via-transparent to-[#00A1E0]/10 mix-blend-soft-light dark:from-sky-400/15 dark:to-indigo-400/15" />
                  <div className="hero-portal-shape pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/65 dark:ring-sky-300/20" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
