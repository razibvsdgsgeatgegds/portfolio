import Hero from "@/components/hero"
import Skills from "@/components/skills"
import Experience from "@/components/experience"
import Projects from "@/components/projects"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import Sidebar from "@/components/sidebar"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="flex flex-col lg:flex-row gap-8 max-w-7xl mx-auto px-4 py-8">
        {/* Left Column */}
        <div className="flex-1 space-y-8">
          <Hero />
          <Skills />
          <Projects />
        </div>

        {/* Right Column - Sidebar */}
        <div className="lg:w-96 flex-shrink-0">
          <Sidebar />
        </div>
      </div>

      <Footer />
    </main>
  )
}
