"use client"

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
  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <TechBackground />
      <Navbar />
      {/* overflow-x-clip keeps CSS position:sticky working inside Projects */}
      <main className="relative z-10 overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Capabilities />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ScrollUp />
    </div>
  )
}
