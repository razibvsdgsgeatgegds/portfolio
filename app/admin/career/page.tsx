"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { Plus, Edit2, Trash2, ChevronLeft } from "lucide-react"

export default function CareerPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [career, setCareer] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    year: "",
    title: "",
    company: "",
    description: "",
  })

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadCareer()
  }, [router])

  const loadCareer = () => {
    setCareer(storage.getCareer())
    setLoading(false)
  }

  const startEdit = (item: any) => {
    setEditingId(item.id)
    setFormData(item)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormData({ year: "", title: "", company: "", description: "" })
  }

  const saveCareer = () => {
    if (!formData.year.trim() || !formData.title.trim() || !formData.company.trim() || !formData.description.trim()) {
      alert("Please fill in all fields")
      return
    }

    if (editingId && editingId !== "new") {
      storage.updateCareer(editingId, formData)
    } else {
      storage.addCareer(formData)
    }

    loadCareer()
    cancelEdit()
  }

  const deleteCareer = (id: string) => {
    if (confirm("Are you sure you want to delete this career item?")) {
      storage.deleteCareer(id)
      loadCareer()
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
              <h1 className="text-2xl font-bold text-white">Career Journey</h1>
              <p className="text-sm text-slate-400">Manage your work experience</p>
            </div>
          </div>
          {!editingId && (
            <button
              onClick={() => setEditingId("new")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
            >
              <Plus size={18} />
              Add Entry
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {editingId && (
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-bold text-white mb-4">{editingId === "new" ? "Add New Career Entry" : "Edit Career Entry"}</h3>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Year/Period</label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="e.g. 2022-Present"
                    className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. InnovateX"
                    className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Job Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Senior Full-Stack Developer"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your responsibilities and achievements..."
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={saveCareer}
                  className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                >
                  Save Entry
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

        {career.length === 0 && !editingId ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No career entries yet</p>
            <button
              onClick={() => setEditingId("new")}
              className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
            >
              Add First Entry
            </button>
          </div>
        ) : (
          <div className="grid gap-6">
            {career.map((item) => (
              <div key={item.id} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/70 transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm text-blue-400 font-semibold">{item.year}</p>
                    <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                    <p className="text-slate-400">{item.company}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(item)}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-blue-400 hover:text-blue-300"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => deleteCareer(item.id)}
                      className="p-2 hover:bg-red-600/20 rounded-lg transition-all text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <p className="text-slate-300 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
