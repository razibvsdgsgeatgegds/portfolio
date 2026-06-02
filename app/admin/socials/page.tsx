"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { Plus, Edit2, Trash2, ChevronLeft, ExternalLink } from "lucide-react"

export default function SocialsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [socials, setSocials] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    icon: "",
    url: "",
  })

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadSocials()
  }, [router])

  const loadSocials = () => {
    setSocials(storage.getSocials())
    setLoading(false)
  }

  const startEdit = (social: any) => {
    setEditingId(social.id)
    setFormData({ ...social })
  }

  const cancelEdit = () => {
    setEditingId(null)
    setFormData({ name: "", icon: "", url: "" })
  }

  const saveSocial = () => {
    if (!formData.name.trim() || !formData.icon.trim() || !formData.url.trim()) {
      alert("Please fill in all fields")
      return
    }

    if (editingId && editingId !== "new") {
      storage.updateSocial(editingId, formData)
    } else {
      storage.addSocial(formData)
    }

    loadSocials()
    cancelEdit()
  }

  const deleteSocial = (id: string) => {
    if (confirm("Are you sure you want to delete this social link?")) {
      storage.deleteSocial(id)
      loadSocials()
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
              <h1 className="text-2xl font-bold text-white">Social Media</h1>
              <p className="text-sm text-slate-400">Manage your social media profiles</p>
            </div>
          </div>
          {!editingId && (
            <button
              onClick={() => setEditingId("new")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
            >
              <Plus size={18} />
              Add Profile
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {editingId && (
          <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-bold text-white mb-4">{editingId === "new" ? "Add Social Profile" : "Edit Social Profile"}</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Platform Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. GitHub"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Icon Name (lucide-react)</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="e.g. github, linkedin, twitter"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <p className="text-xs text-slate-400 mt-2">Use lucide-react icon names: github, linkedin, twitter, mail, instagram, facebook, youtube, etc.</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Profile URL</label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://github.com/username"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={saveSocial}
                  className="flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
                >
                  Save Profile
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

        {socials.length === 0 && !editingId ? (
          <div className="text-center py-12">
            <p className="text-slate-400 mb-4">No social profiles added yet</p>
            <button
              onClick={() => setEditingId("new")}
              className="inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium"
            >
              Add First Profile
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {socials.map((social) => (
              <div key={social.id} className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-slate-600/70 transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">{social.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(social)}
                      className="p-2 hover:bg-slate-700/50 rounded-lg transition-all text-blue-400 hover:text-blue-300"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => deleteSocial(social.id)}
                      className="p-2 hover:bg-red-600/20 rounded-lg transition-all text-red-400 hover:text-red-300"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Icon</p>
                    <p className="text-slate-300">{social.icon}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">URL</p>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm break-all"
                    >
                      <ExternalLink size={14} />
                      {social.url}
                    </a>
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
