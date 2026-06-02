import { type NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { getSkills } from "@/lib/data"

export async function GET(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const category = request.nextUrl.searchParams.get("category")

    if (!category) {
      return NextResponse.json({ message: "Category is required" }, { status: 400 })
    }

    const skills = getSkills()
    const skill = skills.find((s) => s.category === category)

    if (!skill) {
      return NextResponse.json({ message: "Skill not found" }, { status: 404 })
    }

    return NextResponse.json(skill)
  } catch (error) {
    console.error("Error getting skill:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
