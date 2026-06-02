"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Mail, Sparkles } from "lucide-react"
import Navbar from "./navbar"
import { TypeAnimation } from "react-type-animation"
import Image from "next/image"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-background via-secondary to-background circuit-pattern"
    >
      <Navbar />

      {/* Animated glowing orbs with primary color */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="container mx-auto px-4 pt-20 flex flex-col items-center justify-center text-center z-10 relative">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/15 text-primary rounded-full text-xs font-semibold backdrop-blur-md border border-primary/30">
            <Sparkles size={14} />
            FULL-STACK DEVELOPER
          </div>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8"
        >
          <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/20">
            <Image src="/images/muhammad-razi.jpeg" alt="Muhammad Razi" fill className="object-cover" priority />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-400 to-primary">
              Muhammad Razi
            </span>
          </h1>
          <div className="h-12 md:h-16">
            <p className="text-2xl md:text-4xl font-bold text-muted-foreground">
              I build{" "}
              {mounted && (
                <TypeAnimation
                  sequence={[
                    "amazing websites",
                    2000,
                    "WordPress solutions",
                    2000,
                    "dynamic apps",
                    2000,
                    "automation scripts",
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Number.POSITIVE_INFINITY}
                  className="text-primary font-black"
                />
              )}
            </p>
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-muted-foreground text-lg md:text-xl max-w-3xl mb-10 leading-relaxed"
        >
          Full-stack developer specializing in WordPress, Next.js, React, and more. I craft dynamic websites, automation
          solutions, and secure payment integrations with obsessive attention to performance and user experience.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 mb-12"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/30 px-8"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector("#projects")
              if (target) target.scrollIntoView({ behavior: "smooth" })
            }}
          >
            View My Work
          </Button>
          <Button
            size="lg"
            className="border-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary font-semibold px-8"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector("#contact")
              if (target) target.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Get In Touch
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex gap-5"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-razi-khoja-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href="mailto:worldcoders17@gmail.com"
            className="p-3 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300 hover:-translate-y-1"
            aria-label="Email"
          >
            <Mail size={22} />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10"
      >
        <a
          href="#about"
          aria-label="Scroll down"
          className="inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          onClick={(e) => {
            e.preventDefault()
            const target = document.querySelector("#about")
            if (target) target.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <span className="text-xs uppercase font-semibold tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
            <ArrowDown size={20} />
          </motion.div>
        </a>
      </motion.div>
    </section>
  )
}
