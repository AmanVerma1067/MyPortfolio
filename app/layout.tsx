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
  title: "Aman Verma | Software Developer · Backend & Data Engineering",
  description:
    "Aman Verma, incoming SDE intern at Barco and final-year B.Tech student at JIIT Noida. Explore backend APIs, PostgreSQL ledger design and transit analytics.",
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
    "JIIT",
    "Portfolio",
  ],
  authors: [{ name: "Aman Verma", url: "https://aman1067.xyz" }],
  creator: "Aman Verma",
  openGraph: {
    title: "Aman Verma | Software Developer · Backend & Data Engineering",
    description:
      "Backend development at DigiFlute, transaction integrity in SpendWise and transit analytics in SahYatri. Incoming SDE intern at Barco.",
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
