"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { X, Github, Map, ExternalLink, Youtube, Download, Trophy, Award, CheckCircle2 } from "lucide-react"
import { DevfolioIcon } from "./custom-icons"
import type { ProjectItem } from "@/data/portfolio"

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    let videoId = ""
    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.slice(1)
    } else if (parsed.searchParams.has("v")) {
      videoId = parsed.searchParams.get("v") || ""
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : null
  } catch {
    return null
  }
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (project) {
      if (!dialog.open) {
        dialog.showModal()
        dialog.scrollTop = 0
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [project])

  // Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if ("closedBy" in HTMLDialogElement.prototype) return

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return
      const rect = dialog.getBoundingClientRect()
      const isInsideContent =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width
      if (!isInsideContent) {
        dialog.close()
      }
    }

    dialog.addEventListener("click", handleClick)
    return () => dialog.removeEventListener("click", handleClick)
  }, [])

  const embedUrl = getYouTubeEmbedUrl(project?.previewUrl)

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      className="sf-modal m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto overscroll-contain rounded-[2rem] border border-[#DCE7F7] bg-white p-0 text-[#032D60] shadow-2xl dark:border-sky-400/20 dark:bg-[#0A162E] dark:text-white"
    >
      {project && (
        <div className="flex flex-col">
          <div className="pointer-events-none sticky top-3 z-10 h-0 pr-3">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close project details"
              className="pointer-events-auto ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/75 text-white backdrop-blur-md transition-colors hover:bg-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <X size={18} />
            </button>
          </div>
          {/* Media Header (YouTube Demo Embed or High-Res Screenshot) */}
          <div className="relative aspect-video w-full overflow-hidden bg-[#032D60]">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                title={`${project.title} video demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-top"
              />
            )}
          </div>

          {/* Body */}
          <div className="space-y-5 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#EAF4FF] px-3 py-1 font-mono text-xs font-semibold text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                {project.category.join(" · ")}
              </span>

              {project.status && <span className="badge-tech">{project.status}</span>}
              {project.metricBadge && (
                <span className="rounded-full border border-[#DCE7F7] bg-[#F8FBFF] px-3 py-1 font-mono text-xs font-semibold text-[#032D60] dark:border-sky-400/20 dark:bg-[#0F2142] dark:text-sky-200">
                  {project.metricBadge}
                </span>
              )}

              {project.badge && (
                <span className={project.badgeType === "winner" ? "badge-winner" : "badge-finalist"}>
                  {project.badgeType === "winner" ? <Trophy className="h-3 w-3" /> : <Award className="h-3 w-3" />}
                  {project.badge}
                </span>
              )}
            </div>

            <div>
              <h3 id="project-modal-title" className="text-2xl font-extrabold text-[#032D60] dark:text-white">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {project.description}
              </p>
            </div>

            {project.architectureHighlights && project.architectureHighlights.length > 0 && (
              <div className="rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 dark:border-sky-400/15 dark:bg-[#071226]">
                <h4 className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0176D3] dark:text-sky-300">
                  Architecture &amp; Engineering Highlights
                </h4>
                <ul className="space-y-2">
                  {project.architectureHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#032D60]/85 dark:text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.nextSteps && (
              <div>
                <h4 className="font-semibold">Planned work</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.nextSteps}</p>
              </div>
            )}

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span key={tag} className="badge-tech">
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div className="flex flex-wrap items-center gap-3 border-t border-[#EAF1FB] pt-5 dark:border-sky-400/15">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn py-2.5"
                >
                  <ExternalLink size={15} />
                  <span>Open Live Demo</span>
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn py-2.5"
                >
                  <Github size={15} />
                  <span>View Source Code</span>
                </a>
              )}
              {project.roadmapUrl && (
                <a href={project.roadmapUrl} target="_blank" rel="noopener noreferrer" className="secondary-btn py-2.5">
                  <Map size={15} />
                  Roadmap
                </a>
              )}
              {project.previewUrl && (
                <a
                  href={project.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn py-2.5"
                >
                  <Youtube size={15} />
                  <span>Watch on YouTube</span>
                </a>
              )}
              {project.apkUrl && (
                <a
                  href={project.apkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn py-2.5"
                >
                  <Download size={15} />
                  <span>APK Release</span>
                </a>
              )}
              {project.devfolioUrl && (
                <a
                  href={project.devfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn py-2.5"
                >
                  <DevfolioIcon size={15} />
                  <span>Devfolio</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
