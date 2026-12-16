"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Github, Youtube, Linkedin, FileText, Download, Mail } from "lucide-react"
import Image from "next/image"
import { DevfolioIcon, CodolioIcon } from "./custom-icons"
import { heroRoles } from "@/data/portfolio"

const socialLinks = [
  { href: "https://github.com/AmanVerma1067", icon: Github, label: "GitHub" },
  { href: "http://www.youtube.com/@AmanVerma1067yt", icon: Youtube, label: "YouTube" },
  { href: "https://www.linkedin.com/in/amanverma1067/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://devfolio.co/@Aman1067", icon: DevfolioIcon, label: "Devfolio" },
  { href: "https://codolio.com/profile/aman1067", icon: CodolioIcon, label: "Codolio" },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  const handleContactClick = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(1,118,211,0.12),transparent_32%),linear-gradient(135deg,#f8fbff_0%,#eaf4ff_100%)] pt-24 pb-16 transition-colors duration-300 dark:bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.12),transparent_30%),linear-gradient(135deg,#050d1e_0%,#0c1d3d_100%)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(1,118,211,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(1,118,211,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-50 dark:opacity-25" />

      <div className="container relative mx-auto px-6">
        <div className="grid min-h-[calc(100vh-6rem)] items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Section */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-2xl space-y-8 text-center lg:text-left"
          >
            <div className="space-y-5">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-[#0176D3]/20 bg-white/85 px-4 py-2 text-sm font-medium text-[#032D60] shadow-sm backdrop-blur dark:border-sky-400/20 dark:bg-[#0D1B36]/80 dark:text-slate-200 lg:mx-0">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.9)] animate-pulse" />
                Incoming SDE Intern @ Barco · JIIT&apos;27
              </div>

              <h1 className="text-5xl font-extrabold tracking-tight text-[#032D60] dark:text-white md:text-7xl">
                Aman{" "}
                <span className="bg-gradient-to-r from-[#0176D3] via-[#00A1E0] to-indigo-500 bg-clip-text text-transparent dark:from-sky-400 dark:via-cyan-300 dark:to-indigo-300">
                  Verma
                </span>
              </h1>

              {/* Smooth Role Line */}
              <div className="flex h-8 items-center justify-center gap-3 text-lg font-semibold text-[#032D60]/85 dark:text-slate-200 sm:text-xl md:text-2xl lg:justify-start">
                <span className="hidden h-0.5 w-8 rounded-full bg-gradient-to-r from-[#0176D3] to-[#00A1E0] sm:inline-block" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroRoles[roleIndex]}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="inline-block whitespace-nowrap"
                  >
                    {heroRoles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 md:text-lg lg:mx-0">
                Final-year student at JIIT Noida (2027) and Incoming SDE Intern at Barco. I build reliable backend
                services, high-throughput data pipelines, and practical AI-driven tools with Next.js, Node.js, Python,
                and PostgreSQL/MongoDB.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 lg:justify-start">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0176D3] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0176D3]/25 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B5CAB] active:translate-y-0 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <FileText size={17} />
                <span>View Resume</span>
              </a>
              <a
                href="/resume.pdf"
                download="Aman_Verma_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7F7] bg-white/85 px-5 py-3 text-sm font-semibold text-[#032D60] shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-[#0176D3]/40 hover:text-[#0176D3] active:translate-y-0 dark:border-white/10 dark:bg-[#0D1B36]/80 dark:text-white dark:hover:text-sky-300"
              >
                <Download size={17} />
                <span>Download Resume</span>
              </a>
              <button
                type="button"
                onClick={handleContactClick}
                className="inline-flex items-center gap-2 rounded-full border border-[#0176D3]/50 bg-[#EAF4FF]/70 px-5 py-3 text-sm font-semibold text-[#0176D3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#0176D3] hover:text-white active:translate-y-0 dark:border-sky-400/40 dark:bg-sky-950/30 dark:text-sky-300 dark:hover:bg-sky-500 dark:hover:text-slate-950"
              >
                <Mail size={17} />
                <span>Contact Me</span>
              </button>
            </div>

            <div className="flex justify-center gap-3 pt-4 lg:justify-start">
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

          {/* Right Animated Floating Portrait Section (Seamless Cutout Integration) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="relative mt-8 flex items-center justify-center justify-self-center lg:mt-0"
          >
            {/* Ambient radial aura behind the portrait (tuned for light & dark contrast) */}
            <div className="pointer-events-none absolute left-1/2 top-[44%] h-[88%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(1,118,211,0.22)_0%,rgba(0,161,224,0.14)_42%,transparent_72%)] blur-2xl dark:bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(99,102,241,0.14)_45%,transparent_74%)]" />
            {/* Soft upper-head rim halo for dark-hair edge separation in dark mode */}
            <div className="pointer-events-none absolute left-1/2 top-[28%] h-[54%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-2xl dark:bg-sky-400/15" />

            {/* Subtle centered orbital rings (outer wrappers isolate translate from keyframe transforms) */}
            <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[108%] -translate-x-1/2 -translate-y-1/2">
              <div className="h-full w-full rounded-full border border-dashed border-[#0176D3]/30 animate-[spin_40s_linear_infinite] dark:border-cyan-400/20" />
            </div>
            <div className="pointer-events-none absolute left-1/2 top-[46%] aspect-square w-[94%] -translate-x-1/2 -translate-y-1/2">
              <div className="h-full w-full rounded-full border border-[#0176D3]/15 opacity-70 animate-[ping_4s_ease-in-out_infinite] dark:border-sky-300/15" />
            </div>

            {/* Floating Seamless Portrait */}
            <motion.div
              whileHover={{ y: -8, rotate: 0.8, transition: { type: "spring", stiffness: 300, damping: 16 } }}
              animate={{ y: [0, -12, 0] }}
              transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
              className="group relative z-10 aspect-[3/4] w-[17rem] drop-shadow-[0_22px_36px_rgba(3,45,96,0.18)] sm:w-80 lg:w-[23rem] xl:w-[24.5rem] dark:drop-shadow-[0_24px_42px_rgba(2,8,23,0.72)]"
            >
              <div className="hero-portrait-mask relative isolate h-full w-full overflow-hidden">
                <Image
                  src="/images/profile.png"
                  alt="Aman Verma profile portrait"
                  fill
                  sizes="(max-width: 640px) 272px, (max-width: 1024px) 320px, 392px"
                  priority
                  fetchPriority="high"
                  className="object-cover object-[50%_8%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle cool atmospheric glaze to harmonize lighting with hero palette */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#0176D3]/10 via-transparent to-[#00A1E0]/10 mix-blend-soft-light dark:from-sky-400/12 dark:to-indigo-400/12" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
