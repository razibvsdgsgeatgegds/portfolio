"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, Calendar } from "lucide-react"

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-muted/30 relative overflow-hidden">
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
          <h2 className="text-3xl font-bold mb-2">Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground max-w-2xl mx-auto">My journey in web development and business.</p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Card className="mb-8 border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Website Developer</h3>
                    <p className="text-muted-foreground">Mrtech</p>
                  </div>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    March 2023 - Present
                  </span>
                </div>
                <ul className="space-y-2 list-disc pl-5">
                  <li className="text-muted-foreground">
                    Developed websites such as amusoq.online and videobar.online, ensuring user-friendly interfaces and
                    seamless functionality.
                  </li>
                  <li className="text-muted-foreground">
                    Collaborated with clients to understand their needs and deliver projects that exceeded expectations.
                  </li>
                  <li className="text-muted-foreground">
                    Managed my portfolio on mrtech2.my.canva.site, showcasing my diverse skills and successful projects.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="mb-8 border-l-4 border-l-primary hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold">Owner and CEO</h3>
                    <p className="text-muted-foreground">Mrtech</p>
                  </div>
                  <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded-full flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    March 2022 - October 2024
                  </span>
                </div>
                <ul className="space-y-2 list-disc pl-5">
                  <li className="text-muted-foreground">
                    Founded and managed a web development company specializing in custom software solutions and
                    WordPress websites.
                  </li>
                  <li className="text-muted-foreground">
                    Oversaw all aspects of the business, including client acquisition, project management, and team
                    leadership.
                  </li>
                  <li className="text-muted-foreground">
                    Developed and implemented strategic plans to drive company growth and profitability.
                  </li>
                  <li className="text-muted-foreground">
                    Cultivated strong client relationships and ensured high levels of customer satisfaction.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex items-center justify-center"
          >
            <div className="bg-background p-6 rounded-lg max-w-xl text-center shadow-lg border border-primary/20">
              <Briefcase className="w-12 h-12 text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">
                While I'm young and still building my professional experience, I'm passionate about web development and
                eager to take on new projects. I'm committed to delivering high-quality work and continuously improving
                my skills.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
