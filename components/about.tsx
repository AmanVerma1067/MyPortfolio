"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Brain, Server, Trophy, GraduationCap, Award, ArrowRight } from "lucide-react"
import { CodolioIcon } from "./custom-icons"
import { aboutStats, aboutHighlights } from "@/data/portfolio"

const highlightIcons = {
  ai: Brain,
  cp: CodolioIcon,
  backend: Server,
  hackathon: Trophy,
} as const

export default function About() {
  const [activeTab, setActiveTab] = useState<"expertise" | "education">("expertise")

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="about"
      className="surface-clean relative flex min-h-[calc(100vh-4rem)] items-center border-t border-[#EAF1FB] py-16 lg:py-20 dark:border-sky-400/10"
    >
      <div className="section-container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          {/* Left Concise Narrative & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6 text-center lg:text-left"
          >
            <div>
              <p className="section-kicker">About Me</p>
              <h2 className="section-title">Practical Engineering, Built to Scale.</h2>
            </div>

            <div className="space-y-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 md:text-base">
              <p>
                Final-year student at <span className="font-semibold text-[#032D60] dark:text-white">JIIT Noida</span>{" "}
                focused on data engineering, high-throughput pipelines, and scalable backend design. Previously built
                multi-tenant backend workflows at{" "}
                <span className="font-semibold text-[#032D60] dark:text-white">DigiFlute Media Lab</span>.
              </p>
              <p>
                I also led <span className="font-semibold text-[#0176D3] dark:text-sky-400">SahYatri</span> (1st
                place at GDG BitBox 5.0, featured in an{" "}
                <span className="font-semibold text-[#032D60] dark:text-white">IEEE DELCON 2026</span> paper) and
                enjoy breaking down tough algorithmic problems.
              </p>
            </div>

            {/* Compact 4-Tile Stats */}
            <div className="mx-auto grid max-w-md grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0 lg:max-w-none">
              {aboutStats.map((stat) => {
                const body = (
                  <>
                    <p className="text-xl font-extrabold tracking-tight text-[#0176D3] dark:text-sky-400">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </>
                )

                return stat.url ? (
                  <a
                    key={stat.label}
                    href={stat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sf-card-interactive block p-3.5 text-center"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={stat.label} className="sf-card p-3.5 text-center">
                    {body}
                  </div>
                )
              })}
            </div>

            <div>
              <button type="button" onClick={scrollToContact} className="primary-btn">
                <span>Let&apos;s Collaborate</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </motion.div>

          {/* Right Compact 2-Tab Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="sf-card p-5 shadow-sf-md sm:p-6"
          >
            {/* Segmented Tab Switcher */}
            <div className="mb-5 flex gap-1.5 rounded-2xl border border-[#DCE7F7] bg-[#F4F8FF] p-1 dark:border-sky-400/15 dark:bg-[#071226]">
              {(
                [
                  { id: "expertise", label: "Focus Areas" },
                  { id: "education", label: "Education" },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 rounded-xl px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "text-[#032D60] dark:text-white"
                        : "text-slate-600 hover:text-[#0176D3] dark:text-slate-400 dark:hover:text-sky-300"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="aboutTabIndicator"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-white shadow-sm dark:bg-[#142952]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                )
              })}
            </div>

            {activeTab === "expertise" ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {aboutHighlights.map((item) => {
                  const Icon = highlightIcons[item.key as keyof typeof highlightIcons]
                  const inner = (
                    <>
                      <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                        <Icon size={17} />
                      </div>
                      <h3 className="text-sm font-bold text-[#032D60] dark:text-white">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </>
                  )

                  return "url" in item && item.url ? (
                    <a
                      key={item.key}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 transition-all hover:-translate-y-0.5 hover:border-[#0176D3]/40 hover:bg-white hover:shadow-sf-sm dark:border-sky-400/15 dark:bg-[#09152B]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={item.key}
                      className="rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 dark:border-sky-400/15 dark:bg-[#09152B]"
                    >
                      {inner}
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="space-y-3.5">
                <div className="rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 dark:border-sky-400/15 dark:bg-[#09152B]">
                  <div className="mb-2.5 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                      <GraduationCap className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[#032D60] dark:text-white">
                        Jaypee Institute of Information Technology
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">2023 – 2027 · Noida, India</p>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-slate-700 dark:text-slate-200 sm:text-sm">
                    B.Tech in Electronics &amp; Communication Engineering
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#EAF4FF] px-3 py-1 font-mono text-[11px] font-bold text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300">
                      CGPA: 8.6 / 10
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                      <Award className="h-3 w-3" />
                      Letter of Appreciation
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 dark:border-sky-400/15 dark:bg-[#09152B]">
                  <h4 className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Core Coursework
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "DSA",
                      "System Design",
                      "Operating Systems",
                      "DBMS & SQL",
                      "Computer Networks",
                      "AI/ML Systems",
                    ].map((course) => (
                      <span key={course} className="badge-tech text-[11px]">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
