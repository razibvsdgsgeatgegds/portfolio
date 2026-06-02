import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react"
import Link from "next/link"
import { MRLogo } from "./mr-logo"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-muted py-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 rounded-full bg-primary/5 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col items-center">
          <Link href="/" className="flex items-center justify-center gap-2 mb-6">
            <MRLogo className="text-3xl" />
            <span className="text-2xl font-bold text-primary">Muhammad Razi</span>
          </Link>

          <div className="flex gap-6 mb-8">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
            >
              <Github size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-razi-khoja-developer"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
            >
              <Twitter size={20} />
            </a>
            <a
              href="mailto:worldcoders17@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors bg-background/50 p-3 rounded-full hover:bg-background"
            >
              <Mail size={20} />
            </a>
          </div>

          <div className="text-center text-muted-foreground">
            <p className="mb-2">&copy; {currentYear} Muhammad Razi. All rights reserved.</p>
            <p className="text-sm flex items-center justify-center gap-1 mt-2">
              Designed and built with <Heart size={14} className="text-red-500 fill-red-500" /> using Next.js and
              Tailwind CSS
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-muted-foreground/20 w-full max-w-md text-center">
            <p className="text-sm text-muted-foreground">
              Thank you for visiting my portfolio. Let's work together to bring your ideas to life!
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
