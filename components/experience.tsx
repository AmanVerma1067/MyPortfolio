"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, ShieldCheck, Layers, GitCommitHorizontal, Database, CheckCircle2 } from "lucide-react"
import { experiences, incomingExperience } from "@/data/portfolio"

const architectureFlow = [
  { icon: Layers, title: "PHP routing", detail: "Route REST requests through shared middleware." },
  { icon: ShieldCheck, title: "Access checks", detail: "Verify identity, company scope, role and plan limits." },
  { icon: GitCommitHorizontal, title: "Revision rules", detail: "Track state changes and preserve previous versions." },
  { icon: Database, title: "MongoDB Atlas", detail: "Store packaging specifications and revisions." },
]

export default function Experience() {
  return (
    <section id="experience" className="section-shell surface-sky-tint py-16 lg:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <p className="section-kicker">Work</p>
          <h2 className="section-title">Professional experience</h2>
        </motion.div>

        <div className="space-y-6">
          {/* Incoming Role Banner — Barco */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-primary/20 bg-card/90 px-5 py-4 sm:px-8"
          >
            <h3 className="flex items-center gap-3 text-base font-bold sm:text-lg">
              <span className="size-2 shrink-0 rounded-full bg-teal-500" />
              {incomingExperience.role} at {incomingExperience.company}
            </h3>
            <p className="pl-5 text-sm font-medium text-muted-foreground sm:pl-0">
              Expected start · {incomingExperience.start}
            </p>
          </motion.article>

          {/* DigiFlute Internship Card */}
          {experiences.map((exp) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="sf-card overflow-hidden p-5 shadow-sf-md sm:p-8"
            >
              <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr] lg:gap-9">
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0176D3] dark:text-sky-400">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.company} · {exp.type}
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold text-[#032D60] dark:text-white sm:text-2xl">
                        {exp.role}
                      </h3>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE7F7] bg-[#F4F8FF] px-3.5 py-1 font-mono text-xs font-semibold text-[#032D60] dark:border-sky-400/20 dark:bg-[#09152B] dark:text-sky-200">
                      <Calendar className="h-3.5 w-3.5 text-[#0176D3] dark:text-sky-400" />
                      {exp.duration}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-lg font-bold">{exp.project}</h4>
                    <p className="text-sm leading-relaxed sm:text-base">{exp.summary}</p>
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0176D3] dark:bg-sky-400" />
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{highlight}</p>
                      </li>
                    ))}
                  </ul>

                  <p className="flex items-start gap-2 border-t pt-4 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-teal-700 dark:text-teal-300" />
                    {exp.testing}
                  </p>
                </div>

                <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-br from-[#082751] to-[#084c85] p-5 text-white sm:p-7">
                  <p className="font-mono text-xs uppercase tracking-widest text-sky-200">
                    {exp.project} architecture
                  </p>
                  <h4 className="mt-1 text-xl font-bold">Inside a specification update</h4>
                  <ol className="mt-5">
                    {architectureFlow.map((step) => (
                      <li
                        key={step.title}
                        className="relative flex gap-3 pb-5 after:absolute after:bottom-0 after:left-[17px] after:top-9 after:w-px after:bg-sky-300/40 last:pb-0 last:after:hidden"
                      >
                        <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-sky-200/20 bg-white/10 text-cyan-100">
                          <step.icon size={18} />
                        </div>
                        <div>
                          <h5 className="text-sm font-bold">{step.title}</h5>
                          <p className="mt-1 text-[13px] leading-relaxed text-sky-100">{step.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
