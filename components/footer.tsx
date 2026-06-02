import { Github, Linkedin, Mail, Heart } from "lucide-react"
import Link from "next/link"
import { MRLogo } from "./mr-logo"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-primary/10 py-16">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Logo & Title */}
          <Link href="/" className="flex items-center justify-center gap-3 mb-8 hover:opacity-80 transition-opacity">
            <MRLogo />
            <div>
              <p className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400">
                Muhammad Razi
              </p>
              <p className="text-xs text-muted-foreground font-semibold tracking-widest">FULL-STACK DEVELOPER</p>
            </div>
          </Link>

          {/* Social Links */}
          <div className="flex gap-4 mb-10">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-razi-khoja-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:worldcoders17@gmail.com"
              className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-muted-foreground text-sm">
            <p className="mb-3">
              &copy; {currentYear} Muhammad Razi. All rights reserved. Built with
              <Heart size={12} className="inline mx-1 text-accent fill-accent" />
            </p>
            <p className="text-xs opacity-75">
              Using Next.js, React, TypeScript, Tailwind CSS, and Framer Motion for a modern, responsive experience.
            </p>
          </div>

          {/* Divider */}
          <div className="mt-10 pt-10 border-t border-primary/10 w-full max-w-2xl">
            <p className="text-muted-foreground text-sm">
              Thank you for visiting my portfolio. Let's collaborate and create something extraordinary together.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
