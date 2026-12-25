"use client"

import { useEffect, useRef } from "react"

/**
 * Full-viewport ambient technical geometric backdrop.
 * - Combines architectural blueprint grids, animated PCB/circuit traces,
 *   multi-faceted wireframe polyhedra, and precision CAD schematics.
 * - Runs continuous GPU-composited CSS animations inside reduced-motion guards.
 * - Tracks pointer motion via damped rAF lerp into CSS custom properties with
 *   zero React re-renders and automatic idle shutdown.
 */
export default function TechBackground() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)")

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let targetPx = 50
    let targetPy = 35
    let currentPx = 50
    let currentPy = 35
    let rafId: number | null = null
    let isActive = false

    const applyVars = () => {
      el.style.setProperty("--mx", currentX.toFixed(4))
      el.style.setProperty("--my", currentY.toFixed(4))
      el.style.setProperty("--px", `${currentPx.toFixed(2)}vw`)
      el.style.setProperty("--py", `${currentPy.toFixed(2)}vh`)
      el.style.setProperty("--pointer-active", isActive ? "1" : "0")
    }

    const tick = () => {
      const ease = 0.09
      currentX += (targetX - currentX) * ease
      currentY += (targetY - currentY) * ease
      currentPx += (targetPx - currentPx) * ease
      currentPy += (targetPy - currentPy) * ease

      applyVars()

      const settled =
        Math.abs(targetX - currentX) < 0.0005 &&
        Math.abs(targetY - currentY) < 0.0005 &&
        Math.abs(targetPx - currentPx) < 0.02 &&
        Math.abs(targetPy - currentPy) < 0.02

      if (settled) {
        currentX = targetX
        currentY = targetY
        currentPx = targetPx
        currentPy = targetPy
        applyVars()
        rafId = null
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return
      const w = window.innerWidth || 1
      const h = window.innerHeight || 1
      targetX = (e.clientX / w - 0.5) * 2
      targetY = (e.clientY / h - 0.5) * 2
      targetPx = (e.clientX / w) * 100
      targetPy = (e.clientY / h) * 100
      isActive = true
      scheduleTick()
    }

    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
      isActive = false
      scheduleTick()
    }

    const stopTracking = () => {
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("mouseleave", onPointerLeave)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      rafId = null
      currentX = currentY = targetX = targetY = 0
      isActive = false
      applyVars()
    }

    const updateTracking = () => {
      if (motionQuery.matches || !finePointerQuery.matches) {
        stopTracking()
        return
      }
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      document.addEventListener("mouseleave", onPointerLeave, { passive: true })
    }

    updateTracking()
    motionQuery.addEventListener("change", updateTracking)
    finePointerQuery.addEventListener("change", updateTracking)
    return () => {
      motionQuery.removeEventListener("change", updateTracking)
      finePointerQuery.removeEventListener("change", updateTracking)
      stopTracking()
    }
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="tech-bg-root pointer-events-none fixed inset-0 z-0 overflow-hidden select-none max-md:opacity-65"
    >
      {/* Dual-layer architectural grid + coordinate intersection dots */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(1,118,211,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(1,118,211,0.08)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] dark:bg-[linear-gradient(rgba(56,189,248,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.09)_1px,transparent_1px)]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(1,118,211,0.22)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [background-position:-0.5px_-0.5px] opacity-60 dark:bg-[radial-gradient(rgba(56,189,248,0.28)_1px,transparent_1px)]" />

      {/* Interactive pointer-tracking radial illumination + precision crosshair reticle */}
      <div className="tech-pointer-glow absolute inset-0 transition-opacity duration-500" />
      <div className="tech-pointer-reticle hidden md:block">
        <svg viewBox="0 0 120 120" className="h-full w-full text-[#0176D3]/60 dark:text-sky-400/60">
          <g className="tech-spin-cw">
            <circle cx="60" cy="60" r="46" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="8 6" />
          </g>
          <circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          <path d="M60 4v14M60 102v14M4 60h14M102 60h14" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
      </div>

      {/* Animated PCB / Circuit Board Traces across viewport corners */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="tech-parallax absolute inset-0 h-full w-full text-[#0176D3]/35 dark:text-sky-400/35"
        style={{ "--dx": "14px", "--dy": "12px", "--rot": "0deg" } as React.CSSProperties}
      >
        {/* Top-left circuit bus */}
        <path d="M0 110 H165 L215 160 H360 L405 115 H510" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
        <path className="tech-circuit-pulse" d="M0 110 H165 L215 160 H360 L405 115 H510" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="215" cy="160" r="3.5" fill="currentColor" className="tech-node-pulse" />
        <circle cx="510" cy="115" r="3.5" fill="currentColor" className="tech-node-pulse" />

        {/* Top-right circuit bus */}
        <path d="M1440 165 H1270 L1220 115 H1080 L1035 160 H940" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
        <path className="tech-circuit-pulse" style={{ animationDelay: "-1.8s" }} d="M1440 165 H1270 L1220 115 H1080 L1035 160 H940" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="1220" cy="115" r="3.5" fill="currentColor" className="tech-node-pulse" />
        <circle cx="940" cy="160" r="3.5" fill="currentColor" className="tech-node-pulse" />

        {/* Bottom-left circuit bus */}
        <path d="M0 760 H190 L240 710 H390 L430 750 H540" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
        <path className="tech-circuit-pulse" style={{ animationDelay: "-2.9s" }} d="M0 760 H190 L240 710 H390 L430 750 H540" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="240" cy="710" r="3.5" fill="currentColor" className="tech-node-pulse" />

        {/* Bottom-right circuit bus */}
        <path d="M1440 790 H1240 L1190 740 H1020 L980 780 H880" fill="none" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.45" />
        <path className="tech-circuit-pulse" style={{ animationDelay: "-0.9s" }} d="M1440 790 H1240 L1190 740 H1020 L980 780 H880" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="1190" cy="740" r="3.5" fill="currentColor" className="tech-node-pulse" />
        <circle cx="880" cy="780" r="3.5" fill="currentColor" className="tech-node-pulse" />
      </svg>

      {/* 1. Top-Left: Faceted Geodesic Polyhedron */}
      <div
        className="tech-parallax absolute left-[2%] top-[9%] h-28 w-28 sm:left-[4%] sm:h-40 sm:w-40 lg:h-48 lg:w-48"
        style={{ "--dx": "36px", "--dy": "28px", "--rot": "10deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 180 180" className="tech-float-slow h-full w-full text-[#0176D3]/55 dark:text-sky-400/55">
          <polygon points="90,14 156,52 156,128 90,166 24,128 24,52" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="90,38 134,64 134,116 90,142 46,116 46,64" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 4" />
          <path d="M90 14L46 64L90 90L134 64Z M24 128L46 116L90 90L90 166Z M156 128L134 116L90 90L156 52" fill="none" stroke="currentColor" strokeWidth="1.15" strokeOpacity="0.75" />
          <circle cx="90" cy="90" r="4" fill="currentColor" />
          <circle cx="90" cy="14" r="3" fill="currentColor" />
          <circle cx="156" cy="52" r="3" fill="currentColor" />
          <circle cx="24" cy="128" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* 2. Top-Right: Precision Telemetry Compass & Caliper Ring */}
      <div
        className="tech-parallax absolute right-[2%] top-[10%] h-32 w-32 sm:right-[4%] sm:h-44 sm:w-44 lg:h-52 lg:w-52"
        style={{ "--dx": "-34px", "--dy": "26px", "--rot": "-12deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 180 180" className="h-full w-full text-[#00A1E0]/55 dark:text-cyan-400/55">
          <g className="tech-spin-cw">
            <circle cx="90" cy="90" r="76" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeWidth="1.5" strokeDasharray="14 8 3 8" />
            <path d="M90 6v12M90 162v12M6 90h12M162 90h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="90" cy="14" r="3.2" fill="currentColor" />
            <circle cx="166" cy="90" r="3.2" fill="currentColor" />
          </g>
          <g className="tech-spin-ccw">
            <circle cx="90" cy="90" r="52" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="24 10" />
            <polygon points="90,46 128,112 52,112" fill="none" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.85" />
            <circle cx="90" cy="90" r="14" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </g>
        </svg>
      </div>

      {/* 3. Upper-Center-Left: Wireframe Hypercube (Tesseract Projection) */}
      <div
        className="tech-parallax absolute left-[24%] top-[14%] hidden h-24 w-24 md:block lg:h-28 lg:w-28"
        style={{ "--dx": "42px", "--dy": "32px", "--rot": "14deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 120 120" className="tech-drift-alt h-full w-full text-[#0176D3]/45 dark:text-indigo-300/50">
          <rect x="18" y="18" width="84" height="84" rx="4" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.5" />
          <rect x="38" y="38" width="44" height="44" rx="3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="4 3" />
          <path d="M18 18L38 38M102 18L82 38M18 102L38 82M102 102L82 82" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="38" cy="38" r="2.6" fill="currentColor" />
          <circle cx="82" cy="82" r="2.6" fill="currentColor" />
        </svg>
      </div>

      {/* 4. Upper-Mid-Right: Isometric Cube Triad */}
      <div
        className="tech-parallax absolute right-[23%] top-[24%] hidden h-24 w-24 md:block lg:h-28 lg:w-28"
        style={{ "--dx": "-30px", "--dy": "34px", "--rot": "-10deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 120 120" className="tech-float-reverse h-full w-full text-[#00A1E0]/50 dark:text-sky-300/45">
          <polygon points="60,12 102,36 102,84 60,108 18,84 18,36" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 12V60M60 60L102 36M60 60L18 36M60 60V108" fill="none" stroke="currentColor" strokeWidth="1.3" />
          <path d="M18 84L60 60L102 84" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 4" />
          <circle cx="60" cy="60" r="3.4" fill="currentColor" />
        </svg>
      </div>

      {/* 5. Mid-Left: Inscribed Delta Lattice */}
      <div
        className="tech-parallax absolute left-[2%] top-[43%] h-28 w-28 sm:left-[4%] sm:h-36 sm:w-36"
        style={{ "--dx": "30px", "--dy": "-30px", "--rot": "-14deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 140 140" className="tech-float-reverse h-full w-full text-[#032D60]/45 dark:text-indigo-400/55">
          <polygon points="70,12 126,110 14,110" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="70,110 98,61 42,61" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="70" cy="77" r="24" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="12" r="3.2" fill="currentColor" />
          <circle cx="126" cy="110" r="3.2" fill="currentColor" />
          <circle cx="14" cy="110" r="3.2" fill="currentColor" />
        </svg>
      </div>

      {/* 6. Mid-Right: Wireframe Octahedron / Diamond Matrix */}
      <div
        className="tech-parallax absolute right-[2%] top-[46%] h-32 w-32 sm:right-[5%] sm:h-40 sm:w-40"
        style={{ "--dx": "-40px", "--dy": "-26px", "--rot": "14deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 160 160" className="tech-float-slow h-full w-full text-[#0176D3]/55 dark:text-sky-300/50">
          <polygon points="80,10 142,80 80,150 18,80" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.6" />
          <polygon points="80,36 118,80 80,124 42,80" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="6 4" />
          <line x1="18" y1="80" x2="142" y2="80" stroke="currentColor" strokeWidth="1.15" />
          <line x1="80" y1="10" x2="80" y2="150" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="80" cy="80" r="4" fill="currentColor" />
          <circle cx="80" cy="10" r="3" fill="currentColor" />
          <circle cx="142" cy="80" r="3" fill="currentColor" />
        </svg>
      </div>

      {/* 7. Lower-Left: Hexagonal Mesh Cluster */}
      <div
        className="tech-parallax absolute bottom-[10%] left-[3%] h-32 w-32 sm:left-[6%] sm:h-44 sm:w-44"
        style={{ "--dx": "32px", "--dy": "-24px", "--rot": "8deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 170 170" className="tech-drift-alt h-full w-full text-[#00A1E0]/55 dark:text-cyan-400/50">
          <polygon points="56,20 88,38 88,74 56,92 24,74 24,38" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.5" />
          <polygon points="104,48 136,66 136,102 104,120 72,102 72,66" fill="currentColor" fillOpacity="0.04" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 3" />
          <polygon points="56,76 88,94 88,130 56,148 24,130 24,94" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M56 56L104 84L56 112Z" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 4" />
          <circle cx="56" cy="56" r="3.4" fill="currentColor" />
          <circle cx="104" cy="84" r="3.4" fill="currentColor" />
          <circle cx="56" cy="112" r="3.4" fill="currentColor" />
        </svg>
      </div>

      {/* 8. Lower-Right: CAD Octagram & Concentric Scope */}
      <div
        className="tech-parallax absolute bottom-[9%] right-[3%] h-32 w-32 sm:right-[6%] sm:h-40 sm:w-40"
        style={{ "--dx": "-32px", "--dy": "-32px", "--rot": "-12deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 150 150" className="h-full w-full text-[#0176D3]/50 dark:text-indigo-300/50">
          <g className="tech-spin-cw">
            <rect x="29" y="29" width="92" height="92" rx="8" fill="currentColor" fillOpacity="0.03" stroke="currentColor" strokeWidth="1.5" />
          </g>
          <g className="tech-spin-ccw">
            <rect
              x="29"
              y="29"
              width="92"
              height="92"
              rx="8"
              transform="rotate(45 75 75)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeDasharray="7 5"
            />
            <circle cx="75" cy="75" r="20" fill="none" stroke="currentColor" strokeWidth="1.3" />
          </g>
          <circle cx="75" cy="75" r="3.5" fill="currentColor" />
        </svg>
      </div>

      {/* 9. Lower-Center-Left: Orbital Vector Ring */}
      <div
        className="tech-parallax absolute bottom-[22%] left-[27%] hidden h-24 w-24 md:block"
        style={{ "--dx": "-44px", "--dy": "34px", "--rot": "-16deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 120 120" className="h-full w-full text-[#00A1E0]/45 dark:text-cyan-300/45">
          <g className="tech-spin-cw">
            <ellipse cx="60" cy="60" rx="48" ry="22" transform="rotate(-25 60 60)" fill="none" stroke="currentColor" strokeWidth="1.3" />
            <ellipse cx="60" cy="60" rx="48" ry="22" transform="rotate(35 60 60)" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 4" />
            <circle cx="102" cy="40" r="3.2" fill="currentColor" />
          </g>
          <circle cx="60" cy="60" r="4" fill="currentColor" />
        </svg>
      </div>

      {/* 10. Lower-Center-Right: Geometric Chevron & Bracket Beacon */}
      <div
        className="tech-parallax absolute bottom-[28%] right-[26%] hidden h-20 w-20 md:block"
        style={{ "--dx": "40px", "--dy": "-36px", "--rot": "15deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 100 100" className="tech-float-slow h-full w-full text-[#032D60]/40 dark:text-sky-300/45">
          <path d="M26 20H14V80H26 M74 20H86V80H74" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="50,24 70,50 50,76 30,50" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="50" cy="50" r="3.2" fill="currentColor" />
        </svg>
      </div>

      {/* 11-14. High-depth floating coordinate micro-markers */}
      <div
        className="tech-parallax absolute left-[46%] top-[12%] hidden h-7 w-7 lg:block"
        style={{ "--dx": "48px", "--dy": "36px", "--rot": "25deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 28 28" className="tech-drift-alt h-full w-full text-[#0176D3]/55 dark:text-sky-400/55">
          <path d="M14 2v24M2 14h24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      <div
        className="tech-parallax absolute left-[18%] top-[62%] hidden h-7 w-7 md:block"
        style={{ "--dx": "-42px", "--dy": "38px", "--rot": "-22deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 28 28" className="tech-float-reverse h-full w-full text-[#00A1E0]/55 dark:text-cyan-300/55">
          <rect x="6" y="6" width="16" height="16" transform="rotate(45 14 14)" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>

      <div
        className="tech-parallax absolute right-[19%] top-[66%] hidden h-7 w-7 md:block"
        style={{ "--dx": "44px", "--dy": "-34px", "--rot": "20deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 28 28" className="tech-float-slow h-full w-full text-[#032D60]/45 dark:text-indigo-300/55">
          <polygon points="14,3 25,23 3,23" fill="none" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </div>

      <div
        className="tech-parallax absolute left-[52%] bottom-[12%] hidden h-6 w-6 lg:block"
        style={{ "--dx": "-46px", "--dy": "-30px", "--rot": "-18deg" } as React.CSSProperties}
      >
        <svg viewBox="0 0 24 24" className="tech-spin-cw h-full w-full text-[#0176D3]/50 dark:text-sky-400/50">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  )
}
