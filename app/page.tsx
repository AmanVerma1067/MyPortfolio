"use client"

import { useState } from "react"
import type { ProjectItem } from "@/data/portfolio"
import ProjectModal from "@/components/project-modal"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/experience"
import Capabilities from "@/components/capabilities"
import Projects from "@/components/projects"
import Achievements from "@/components/achievements"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ScrollUp from "@/components/scroll-up"
import TechBackground from "@/components/tech-background"

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <TechBackground />
      <Navbar />
      {/* overflow-x-clip keeps CSS position:sticky working inside Projects */}
      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <About onOpen={setSelectedProject} />
        <Experience />
        <Projects onOpen={setSelectedProject} />
        <Capabilities onOpen={setSelectedProject} />
        <Achievements />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ScrollUp />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
