"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Award, Download, ExternalLink, Github, Map, Trophy, Youtube } from "lucide-react"
import { DevfolioIcon } from "./custom-icons"
import { projects, projectCategories, type ProjectItem } from "@/data/portfolio"

const archiveOnlyProjects = projects.filter((project) => !project.featured)

export default function ProjectArchive({ onOpen }: { onOpen: (project: ProjectItem) => void }) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [includeFeatured, setIncludeFeatured] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState(0)
  const baseArchiveList = includeFeatured ? projects : archiveOnlyProjects
  const filteredArchive = baseArchiveList.filter((project) =>
    activeCategory === "All" ? true : project.category.includes(activeCategory)
  )

  // Give the first project extra room when it completes a three-column row.
  const expandFirst = !includeFeatured && activeCategory === "All" && filteredArchive.length % 3 === 2

  function moveTo(index: number) {
    const list = track.current
    const item = list?.children[index] as HTMLElement | undefined
    if (!list || !item || list.scrollWidth <= list.clientWidth) return
    // Scroll only the archive. scrollIntoView can move the page past the filters.
    list.scrollTo({ left: item.offsetLeft - (list.children[0] as HTMLElement).offsetLeft })
  }

  function syncPosition() {
    const list = track.current
    if (!list || list.children.length < 2) return
    const first = list.children[0] as HTMLElement
    const second = list.children[1] as HTMLElement
    const stride = second.offsetLeft - first.offsetLeft
    if (stride > 0) {
      setPosition(Math.max(0, Math.min(filteredArchive.length - 1, Math.round(list.scrollLeft / stride))))
    }
  }

  function selectCategory(category: string) {
    if (activeCategory === category) return
    setActiveCategory(category)
    setPosition(0)
  }

  return (
    <div id="archive" className="section-container scroll-mt-16 border-t border-[#DCE7F7] pt-14 dark:border-sky-400/15">
      <div className="mb-2 flex flex-col items-start justify-between gap-3 lg:flex-row lg:items-end">
        <div className="flex w-full items-center justify-between gap-2 lg:w-auto">
          <h3 className="text-xl font-extrabold min-[365px]:text-2xl tracking-tight text-[#032D60] dark:text-white">
            Project archive
          </h3>
          {filteredArchive.length > 1 && (
            <div className="flex gap-1 md:hidden">
              {[-1, 1].map((direction) => {
                const Icon = direction === -1 ? ArrowLeft : ArrowRight
                const target = position + direction
                return (
                  <button
                    key={direction}
                    type="button"
                    aria-label={direction === -1 ? "Previous archive project" : "Next archive project"}
                    disabled={target < 0 || target >= filteredArchive.length}
                    onClick={() => moveTo(target)}
                    className="grid size-11 place-items-center rounded-full border bg-card text-brand-azure shadow-sm transition active:scale-95 disabled:opacity-40 dark:text-sky-300"
                  >
                    <Icon size={18} />
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <div role="group" aria-label="Project categories" className="grid w-full grid-cols-2 gap-2 min-[460px]:flex min-[460px]:w-auto min-[460px]:flex-wrap">
          {projectCategories.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => selectCategory(category)}
                className={`min-h-10 rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#0176D3] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                    : "border border-[#DCE7F7] bg-white text-[#032D60] hover:border-[#0176D3]/40 hover:text-[#0176D3] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-200"
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mb-2 flex flex-wrap items-center justify-between gap-1">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold sm:text-sm">
          <input
            type="checkbox"
            checked={includeFeatured}
            onChange={(event) => {
              setIncludeFeatured(event.target.checked)
              setPosition(0)
            }}
            className="size-4"
          />
          Include flagships
        </label>
        <span role="status" className="font-mono text-xs text-muted-foreground">
          {filteredArchive.length > 1 && <span className="md:hidden">{position + 1} of </span>}
          {filteredArchive.length} {filteredArchive.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {filteredArchive.length === 0 && (
        <button className="secondary-btn" onClick={() => selectCategory("All")}>
          No matches · Clear filter
        </button>
      )}
      <div
        key={activeCategory + includeFeatured}
        ref={track}
        onScroll={syncPosition}
        role="region"
        aria-label="Archive projects"
        className="archive-list relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-5 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3"
      >
        {filteredArchive.map((project, index) => (
          <article
            key={project.id}
            aria-label={project.title}
            onFocus={(event) => {
              if (event.target.matches(":focus-visible")) moveTo(index)
            }}
            data-expanded={expandFirst && index === 0}
            className="sf-card group flex min-w-0 flex-none basis-[91%] snap-start flex-col justify-between overflow-hidden only:basis-full md:hover:shadow-sf-md lg:data-[expanded=true]:col-span-2"
          >
            <div className="lg:group-data-[expanded=true]:grid lg:group-data-[expanded=true]:flex-1 lg:group-data-[expanded=true]:grid-cols-2">
              <button
                type="button"
                onClick={() => onOpen(project)}
                aria-label={`Inspect ${project.title}`}
                className="relative block aspect-[2/1] max-h-48 w-full overflow-hidden border-b border-[#EAF1FB] bg-slate-100 text-left dark:border-sky-400/15 dark:bg-slate-900 lg:group-data-[expanded=true]:aspect-auto lg:group-data-[expanded=true]:max-h-none"
              >
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.imageAlt ?? project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105 lg:group-data-[expanded=true]:bg-[#06172c] lg:group-data-[expanded=true]:object-contain lg:group-data-[expanded=true]:object-center"
                />
              </button>

              <div className="space-y-2.5 self-center p-4 sm:p-5 lg:group-data-[expanded=true]:space-y-5 lg:group-data-[expanded=true]:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EAF4FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                    {project.category.join(" · ")}
                  </span>
                  {project.status && (
                    <span className="text-xs font-semibold text-teal-800 dark:text-teal-300">{project.status}</span>
                  )}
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
                    <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {project.metricBadge}
                    </span>
                  ) : null}
                </div>

                <h4 className="text-lg font-bold text-[#032D60] lg:group-data-[expanded=true]:text-3xl transition-colors group-hover:text-[#0176D3] dark:text-white dark:group-hover:text-sky-300">
                  {project.title}
                </h4>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="badge-tech text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAF1FB] px-4 py-1 sm:px-5 dark:border-sky-400/15">
              <div className="flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                  >
                    <Github size={13} />
                    <span>Code</span>
                  </a>
                )}
                {project.roadmapUrl && (
                  <a
                    href={project.roadmapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold hover:text-primary"
                  >
                    <Map size={13} />
                    Roadmap
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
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
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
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
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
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
                    className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-[#032D60] hover:text-[#0176D3] dark:text-slate-200 dark:hover:text-sky-300"
                  >
                    <DevfolioIcon size={13} />
                    <span>Devfolio</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => onOpen(project)}
                aria-label={`Details for ${project.title}`}
                className="min-h-11 text-sm font-bold text-brand-azure hover:underline dark:text-sky-300"
              >
                Details →
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
