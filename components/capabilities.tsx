"use client"

import { useState } from "react"
import Image from "next/image"
import * as Tooltip from "@radix-ui/react-tooltip"
import { ArrowUpRight, Brain, Code2, Database, Layers, Route, Server, Smartphone, Workflow } from "lucide-react"
import { experiences, projects, type ProjectItem } from "@/data/portfolio"
import { ScrollReveal } from "./scroll-reveal"

const capabilities = [
  {
    filter: "Backend",
    icon: Server,
    accent: "bg-sky-500/10 text-sky-700 dark:text-sky-300",
    title: "APIs & access control",
    example: "I built access checks for each company, user role and subscription plan.",
    tools: ["PHP", "Node.js", "NestJS", "Express", "JWT", "MongoDB Atlas"],
  },
  {
    filter: "Data",
    icon: Database,
    accent: "bg-teal-500/10 text-teal-700 dark:text-teal-300",
    title: "Data modeling & ETL",
    projectId: "sahyatri",
    example: "I built a pipeline that updates bus occupancy reports when readings arrive late.",
    tools: ["PostgreSQL", "SQL", "Python", "Drizzle ORM", "ETL"],
  },
  {
    filter: "Full-stack",
    icon: Smartphone,
    accent: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300",
    title: "Web & mobile apps",
    projectId: "studysync",
    example: "The timetable opens offline and syncs when the device reconnects.",
    tools: ["Next.js", "React", "TypeScript", "Flutter", "Tailwind CSS"],
  },
  {
    filter: "AI/ML",
    icon: Brain,
    accent: "bg-violet-500/10 text-violet-700 dark:text-violet-300",
    title: "Applied AI",
    projectId: "nutri-vision",
    example: "The app matches food photos and written portion sizes to nutrition data.",
    tools: ["PyTorch", "spaCy", "FastAPI", "OpenCV", "Gemini API"],
  },
  {
    filter: "Core CS",
    icon: Code2,
    accent: "bg-amber-500/10 text-amber-800 dark:text-amber-300",
    title: "Algorithms & systems",
    projectId: "chessify",
    example: "If Stockfish is unavailable, Minimax takes over with alpha-beta pruning.",
    tools: ["C++", "Python", "Data structures", "Networking", "DBMS"],
  },
  {
    filter: "Workflow",
    icon: Workflow,
    accent: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300",
    title: "Testing & delivery",
    projectId: "spendwise",
    example: "I tested transfer balances, repeated requests and document ownership.",
    tools: ["Git", "Docker", "GitHub Actions", "Postman", "PHPUnit"],
  },
]

const filters = ["All", ...capabilities.map((card) => card.filter)]
type OpenProject = (project: ProjectItem) => void

function ProjectExample({ card, onOpen }: { card: (typeof capabilities)[number], onOpen: OpenProject }) {
  const project = projects.find((item) => item.id === card.projectId)
  const name = project?.shortTitle ?? project?.title ?? experiences[0].project
  const trigger = (
    <>
      <span className="flex items-center gap-1.5 font-bold text-brand-azure dark:text-sky-300">
        {name}
        <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      </span>
      <span className="mt-1 block leading-relaxed text-muted-foreground">{card.example}</span>
    </>
  )
  const style = "group block w-full rounded-xl p-3 text-left text-sm transition-colors hover:bg-primary/5 focus-visible:bg-primary/5"

  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>
        {project ? (
          <button type="button" className={style} aria-haspopup="dialog" onClick={() => onOpen(project)}>
            {trigger}
          </button>
        ) : (
          <a href="#experience" className={style}>{trigger}</a>
        )}
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content
          sideOffset={8}
          collisionPadding={{ top: 80, right: 16, bottom: 16, left: 16 }}
          hideWhenDetached
          aria-label={project?.description ?? experiences[0].summary}
          className="z-50 w-72 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border bg-popover text-popover-foreground shadow-sf-lg motion-safe:animate-in motion-safe:fade-in-0 motion-safe:duration-150"
        >
          {project ? (
            <div className="relative aspect-video bg-muted">
              <Image src={project.image} alt="" fill sizes="288px" className="object-contain" />
            </div>
          ) : (
            <div className="flex items-center gap-3 bg-brand-navy p-4 text-sm font-semibold text-white">
              <Layers size={20} className="text-sky-300" /> {experiences[0].company}
            </div>
          )}
          <div className="p-4">
            <p className="text-sm font-bold">{name}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {project?.description ?? experiences[0].summary}
            </p>
          </div>
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

export default function Capabilities({ onOpen }: { onOpen: OpenProject }) {
  const [filter, setFilter] = useState("All")
  const visible = capabilities.filter((card) => filter === "All" || card.filter === filter)

  return (
    <section id="capabilities" className="section-shell surface-clean py-16 lg:py-24">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title">Technical capabilities</h2>
          <div role="group" aria-label="Filter capabilities" className="my-6 flex flex-wrap gap-2">
            {filters.map((label) => (
              <button
                key={label}
                type="button"
                aria-pressed={filter === label}
                onClick={() => setFilter(label)}
                className="min-h-10 rounded-full border bg-card px-3.5 text-xs font-semibold transition-colors hover:border-primary aria-pressed:border-transparent aria-pressed:bg-brand-blue aria-pressed:text-white dark:aria-pressed:bg-sky-400 dark:aria-pressed:text-slate-950"
              >
                {label}
              </button>
            ))}
          </div>
        </ScrollReveal>
        <Tooltip.Provider delayDuration={280}>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((card, index) => (
              <ScrollReveal key={card.filter} delay={(index % 3) * 45} className="only:col-span-full">
                <article className={`sf-card grid h-full gap-4 p-5 hover:border-primary/50 focus-within:border-primary/50 sm:p-6 ${
                  filter === "All" ? "grid-rows-[1fr_auto]" : "md:grid-cols-2 md:items-center"
                }`}>
                  <div>
                    <h3 className="flex items-center gap-3 text-lg font-bold tracking-tight">
                      <span className={`grid size-10 shrink-0 place-items-center rounded-xl ${card.accent}`}>
                        <card.icon size={21} />
                      </span>
                      {card.title}
                    </h3>
                    <ul className="-mr-1.5 mt-2.5 text-balance">
                      {card.tools.map((tool) => (
                        <li className="mr-1.5 mt-1.5 inline-block rounded-md bg-muted px-2 py-1 text-xs font-medium" key={tool}>{tool}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={`border-t pt-3 ${filter !== "All" ? "md:border-l md:border-t-0 md:pl-5 md:pt-0" : ""}`}>
                    <div className="-mx-3 -mb-3">
                      <ProjectExample card={card} onOpen={onOpen} />
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Tooltip.Provider>
        <ScrollReveal className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <Route size={19} className="mt-0.5 shrink-0 text-brand-azure dark:text-sky-300" />
          <p><strong className="text-foreground">Learning next</strong> · Statement reconciliation, merchant matching
            and retrieval with pgvector for SpendWise.</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
