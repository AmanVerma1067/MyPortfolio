"use client"

import { useRef, type ReactNode } from "react"
import { useInView } from "framer-motion"

export function ScrollReveal({ children, className, delay = 0 }: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const visible = useInView(ref, { once: true, margin: "0px 0px -16px 0px" })

  return (
    <div
      ref={ref}
      className={`${className ?? ""} motion-safe:transition-[opacity,transform] motion-safe:duration-[380ms] motion-safe:ease-out ${
        visible ? "" : "motion-safe:translate-y-2 motion-safe:opacity-0 focus-within:translate-y-0 focus-within:opacity-100"
      }`}
      style={{ transitionDelay: visible ? `${delay}ms` : undefined }}
    >
      {children}
    </div>
  )
}
