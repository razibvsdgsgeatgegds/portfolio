"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, Check } from "lucide-react"
import Image from "next/image"

export default function About() {
  const highlights = [
    { label: "Name", value: "Muhammad Razi" },
    { label: "Email", value: "worldcoders17@gmail.com" },
    { label: "Location", value: "Pakistan" },
    { label: "Availability", value: "Available for hire" },
  ]

  return (
    <section id="about" className="py-24 relative overflow-hidden circuit-pattern">
      {/* Background decoration */}
      <div className="absolute top-20 left-0 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/3 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400">
              About Me
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Get to know my story, skills, and what drives my passion for building incredible digital solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-primary/20 border border-primary/30">
              <Image
                src="/images/muhammad-razi.jpeg"
                alt="Muhammad Razi"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent flex items-end">
                <div className="p-8">
                  <h3 className="text-2xl font-bold">Muhammad Razi</h3>
                  <p className="text-primary font-semibold">Full-Stack Developer</p>
                </div>
              </div>
            </div>
            {/* Floating accent element */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border-2 border-primary/20 rounded-2xl z-[-1]"></div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl font-bold mb-4">Who am I?</h3>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                I'm Muhammad Razi, a 15-year-old passionate full-stack developer specializing in WordPress, HTML, CSS,
                JavaScript, Python, PHP, Next.js, React, Nuxt.js, and Bubble.io.
              </p>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Despite my young age, I've mastered building dynamic websites, automation scripts, and secure payment
                integrations. Every project I create emphasizes performance and exceptional user experience—because code
                should not only work, it should delight.
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 py-6">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-4 bg-secondary/50 border border-primary/20 rounded-xl hover:border-primary/50 transition-colors"
                >
                  <p className="text-muted-foreground text-sm mb-1">{item.label}</p>
                  <p className="font-semibold text-foreground">{item.value}</p>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2 mt-2"
              asChild
            >
              <a href="/muhammad-razi-resume.pdf" download>
                <Download size={18} />
                Download Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
