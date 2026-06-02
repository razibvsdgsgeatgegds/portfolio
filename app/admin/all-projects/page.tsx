"use client"

import { useEffect, useState } from "react"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { ExternalLink, ChevronLeft } from "lucide-react"

export default function AllProjectsPage() {
  const [projects, setProjects] = useState<any[]>([])
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    setProjects(storage.getProjects())
  }, [])

  const categories = ["All", ...new Set(projects.map((p) => p.category))]
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-800/30 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-slate-700/50 rounded-lg transition-all">
            <ChevronLeft size={20} className="text-slate-300" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">All Projects</h1>
            <p className="text-sm text-slate-400">Browse my complete portfolio</p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                filter === cat
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800/30 border border-slate-700/50 text-slate-300 hover:border-blue-600/50 hover:text-blue-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-slate-400 mb-4">No projects in this category</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <div
                key={project.id}
                className="group bg-slate-800/30 border border-slate-700/50 rounded-xl overflow-hidden hover:border-blue-600/50 transition-all"
              >
                {/* Image */}
                {project.image && (
                  <div className="h-48 overflow-hidden bg-slate-700/50">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <div className="inline-block px-2 py-1 bg-blue-600/20 text-blue-400 text-xs rounded font-semibold mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm">{project.description}</p>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold text-sm"
                    >
                      View Project
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
