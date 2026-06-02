"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Database, Layout, Server, Workflow, Zap } from "lucide-react"
import { type Skill, getSkills, defaultSkills } from "@/lib/data"

// Map icon names to components
const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-10 h-10 text-primary" />,
  Server: <Server className="w-10 h-10 text-primary" />,
  Database: <Database className="w-10 h-10 text-primary" />,
  Workflow: <Workflow className="w-10 h-10 text-primary" />,
  Zap: <Zap className="w-10 h-10 text-primary" />,
}

export default function Skills() {
  const [skills, setSkills] = useState<Skill[]>(defaultSkills)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadSkills() {
      try {
        const skillsData = await getSkills()
        if (skillsData && skillsData.length > 0) {
          setSkills(skillsData)
        }
      } catch (err) {
        console.error("Error loading skills:", err)
        setError("Failed to load skills. Using default data instead.")
      } finally {
        setLoading(false)
      }
    }

    loadSkills()
  }, [])

  if (loading) {
    return (
      <section id="skills" className="py-20 relative overflow-hidden">
        <div className="container mx-auto px-4 flex justify-center items-center min-h-[40vh]">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="py-24 relative overflow-hidden circuit-pattern">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/2 w-96 h-96 rounded-full bg-accent/5 blur-3xl"></div>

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
              Technical Skills
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies and tools I work with to create exceptional digital experiences.
          </p>
          {error && <p className="text-sm text-accent mt-4">{error}</p>}
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="h-full p-6 bg-secondary/40 border border-primary/20 rounded-xl hover:border-primary/50 transition-all duration-300 hover:bg-secondary/60 group">
                <div className="flex flex-col h-full">
                  <div className="mb-6 inline-flex w-fit p-3 bg-primary/15 rounded-lg group-hover:bg-primary/25 transition-colors">
                    {iconMap[skill.icon]}
                  </div>
                  <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{skill.category}</h3>
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {skill.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-primary/10 text-primary/90 text-xs font-medium rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
