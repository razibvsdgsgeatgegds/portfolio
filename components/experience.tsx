"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import { motion } from "framer-motion"

export default function Experience() {
  const [career, setCareer] = useState<any[]>([])

  useEffect(() => {
    setCareer(storage.getCareer())
  }, [])

  if (career.length === 0) {
    return null
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <motion.section
      id="experience"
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
        <h2 className="text-4xl lg:text-5xl font-bold text-white">Career Journey</h2>
        <p className="text-lg text-slate-400">My professional experience and achievements</p>
      </motion.div>

      <div className="space-y-6">
        {career.map((item, index) => (
          <motion.div
            key={item.id}
            className="relative"
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Timeline dot and line */}
            <motion.div
              className="absolute left-0 top-8 w-4 h-4 bg-blue-600 rounded-full border-4 border-slate-900"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
              viewport={{ once: true }}
            />
            {index < career.length - 1 && (
              <motion.div
                className="absolute left-[7px] top-12 w-0.5 bg-slate-700/50"
                initial={{ height: 0 }}
                whileInView={{ height: 96 }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                viewport={{ once: true }}
              />
            )}

            {/* Content */}
            <motion.div
              className="ml-12 bg-slate-800/30 border border-slate-700/50 rounded-xl p-8 hover:border-blue-600/50 hover:bg-slate-800/50 transition-all shadow-lg hover:shadow-blue-600/20"
              whileHover={{ y: -4, borderColor: "rgba(37, 99, 235, 0.5)", boxShadow: "0 20px 25px -5px rgba(37, 99, 235, 0.2)" }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-blue-400 font-semibold">{item.company}</p>
                </div>
                <span className="text-sm text-slate-400 font-semibold">{item.year}</span>
              </div>
              <p className="text-slate-300 mt-4">{item.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
