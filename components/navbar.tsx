"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { MRLogo } from "./mr-logo"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      // Update active section based on scroll position
      const sections = document.querySelectorAll("section[id]")
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop
        const sectionHeight = (section as HTMLElement).offsetHeight
        const sectionId = section.getAttribute("id") || ""

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-primary/10 shadow-lg shadow-primary/5"
          : "bg-transparent",
      )}
    >
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <MRLogo />
            <span className="font-black text-lg hidden sm:inline bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400">
              MR Dev
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm",
                  activeSection === link.href.substring(1)
                    ? "text-primary bg-primary/15 border border-primary/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent",
                )}
                onClick={(e) => {
                  e.preventDefault()
                  const target = document.querySelector(link.href)
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" })
                    setActiveSection(link.href.substring(1))
                  }
                  setIsOpen(false)
                }}
              >
                {link.name}
              </a>
            ))}
            <Button
              className="ml-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              asChild
            >
              <a href="/muhammad-razi-resume.pdf" download>
                Resume
              </a>
            </Button>
          </div>

          {/* Mobile Navigation Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-muted/50 border border-muted/30 transition-all"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-primary/10 p-4 flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "px-4 py-3 rounded-lg font-medium transition-colors",
                  activeSection === link.href.substring(1)
                    ? "text-primary bg-primary/15 border border-primary/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent",
                )}
                onClick={(e) => {
                  e.preventDefault()
                  const target = document.querySelector(link.href)
                  if (target) {
                    target.scrollIntoView({ behavior: "smooth" })
                    setActiveSection(link.href.substring(1))
                  }
                  setIsOpen(false)
                }}
              >
                {link.name}
              </a>
            ))}
            <Button
              className="w-full mt-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              asChild
            >
              <a href="/muhammad-razi-resume.pdf" download>
                Resume
              </a>
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}
