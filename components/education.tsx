"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Award, Calendar } from "lucide-react"

export default function Education() {
  return (
    <section id="education" className="py-20 relative overflow-hidden">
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
          <h2 className="text-3xl font-bold mb-2">Education & Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My educational background and professional certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <GraduationCap className="mr-2 text-primary" />
              Education
            </h3>
            <Card className="mb-6 border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold">Aptech Pakistan</h4>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    Current
                  </span>
                </div>
                <p className="text-muted-foreground mb-2">Computer Science & Web Development</p>
                <p className="text-sm text-muted-foreground">
                  Currently studying computer science and web development fundamentals, focusing on programming
                  languages and web technologies.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Award className="mr-2 text-primary" />
              Certifications
            </h3>
            <Card className="mb-6 border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold">WordPress Development</h4>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full">Completed</span>
                </div>
                <p className="text-muted-foreground mb-2">Build a free website with WordPress</p>
                <p className="text-sm text-muted-foreground">
                  Comprehensive training in WordPress website development, including theme customization, plugin
                  integration, and site optimization.
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-xl font-semibold">Self-Taught Development</h4>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full">Ongoing</span>
                </div>
                <p className="text-muted-foreground mb-2">Various Online Courses & Resources</p>
                <p className="text-sm text-muted-foreground">
                  Continuously expanding my knowledge through self-study, online tutorials, documentation, and practical
                  project work.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
