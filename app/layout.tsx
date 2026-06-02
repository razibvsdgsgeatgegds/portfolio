import type React from "react"
import "@/app/globals.css"
import { Sora, Inter, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"

const sora = Sora({ subsets: ["latin"], variable: "--font-sora" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })

export const metadata = {
  title: "Muhammad Razi | ARCHITECT.IO",
  description:
    "Architecting Scalable Digital Ecosystems. Senior Full-Stack Developer specializing in high-performance cloud architectures and fluid user experiences.",
  keywords: ["Muhammad Razi", "Full-Stack Developer", "Cloud Architecture", "AWS", "Next.js", "React", "Portfolio"],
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
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth">
      <body className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable} bg-black text-[#e5e2e3] custom-scroll overflow-x-hidden`}>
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
