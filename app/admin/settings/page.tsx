"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import { portfolio } from "@/lib/config"
import Link from "next/link"
import { ChevronLeft, Save, Settings } from "lucide-react"

export default function SettingsPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState("")
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadSettings()
  }, [router])

  const loadSettings = () => {
    setEmail(storage.getEmail())
    setLoading(false)
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email.trim()) {
      alert("Please enter a valid email")
      return
    }

    storage.setEmail(email)
    setSaved(true)
    
    setTimeout(() => {
      setSaved(false)
    }, 3000)
  }

  if (!isAuthorized || loading) {
    return <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-800/30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center gap-4">
          <Link href="/admin/dashboard" className="p-2 hover:bg-slate-700/50 rounded-lg transition-all">
            <ChevronLeft size={20} className="text-slate-300" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white">Settings</h1>
            <p className="text-sm text-slate-400">Configure your portfolio</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {/* Portfolio Info */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Settings size={20} />
              Portfolio Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Portfolio Domain</label>
                <input
                  type="text"
                  value={portfolio.domain}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-slate-400 cursor-not-allowed"
                />
                <p className="text-xs text-slate-400 mt-2">To change domain, update the config.ts file</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Portfolio Owner</label>
                <input
                  type="text"
                  value={portfolio.name}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-slate-400 cursor-not-allowed"
                />
              </div>
            </div>
          </section>

          {/* Email Settings */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Contact Email</h2>

            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                />
                <p className="text-xs text-slate-400 mt-2">This email will receive messages from the contact form</p>
              </div>

              {saved && (
                <div className="p-4 bg-green-600/10 border border-green-500/50 rounded-lg text-green-400 text-sm">
                  Settings saved successfully!
                </div>
              )}

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
              >
                <Save size={18} />
                Save Changes
              </button>
            </form>
          </section>

          {/* Admin Credentials */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Admin Credentials</h2>

            <div className="space-y-4 p-4 bg-slate-700/20 rounded-lg border border-slate-700/30">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Username</p>
                <p className="text-white mt-1 font-mono">{portfolio.admin.username}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Password</p>
                <p className="text-white mt-1 font-mono">••••••••••••</p>
              </div>

              <p className="text-xs text-slate-400 mt-4">
                To change admin credentials, update the config.ts file. Keep these secure!
              </p>
            </div>
          </section>

          {/* Carousel Settings */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Carousel Settings</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Auto Play</label>
                <div className="flex items-center gap-2">
                  <input type="checkbox" defaultChecked disabled className="w-4 h-4" />
                  <span className="text-slate-300">Carousel auto plays</span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">Carousel Speed</label>
                <input
                  type="number"
                  value={portfolio.carousel.speed}
                  disabled
                  className="w-full px-4 py-3 bg-slate-700/30 border border-slate-600/50 rounded-lg text-slate-400 cursor-not-allowed"
                />
                <p className="text-xs text-slate-400 mt-2">{portfolio.carousel.speed / 1000} seconds between slides</p>
              </div>

              <p className="text-xs text-slate-400">
                To change carousel settings, update the config.ts file
              </p>
            </div>
          </section>

          {/* Quick Links */}
          <section className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-8">
            <h2 className="text-xl font-bold text-white mb-6">Quick Admin Links</h2>

            <div className="grid md:grid-cols-2 gap-4">
              <Link
                href="/admin/all-projects"
                className="p-4 rounded-lg bg-slate-700/20 hover:bg-slate-600/30 transition-all text-blue-400 hover:text-blue-300 font-medium"
              >
                All Projects Page
              </Link>
              <Link
                href="/admin/pages/privacy"
                className="p-4 rounded-lg bg-slate-700/20 hover:bg-slate-600/30 transition-all text-blue-400 hover:text-blue-300 font-medium"
              >
                Privacy Policy
              </Link>
              <Link
                href="/admin/pages/terms"
                className="p-4 rounded-lg bg-slate-700/20 hover:bg-slate-600/30 transition-all text-blue-400 hover:text-blue-300 font-medium"
              >
                Terms & Conditions
              </Link>
              <Link
                href="/admin/credentials"
                className="p-4 rounded-lg bg-slate-700/20 hover:bg-slate-600/30 transition-all text-blue-400 hover:text-blue-300 font-medium"
              >
                Credentials Section
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
