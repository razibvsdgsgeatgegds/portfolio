"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowDown, Github, Linkedin, Twitter, Mail } from "lucide-react"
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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-b from-background to-muted/30"
    >
      <Navbar />

      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="container mx-auto px-4 pt-20 flex flex-col items-center justify-center text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            Welcome to my portfolio
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto border-2 border-primary">
            <Image src="/images/muhammad-razi.jpeg" alt="Muhammad Razi" fill className="object-cover" priority />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Hi, I'm <span className="text-primary">Muhammad Razi</span>
          <br />
          <span className="text-3xl md:text-5xl inline-block h-16 md:h-20">
            I build{" "}
            {mounted && (
              <TypeAnimation
                sequence={[
                  "amazing websites",
                  2000,
                  "WordPress solutions",
                  2000,
                  "dynamic web apps",
                  2000,
                  "automation scripts",
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Number.POSITIVE_INFINITY}
                className="text-primary"
              />
            )}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-8 backdrop-blur-sm bg-background/30 p-4 rounded-lg"
        >
          A passionate full-stack developer specializing in WordPress, Next.js, React, and more. I build dynamic
          websites, automation scripts, and secure payment integrations with a focus on performance and user experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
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
            variant="outline"
            className="border-primary text-primary hover:bg-primary/10"
            onClick={(e) => {
              e.preventDefault()
              const target = document.querySelector("#contact")
              if (target) target.scrollIntoView({ behavior: "smooth" })
            }}
          >
            Contact Me
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex gap-6 mt-12"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
          >
            <Github size={20} />
          </a>
          <a
            href="https://www.linkedin.com/in/muhammad-razi-khoja-developer"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
          >
            <Twitter size={20} />
          </a>
          <a
            href="mailto:worldcoders17@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
          >
            <Mail size={20} />
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <a
          href="#about"
          aria-label="Scroll down"
          className="bg-background/50 p-3 rounded-full hover:bg-background transition-colors"
          onClick={(e) => {
            e.preventDefault()
            const target = document.querySelector("#about")
            if (target) target.scrollIntoView({ behavior: "smooth" })
          }}
        >
          <ArrowDown size={24} className="text-primary" />
        </a>
      </div>
    </section>
  )
}
