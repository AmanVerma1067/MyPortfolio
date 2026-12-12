"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Sparkles, Flame, ExternalLink, GraduationCap, Cpu, BookOpen } from "lucide-react"
import { CodolioIcon, DevfolioIcon } from "./custom-icons"
import { achievementsList } from "@/data/portfolio"

const mainIcons = {
  trophy: Trophy,
  award: Award,
  flame: Flame,
  graduation: GraduationCap,
  sparkles: Sparkles,
  cpu: Cpu,
  book: BookOpen,
} as const

const linkIcons = {
  devfolio: DevfolioIcon,
  codolio: CodolioIcon,
  external: ExternalLink,
} as const

export default function Achievements() {
  const featured = achievementsList.filter((item) => item.featured)
  const secondary = achievementsList.filter((item) => !item.featured)

  return (
    <section id="achievements" className="section-shell surface-clean py-16 lg:py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <p className="section-kicker">Recognition</p>
          <h2 className="section-title">Honors &amp; Certifications</h2>
        </motion.div>

        {/* Tier 1: Marquee Achievements */}
        <div className="mb-6 grid gap-6 lg:grid-cols-3">
          {featured.map((item, idx) => {
            const Icon = mainIcons[item.iconKey]
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="sf-card-interactive relative flex flex-col justify-between overflow-hidden p-6 sm:p-7"
              >
                <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accentClass}`} />

                <div>
                  <div className="mb-5 flex items-center justify-between gap-3 pt-1">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accentClass} text-white shadow-md`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full bg-gradient-to-r ${item.accentClass} px-3 py-1 text-xs font-bold text-white shadow-sm`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold leading-snug text-[#032D60] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-[#0176D3] dark:text-sky-400">
                    {item.organizer} · {item.date}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>

                {item.links.length > 0 && (
                  <div className="mt-5 flex items-center gap-3 border-t border-[#EAF1FB] pt-4 dark:border-sky-400/15">
                    {item.links.map((link) => {
                      const LinkIcon = linkIcons[link.iconKey]
                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0176D3] transition-colors hover:text-[#0B5CAB] dark:text-sky-300 dark:hover:text-sky-200"
                        >
                          <LinkIcon size={14} />
                          <span>{link.label}</span>
                        </a>
                      )
                    })}
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>

        {/* Tier 2: Research, Academic Distinction & Specialized Certifications */}
        <div className="grid gap-6 md:grid-cols-2">
          {secondary.map((item, idx) => {
            const Icon = mainIcons[item.iconKey]
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.05 }}
                className="sf-card-interactive flex flex-col justify-between p-6"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-[#DCE7F7] bg-[#F8FBFF] px-3 py-1 font-mono text-[11px] font-bold text-[#032D60] dark:border-sky-400/20 dark:bg-[#09152B] dark:text-sky-200">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold leading-snug text-[#032D60] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] font-semibold text-[#0176D3] dark:text-sky-400">
                    {item.organizer} · {item.date}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                {item.links.length > 0 && (
                  <div className="mt-4 flex items-center gap-3 border-t border-[#EAF1FB] pt-3.5 dark:border-sky-400/15">
                    {item.links.map((link) => {
                      const LinkIcon = linkIcons[link.iconKey]
                      return (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0176D3] transition-colors hover:text-[#0B5CAB] dark:text-sky-300 dark:hover:text-sky-200"
                        >
                          <LinkIcon size={14} />
                          <span>{link.label}</span>
                        </a>
                      )
                    })}
                  </div>
                )}
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
