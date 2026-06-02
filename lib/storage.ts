// In-memory storage (for demo purposes)
// In production, use a real database like Supabase, MongoDB, or PostgreSQL

interface Project {
  id: string
  title: string
  description: string
  image: string
  link: string
  category: string
  featured: boolean
}

interface CareerItem {
  id: string
  year: string
  title: string
  company: string
  description: string
}

interface Skill {
  id: string
  category: string
  technologies: string[]
}

interface Social {
  id: string
  name: string
  icon: string
  url: string
}

interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  timestamp: Date
}

interface PortfolioData {
  projects: Project[]
  career: CareerItem[]
  skills: Skill[]
  socials: Social[]
  messages: ContactMessage[]
  email: string
}

// Initialize default data
const defaultData: PortfolioData = {
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "Full-featured e-commerce platform with payment integration",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=500&h=300&fit=crop",
      link: "https://example.com",
      category: "Full-Stack",
      featured: true,
    },
    {
      id: "2",
      title: "SaaS Dashboard",
      description: "Interactive dashboard with real-time analytics and reporting",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
      link: "https://example.com",
      category: "Frontend",
      featured: true,
    },
    {
      id: "3",
      title: "AI-Powered Tool",
      description: "Machine learning powered application for automation",
      image: "https://images.unsplash.com/photo-1677442d019cecf8ba2b4a163c3e46f06941626aa?w=500&h=300&fit=crop",
      link: "https://example.com",
      category: "Full-Stack",
      featured: true,
    },
  ],
  career: [
    {
      id: "1",
      year: "2022-Present",
      title: "Senior Full-Stack Developer",
      company: "InnovateX",
      description: "Led development of scalable web applications and architectural design",
    },
    {
      id: "2",
      year: "2020-2022",
      title: "Full-Stack Developer",
      company: "TechSolutions",
      description: "Worked on enterprise-level projects and improved performance",
    },
    {
      id: "3",
      year: "2018-2020",
      title: "Web Developer",
      company: "CreativeStudio",
      description: "Developed responsive web components and interactive layouts",
    },
  ],
  skills: [
    {
      id: "1",
      category: "Frontend Development",
      technologies: ["React", "Next.js", "Tailwind CSS", "TypeScript"],
    },
    {
      id: "2",
      category: "Backend Development",
      technologies: ["Node.js", "Python", "PHP", "PostgreSQL"],
    },
    {
      id: "3",
      category: "DevOps & Cloud",
      technologies: ["Docker", "AWS", "Vercel", "GitHub Actions"],
    },
  ],
  socials: [
    {
      id: "1",
      name: "GitHub",
      icon: "github",
      url: "https://github.com/muhammadrazidev",
    },
    {
      id: "2",
      name: "LinkedIn",
      icon: "linkedin",
      url: "https://www.linkedin.com/in/muhammad-razi-khoja-developer",
    },
    {
      id: "3",
      name: "Twitter",
      icon: "twitter",
      url: "https://twitter.com/muhammadrazidev",
    },
  ],
  messages: [],
  email: "worldcoders17@gmail.com",
}

// In-memory storage
let portfolioData: PortfolioData = JSON.parse(JSON.stringify(defaultData))

export const storage = {
  // Projects
  getProjects: () => portfolioData.projects,
  getFeaturedProjects: () => portfolioData.projects.filter(p => p.featured),
  addProject: (project: Omit<Project, "id">) => {
    const newProject: Project = { ...project, id: Date.now().toString() }
    portfolioData.projects.push(newProject)
    return newProject
  },
  updateProject: (id: string, updates: Partial<Project>) => {
    const index = portfolioData.projects.findIndex(p => p.id === id)
    if (index !== -1) {
      portfolioData.projects[index] = { ...portfolioData.projects[index], ...updates }
      return portfolioData.projects[index]
    }
    return null
  },
  deleteProject: (id: string) => {
    portfolioData.projects = portfolioData.projects.filter(p => p.id !== id)
  },

  // Career
  getCareer: () => portfolioData.career,
  addCareer: (item: Omit<CareerItem, "id">) => {
    const newItem: CareerItem = { ...item, id: Date.now().toString() }
    portfolioData.career.push(newItem)
    return newItem
  },
  updateCareer: (id: string, updates: Partial<CareerItem>) => {
    const index = portfolioData.career.findIndex(c => c.id === id)
    if (index !== -1) {
      portfolioData.career[index] = { ...portfolioData.career[index], ...updates }
      return portfolioData.career[index]
    }
    return null
  },
  deleteCareer: (id: string) => {
    portfolioData.career = portfolioData.career.filter(c => c.id !== id)
  },

  // Skills
  getSkills: () => portfolioData.skills,
  addSkill: (skill: Omit<Skill, "id">) => {
    const newSkill: Skill = { ...skill, id: Date.now().toString() }
    portfolioData.skills.push(newSkill)
    return newSkill
  },
  updateSkill: (id: string, updates: Partial<Skill>) => {
    const index = portfolioData.skills.findIndex(s => s.id === id)
    if (index !== -1) {
      portfolioData.skills[index] = { ...portfolioData.skills[index], ...updates }
      return portfolioData.skills[index]
    }
    return null
  },
  deleteSkill: (id: string) => {
    portfolioData.skills = portfolioData.skills.filter(s => s.id !== id)
  },

  // Socials
  getSocials: () => portfolioData.socials,
  addSocial: (social: Omit<Social, "id">) => {
    const newSocial: Social = { ...social, id: Date.now().toString() }
    portfolioData.socials.push(newSocial)
    return newSocial
  },
  updateSocial: (id: string, updates: Partial<Social>) => {
    const index = portfolioData.socials.findIndex(s => s.id === id)
    if (index !== -1) {
      portfolioData.socials[index] = { ...portfolioData.socials[index], ...updates }
      return portfolioData.socials[index]
    }
    return null
  },
  deleteSocial: (id: string) => {
    portfolioData.socials = portfolioData.socials.filter(s => s.id !== id)
  },

  // Messages
  getMessages: () => portfolioData.messages,
  addMessage: (message: Omit<ContactMessage, "id" | "timestamp">) => {
    const newMessage: ContactMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date(),
    }
    portfolioData.messages.push(newMessage)
    return newMessage
  },

  // Email
  getEmail: () => portfolioData.email,
  setEmail: (email: string) => {
    portfolioData.email = email
  },

  // Reset data
  resetData: () => {
    portfolioData = JSON.parse(JSON.stringify(defaultData))
  },
}
