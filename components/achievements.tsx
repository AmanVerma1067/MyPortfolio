"use client"

import { useEffect, useRef, useState } from "react"
import { animate, inView } from "framer-motion"
import { Trophy, Award, Sparkles, Flame, ExternalLink, GraduationCap, Cpu, BookOpen, Database, ChevronRight } from "lucide-react"
import { CodolioIcon, DevfolioIcon } from "./custom-icons"
import { achievementsList } from "@/data/portfolio"
import { useIsMobile } from "@/hooks/use-mobile"
import { ScrollReveal } from "./scroll-reveal"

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
const accents = {
  trophy: "text-amber-700 dark:text-amber-300",
  award: "text-indigo-700 dark:text-indigo-300",
  flame: "text-brand-azure dark:text-sky-300",
}
const linkIcons = { devfolio: DevfolioIcon, codolio: CodolioIcon, external: ExternalLink }
const awards = achievementsList.filter((item) => item.featured)
const credentials = achievementsList.filter((item) => !item.featured)
const format = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 })

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const output = ref.current
    if (!output) return
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (motion.matches) return

    let counter: ReturnType<typeof animate> | undefined
    const disconnect = inView(output, () => {
      counter = animate(0, value, {
        duration: 0.85,
        ease: "easeOut",
        onUpdate: (number) => { output.textContent = format.format(number) },
      })
    })
    function finish() {
      disconnect()
      counter?.stop()
      if (output) output.textContent = format.format(value)
    }
    motion.addEventListener("change", finish)
    return () => {
      motion.removeEventListener("change", finish)
      finish()
    }
  }, [value])

  // The final number reserves its width and is the only value read by assistive technology.
  return (
    <span className="relative inline-block tabular-nums">
      <span className="opacity-0">{format.format(value)}</span>
      <span ref={ref} aria-hidden="true" className="absolute inset-0 select-none text-right">{format.format(value)}</span>
    </span>
  )
}

function Links({ item }: { item: (typeof achievementsList)[number] }) {
  if (!item.links.length) return null
  return (
    <div className="flex flex-wrap gap-x-5">
      {item.links.map((link) => {
        const LinkIcon = linkIcons[link.iconKey]
        return (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label + " for " + item.title}
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-brand-azure underline-offset-4 hover:underline dark:text-sky-300"
          >
            <LinkIcon size={15} />
            {link.label}
          </a>
        )
      })}
    </div>
  )
}

function Credentials() {
  const mobile = useIsMobile()
  const [selected, setSelected] = useState<string | null>(credentials[0].id)
  const hoverTimer = useRef<number | undefined>(undefined)
  const current = mobile ? selected : selected ?? credentials[0].id

  useEffect(() => () => window.clearTimeout(hoverTimer.current), [])

  return (
    <ScrollReveal className="mt-10">
      <h3 className="mb-5 text-2xl font-bold tracking-tight">Research &amp; credentials</h3>
      <div className="sf-card grid gap-1 p-2 md:grid-cols-2 md:gap-x-5 md:p-4">
        {credentials.map((item) => {
          const Icon = icons[item.iconKey]
          const active = current === item.id
          return (
            <div key={item.id} className="md:contents">
              <button
                type="button"
                aria-controls={item.id}
                aria-expanded={active}
                aria-disabled={active && !mobile}
                onClick={() => setSelected(mobile && active ? null : item.id)}
                onPointerEnter={(event) => {
                  if (!mobile && !active && event.pointerType === "mouse") {
                    // Allow diagonal movement to the repository link across adjacent rows.
                    hoverTimer.current = window.setTimeout(() => setSelected(item.id), 160)
                  }
                }}
                onPointerLeave={() => window.clearTimeout(hoverTimer.current)}
                className="group flex min-h-14 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors hover:bg-muted aria-expanded:bg-brand-ice aria-expanded:text-brand-azure md:col-start-1 lg:px-4 lg:text-base dark:aria-expanded:bg-sky-400/10 dark:aria-expanded:text-sky-200"
              >
                <Icon size={19} className="shrink-0 text-brand-azure dark:text-sky-300" />
                {item.title}
                <ChevronRight size={16} className="ml-auto shrink-0 text-muted-foreground transition-transform max-md:group-aria-expanded:rotate-90" />
              </button>
              <div
                id={item.id}
                style={{ gridRow: `1 / span ${credentials.length}` }}
                className={`relative overflow-hidden rounded-2xl border border-primary/15 bg-sky-50/70 p-5 md:col-start-2 lg:p-8 dark:bg-[#08162e] ${
                  active ? "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200" : "hidden md:invisible md:block"
                }`}
              >
                <Icon aria-hidden="true" strokeWidth={1} className="absolute -bottom-8 -right-6 size-40 text-primary/[0.07]" />
                <div className="relative flex h-full flex-col items-start justify-center">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-azure dark:text-sky-300">{item.source}</p>
                  <h4 className="mt-3 text-balance text-xl font-bold tracking-tight lg:text-2xl">{item.subject}</h4>
                  <p className="mb-1 mt-3 max-w-prose text-sm leading-relaxed text-muted-foreground lg:text-base">{item.description}</p>
                  <Links item={item} />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </ScrollReveal>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-shell surface-sky-tint py-16 lg:py-24">
      <div className="section-container">
        <ScrollReveal>
          <h2 className="section-title mb-8">Achievements</h2>
        </ScrollReveal>
        <div className="grid gap-4 lg:grid-cols-3">
          {awards.map((item, index) => {
            const Icon = icons[item.iconKey]
            return (
              <ScrollReveal key={item.id} delay={index * 50}>
                <article className="sf-card flex h-full flex-col p-5 sm:p-6">
                  <div className={`flex items-center justify-between gap-2 ${accents[item.iconKey]}`}>
                    <p className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                      {typeof item.result === "number" ? (
                        <><CountUp value={item.result} /> <span className="text-sm font-semibold tracking-normal">peak rating</span></>
                      ) : item.result}
                    </p>
                    <Icon size={28} className="shrink-0" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
                  <p className="mb-4 mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {item.description.map((part) => typeof part === "number" ? <CountUp key={part} value={part} /> : part)}
                  </p>
                  <div className="border-t pt-2">
                    <Links item={item} />
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
        <Credentials />
      </div>
    </section>
  )
}
