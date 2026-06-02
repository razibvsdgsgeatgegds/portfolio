import { type NextRequest, NextResponse } from "next/server"
import { isAuthenticated } from "@/lib/auth"
import { getSkills, saveSkills, skillSchema } from "@/lib/data"
import { revalidatePath } from "next/cache"

export async function POST(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()

    // Validate the skill data
    const result = skillSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ message: "Invalid skill data" }, { status: 400 })
    }

    const newSkill = result.data

    // Check if category already exists
    const skills = getSkills()
    if (skills.some((skill) => skill.category === newSkill.category)) {
      return NextResponse.json({ message: "A skill with this category already exists" }, { status: 400 })
    }

    // Add the new skill
    skills.push(newSkill)
    saveSkills(skills)

    // Revalidate the paths
    revalidatePath("/admin/skills")
    revalidatePath("/")

    return NextResponse.json({ message: "Skill added successfully" }, { status: 201 })
  } catch (error) {
    console.error("Error adding skill:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()

    // Validate the skill data
    const result = skillSchema.safeParse(body)
    if (!result.success) {
      return NextResponse.json({ message: "Invalid skill data" }, { status: 400 })
    }

    const updatedSkill = result.data
    const originalCategory = body.originalCategory

    if (!originalCategory) {
      return NextResponse.json({ message: "Original category is required" }, { status: 400 })
    }

    // Update the skill
    const skills = getSkills()
    const index = skills.findIndex((skill) => skill.category === originalCategory)

    if (index === -1) {
      return NextResponse.json({ message: "Skill not found" }, { status: 404 })
    }

    // Check if new category already exists (if changing category)
    if (
      updatedSkill.category !== originalCategory &&
      skills.some((skill) => skill.category === updatedSkill.category)
    ) {
      return NextResponse.json({ message: "A skill with this category already exists" }, { status: 400 })
    }

    skills[index] = updatedSkill
    saveSkills(skills)

    // Revalidate the paths
    revalidatePath("/admin/skills")
    revalidatePath("/")

    return NextResponse.json({ message: "Skill updated successfully" })
  } catch (error) {
    console.error("Error updating skill:", error)
    return NextResponse.json({ message: "Internal server error" }, { status: 500 })
  }
}
