"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Brain, Code2, Database, Server, Smartphone, Workflow } from "lucide-react"

const capabilities = [
  {
    filter: "Backend",
    icon: Server,
    title: "APIs and access control",
    example: "Packspec checks a user’s role and company before allowing changes to a specification.",
    tools: ["PHP", "Node.js", "NestJS", "Express", "JWT", "MongoDB Atlas"],
  },
  {
    filter: "Data",
    icon: Database,
    title: "Data modeling and processing",
    example: "I modeled bus telemetry for historical reporting and built incremental loads that account for late readings.",
    tools: ["PostgreSQL", "SQL", "Python", "Drizzle ORM", "ETL"],
  },
  {
    filter: "Full-stack",
    icon: Smartphone,
    title: "Web and mobile apps",
    example: "StudySync displays the saved timetable immediately and refreshes it when the device reconnects.",
    tools: ["Next.js", "React", "TypeScript", "Flutter", "Tailwind CSS"],
  },
  {
    filter: "AI/ML",
    icon: Brain,
    title: "Applied AI",
    example: "Nutri-Vision combines food recognition with text parsing to match foods and portions to nutrition data.",
    tools: ["PyTorch", "spaCy", "FastAPI", "OpenCV", "Gemini API"],
  },
  {
    filter: "Core CS",
    icon: Code2,
    title: "Algorithms and systems",
    example: "Chessify falls back to Minimax with alpha-beta pruning when its Stockfish engine is unavailable.",
    tools: ["C++", "Python", "Data structures", "Networking", "DBMS"],
  },
  {
    filter: "Workflow",
    icon: Workflow,
    title: "Testing and delivery",
    example: "In SpendWise, I wrote tests for transfer balances, repeated requests and document ownership.",
    tools: ["Git", "Docker", "GitHub Actions", "Postman", "PHPUnit"],
  },
]

const filters = ["All", ...capabilities.map((card) => card.filter)]

export default function Capabilities() {
  const [filter, setFilter] = useState("All")
  const visible = capabilities.filter((card) => filter === "All" || card.filter === filter)

  return (
    <section id="capabilities" className="section-shell surface-clean py-16 lg:py-24">
      <div className="section-container">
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
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((card) => (
            <motion.article
              key={card.filter}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="sf-card flex flex-col gap-3 p-5 only:col-span-full sm:p-6"
            >
              <h3 className="flex items-center gap-3 text-lg font-bold tracking-tight">
                <card.icon className="size-5 shrink-0 text-brand-azure dark:text-sky-300" />
                {card.title}
              </h3>
              <p className="max-w-prose flex-1 text-sm leading-relaxed text-muted-foreground">{card.example}</p>
              <p className="border-t pt-3 text-xs font-semibold leading-relaxed">{card.tools.join(" · ")}</p>
            </motion.article>
          ))}
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Learning next</strong> · Statement reconciliation, merchant matching
          and retrieval with pgvector for SpendWise.
        </p>
      </div>
    </section>
  )
}
