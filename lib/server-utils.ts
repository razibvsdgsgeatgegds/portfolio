import fs from "fs"
import path from "path"
import type { Skill, Project } from "./data"
import { defaultSkills, defaultProjects } from "./data"

// Path to data files
export const DATA_DIR = path.join(process.cwd(), "data")
export const SKILLS_FILE = path.join(DATA_DIR, "skills.json")
export const PROJECTS_FILE = path.join(DATA_DIR, "projects.json")

// Ensure data directory exists
export function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true })
    }

    // Initialize skills file if it doesn't exist
    if (!fs.existsSync(SKILLS_FILE)) {
      fs.writeFileSync(SKILLS_FILE, JSON.stringify(defaultSkills, null, 2), "utf-8")
    }

    // Initialize projects file if it doesn't exist
    if (!fs.existsSync(PROJECTS_FILE)) {
      fs.writeFileSync(PROJECTS_FILE, JSON.stringify(defaultProjects, null, 2), "utf-8")
    }

    return true
  } catch (error) {
    console.error("Error ensuring data directory:", error)
    return false
  }
}

// Server-side data access functions
export function getSkillsFromFile(): Skill[] {
  try {
    ensureDataDir()
    const data = fs.readFileSync(SKILLS_FILE, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading skills:", error)
    return defaultSkills
  }
}

export function getProjectsFromFile(): Project[] {
  try {
    ensureDataDir()
    const data = fs.readFileSync(PROJECTS_FILE, "utf-8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading projects:", error)
    return defaultProjects
  }
}

export function saveSkillsToFile(skills: Skill[]): boolean {
  try {
    ensureDataDir()
    fs.writeFileSync(SKILLS_FILE, JSON.stringify(skills, null, 2), "utf-8")
    return true
  } catch (error) {
    console.error("Error saving skills:", error)
    return false
  }
}

export function saveProjectsToFile(projects: Project[]): boolean {
  try {
    ensureDataDir()
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), "utf-8")
    return true
  } catch (error) {
    console.error("Error saving projects:", error)
    return false
  }
}
