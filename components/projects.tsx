"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import { type Project, getProjects, defaultProjects } from "@/lib/data"

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All")
  const [projects, setProjects] = useState<Project[]>(defaultProjects)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [categories, setCategories] = useState<string[]>(["All"])

  useEffect(() => {
    async function loadProjects() {
      try {
        const projectsData = await getProjects()
        if (projectsData && projectsData.length > 0) {
          setProjects(projectsData)

          // Extract unique categories
          const uniqueCategories = Array.from(new Set(projectsData.map((project) => project.category)))
          setCategories(["All", ...uniqueCategories])
        }
      } catch (err) {
        console.error("Error loading projects:", err)
        setError("Failed to load projects. Using default data instead.")

        // Set categories from default projects
        const defaultCategories = Array.from(new Set(defaultProjects.map((project) => project.category)))
        setCategories(["All", ...defaultCategories])
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  if (loading) {
    return (
      <section id="projects" className="py-20 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-4 flex justify-center items-center min-h-[40vh]">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-24 relative overflow-hidden circuit-pattern">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-primary/8 blur-3xl"></div>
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
              Featured Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Projects that showcase my expertise in solving real-world problems with modern technology.
          </p>
          {error && <p className="text-sm text-accent mt-4">{error}</p>}
        </motion.div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              className={
                activeFilter === category
                  ? "bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                  : "border border-primary/30 text-muted-foreground hover:border-primary hover:text-primary hover:bg-primary/5"
              }
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="h-full group"
            >
              <div className="h-full bg-secondary/40 border border-primary/20 rounded-xl overflow-hidden hover:border-primary/50 transition-all duration-300 hover:bg-secondary/60 flex flex-col">
                {/* Image Container */}
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-3 right-3 bg-primary/90 text-white text-xs font-semibold px-3 py-1 rounded-lg">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">{project.description}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary/90 rounded font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border border-primary/30 text-primary hover:bg-primary/10 hover:border-primary"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        <ExternalLink size={16} />
                        Live
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg mb-6">No projects found in this category.</p>
            <Button
              onClick={() => setActiveFilter("All")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            >
              Show All Projects
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
