import type React from "react"
import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata = {
  title: "Muhammad Razi | Full-Stack Developer",
  description:
    "Portfolio of Muhammad Razi, a 15-year-old full-stack developer specializing in WordPress, Next.js, React, and more.",
  keywords: ["Muhammad Razi", "Web Developer", "Full-Stack Developer", "WordPress", "Next.js", "React", "Portfolio"],
  authors: [{ name: "Muhammad Razi" }],
  creator: "Muhammad Razi",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head></head>
      <body className={`${inter.className} bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <Suspense fallback={<div />}>
            {children}
          </Suspense>
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
