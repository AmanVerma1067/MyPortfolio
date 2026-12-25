"use client"

import { useState } from "react"
import Image from "next/image"
import { Award, Download, ExternalLink, Github, Trophy, Youtube } from "lucide-react"
import { DevfolioIcon } from "./custom-icons"
import { projects, projectCategories, type ProjectItem } from "@/data/portfolio"

const archiveOnlyProjects = projects.filter((project) => !project.featured)

export default function ProjectArchive({ onOpen }: { onOpen: (project: ProjectItem) => void }) {
  const [activeCategory, setActiveCategory] = useState("All")
  const [includeFeatured, setIncludeFeatured] = useState(false)
  const baseArchiveList = includeFeatured ? projects : archiveOnlyProjects
  const filteredArchive = baseArchiveList.filter((project) =>
    activeCategory === "All" ? true : project.category.includes(activeCategory)
  )

  return (
    <div id="archive" className="section-container scroll-mt-16 border-t border-[#DCE7F7] pt-14 dark:border-sky-400/15">
      <div className="mb-5 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="section-kicker">More work</p>
          <h3 className="text-2xl font-extrabold tracking-tight text-[#032D60] dark:text-white">
            Project archive
          </h3>
        </div>

        <div role="group" aria-label="Project categories" className="flex flex-wrap items-center gap-2">
          {projectCategories.map((category) => {
            const active = activeCategory === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(category)}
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

      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={includeFeatured}
            onChange={(event) => setIncludeFeatured(event.target.checked)}
            className="size-4"
          />
          Include flagship projects
        </label>
        <span role="status" className="font-mono text-xs text-muted-foreground">
          {filteredArchive.length} {filteredArchive.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {filteredArchive.length === 0 && (
        <button className="secondary-btn" onClick={() => setActiveCategory("All")}>
          No matches · Clear filter
        </button>
      )}
      <div
        key={activeCategory + includeFeatured}
        role="region"
        aria-label="Archive projects"
        className="archive-list relative -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-5 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-3"
      >
        {filteredArchive.map((project) => (
          <article
            key={project.id}
            aria-label={project.title}
            className="sf-card group flex min-w-0 flex-none basis-[91%] snap-start flex-col justify-between overflow-hidden only:basis-full md:hover:shadow-sf-md"
          >
            <div>
              <button
                type="button"
                onClick={() => onOpen(project)}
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

              <div className="space-y-3 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EAF4FF] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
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
                    <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {project.metricBadge}
                    </span>
                  ) : null}
                </div>

                <h4 className="text-base font-bold text-[#032D60] transition-colors group-hover:text-[#0176D3] dark:text-white dark:group-hover:text-sky-300">
                  {project.title}
                </h4>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {project.tags.slice(0, 4).map((tag) => (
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
