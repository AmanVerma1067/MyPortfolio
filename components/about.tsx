"use client"

import { ArrowUpRight, GraduationCap } from "lucide-react"
import { projects, type ProjectItem } from "@/data/portfolio"

const spendwise = projects.find((project) => project.id === "spendwise")

export default function About({ onOpen }: { onOpen: (project: ProjectItem) => void }) {
  return (
    <section id="about" className="section-shell surface-clean py-14 lg:py-20">
      <div className="section-container grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h2 className="section-kicker">About me</h2>
          <p className="max-w-xl text-balance text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
            What happens when a request arrives twice?
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            That’s the kind of problem I like solving. In SpendWise, retrying a payment should never
            count it twice. In SahYatri, a late bus reading should still make it into the report.
            Both projects drew me deeper into database design, data quality and backend engineering.
          </p>
          {spendwise && (
            <button
              type="button"
              onClick={() => onOpen(spendwise)}
              className="group mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-brand-azure dark:text-sky-300"
            >
              Explore the SpendWise ledger
              <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </button>
          )}
        </div>

        <div className="sf-card p-5 sm:p-7">
          <h3 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-brand-azure dark:text-sky-300">
            <GraduationCap size={19} /> Education
          </h3>
          <p className="mt-4 text-lg font-bold">Jaypee Institute of Information Technology</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            B.Tech in Electronics and Communication Engineering with a specialization in Computer Science
          </p>
          <div className="mt-5 flex flex-wrap justify-between gap-2 border-t pt-4 text-sm">
            <span>Noida · 2023–2027</span>
            <span className="font-semibold">CGPA 8.6 / 10</span>
          </div>
        </div>
      </div>
    </section>
  )
}
