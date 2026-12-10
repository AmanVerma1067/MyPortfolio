"use client"

import type React from "react"
import { useState, useRef, useId } from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, Send, ArrowUpRight } from "lucide-react"
import { FaWhatsapp } from "react-icons/fa"
import emailjs from "@emailjs/browser"
import toast from "react-hot-toast"

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "amanverma1067@gmail.com",
    href: "mailto:amanverma1067@gmail.com",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    value: "Let's chat on WhatsApp",
    href: "https://wa.me/919451842598",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Noida, Uttar Pradesh, India",
    href: "https://www.google.com/maps/place/Noida",
  },
]

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const nameId = useId()
  const emailId = useId()
  const subjectId = useId()
  const messageId = useId()

  const syncAriaValidity = (el: HTMLInputElement | HTMLTextAreaElement) => {
    el.setAttribute("aria-invalid", el.matches(":user-invalid") ? "true" : "false")
  }

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setIsLoading(true)

    const loadingToast = toast.loading("Sending message...")

    try {
      await emailjs.sendForm("service_fes9afn", "template_j3u36me", formRef.current, "J6AP0JOZDlt0--Hm0")
      toast.success("Message sent successfully! 🎉", { id: loadingToast })
      formRef.current.reset()
      formRef.current.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"))
    } catch {
      toast.error("Failed to send message. Please try again.", { id: loadingToast })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="section-shell surface-vibrant-light border-t border-[#DCE7F7] py-16 lg:py-22 dark:border-sky-400/15">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <p className="section-kicker">Get In Touch</p>
          <h2 className="section-title mb-3">Contact Me</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 md:text-base">
            Always happy to chat with engineers building cool things in data, backends, and AI.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="sf-card p-6 sm:p-7">
              <h3 className="text-xl font-extrabold text-[#032D60] dark:text-white">
                Let&apos;s start a conversation
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Whether you&apos;re a hiring team looking for an engineer who ships end-to-end AI &amp; backend
                systems, or a builder with an ambitious product idea, reach out anytime.
              </p>

              <div className="mt-6 space-y-3.5">
                {contactInfo.map((info) => (
                  <a
                    key={info.title}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-[#DCE7F7] bg-[#F8FBFF] p-4 transition-all hover:-translate-y-0.5 hover:border-[#0176D3]/45 hover:bg-white hover:shadow-sf-sm dark:border-sky-400/15 dark:bg-[#09152B] dark:hover:border-sky-400/40"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0176D3] to-[#00A1E0] text-white shadow-sm">
                        <info.icon size={19} />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-[#032D60] dark:text-white">{info.title}</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-300 sm:text-sm">{info.value}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0176D3] dark:group-hover:text-sky-300"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Accessible Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="sf-card p-6 shadow-sf-md sm:p-8"
          >
            <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor={nameId} className="block text-xs font-bold uppercase tracking-wider text-[#032D60] dark:text-slate-200">
                    Name *
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    name="user_name"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    onBlur={(e) => syncAriaValidity(e.currentTarget)}
                    onInput={(e) => {
                      if (e.currentTarget.hasAttribute("aria-invalid")) syncAriaValidity(e.currentTarget)
                    }}
                    className="sf-input"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor={emailId} className="block text-xs font-bold uppercase tracking-wider text-[#032D60] dark:text-slate-200">
                    Email *
                  </label>
                  <input
                    id={emailId}
                    type="email"
                    name="user_email"
                    required
                    autoComplete="email"
                    placeholder="your.email@example.com"
                    onBlur={(e) => syncAriaValidity(e.currentTarget)}
                    onInput={(e) => {
                      if (e.currentTarget.hasAttribute("aria-invalid")) syncAriaValidity(e.currentTarget)
                    }}
                    className="sf-input"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor={subjectId} className="block text-xs font-bold uppercase tracking-wider text-[#032D60] dark:text-slate-200">
                  Subject
                </label>
                <input
                  id={subjectId}
                  type="text"
                  name="subject"
                  placeholder="Role opportunity or project collaboration"
                  className="sf-input"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor={messageId} className="block text-xs font-bold uppercase tracking-wider text-[#032D60] dark:text-slate-200">
                  Message *
                </label>
                <textarea
                  id={messageId}
                  name="user_project"
                  required
                  placeholder="Tell me about your team, role, or project..."
                  rows={5}
                  onBlur={(e) => syncAriaValidity(e.currentTarget)}
                  onInput={(e) => {
                    if (e.currentTarget.hasAttribute("aria-invalid")) syncAriaValidity(e.currentTarget)
                  }}
                  className="sf-input resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="primary-btn w-full justify-center py-4 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={17} />
                <span>{isLoading ? "Sending..." : "Send Message"}</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
