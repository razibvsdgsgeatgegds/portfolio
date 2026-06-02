"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import { motion } from "framer-motion"

export default function Skills() {
  const [skills, setSkills] = useState<any[]>([])

  useEffect(() => {
    setSkills(storage.getSkills())
  }, [])

  if (skills.length === 0) {
    return null
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section
      id="skills"
      className="py-24 space-y-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.div className="space-y-4" variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <h2 className="text-4xl lg:text-5xl font-bold text-white">Skills & Expertise</h2>
        <p className="text-lg text-slate-400">Technologies and tools I&apos;ve mastered</p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.id}
            className="group bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 hover:border-blue-600/50 hover:bg-slate-800/50 transition-all cursor-pointer shadow-lg hover:shadow-blue-600/20"
            variants={itemVariants}
            whileHover={{ y: -8, borderColor: "rgba(59, 130, 246, 0.5)", boxShadow: "0 20px 25px -5px rgba(37, 99, 235, 0.2)" }}
            whileTap={{ scale: 0.98 }}
          >
            <motion.h3
              className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {skill.category}
            </motion.h3>
            <motion.div
              className="flex flex-wrap gap-2"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {skill.technologies.map((tech: string) => (
                <motion.span
                  key={tech}
                  className="px-3 py-1 bg-blue-600/20 text-blue-300 text-sm rounded-full hover:bg-blue-600/30 transition-colors"
                  variants={itemVariants}
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(37, 99, 235, 0.4)" }}
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
