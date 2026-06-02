import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import Marquee from "@/components/marquee"
import Expertise from "@/components/expertise"
import Projects from "@/components/projects"
import Journey from "@/components/journey"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import { ScrollEffects } from "@/components/scroll-effects"

export default function Home() {
  return (
    <main className="bg-black text-[#e5e2e3] min-h-screen">
      <ScrollEffects />
      <Navbar />
      <Hero />
      <Marquee />
      <Expertise />
      <Projects />
      <Journey />
      <Contact />
      <Footer />
    </main>
  )
}
