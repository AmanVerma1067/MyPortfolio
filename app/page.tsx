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

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      {/* overflow-x-clip keeps CSS position:sticky working inside Projects */}
      <main className="overflow-x-clip">
        <Hero />
        <About />
        <Experience />
        <Capabilities />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <ScrollUp />
    </div>
  )
}
