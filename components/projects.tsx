"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import { portfolio } from "@/lib/config"
import Link from "next/link"
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([])
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const allProjects = storage.getProjects()
    setProjects(allProjects.filter((p) => p.featured))
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % projects.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + projects.length) % projects.length)
  }

  if (projects.length === 0) {
    return (
      <section id="projects" className="py-24 space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">Featured Projects</h2>
          <p className="text-lg text-slate-400">Showcase of my best work</p>
        </div>
        <div className="text-center py-16 text-slate-400">
          <p>No featured projects yet</p>
        </div>
      </section>
    )
  }

  const currentProject = projects[currentSlide]

  return (
    <motion.section
      id="projects"
      className="py-24 space-y-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl lg:text-5xl font-bold text-white">Featured Projects</h2>
        <p className="text-lg text-slate-400">Showcase of my best work</p>
      </motion.div>

      {/* Carousel */}
      <div className="relative">
        {/* Slides */}
        <div className="relative h-96 lg:h-[500px] rounded-xl overflow-hidden bg-slate-800/30 border border-slate-700/50">
          <AnimatePresence mode="wait">
            {projects.map((project, index) =>
              index === currentSlide ? (
                <motion.div
                  key={project.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
              {/* Background Image */}
              {project.image && (
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${project.image})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/50 to-slate-900/30"></div>
                </div>
              )}

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-center p-8 lg:p-12">
                <div className="max-w-2xl">
                  <motion.div
                    className="mb-4 flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <motion.div
                      className="w-1 h-6 bg-blue-600"
                      initial={{ height: 0 }}
                      animate={{ height: 24 }}
                      transition={{ delay: 0.3 }}
                    />
                    <span className="text-blue-400 font-semibold text-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                  </motion.div>

                  <motion.h3
                    className="text-3xl lg:text-5xl font-bold text-white mb-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    {project.title}
                  </motion.h3>
                  <motion.p
                    className="text-slate-300 text-lg mb-8 max-w-xl"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    {project.description}
                  </motion.p>

                  {/* Actions */}
                  <motion.div
                    className="flex gap-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {project.link && (
                      <motion.a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-600/50 hover:shadow-xl hover:shadow-blue-600/50"
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Project
                        <ExternalLink size={18} />
                      </motion.a>
                    )}
                  </motion.div>
                </div>
              </div>
                </motion.div>
              ) : null
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        {projects.length > 1 && (
          <>
            {/* Arrow Buttons */}
            <motion.div className="absolute inset-y-0 left-0 flex items-center -ml-16 lg:-ml-20" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <motion.button
                onClick={prevSlide}
                className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 text-white transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={24} />
              </motion.button>
            </motion.div>

            <motion.div className="absolute inset-y-0 right-0 flex items-center -mr-16 lg:-mr-20" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <motion.button
                onClick={nextSlide}
                className="p-3 rounded-full bg-slate-800/50 hover:bg-slate-700 text-white transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            </motion.div>

            {/* Dots */}
            <motion.div className="flex justify-center gap-2 mt-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }}>
              {projects.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide
                      ? "bg-blue-600 w-8"
                      : "bg-slate-600 w-2 hover:bg-slate-500"
                  }`}
                  whileHover={{ scale: 1.2 }}
                  animate={{
                    width: index === currentSlide ? 32 : 8,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </motion.div>
          </>
        )}
      </div>

      {/* All Projects Link */}
      <div className="text-center pt-8">
        <Link
          href="/admin/all-projects"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/30 border border-slate-700/50 hover:border-blue-600/50 text-slate-300 hover:text-blue-400 font-semibold rounded-lg transition-all"
        >
          View All Projects
          <ExternalLink size={18} />
        </Link>
      </div>
    </section>
  )
}
