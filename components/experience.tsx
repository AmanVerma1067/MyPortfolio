"use client"

import { motion } from "framer-motion"
import { Briefcase, Calendar, ShieldCheck, Layers, GitCommitHorizontal, Database, Sparkles } from "lucide-react"
import { experiences, incomingExperience } from "@/data/portfolio"

const architectureFlow = [
  { icon: ShieldCheck, title: "JWT + 5-Tier RBAC", detail: "Tenant isolation & quota guards" },
  { icon: Layers, title: "Middleware Router", detail: "20+ RESTful endpoints in PHP" },
  { icon: GitCommitHorizontal, title: "Revision Versioning", detail: "Auditable state transitions & soft-deletes" },
  { icon: Database, title: "MongoDB Atlas + PHPUnit", detail: "Verified with Postman & unit tests" },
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
          <p className="section-kicker">Experience</p>
          <h2 className="section-title">Where I&apos;ve Shipped</h2>
        </motion.div>

        <div className="space-y-6">
          {/* Incoming Role Banner — Barco */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.4 }}
            className="sf-card flex flex-col justify-between gap-4 border-[#0176D3]/25 bg-gradient-to-r from-white via-[#F4F9FF] to-[#EAF4FF] p-5 shadow-sf-sm dark:border-sky-400/25 dark:from-[#0D1B36] dark:via-[#0E2244] dark:to-[#112952] sm:flex-row sm:items-center sm:px-7 sm:py-5"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Sparkles size={11} />
                  {incomingExperience.status}
                </span>
                <h3 className="text-lg font-extrabold text-[#032D60] dark:text-white sm:text-xl">
                  {incomingExperience.role} @ {incomingExperience.company}
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                {incomingExperience.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {incomingExperience.focus.map((item) => (
                <span key={item} className="badge-tech text-[11px]">
                  {item}
                </span>
              ))}
            </div>
          </motion.article>

          {/* DigiFlute Internship Card */}
          {experiences.map((exp) => (
            <motion.article
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45 }}
              className="sf-card overflow-hidden p-6 shadow-sf-md sm:p-8"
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

                  <div className="grid grid-cols-3 gap-2.5">
                    {exp.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-3 dark:border-sky-400/15 dark:bg-[#09152B]"
                      >
                        <p className="text-base font-extrabold text-[#0176D3] dark:text-sky-400 sm:text-lg">
                          {metric.value}
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#0176D3] dark:bg-sky-400" />
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{highlight}</p>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 border-t border-[#EAF1FB] pt-4 dark:border-sky-400/15">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="badge-tech text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Compact Architecture Flow */}
                <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#032D60] via-[#063E80] to-[#0176D3] p-5 text-white shadow-inner">
                  <div className="mb-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-200">
                      Packspec Architecture
                    </p>
                    <h4 className="mt-0.5 text-base font-bold text-white">Multi-Tenant Request Pipeline</h4>
                  </div>

                  <div className="space-y-2.5">
                    {architectureFlow.map((step, idx) => (
                      <div
                        key={step.title}
                        className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-sm"
                      >
                        <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-white/15 text-cyan-200">
                          <step.icon size={14} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-[10px] font-bold text-sky-200">0{idx + 1}</span>
                            <h5 className="text-xs font-bold text-white">{step.title}</h5>
                          </div>
                          <p className="truncate text-[11px] text-sky-100/85">{step.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
