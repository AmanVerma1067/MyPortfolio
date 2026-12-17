"use client"

import { Github, Linkedin, Youtube, Twitter, FileText } from "lucide-react"
import { CodolioIcon, DevfolioIcon } from "./custom-icons"

const footerSocialLinks = [
  { href: "https://github.com/AmanVerma1067", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/amanverma1067/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://codolio.com/profile/aman1067", icon: CodolioIcon, label: "Codolio" },
  { href: "https://devfolio.co/@Aman1067", icon: DevfolioIcon, label: "Devfolio" },
  { href: "http://www.youtube.com/@AmanVerma1067yt", icon: Youtube, label: "YouTube" },
  { href: "https://x.com/Mr_aman__", icon: Twitter, label: "X (Twitter)" },
]

const footerNav = [
  { href: "#about", label: "About" },
  { href: "#capabilities", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#DCE7F7] bg-white/85 py-12 backdrop-blur-sm dark:border-sky-400/15 dark:bg-[#050D1E]/85">
      <div className="section-container">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr] md:items-start">
          {/* Brand Summary */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0176D3] to-[#00A1E0] font-mono text-sm font-bold text-white">
                AV
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-[#032D60] dark:text-white">Aman Verma</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Incoming SDE Intern @ Barco · Full-Stack &amp; Data Engineering
                </p>
              </div>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              JIIT Noida &apos;27 · Building reliable backend services, high-throughput data pipelines, and practical
              AI-driven tools.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-[#0176D3] dark:text-sky-400">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-medium text-[#032D60]/80 transition-colors hover:text-[#0176D3] dark:text-slate-300 dark:hover:text-sky-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles & Resume */}
          <div className="space-y-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#0176D3] dark:text-sky-400">
              Connect
            </p>
            <div className="flex flex-wrap gap-2.5">
              {footerSocialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE7F7] bg-[#F8FBFF] text-[#032D60] transition-all hover:-translate-y-0.5 hover:border-[#0176D3] hover:bg-[#0176D3] hover:text-white dark:border-sky-400/15 dark:bg-[#0D1B36] dark:text-slate-200 dark:hover:border-sky-400 dark:hover:bg-sky-500 dark:hover:text-slate-950"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0176D3] hover:underline dark:text-sky-300"
            >
              <FileText size={14} />
              <span>Open Resume (PDF)</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#EAF1FB] pt-6 text-xs text-slate-500 dark:border-sky-400/15 dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Aman Verma. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with Next.js · Tailwind CSS · Framer Motion</p>
        </div>
      </div>
    </footer>
  )
}
