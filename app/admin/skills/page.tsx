import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { requireAuth } from "@/lib/auth"
import { getSkills } from "@/lib/data"
import { ArrowLeft, Edit, Trash } from "lucide-react"
import { revalidatePath } from "next/cache"
import { Database, Layout, Server, Workflow, Zap } from "lucide-react"

// Map icon names to components
const iconMap: Record<string, React.ReactNode> = {
  Layout: <Layout className="w-6 h-6 text-primary" />,
  Server: <Server className="w-6 h-6 text-primary" />,
  Database: <Database className="w-6 h-6 text-primary" />,
  Workflow: <Workflow className="w-6 h-6 text-primary" />,
  Zap: <Zap className="w-6 h-6 text-primary" />,
}

async function deleteSkill(formData: FormData) {
  "use server"
  requireAuth()

  const category = formData.get("category") as string
  const skills = getSkills().filter((skill) => skill.category !== category)

  const fs = require("fs")
  const path = require("path")
  const DATA_DIR = path.join(process.cwd(), "data")
  const SKILLS_FILE = path.join(DATA_DIR, "skills.json")

  fs.writeFileSync(SKILLS_FILE, JSON.stringify(skills, null, 2), "utf-8")

  revalidatePath("/admin/skills")
  revalidatePath("/")
}

export default function SkillsPage() {
  requireAuth()
  const skills = getSkills()

  return (
    <div className="container mx-auto p-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Skills Management</h1>
        </div>
        <Button asChild variant="outline">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </Button>
      </div>

      <div className="mb-6 flex justify-end">
        <Button asChild className="bg-primary">
          <Link href="/admin/skills/new">Add New Skill</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-bold">{skill.category}</CardTitle>
              <div className="bg-primary/10 p-2 rounded-full">{iconMap[skill.icon]}</div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {skill.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 mt-4">
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link
                    href={`/admin/skills/edit/${encodeURIComponent(skill.category)}`}
                    className="flex items-center justify-center gap-1"
                  >
                    <Edit size={14} />
                    Edit
                  </Link>
                </Button>
                <form action={deleteSkill} className="flex-1">
                  <input type="hidden" name="category" value={skill.category} />
                  <Button
                    type="submit"
                    variant="destructive"
                    size="sm"
                    className="w-full flex items-center justify-center gap-1"
                  >
                    <Trash size={14} />
                    Delete
                  </Button>
                </form>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
