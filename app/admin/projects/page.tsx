import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { requireAuth } from "@/lib/auth"
import { getProjects } from "@/lib/data"
import { ArrowLeft, Edit, ExternalLink, Github, Plus, Trash } from "lucide-react"
import { revalidatePath } from "next/cache"
import Image from "next/image"

async function deleteProject(formData: FormData) {
  "use server"
  requireAuth()

  const title = formData.get("title") as string
  const projects = getProjects().filter((project) => project.title !== title)

  const fs = require("fs")
  const path = require("path")
  const DATA_DIR = path.join(process.cwd(), "data")
  const PROJECTS_FILE = path.join(DATA_DIR, "projects.json")

  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), "utf-8")

  revalidatePath("/admin/projects")
  revalidatePath("/")
}

export default function ProjectsPage() {
  requireAuth()
  const projects = getProjects()

  return (
    <div className="container mx-auto p-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold">Projects Management</h1>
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
          <Link href="/admin/projects/new" className="flex items-center gap-2">
            <Plus size={16} />
            Add New Project
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="relative h-48 w-full">
              <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
              <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded">
                {project.category}
              </div>
            </div>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.slice(0, 3).map((tag, tagIndex) => (
                  <span key={tagIndex} className="px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 3 && (
                  <span className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                    +{project.tags.length - 3} more
                  </span>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <Button asChild variant="outline" size="sm" className="flex-1">
                  <Link
                    href={`/admin/projects/edit/${encodeURIComponent(project.title)}`}
                    className="flex items-center justify-center gap-1"
                  >
                    <Edit size={14} />
                    Edit
                  </Link>
                </Button>
                <form action={deleteProject} className="flex-1">
                  <input type="hidden" name="title" value={project.title} />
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

              <div className="flex gap-2 mt-2">
                <Button asChild variant="link" size="sm" className="flex-1 text-primary">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                </Button>
                <Button asChild variant="link" size="sm" className="flex-1 text-primary">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1"
                  >
                    <Github size={14} />
                    Code
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">No projects found. Add your first project!</p>
          <Button asChild className="bg-primary">
            <Link href="/admin/projects/new">Add New Project</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
