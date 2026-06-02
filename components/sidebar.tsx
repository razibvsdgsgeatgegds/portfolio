"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Send, Briefcase } from "lucide-react"
import { useRef, useState } from "react"
import { submitContactForm } from "@/actions/contact"
import { useToast } from "@/hooks/use-toast"

const experienceData = [
  {
    year: "2022-Present",
    role: "Senior Full-Stack Developer",
    company: "InnovateX",
    description: "Developed envelopes and senior full-stack developer at running developments. Senior full-stack developer at InnovateX.",
  },
  {
    year: "2020-2022",
    role: "Full-Stack Developer",
    company: "TechSolutions",
    description: "Developed experience development and full stack developer at TechSolutions. Team and responsibilities.",
  },
  {
    year: "2018-2020",
    role: "Web Developer",
    company: "CreativeStudio",
    description: "Developed enveloper and develop queries and expanders, designs and are commerce remodement ashraqi.",
  },
]

export default function Sidebar() {
  const formRef = useRef<HTMLFormElement>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return

    setIsSubmitting(true)
    const formData = new FormData(formRef.current)

    try {
      const result = await submitContactForm({
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        subject: formData.get("subject") as string,
        message: formData.get("message") as string,
      })

      if (result.success) {
        toast({ title: "Success!", description: "Your message has been sent successfully." })
        formRef.current?.reset()
      } else {
        toast({ title: "Error", description: result.message || "Failed to send message", variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error", description: "An error occurred. Please try again.", variant: "destructive" })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="sticky top-24 space-y-6"
    >
      {/* Core Expertise Section */}
      <div id="expertise" className="p-6 bg-secondary/40 border border-primary/20 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Core Expertise</h2>
        <div className="space-y-4">
          {[
            {
              title: "Frontend Development",
              desc: "Developments frontend development at React",
              icons: ["React", "Next.js", "Vue"],
            },
            {
              title: "Backend Development",
              desc: "Developmenta in backend development",
              icons: ["Node.js", "Python", "PHP"],
            },
            {
              title: "DevOps & Cloud",
              desc: "Developmento and jms varcel",
              icons: ["AWS", "Docker", "Kubernetes"],
            },
          ].map((expertise, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-4 bg-background/40 border border-primary/15 rounded-lg hover:border-primary/50 transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-1">{expertise.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{expertise.desc}</p>
              <div className="flex gap-2 flex-wrap">
                {expertise.icons.map((icon) => (
                  <span key={icon} className="text-xs px-2 py-1 bg-primary/15 text-primary/90 rounded">
                    {icon}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Career Journey Timeline */}
      <div className="p-6 bg-secondary/40 border border-primary/20 rounded-xl">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Briefcase size={24} className="text-primary" />
          Career Journey
        </h2>
        <div className="relative space-y-6">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent"></div>

          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-20"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 top-1 w-12 h-12 flex items-center justify-center">
                <div className="w-3 h-3 bg-primary rounded-full border-2 border-secondary"></div>
              </div>

              <div>
                <p className="text-sm text-primary font-semibold">{exp.year}</p>
                <h3 className="font-bold text-foreground mt-1">{exp.role}</h3>
                <p className="text-sm text-muted-foreground mb-2">at {exp.company}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Form Section */}
      <div id="contact" className="p-6 bg-secondary/40 border border-primary/20 rounded-xl">
        <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              name="name"
              placeholder="Name"
              className="bg-background/40 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground/50 text-sm"
              required
            />
          </div>
          <div>
            <Input
              name="email"
              type="email"
              placeholder="Email"
              className="bg-background/40 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground/50 text-sm"
              required
            />
          </div>
          <div>
            <Input
              name="subject"
              placeholder="Subject"
              className="bg-background/40 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground/50 text-sm"
              required
            />
          </div>
          <div>
            <Textarea
              name="message"
              placeholder="Message"
              rows={4}
              className="bg-background/40 border-primary/20 focus:border-primary text-foreground placeholder:text-muted-foreground/50 text-sm resize-none"
              required
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold gap-2"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full"></div>
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </Button>
        </form>
      </div>
    </motion.div>
  )
}
