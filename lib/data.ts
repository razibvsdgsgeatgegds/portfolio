import { z } from "zod"

// Define the data schemas
export const skillSchema = z.object({
  category: z.string(),
  icon: z.string(),
  technologies: z.array(z.string()),
})

export const projectSchema = z.object({
  title: z.string(),
  description: z.string(),
  image: z.string(),
  tags: z.array(z.string()),
  category: z.string(),
  liveUrl: z.string(),
  githubUrl: z.string(),
})

export type Skill = z.infer<typeof skillSchema>
export type Project = z.infer<typeof projectSchema>

// Default data for fallback
export const defaultSkills: Skill[] = [
  {
    category: "Frontend Development",
    icon: "Layout",
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Nuxt.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend Development",
    icon: "Server",
    technologies: ["PHP", "Python", "Ruby", "Node.js", "Express", "WordPress", "RESTful APIs", "GraphQL"],
  },
  {
    category: "CMS & No-Code",
    icon: "Database",
    technologies: ["WordPress", "Bubble.io", "Webflow", "Shopify", "WooCommerce", "Elementor", "Gutenberg", "ACF"],
  },
  {
    category: "DevOps & Tools",
    icon: "Workflow",
    technologies: [
      "Git",
      "GitHub",
      "Docker",
      "CI/CD",
      "Vercel",
      "Netlify",
      "Digital Ocean",
      "Creative Problem Solving",
    ],
  },
  {
    category: "Automation & Integration",
    icon: "Zap",
    technologies: [
      "Zapier",
      "Make.com",
      "Python Scripts",
      "API Integration",
      "Webhooks",
      "Cron Jobs",
      "Data Scraping",
      "Workflow Automation",
    ],
  },
]

export const defaultProjects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A WordPress-based e-commerce platform with WooCommerce, custom payment integrations, and optimized checkout flow.",
    image: "/placeholder.svg?height=300&width=500",
    tags: ["WordPress", "WooCommerce", "PHP", "Stripe", "JavaScript"],
    category: "WordPress",
    liveUrl: "https://amusoq.online",
    githubUrl: "https://github.com",
  },
]

// Client-side data fetching functions
export async function getSkills(): Promise<Skill[]> {
  try {
    // Use absolute URL and handle both development and production environments
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || window.location.origin
    const response = await fetch(`${baseUrl}/api/skills/all`)

    if (!response.ok) {
      console.error("Failed to fetch skills:", response.status, response.statusText)
      return defaultSkills
    }

    const contentType = response.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      console.error("Invalid content type:", contentType)
      return defaultSkills
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching skills:", error)
    return defaultSkills
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    // Use absolute URL and handle both development and production environments
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || window.location.origin
    const response = await fetch(`${baseUrl}/api/projects/all`)

    if (!response.ok) {
      console.error("Failed to fetch projects:", response.status, response.statusText)
      return defaultProjects
    }

    const contentType = response.headers.get("content-type")
    if (!contentType || !contentType.includes("application/json")) {
      console.error("Invalid content type:", contentType)
      return defaultProjects
    }

    return await response.json()
  } catch (error) {
    console.error("Error fetching projects:", error)
    return defaultProjects
  }
}

export async function saveProjects(projects: Project[]): Promise<void> {
  // This function is a placeholder. In a real application, you would
  // implement the logic to save the projects data to a database or file.
  console.log("Saving projects:", projects)
}

export async function saveSkills(skills: Skill[]): Promise<void> {
  // This function is a placeholder. In a real application, you would
  // implement the logic to save the skills data to a database or file.
  console.log("Saving skills:", skills)
}
