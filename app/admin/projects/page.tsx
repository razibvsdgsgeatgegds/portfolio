"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { Plus, Edit2, Trash2, Star, ChevronLeft, ExternalLink } from "lucide-react"

export default function ProjectsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadProjects()
  }, [router])

  const loadProjects = () => {
    setProjects(storage.getProjects())
    setLoading(false)
  }

  const deleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      storage.deleteProject(id)
      loadProjects()
    }
  }

  const toggleFeatured = (id: string) => {
    const project = projects.find(p => p.id === id)
    if (project) {
      storage.updateProject(id, { featured: !project.featured })
      loadProjects()
    }
  }

  if (!isAuthorized || loading) {
    return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-800/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="p-2 hover:bg-slate-700/50 rounded-lg transition-all">
              <ChevronLeft size={20} className="text-slate-300" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-white">Projects</h1>
              <p className="text-sm text-slate-400">Manage your portfolio projects</p>
            </div>
          </div>
          <Link
            href="/admin/projects/new"
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
          >
            <Plus size={18} />
            Add Project
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {projects.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No projects yet. Add your first project!</p>
            <Link href="/admin/projects/new" className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium">
              Add Project
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/70 transition-all group"
              >
                <div className="flex items-start gap-6">
                  {/* Project Image */}
                  <div className="w-24 h-24 rounded-lg overflow-hidden bg-slate-700/50 flex-shrink-0">
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">No image</div>
                    )}
                  </div>

                  {/* Project Info */}
                  <div className="flex-grow">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">{project.title}</h3>
                        <p className="text-sm text-slate-400">{project.category}</p>
                      </div>
                      {project.featured && (
                        <div className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-600/20 text-yellow-400 rounded text-xs font-semibold">
                          <Star size={12} fill="currentColor" />
                          Featured
                        </div>
                      )}
                    </div>
                    <p className="text-sm text-slate-300 mb-4">{project.description}</p>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
                        <ExternalLink size={12} />
                        {project.link}
                      </a>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => toggleFeatured(project.id)}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-yellow-400 hover:text-yellow-300"
                      title={project.featured ? "Remove from featured" : "Add to featured"}
                    >
                      <Star size={18} fill={project.featured ? "currentColor" : "none"} />
                    </button>
                    <Link
                      href={`/admin/projects/${project.id}/edit`}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-blue-400 hover:text-blue-300"
                    >
                      <Edit2 size={18} />
                    </Link>
                    <button
                      onClick={() => deleteProject(project.id)}
                      className="p-2 hover:bg-red-600/20 rounded-lg transition-all text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
