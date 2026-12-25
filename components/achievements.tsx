"use client"

import { motion } from "framer-motion"
import { Trophy, Award, Sparkles, Flame, ExternalLink, GraduationCap, Cpu, BookOpen, Database } from "lucide-react"
import { CodolioIcon, DevfolioIcon } from "./custom-icons"
import { achievementsList } from "@/data/portfolio"

const icons = {
  trophy: Trophy,
  award: Award,
  flame: Flame,
  graduation: GraduationCap,
  sparkles: Sparkles,
  cpu: Cpu,
  book: BookOpen,
  database: Database,
}

const linkIcons = { devfolio: DevfolioIcon, codolio: CodolioIcon, external: ExternalLink }

function Achievement({ item }: { item: (typeof achievementsList)[number] }) {
  const Icon = icons[item.iconKey]
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={item.featured ? "sf-card flex flex-col p-5 sm:p-6" : "border-b py-5 last:border-0"}
    >
      <h3 className="flex items-center gap-3 font-bold">
        <Icon className="size-5 shrink-0 text-brand-azure dark:text-sky-300" />
        {item.title}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      {item.links.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-5">
          {item.links.map((link) => {
            const LinkIcon = linkIcons[link.iconKey]
            return (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label + " for " + item.title}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-brand-azure hover:underline dark:text-sky-300"
              >
                <LinkIcon size={15} />
                {link.label}
              </a>
            )
          })}
        </div>
      )}
    </motion.article>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell surface-sky-tint py-16 lg:py-24">
      <div className="section-container">
        <h2 className="section-title mb-8">Achievements</h2>
        <div className="grid gap-4 lg:grid-cols-3">
          {achievementsList.filter((item) => item.featured).map((item) => (
            <Achievement key={item.id} item={item} />
          ))}
        </div>
        <div className="mt-8 grid gap-x-12 lg:grid-cols-[1fr_2fr]">
          <h3 className="pt-5 text-xl font-bold">Research &amp; credentials</h3>
          <div>
            {achievementsList.filter((item) => !item.featured).map((item) => (
              <Achievement key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
