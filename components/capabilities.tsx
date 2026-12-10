"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Brain, Server, Smartphone, Swords, Check, Sparkles, Cpu, Eye, Database, Code, Globe, BookOpen } from "lucide-react"
import {
  SiCplusplus,
  SiPython,
  SiPhp,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiFlutter,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiFastapi,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiPytorch,
  SiTensorflow,
} from "react-icons/si"
import { FaCuttlefish, FaBrain, FaNetworkWired, FaServer, FaLock, FaRobot, FaTerminal, FaLayerGroup } from "react-icons/fa"
import { BiNetworkChart } from "react-icons/bi"
import { TbApi } from "react-icons/tb"
import { CodolioIcon } from "./custom-icons"

type FilterKey = "all" | "ai" | "backend" | "fullstack" | "cs"

const filterPills: { id: FilterKey; label: string }[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Data & Backends" },
  { id: "ai", label: "AI/ML & LLMs" },
  { id: "fullstack", label: "Full-Stack & Mobile" },
  { id: "cs", label: "DSA & Core CS" },
]

const capabilityCards = [
  {
    id: "backend",
    span: "lg:col-span-6",
    icon: Server,
    kicker: "01 · DATA & BACKEND",
    title: "Data Engineering & Scalable Backends",
    description: "Reliable REST APIs, high-throughput data pipelines, multi-tenant RBAC, and time-series stores.",
    accentBg: "from-[#032D60] to-[#0176D3]",
    softTint: "bg-indigo-50 text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-300",
    features: ["High-Throughput Data Pipelines", "Multi-Tenant RBAC & JWT Auth", "PostgreSQL & MongoDB Telemetry"],
    skills: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MongoDB Atlas", icon: SiMongodb },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Express.js", icon: SiExpress },
      { name: "Flask", icon: SiFlask },
      { name: "PHP", icon: SiPhp },
      { name: "REST APIs", icon: TbApi },
      { name: "WebSockets", icon: BiNetworkChart },
      { name: "JWT & RBAC", icon: FaLock },
    ],
  },
  {
    id: "ai",
    span: "lg:col-span-6",
    icon: Brain,
    kicker: "02 · INTELLIGENT TOOLS",
    title: "AI/ML, LLMs & Edge Computer Vision",
    description: "Practical AI systems from Gemini prompt-chaining and RAG to PyTorch and edge YOLOv5n inference.",
    accentBg: "from-[#0176D3] to-[#00A1E0]",
    softTint: "bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300",
    features: ["Gemini Prompt-Chaining & RAG", "PyTorch & ResNet-50 Vision", "Raspberry Pi Edge CV (YOLOv5)"],
    skills: [
      { name: "PyTorch", icon: SiPytorch },
      { name: "TensorFlow", icon: SiTensorflow },
      { name: "Gemini API", icon: Sparkles },
      { name: "LangChain", icon: FaLayerGroup },
      { name: "CrewAI", icon: FaRobot },
      { name: "Vector Search", icon: Database },
      { name: "spaCy (NER)", icon: Brain },
      { name: "Hugging Face", icon: FaBrain },
      { name: "YOLOv5 & OpenCV", icon: Eye },
      { name: "Scikit-Learn", icon: Cpu },
    ],
  },
  {
    id: "fullstack",
    span: "lg:col-span-6",
    icon: Smartphone,
    kicker: "03 · PRODUCT",
    title: "Full-Stack Web, Mobile & Cloud",
    description: "Responsive Next.js & React web apps, offline-first Flutter mobile builds, and Docker workflows.",
    accentBg: "from-emerald-500 to-teal-500",
    softTint: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300",
    features: ["Next.js & React Interfaces", "Offline-First Flutter Apps", "Docker, Git & Linux Tooling"],
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React.js", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Flutter", icon: SiFlutter },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Docker", icon: SiDocker },
      { name: "Git & Linux", icon: SiGit },
      { name: "Bash", icon: FaTerminal },
    ],
  },
  {
    id: "cs",
    span: "lg:col-span-6",
    icon: Swords,
    kicker: "04 · FOUNDATIONS",
    title: "Algorithms & Core CS",
    description: "Algorithmic optimization in C++ & Python alongside strong fundamentals in OS, DBMS, and design.",
    accentBg: "from-amber-500 to-orange-500",
    softTint: "bg-amber-50 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300",
    features: ["Graph Theory, DP & Minimax", "System Design & DBMS", "OS & Computer Networks"],
    skills: [
      { name: "DSA (2094 Peak)", icon: CodolioIcon, url: "https://codolio.com/profile/aman1067" },
      { name: "C++", icon: SiCplusplus },
      { name: "Python", icon: SiPython },
      { name: "C", icon: FaCuttlefish },
      { name: "SQL", icon: Database },
      { name: "System Design", icon: BiNetworkChart },
      { name: "OS", icon: FaServer },
      { name: "DBMS", icon: BookOpen },
      { name: "OOP", icon: Globe },
      { name: "Networks", icon: FaNetworkWired },
    ],
  },
] as const

export default function Capabilities() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all")

  const visibleCards =
    activeFilter === "all" ? capabilityCards : capabilityCards.filter((card) => card.id === activeFilter)

  return (
    <section id="capabilities" className="section-shell surface-clean py-16 lg:py-22">
      <div className="section-container">
        <div className="mb-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">Stack &amp; Skills</p>
            <h2 className="section-title">What I Build With</h2>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter capabilities">
            {filterPills.map((pill) => {
              const active = activeFilter === pill.id
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(pill.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? "bg-[#0176D3] text-white shadow-sm dark:bg-sky-500 dark:text-slate-950"
                      : "border border-[#DCE7F7] bg-[#F8FBFF] text-[#032D60] hover:border-[#0176D3]/40 hover:text-[#0176D3] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-200 dark:hover:text-sky-300"
                  }`}
                >
                  {pill.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {visibleCards.map((card, index) => (
            <motion.article
              key={card.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`sf-card-interactive flex flex-col justify-between p-6 ${
                activeFilter === "all" ? card.span : "lg:col-span-12"
              }`}
            >
              <div>
                <div className="mb-4 flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${card.accentBg} text-white shadow-sm`}
                  >
                    <card.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#0176D3] dark:text-sky-400">
                      {card.kicker}
                    </p>
                    <h3 className="text-lg font-extrabold text-[#032D60] dark:text-white">{card.title}</h3>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{card.description}</p>

                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  {card.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-1.5 text-xs font-medium text-[#032D60]/85 dark:text-slate-200"
                    >
                      <span
                        className={`flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full ${card.softTint}`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-[#EAF1FB] pt-4 dark:border-sky-400/15">
                <div className="flex flex-wrap gap-1.5">
                  {card.skills.map((skill) => {
                    const chipClasses =
                      "inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] px-2.5 py-1.5 text-xs font-semibold text-[#032D60] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0176D3] hover:bg-[#0176D3] hover:text-white dark:border-sky-400/15 dark:bg-[#09152B] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:bg-sky-500 dark:hover:text-slate-950"

                    return "url" in skill && skill.url ? (
                      <a
                        key={skill.name}
                        href={skill.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={chipClasses}
                      >
                        <skill.icon className="h-3.5 w-3.5 flex-shrink-0" />
                        <span>{skill.name}</span>
                      </a>
                    ) : (
                      <span key={skill.name} className={chipClasses}>
                        <skill.icon className="h-3.5 w-3.5 flex-shrink-0" />
                        <span>{skill.name}</span>
                      </span>
                    )
                  })}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
