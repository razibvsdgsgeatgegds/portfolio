"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Github, Linkedin, Mail } from "lucide-react"
import { TypeAnimation } from "react-type-animation"
import Image from "next/image"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <section id="home" className="relative"
    >

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative w-48 h-48 rounded-2xl overflow-hidden border-2 border-primary/50 shadow-2xl shadow-primary/20 mx-auto"
        >
          <Image src="/images/profile.jpg" alt="Muhammad Razi" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-4xl font-black tracking-tight mb-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-cyan-400 to-primary">
              Muhammad Razi
            </span>
          </h1>
          <p className="text-lg font-semibold text-muted-foreground mb-4">I build robust digital solutions</p>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">
            Full-stack developer specializing in WordPress, Next.js, React, and more. I craft dynamic websites,
            automation solutions, and secure integrations with obsessive attention to performance.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector("#projects")
              if (target) target.scrollIntoView({ behavior: "smooth" })
            }}
          >
            View Work
          </Button>
          <Button
            size="sm"
            className="border border-primary/50 text-primary hover:bg-primary/10"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector("#contact")
              if (target) target.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Contact Me
          </Button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center gap-4"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-razi-khoja-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:worldcoders17@gmail.com"
            className="p-2 rounded-lg border border-muted hover:border-primary hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
