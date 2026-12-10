"use client"

import { useState, useRef } from "react"
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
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

const widthPercents = ["88%", "91%", "94%", "97%", "100%"]

interface SlideCardProps {
  project: ProjectItem
  idx: number
  total: number
  smoothProgress: MotionValue<number>
  onOpenModal: (p: ProjectItem) => void
}

function SlideCard({ project, idx, total, smoothProgress, onOpenModal }: SlideCardProps) {
  const Icon = railIcons[project.id] || Layers
  const steps = total - 1
  const stepSize = 1 / steps
  const enterStart = Math.max(0, (idx - 1) * stepSize)
  const enterEnd = idx * stepSize
  const nextEnd = Math.min(1, (idx + 1) * stepSize)

  // Card 0 starts resting in view; subsequent cards glide smoothly up from below
  const y = useTransform(
    smoothProgress,
    idx === 0 ? [0, 1] : [0, enterStart, enterEnd, 1],
    idx === 0 ? [0, 0] : [560, 560, 0, 0]
  )

  const opacity = useTransform(
    smoothProgress,
    idx === 0 ? [0, 1] : [0, enterStart, enterStart + stepSize * 0.25, 1],
    idx === 0 ? [1, 1] : [0, 0, 1, 1]
  )

  const scale = useTransform(
    smoothProgress,
    idx === 0
      ? [0, stepSize, 1]
      : idx === total - 1
        ? [0, enterStart, enterEnd, 1]
        : [0, enterStart, enterEnd, nextEnd, 1],
    idx === 0
      ? [1, 0.96, 0.94]
      : idx === total - 1
        ? [0.95, 0.95, 1, 1]
        : [0.95, 0.95, 1, 0.965, 0.95]
  )

  const topOffset = idx * 34

  return (
    <motion.article
      style={{
        y,
        opacity,
        scale,
        top: `${topOffset}px`,
        width: widthPercents[idx] || "100%",
        height: `calc(100% - ${(total - 1) * 34}px)`,
        zIndex: idx + 1,
      }}
      className={`absolute inset-x-0 mx-auto flex flex-col justify-between overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${
        project.cardGradient || "from-[#032D60] to-[#0176D3]"
      } text-white shadow-[0_24px_60px_-14px_rgba(3,45,96,0.55)]`}
    >
      {/* Uniform Top Peek Strip (34px step so all stacked titles stay cleanly visible) */}
      <div className="flex h-9 shrink-0 items-center justify-between gap-4 border-b border-white/15 px-6">
        <p className="truncate text-xs font-medium text-sky-100/95">{project.peekTagline}</p>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs font-bold tracking-tight text-white">
            {project.shortTitle || project.title}
          </span>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/20">
            <Icon size={13} strokeWidth={2.2} />
          </span>
        </div>
      </div>

      {/* Uniform Two-Column Slide Content */}
      <div className="grid flex-1 grid-cols-1 items-center gap-6 px-6 py-5 lg:grid-cols-2 lg:gap-8 lg:px-9 lg:py-6">
        {/* Left Uniform Column */}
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

export default function Projects() {
  const flagshipProjects = projects.filter((p) => p.featured)
  const archiveOnlyProjects = projects.filter((p) => !p.featured)

  const [activeIndex, setActiveIndex] = useState(0)
  const [activeCategory, setActiveCategory] = useState("All")
  const [showAllInGrid, setShowAllInGrid] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const stageRef = useRef<HTMLDivElement>(null)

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
    const navOffset = 68
    const stageTop = stageRef.current.getBoundingClientRect().top + window.scrollY - navOffset
    const maxScroll = Math.max(1, stageRef.current.offsetHeight - window.innerHeight + navOffset)
    const targetY = stageTop + (clamped / (flagshipProjects.length - 1)) * maxScroll
    window.scrollTo({ top: targetY, behavior: "smooth" })
  }

  const baseArchiveList = showAllInGrid ? projects : archiveOnlyProjects
  const filteredArchive = baseArchiveList.filter((project) =>
    activeCategory === "All" ? true : project.category.includes(activeCategory)
  )

  const activeMobileProject = flagshipProjects[activeIndex] || flagshipProjects[0]

  return (
    <section
      id="projects"
      className="section-shell bg-gradient-to-b from-[#EAF4FF] via-[#F2F7FF] to-white pt-16 pb-20 dark:from-[#07152D] dark:via-[#08142B] dark:to-[#050D1E]"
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
              <p className="max-w-sm text-right text-xs text-slate-600 dark:text-slate-300">
                Scroll or select a project to advance through the flagship deck.
              </p>
            </div>

            {/* 12-Col Grid: 3-Col Left Rail + 9-Col Stacked Deck */}
            <div className="grid grid-cols-12 items-center gap-8">
              {/* Left Navigation Rail (Always 100% Visible) */}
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
                            : "px-3.5 py-2 text-sm font-medium text-[#032D60]/75 hover:text-[#0176D3] dark:text-slate-300 dark:hover:text-sky-300"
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
                  <span className="ml-1 font-mono text-xs font-bold text-[#032D60]/75 dark:text-slate-300">
                    0{activeIndex + 1} / 0{flagshipProjects.length}
                  </span>
                </div>
              </aside>

              {/* Right 9-Col Stacked PPT Deck */}
              <div className="relative col-span-9" style={{ height: "min(570px, 74vh)" }}>
                {flagshipProjects.map((project, idx) => (
                  <SlideCard
                    key={project.id}
                    project={project}
                    idx={idx}
                    total={flagshipProjects.length}
                    smoothProgress={smoothProgress}
                    onOpenModal={setSelectedProject}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* MOBILE & TABLET: CLEAN TABBED SLIDESHOW (< lg)               */}
      {/* ============================================================ */}
      <div className="container mx-auto px-5 sm:px-6 lg:hidden">
        <div className="mb-8 text-center">
          <p className="section-kicker">Featured Work</p>
          <h2 className="section-title mb-2">Projects &amp; Systems</h2>
        </div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {flagshipProjects.map((project, idx) => {
            const Icon = railIcons[project.id] || Layers
            const active = activeIndex === idx
            return (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-white text-[#032D60] shadow-sf-md ring-1 ring-[#DCE7F7]"
                    : "text-[#032D60]/75 dark:text-slate-300"
                }`}
              >
                {active && (
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0176D3] to-[#00A1E0] text-white">
                    <Icon size={11} />
                  </span>
                )}
                <span>{project.shortTitle || project.title}</span>
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={activeMobileProject.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className={`mb-14 overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${
              activeMobileProject.cardGradient || "from-[#032D60] to-[#0176D3]"
            } p-6 text-white shadow-xl`}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(activeMobileProject)}
              className="relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/20 bg-slate-900"
            >
              <Image
                src={activeMobileProject.image || "/placeholder.svg"}
                alt={activeMobileProject.title}
                fill
                sizes="100vw"
                className="object-cover object-top"
              />
            </button>

            <div className="space-y-3.5">
              {activeMobileProject.badge ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-[11px] font-bold text-amber-200">
                  <Trophy size={11} />
                  {activeMobileProject.badge}
                </span>
              ) : (
                <span className="inline-flex rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold text-sky-100">
                  {activeMobileProject.category.join(" · ")}
                </span>
              )}

              <h3 className="text-2xl font-extrabold text-white">{activeMobileProject.title}</h3>
              <p className="text-sm leading-relaxed text-sky-50/90">{activeMobileProject.description}</p>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSelectedProject(activeMobileProject)}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#032D60]"
                >
                  <ArrowUpRight size={14} />
                  <span>{activeMobileProject.previewUrl ? "Watch Demo" : "Explore Project"}</span>
                </button>
                {activeMobileProject.liveUrl && (
                  <a
                    href={activeMobileProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink size={13} />
                    <span>Live</span>
                  </a>
                )}
                {activeMobileProject.githubUrl && (
                  <a
                    href={activeMobileProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white"
                  >
                    <Github size={13} />
                    <span>Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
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
