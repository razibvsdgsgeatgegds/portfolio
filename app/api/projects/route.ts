import { type NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { getProjects, saveProjects, projectSchema } from "@/lib/data"
import { revalidatePath } from "next/cache"

export async function POST(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()

    // Validate the project data
    const result = projectSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ message: "Invalid project data" }, { status: 400 })
    }

    const newProject = result.data

    // Check if title already exists
    const projects = getProjects()
    if (projects.some((project) => project.title === newProject.title)) {
      return NextResponse.json({ message: "A project with this title already exists" }, { status: 400 })
    }

    // Add the new project
    projects.push(newProject)
    saveProjects(projects)

    // Revalidate the paths
    revalidatePath("/admin/projects")
    revalidatePath("/")

    return NextResponse.json({ message: "Project added successfully" }, { status: 201 })
  } catch (error) {
    console.error("Error adding project:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()

    // Validate the project data
    const result = projectSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ message: "Invalid project data" }, { status: 400 })
    }

    const updatedProject = result.data
    const originalTitle = body.originalTitle

    if (!originalTitle) {
      return NextResponse.json({ message: "Original title is required" }, { status: 400 })
    }

    // Update the project
    const projects = getProjects()
    const index = projects.findIndex((project) => project.title === originalTitle)

    if (index === -1) {
      return NextResponse.json({ message: "Project not found" }, { status: 404 })
    }

    // Check if new title already exists (if changing title)
    if (updatedProject.title !== originalTitle && projects.some((project) => project.title === updatedProject.title)) {
      return NextResponse.json({ message: "A project with this title already exists" }, { status: 400 })
    }

    projects[index] = updatedProject
    saveProjects(projects)

    // Revalidate the paths
    revalidatePath("/admin/projects")
    revalidatePath("/")

    return NextResponse.json({ message: "Project updated successfully" })
  } catch (error) {
    console.error("Error updating project:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
