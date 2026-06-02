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
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-2">My Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Here are some of the technologies and tools I work with.
          </p>
          {error && <p className="text-sm text-amber-500 mt-2">{error}</p>}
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
              <Card className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-t-4 border-t-primary">
                <CardContent className="p-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-4 bg-primary/10 p-4 rounded-full">{iconMap[skill.icon]}</div>
                    <h3 className="text-xl font-bold mb-4">{skill.category}</h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {skill.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary hover:text-white transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
