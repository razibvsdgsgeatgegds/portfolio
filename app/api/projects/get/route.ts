import { type NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { getProjects } from "@/lib/data"

export async function GET(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const title = request.nextUrl.searchParams.get("title")

    if (!title) {
      return NextResponse.json({ message: "Title is required" }, { status: 400 })
    }

    const projects = getProjects()
    const project = projects.find((p) => p.title === title)

    if (!project) {
      return NextResponse.json({ message: "Project not found" }, { status: 404 })
    }

    return NextResponse.json(project)
  } catch (error) {
    console.error("Error getting project:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
