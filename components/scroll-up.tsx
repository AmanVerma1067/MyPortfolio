"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUp, Mail } from "lucide-react"

export default function ScrollUp() {
  const [isVisible, setIsVisible] = useState(false)

  const [overControls, setOverControls] = useState(false)

  useEffect(() => {
    // Keep the dock clear of interactive cards, including when two sections share the viewport.
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setOverControls(visible.size > 0)
    })
    document.querySelectorAll("#projects, #capabilities, #achievements").forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY >= 380)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0 })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView()
  }

  return (
    <div className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex-col items-end gap-2 sm:right-6 lg:bottom-8 lg:right-8 ${overControls ? "hidden min-[1536px]:flex" : "flex"}`}>
      <AnimatePresence>
        {isVisible && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7F7] bg-white/95 text-[#032D60] shadow-md backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#0176D3] hover:text-[#0176D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] sm:h-10 sm:w-10 dark:border-sky-400/25 dark:bg-[#0D1B36]/95 dark:text-white dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={scrollToContact}
        aria-label="Jump to contact section"
        className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2A8F] px-3.5 py-2 text-xs font-semibold text-white shadow-lg shadow-[#0B2A8F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#0176D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm dark:bg-sky-500 dark:text-slate-950 dark:shadow-sky-500/25 dark:hover:bg-sky-400"
      >
        <Mail size={14} className="sm:h-4 sm:w-4" />
        <span>Let&apos;s Talk</span>
      </button>
    </div>
  )
}
