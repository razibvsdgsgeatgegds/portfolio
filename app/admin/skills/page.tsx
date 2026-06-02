"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { Plus, Edit2, Trash2, ChevronLeft, X } from "lucide-react"

export default function SkillsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [skills, setSkills] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newCategory, setNewCategory] = useState("")
  const [newTech, setNewTech] = useState("")
  const [formData, setFormData] = useState({
    category: "",
    technologies: [] as string[],
  })

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadSkills()
  }, [router])

  const loadSkills = () => {
    setSkills(storage.getSkills())
    setLoading(false)
  }

  const startEdit = (skill: any) => {
    setEditingId(skill.id)
    setFormData({ ...skill })
    setNewTech("")
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormData({ category: "", technologies: [] })
    setNewTech("")
  }

  const saveSkill = () => {
    if (!formData.category.trim() || formData.technologies.length === 0) {
      alert("Please fill in category and add at least one technology")
      return
    }

    if (editingId && editingId !== "new") {
      storage.updateSkill(editingId, formData)
    } else {
      storage.addSkill(formData)
    }

    loadSkills()
    cancelEdit()
  }

  const deleteSkill = (id: string) => {
    if (confirm("Are you sure you want to delete this skill category?")) {
      storage.deleteSkill(id)
      loadSkills()
    }
  }

  const addTechnology = () => {
    if (newTech.trim() && !formData.technologies.includes(newTech.trim())) {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, newTech.trim()],
      })
      setNewTech("")
    }
  }

  const removeTechnology = (tech: string) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((t) => t !== tech),
    })
  }

  const addNewSkill = () => {
    setEditingId("new")
    setFormData({ category: newCategory, technologies: [] })
    setNewCategory("")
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
              <h1 className="text-2xl font-bold text-white">Skills & Expertise</h1>
              <p className="text-sm text-slate-400">Manage your technical skills</p>
            </div>
          </div>
          {!editingId && (
            <button
              onClick={addNewSkill}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
            >
              <Plus size={18} />
              Add Category
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {editingId === "new" && (
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-bold text-white mb-4">Add New Skill Category</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Category Name</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="e.g. Frontend Development"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Technologies</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTech}
                    onChange={(e) => setNewTech(e.target.value)}
                    placeholder="e.g. React"
                    onKeyPress={(e) => e.key === "Enter" && addTechnology()}
                    className="flex-1 px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={addTechnology}
                    className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                  >
                    <Plus size={18} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {formData.technologies.map((tech) => (
                    <div key={tech} className="flex items-center gap-2 px-3 py-1 bg-blue-600/20 text-blue-300 rounded-lg">
                      {tech}
                      <button onClick={() => removeTechnology(tech)} className="hover:text-blue-200">
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={saveSkill}
                  className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                >
                  Save Category
                </button>
                <button
                  onClick={cancelEdit}
                  className="flex-1 px-4 py-3 bg-slate-700/50 hover:bg-slate-600/70 text-slate-200 rounded-lg font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {skills.length === 0 && editingId !== "new" ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No skills added yet</p>
            <button
              onClick={addNewSkill}
              className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
            >
              Add First Category
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {skills.map((skill) => (
              <div key={skill.id} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/70 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-3">{skill.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skill.technologies.map((tech: string) => (
                        <span key={tech} className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={() => startEdit(skill)}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-blue-400 hover:text-blue-300"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => deleteSkill(skill.id)}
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
