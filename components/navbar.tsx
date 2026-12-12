"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Sun, Moon, FileText, ArrowUpRight } from "lucide-react"
import { useTheme } from "next-themes"

const navItems = [
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  // Keep <meta name="color-scheme"> aligned with active theme
  useEffect(() => {
    if (!mounted || !resolvedTheme) return
    const meta = document.querySelector('meta[name="color-scheme"]')
    if (meta) {
      meta.setAttribute("content", resolvedTheme)
    }
  }, [mounted, resolvedTheme])

  // Lightweight scroll elevation + IntersectionObserver section tracking
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY >= 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"))
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isMenuOpen])

  const handleNavClick = (href: string) => {
    setIsMenuOpen(false)
    const target = document.querySelector(href)
    target?.scrollIntoView({ behavior: "smooth" })
  }

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "border-b border-[#DCE7F7] bg-white/95 shadow-sf-sm backdrop-blur-xl dark:border-sky-400/15 dark:bg-[#050D1E]/95"
          : "border-b border-transparent bg-white/75 backdrop-blur-md dark:bg-[#050D1E]/75"
      }`}
    >
      <nav aria-label="Primary navigation" className="container mx-auto flex h-16 items-center justify-between px-5 sm:px-6 lg:h-[4.25rem]">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick("#home")
          }}
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] rounded-xl"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0176D3] to-[#00A1E0] font-mono text-sm font-bold text-white shadow-sm shadow-[#0176D3]/30 transition-transform duration-200 group-hover:scale-105">
            AV
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-extrabold tracking-tight text-[#032D60] dark:text-white sm:text-base">
              Aman Verma
            </span>
            <span className="hidden font-mono text-[10px] font-medium uppercase tracking-wider text-[#0176D3] dark:text-sky-400 sm:block">
              Full-Stack · Data &amp; AI
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1)
            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] ${
                  isActive
                    ? "bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300"
                    : "text-[#032D60]/80 hover:bg-[#F4F8FF] hover:text-[#0176D3] dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-sky-300"
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode` : "Toggle color theme"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7F7] bg-white text-[#032D60] shadow-sm transition-all hover:border-[#0176D3] hover:text-[#0176D3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            {mounted ? resolvedTheme === "dark" ? <Sun size={18} /> : <Moon size={18} /> : <Moon size={18} />}
          </button>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0176D3] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#0176D3]/25 transition-all hover:bg-[#0B5CAB] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0176D3] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <FileText size={15} />
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#0176D3] px-3 py-1.5 text-xs font-semibold text-white shadow-sm shadow-[#0176D3]/25 transition-colors hover:bg-[#0B5CAB] dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <FileText size={13} />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={mounted ? `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode` : "Toggle color theme"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7F7] bg-white text-[#032D60] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-100"
          >
            {mounted ? resolvedTheme === "dark" ? <Sun size={17} /> : <Moon size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE7F7] bg-white text-[#032D60] dark:border-sky-400/20 dark:bg-[#0D1B36] dark:text-slate-100"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 top-16 z-30 bg-[#032D60]/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-[#DCE7F7] bg-white p-5 shadow-sf-lg dark:border-sky-400/20 dark:bg-[#0A162E] lg:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.slice(1)
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#EAF4FF] text-[#0176D3] dark:bg-sky-400/15 dark:text-sky-300"
                          : "text-[#032D60] hover:bg-[#F4F8FF] dark:text-slate-200 dark:hover:bg-white/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={15} className="opacity-50" />
                    </button>
                  )
                })}
              </div>
              <div className="mt-4 border-t border-[#DCE7F7] pt-4 dark:border-sky-400/15">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="primary-btn w-full justify-center"
                >
                  <FileText size={16} />
                  <span>View Resume</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
