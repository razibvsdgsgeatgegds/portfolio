"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Download } from "lucide-react"
import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-20 bg-muted/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 -translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-2">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get to know more about me, my background, and what drives me.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/muhammad-razi.jpeg"
                alt="Muhammad Razi"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6 text-white">
                  <h3 className="text-2xl font-bold">Muhammad Razi</h3>
                  <p className="text-white/80">Full-Stack Developer</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-primary/10 rounded-lg z-[-1]"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-4">Who am I?</h3>
            <p className="text-muted-foreground mb-4">
              I'm Muhammad Razi, a 15-year-old passionate full-stack developer specializing in WordPress, HTML, CSS,
              JavaScript, Python, PHP, Next.js, React, Nuxt.js, and Bubble.io.
            </p>
            <p className="text-muted-foreground mb-6">
              Despite my young age, I've been developing my skills in building dynamic websites, automation scripts, and
              secure payment integrations. My approach emphasizes performance and user experience, ensuring that every
              project I deliver is not only functional but also provides an exceptional experience for users.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <Card className="border-t-2 border-t-primary">
                <CardContent className="p-4">
                  <p className="font-medium">Name:</p>
                  <p className="text-muted-foreground">Muhammad Razi</p>
                </CardContent>
              </Card>
              <Card className="border-t-2 border-t-primary">
                <CardContent className="p-4">
                  <p className="font-medium">Email:</p>
                  <p className="text-muted-foreground">worldcoders17@gmail.com</p>
                </CardContent>
              </Card>
              <Card className="border-t-2 border-t-primary">
                <CardContent className="p-4">
                  <p className="font-medium">Location:</p>
                  <p className="text-muted-foreground">Pakistan</p>
                </CardContent>
              </Card>
              <Card className="border-t-2 border-t-primary">
                <CardContent className="p-4">
                  <p className="font-medium">Availability:</p>
                  <p className="text-muted-foreground">Available for hire</p>
                </CardContent>
              </Card>
            </div>

            <Button size="lg" className="gap-2 bg-primary hover:bg-primary/90">
              <Download size={16} />
              <a href="/muhammad-razi-resume.pdf" download>
                Download Resume
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
