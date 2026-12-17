"use client"

import { Fragment, useState, useRef, useEffect } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion"
import Image from "next/image"
import {
  ExternalLink,
  Github,
  Youtube,
  Download,
  Trophy,
  Award,
  Play,
  Layers,
  Bus,
  Bot,
  ScanEye,
  Crown,
  CalendarCheck,
  ArrowUpRight,
  ChevronUp,
  ChevronDown,
} from "lucide-react"
import { DevfolioIcon } from "./custom-icons"
import ProjectModal from "./project-modal"
import { projects, projectCategories, type ProjectItem } from "@/data/portfolio"

const railIcons: Record<string, typeof Bus> = {
  sahyatri: Bus,
  recrutai: Bot,
  "nutri-vision": ScanEye,
  chessify: Crown,
  studysync: CalendarCheck,
}

interface SlideCardProps {
  project: ProjectItem
  idx: number
  total: number
  smoothProgress: MotionValue<number>
  onSelectSlide: (idx: number) => void
  onOpenModal: (p: ProjectItem) => void
}

function SlideCard({ project, idx, total, smoothProgress, onSelectSlide, onOpenModal }: SlideCardProps) {
  const Icon = railIcons[project.id] || Layers
  const steps = total - 1
  const stepSize = 1 / steps
  const enterStart = Math.max(0, (idx - 1) * stepSize)
  const enterEnd = idx * stepSize

  // Viewport-relative slide entrance across all desktop heights
  const y = useTransform(
    smoothProgress,
    idx === 0 ? [0, 1] : [0, enterStart, enterEnd, 1],
    idx === 0 ? ["0%", "0%"] : ["108%", "108%", "0%", "0%"]
  )

  const opacity = useTransform(
    smoothProgress,
    idx === 0 ? [0, 1] : [0, enterStart, enterStart + stepSize * 0.15, 1],
    idx === 0 ? [1, 1] : [0, 0.85, 1, 1]
  )

  // Pure scroll-driven tapering (-0.035 per card stacked on top)
  const checkpoints = Array.from({ length: total }, (_, k) => k * stepSize)
  const scaleOutputs = checkpoints.map((_, k) =>
    k <= idx ? 1 : Number((1 - (k - idx) * 0.035).toFixed(4))
  )
  const scale = useTransform(smoothProgress, checkpoints, scaleOutputs)

  // Subtle dark depth veil over buried bodies while keeping top 40px strip crisp
  const veilOutputs = checkpoints.map((_, k) =>
    k <= idx ? 0 : Math.min(0.14, Number(((k - idx) * 0.038).toFixed(4)))
  )
  const veilOpacity = useTransform(smoothProgress, checkpoints, veilOutputs)

  const topOffset = idx * 40

  return (
    <motion.article
      style={{
        y,
        opacity,
        scale,
        transformOrigin: "top center",
        top: `${topOffset}px`,
        height: `calc(100% - ${(total - 1) * 40}px)`,
        zIndex: idx + 1,
      }}
      className={`absolute inset-x-0 flex w-full flex-col justify-between overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${
        project.cardGradient || "from-[#03234B] to-[#0176D3]"
      } text-white shadow-[0_24px_60px_-14px_rgba(3,45,96,0.55)]`}
    >
      {/* Seamless Clickable Peek Strip (No hard border-b divider) */}
      <button
        type="button"
        onClick={() => onSelectSlide(idx)}
        className="relative z-20 flex h-10 w-full shrink-0 cursor-pointer items-center justify-between gap-4 px-6 text-left transition-opacity hover:opacity-90"
      >
        <p className="truncate text-xs font-medium text-sky-100/95">{project.peekTagline}</p>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs font-bold tracking-tight text-white">
            {project.shortTitle || project.title}
          </span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
            <Icon size={13} strokeWidth={2.2} />
          </span>
        </div>
      </button>

      {/* Depth veil over buried card body */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: veilOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-10 z-10 bg-slate-950"
      />

      {/* Uniform Two-Column Slide Content */}
      <div className="relative z-0 grid flex-1 grid-cols-1 items-center gap-6 px-6 pb-6 pt-2 lg:grid-cols-2 lg:gap-8 lg:px-9 lg:pb-7">
        <div className="flex flex-col justify-center space-y-3.5">
          <div>
            {project.badge ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold text-amber-200 ring-1 ring-amber-300/35">
                <Trophy size={11} />
                {project.badge}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold text-sky-100 ring-1 ring-white/20">
                {project.category.join(" · ")}
              </span>
            )}
          </div>

          <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white xl:text-3xl">
            {project.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-sky-50/90">{project.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-bold text-[#032D60] shadow-md transition-all hover:-translate-y-0.5 hover:bg-sky-50 sm:text-sm"
            >
              {project.previewUrl ? <Play size={13} className="fill-current" /> : <ArrowUpRight size={15} />}
              <span>{project.previewUrl ? "Watch Demo" : "Explore Project"}</span>
            </button>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <ExternalLink size={13} />
                <span>Live</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Github size={13} />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Preview Image */}
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          aria-label={`Open ${project.title} preview modal`}
          className="group relative block w-full overflow-hidden rounded-2xl border border-white/25 bg-slate-950/30 p-2 text-left shadow-2xl backdrop-blur-md transition-transform duration-300 hover:scale-[1.015]"
        >
          <div className="relative aspect-[16/10] max-h-[265px] w-full overflow-hidden rounded-xl bg-slate-900">
            <Image
              src={project.image || "/placeholder.svg"}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#032D60] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
              {project.previewUrl ? <Play size={11} className="fill-current" /> : <ArrowUpRight size={12} />}
              <span>{project.previewUrl ? "Play Video" : "Inspect"}</span>
            </span>
          </div>
        </button>
      </div>
    </motion.article>
  )
}

interface MobileStackedCardProps {
  project: ProjectItem
  idx: number
  total: number
  sentinelRefs: React.MutableRefObject<(HTMLDivElement | null)[]>
  onScrollToCard: (idx: number) => void
  onOpenModal: (p: ProjectItem) => void
}

function MobileStackedCard({
  project,
  idx,
  total,
  sentinelRefs,
  onScrollToCard,
  onOpenModal,
}: MobileStackedCardProps) {
  const Icon = railIcons[project.id] || Layers
  const rawScale = useMotionValue(1)
  const rawVeil = useMotionValue(0)
  const scale = useSpring(rawScale, { stiffness: 260, damping: 32, mass: 0.3 })
  const veilOpacity = useSpring(rawVeil, { stiffness: 260, damping: 32, mass: 0.3 })

  useEffect(() => {
    if (idx === total - 1) return

    let ticking = false
    const updateDepth = () => {
      ticking = false
      let buriedDepth = 0
      const coverDistance = 240

      for (let j = idx + 1; j < total; j++) {
        const nextSentinel = sentinelRefs.current[j]
        if (!nextSentinel) continue
        const nextStickyTop = 76 + j * 38
        const nextTop = nextSentinel.getBoundingClientRect().top
        const cover = Math.min(1, Math.max(0, (nextStickyTop + coverDistance - nextTop) / coverDistance))
        buriedDepth += cover
      }

      rawScale.set(Math.max(0.84, 1 - buriedDepth * 0.04))
      rawVeil.set(Math.min(0.16, buriedDepth * 0.045))
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(updateDepth)
      }
    }

    updateDepth()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [idx, total, sentinelRefs, rawScale, rawVeil])

  return (
    <motion.article
      style={{
        top: `calc(4.75rem + ${idx * 38}px)`,
        zIndex: idx + 1,
        scale,
        transformOrigin: "top center",
      }}
      className={`sticky mb-12 last:mb-0 overflow-hidden rounded-[1.75rem] border border-white/25 bg-gradient-to-br ${
        project.cardGradient || "from-[#03234B] to-[#0176D3]"
      } text-white shadow-[0_20px_45px_-12px_rgba(3,45,96,0.45)]`}
    >
      {/* Top Peek Strip (No hard border-b divider, click-to-unstack) */}
      <button
        type="button"
        onClick={() => onScrollToCard(idx)}
        className="relative z-20 flex h-10 w-full cursor-pointer items-center justify-between gap-3 px-5 text-left"
      >
        <span className="truncate text-[11px] font-medium text-sky-100/95">
          {project.peekTagline || project.category.join(" · ")}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="text-xs font-bold tracking-tight text-white">
            {project.shortTitle || project.title}
          </span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
            <Icon size={12} strokeWidth={2.2} />
          </span>
        </span>
      </button>

      {/* Dark depth veil over covered body only */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: veilOpacity }}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-10 z-10 bg-slate-950"
      />

      {/* Mobile Card Body */}
      <div className="relative z-0 space-y-3.5 px-5 pb-5 pt-1">
        <button
          type="button"
          onClick={() => onOpenModal(project)}
          aria-label={`Inspect ${project.title}`}
          className="relative block aspect-[16/9] max-h-40 w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900 text-left"
        >
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover object-top"
          />
        </button>

        <div className="space-y-2">
          <h3 className="text-xl font-extrabold leading-snug text-white">{project.title}</h3>
          <p className="line-clamp-3 text-xs leading-relaxed text-sky-50/90 sm:text-sm">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Full-width high-contrast white CTA + compact Live/Code pills */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenModal(project)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#032D60] shadow-md transition-colors hover:bg-sky-50"
          >
            {project.previewUrl ? (
              <>
                <Play size={13} className="fill-current" />
                <span>Watch {project.shortTitle || project.title} Demo</span>
              </>
            ) : (
              <>
                <span>Explore {project.shortTitle || project.title}</span>
                <ArrowUpRight size={14} />
              </>
            )}
          </button>

          {(project.liveUrl || project.githubUrl) && (
            <div className="flex items-center justify-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  <ExternalLink size={12} />
                  <span>Live</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  <Github size={12} />
                  <span>Code</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const flagshipProjects = projects.filter((p) => p.featured)
  const archiveOnlyProjects = projects.filter((p) => !p.featured)

  const [activeIndex, setActiveIndex] = useState(0)
  const [activeCategory, setActiveCategory] = useState("All")
  const [showAllInGrid, setShowAllInGrid] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const stageRef = useRef<HTMLDivElement>(null)
  const mobileSentinelRefs = useRef<(HTMLDivElement | null)[]>([])

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.4,
  })

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const steps = flagshipProjects.length - 1
    const idx = Math.min(steps, Math.max(0, Math.floor(latest * steps + 0.45)))
    setActiveIndex((prev) => (prev === idx ? prev : idx))
  })

  const scrollToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(flagshipProjects.length - 1, idx))
    setActiveIndex(clamped)

    if (!stageRef.current) return
    const stageTop = stageRef.current.getBoundingClientRect().top + window.scrollY
    const maxScroll = Math.max(1, stageRef.current.offsetHeight - window.innerHeight)
    const targetY = stageTop + (clamped / (flagshipProjects.length - 1)) * maxScroll
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  const scrollToMobileCard = (idx: number) => {
    const sentinel = mobileSentinelRefs.current[idx]
    if (!sentinel) return
    const stickyTop = 76 + idx * 38
    const targetY = sentinel.getBoundingClientRect().top + window.scrollY - stickyTop + 4
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  const baseArchiveList = showAllInGrid ? projects : archiveOnlyProjects
  const filteredArchive = baseArchiveList.filter((project) =>
    activeCategory === "All" ? true : project.category.includes(activeCategory)
  )

  return (
    <section
      id="projects"
      className="section-shell bg-gradient-to-b from-[#D6ECFF]/55 via-[#B8DFFF]/50 to-[#EAF5FF]/55 pt-16 pb-20 dark:from-[#07152D]/60 dark:via-[#091A38]/55 dark:to-[#050D1E]/60"
    >
      {/* ============================================================ */}
      {/* DESKTOP: PINNED STICKY PPT SLIDESHOW STAGE (lg+)             */}
      {/* ============================================================ */}
      <div ref={stageRef} className="relative hidden lg:block" style={{ height: "420vh" }}>
        <div
          className="sticky flex flex-col justify-center overflow-hidden px-6"
          style={{ top: "4.25rem", height: "calc(100vh - 4.25rem)" }}
        >
          <div className="mx-auto w-full max-w-7xl">
            {/* Compact Header Inside Pinned Stage */}
            <div className="mb-4 flex items-end justify-between">
              <div className="flex items-center gap-3">
                <p className="section-kicker mb-0">Featured Work</p>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#032D60] dark:text-white xl:text-3xl">
                  Projects &amp; Systems
                </h2>
              </div>
              <p className="max-w-sm text-right text-xs text-[#032D60]/75 dark:text-slate-300">
                Scroll or select a project to advance through the flagship deck.
              </p>
            </div>

            {/* 12-Col Grid: 3-Col Left Rail + 9-Col Stacked Deck */}
            <div className="grid grid-cols-12 items-center gap-8">
              <aside aria-label="Flagship project slides" className="col-span-3 flex flex-col justify-center">
                <nav className="flex flex-col items-start gap-2.5">
                  {flagshipProjects.map((project, idx) => {
                    const Icon = railIcons[project.id] || Layers
                    const isActive = activeIndex === idx

                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => scrollToSlide(idx)}
                        className={`relative flex items-center rounded-full text-left transition-all duration-300 ease-out ${
                          isActive
                            ? "origin-left scale-105 px-4 py-2.5 text-base font-extrabold text-[#032D60]"
                            : "px-3.5 py-2 text-sm font-medium text-[#032D60]/80 hover:text-[#0176D3] dark:text-slate-300 dark:hover:text-sky-300"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="sfActiveRailPill"
                            transition={{ type: "spring", stiffness: 340, damping: 30 }}
                            className="absolute inset-0 rounded-full bg-white shadow-sf-lg ring-1 ring-[#DCE7F7]"
                          />
                        )}

                        <span className="relative z-10 flex items-center gap-2.5">
                          <AnimatePresence initial={false} mode="popLayout">
                            {isActive && (
                              <motion.span
                                key={`rail-icon-${project.id}`}
                                initial={{ opacity: 0, scale: 0.4 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.4 }}
                                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0176D3] to-[#00A1E0] text-white shadow-sm"
                              >
                                <Icon size={15} strokeWidth={2.2} />
                              </motion.span>
                            )}
                          </AnimatePresence>
                          <motion.span layout="position" className="whitespace-nowrap">
                            {project.shortTitle || project.title}
                          </motion.span>
                        </span>
                      </button>
                    )
                  })}
                </nav>

                {/* PPT Stepper Controls */}
                <div className="mt-8 flex items-center gap-2 pl-2">
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous project slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7F7] bg-white text-[#032D60] shadow-sm transition-all hover:border-[#0176D3] hover:text-[#0176D3] disabled:cursor-not-allowed disabled:opacity-40 dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-white"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSlide(activeIndex + 1)}
                    disabled={activeIndex === flagshipProjects.length - 1}
                    aria-label="Next project slide"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7F7] bg-white text-[#032D60] shadow-sm transition-all hover:border-[#0176D3] hover:text-[#0176D3] disabled:cursor-not-allowed disabled:opacity-40 dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-white"
                  >
                    <ChevronDown size={16} />
                  </button>
                  <span className="ml-1 font-mono text-xs font-bold text-[#032D60]/80 dark:text-slate-300">
                    0{activeIndex + 1} / 0{flagshipProjects.length}
                  </span>
                </div>
              </aside>

              {/* Right 9-Col Stacked PPT Deck */}
              <div className="relative col-span-9" style={{ height: "min(590px, 76vh)" }}>
                {flagshipProjects.map((project, idx) => (
                  <SlideCard
                    key={project.id}
                    project={project}
                    idx={idx}
                    total={flagshipProjects.length}
                    smoothProgress={smoothProgress}
                    onSelectSlide={scrollToSlide}
                    onOpenModal={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MOBILE & TABLET: SCROLL-DRIVEN STICKY STACKING DECK (< lg)   */}
      {/* ============================================================ */}
      <div className="container mx-auto px-5 sm:px-6 lg:hidden">
        <div className="mb-8 text-center">
          <p className="section-kicker">Featured Work</p>
          <h2 className="section-title mb-2">Projects &amp; Systems</h2>
          <p className="text-xs text-[#032D60]/75 dark:text-slate-300">
            Scroll through the stack or tap any top bar to jump back.
          </p>
        </div>

        <div className="relative pb-16">
          {flagshipProjects.map((project, idx) => (
            <Fragment key={project.id}>
              <div
                ref={(el) => {
                  mobileSentinelRefs.current[idx] = el
                }}
                aria-hidden="true"
                className="h-0 w-0"
              />
              <MobileStackedCard
                project={project}
                idx={idx}
                total={flagshipProjects.length}
                sentinelRefs={mobileSentinelRefs}
                onScrollToCard={scrollToMobileCard}
                onOpenModal={setSelectedProject}
              />
            </Fragment>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* PART B: CONCISE ARCHIVE GRID                                 */}
      {/* ============================================================ */}
      <div className="section-container border-t border-[#DCE7F7] pt-14 dark:border-sky-400/15">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Archive</p>
            <h3 className="text-2xl font-extrabold tracking-tight text-[#032D60] dark:text-white">
              More Engineering Work
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {projectCategories.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#0176D3] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "border border-[#DCE7F7] bg-white text-[#032D60] hover:border-[#0176D3]/40 hover:text-[#0176D3] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-200"
                  }`}
                >
                  {category}
                </button>
              )
            })}

            <button
              type="button"
              onClick={() => setShowAllInGrid((prev) => !prev)}
              className="rounded-full border border-[#0176D3]/30 bg-[#EAF4FF] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0176D3] transition-colors hover:bg-[#0176D3] hover:text-white dark:border-sky-400/30 dark:bg-sky-400/10 dark:text-sky-300"
            >
              {showAllInGrid ? "Archive (7)" : "Show All (12)"}
            </button>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredArchive.map((project, index) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              className="sf-card-interactive group flex flex-col justify-between overflow-hidden"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="relative block h-44 w-full overflow-hidden border-b border-[#EAF1FB] bg-slate-100 text-left dark:border-sky-400/15 dark:bg-slate-900"
                >
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </button>

                <div className="space-y-2.5 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EAF4FF] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                      {project.category.join(" · ")}
                    </span>
                    {project.badge ? (
                      <span className={project.badgeType === "winner" ? "badge-winner" : "badge-finalist"}>
                        {project.badgeType === "winner" ? (
                          <Trophy className="h-3 w-3" />
                        ) : (
                          <Award className="h-3 w-3" />
                        )}
                        {project.badge}
                      </span>
                    ) : project.metricBadge ? (
                      <span className="font-mono text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                        {project.metricBadge}
                      </span>
                    ) : null}
                  </div>

                  <h4 className="text-base font-bold text-[#032D60] transition-colors group-hover:text-[#0176D3] dark:text-white dark:group-hover:text-sky-300">
                    {project.title}
                  </h4>

                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="badge-tech text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAF1FB] px-5 py-3.5 dark:border-sky-400/15">
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <Github size={13} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <ExternalLink size={13} />
                      <span>Live</span>
                    </a>
                  )}
                  {project.apkUrl && (
                    <a
                      href={project.apkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <Download size={13} />
                      <span>APK</span>
                    </a>
                  )}
                  {project.previewUrl && (
                    <a
                      href={project.previewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <Youtube size={13} />
                      <span>Video</span>
                    </a>
                  )}
                  {project.devfolioUrl && (
                    <a
                      href={project.devfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <DevfolioIcon size={13} />
                      <span>Devfolio</span>
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="font-mono text-[11px] font-bold text-[#0176D3] hover:underline dark:text-sky-300"
                >
                  Details →
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
