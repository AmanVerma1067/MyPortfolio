import type React from "react"
import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "react-hot-toast"
import "./globals.css"

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050d1e" },
  ],
}

export const metadata: Metadata = {
  title: "Aman Verma | Incoming SDE Intern @ Barco · Full-Stack & Data Engineering",
  description:
    "Portfolio of Aman Verma — Final-year B.Tech at JIIT Noida (JIIT'27, 8.6 CGPA) and Incoming SDE Intern at Barco. Full-Stack & Data Engineering, scalable backend services, high-throughput pipelines, and practical AI-driven tools. LeetCode Knight (2094 Peak), Winner GDG BitBox 5.0, IEEE DELCON 2026.",
  keywords: [
    "Aman Verma",
    "Barco SDE Intern",
    "Data Engineering",
    "Full Stack Developer",
    "Backend Engineer",
    "AI/ML Systems",
    "Next.js",
    "React",
    "Node.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "MongoDB",
    "PyTorch",
    "Flutter",
    "LeetCode Knight",
    "IEEE DELCON 2026",
    "JIIT",
    "Portfolio",
  ],
  authors: [{ name: "Aman Verma", url: "https://aman1067.xyz" }],
  creator: "Aman Verma",
  openGraph: {
    title: "Aman Verma | Incoming SDE Intern @ Barco · Full-Stack & Data Engineering",
    description:
      "Final-year at JIIT Noida (2027) & Incoming SDE Intern at Barco. Building reliable backend services, data pipelines, and practical AI-driven tools.",
    url: "https://aman1067.xyz",
    siteName: "Aman Verma Portfolio",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange={false}>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "var(--toast-bg)",
                color: "var(--toast-color)",
                border: "1px solid var(--toast-border)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  )
}
