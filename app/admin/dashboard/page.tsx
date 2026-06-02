"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { Settings, LogOut, FileText, Briefcase, Users, Share2, Mail, Eye, ArrowRight } from "lucide-react"

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    careerItems: 0,
    messages: 0,
    socials: 0,
  })
  const [recentMessages, setRecentMessages] = useState<any[]>([])

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadStats()
  }, [router])

  const loadStats = () => {
    const messages = storage.getMessages()
    setStats({
      projects: storage.getProjects().length,
      skills: storage.getSkills().length,
      careerItems: storage.getCareer().length,
      messages: messages.length,
      socials: storage.getSocials().length,
    })
    setRecentMessages(messages.slice(-3).reverse())
  }

  const handleLogout = () => {
    adminAuth.clearToken()
    router.push("/admin/login")
  }

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-800/30 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">MR</span>
            </div>
            <h1 className="text-xl font-bold text-white">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/70 text-slate-200 rounded-lg transition-all text-sm font-medium">
              <Eye size={16} />
              View Site
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-all text-sm font-medium"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">Welcome Back, Muhammad Razi</h2>
          <p className="text-slate-400">Manage your portfolio content, projects, and settings</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-5 gap-6 mb-12">
          <StatsCard icon={<FileText size={24} />} label="Projects" value={stats.projects} href="/admin/projects" />
          <StatsCard icon={<Briefcase size={24} />} label="Career" value={stats.careerItems} href="/admin/career" />
          <StatsCard icon={<Users size={24} />} label="Skills" value={stats.skills} href="/admin/skills" />
          <StatsCard icon={<Share2 size={24} />} label="Socials" value={stats.socials} href="/admin/socials" />
          <StatsCard icon={<Mail size={24} />} label="Messages" value={stats.messages} href="/admin/messages" />
        </div>

        {/* Main Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Management Cards */}
          <div className="md:col-span-2 space-y-6">
            {/* Projects */}
            <ManagementCard
              title="Projects"
              description="Add, edit, or remove portfolio projects. Featured projects appear on the carousel."
              icon={<FileText size={20} />}
              href="/admin/projects"
              count={stats.projects}
            />

            {/* Career Journey */}
            <ManagementCard
              title="Career Journey"
              description="Update your work experience, positions, and career timeline."
              icon={<Briefcase size={20} />}
              href="/admin/career"
              count={stats.careerItems}
            />

            {/* Skills */}
            <ManagementCard
              title="Skills & Expertise"
              description="Manage technology categories and add or remove skills."
              icon={<Users size={20} />}
              href="/admin/skills"
              count={stats.skills}
            />

            {/* Social Media */}
            <ManagementCard
              title="Social Media"
              description="Add or update your social media profiles and links."
              icon={<Share2 size={20} />}
              href="/admin/socials"
              count={stats.socials}
            />

            {/* Settings */}
            <ManagementCard
              title="Settings"
              description="Configure portfolio email, domain, carousel speed, and general settings."
              icon={<Settings size={20} />}
              href="/admin/settings"
              count={0}
            />
          </div>

          {/* Right Column - Messages & Quick Actions */}
          <div className="space-y-6">
            {/* Recent Messages */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Mail size={18} />
                Recent Messages
              </h3>
              <div className="space-y-4">
                {recentMessages.length > 0 ? (
                  recentMessages.map((msg, idx) => (
                    <div key={idx} className="p-3 bg-slate-700/20 rounded-lg border border-slate-700/30">
                      <p className="text-sm font-semibold text-white">{msg.name}</p>
                      <p className="text-xs text-slate-400 truncate">{msg.email}</p>
                      <p className="text-xs text-slate-300 mt-2 line-clamp-2">{msg.message}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-400 text-sm">No messages yet</p>
                )}
              </div>
              <Link
                href="/admin/messages"
                className="block mt-4 w-full py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium text-center transition-all"
              >
                View All Messages
              </Link>
            </div>

            {/* Quick Links */}
            <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
              <div className="space-y-2">
                <QuickLink label="All Projects Page" href="/admin/all-projects" />
                <QuickLink label="Privacy Policy" href="/admin/pages/privacy" />
                <QuickLink label="Terms & Conditions" href="/admin/pages/terms" />
                <QuickLink label="Credentials" href="/admin/credentials" />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

interface StatsCardProps {
  icon: React.ReactNode
  label: string
  value: number
  href: string
}

function StatsCard({ icon, label, value, href }: StatsCardProps) {
  return (
    <Link href={href}>
      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/50 transition-all cursor-pointer group">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400 group-hover:text-blue-300 transition-colors">
            {icon}
          </div>
          <span className="text-2xl font-bold text-white">{value}</span>
        </div>
        <p className="text-slate-400 text-sm font-medium">{label}</p>
      </div>
    </Link>
  )
}

interface ManagementCardProps {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  count: number
}

function ManagementCard({ title, description, icon, href, count }: ManagementCardProps) {
  return (
    <Link href={href}>
      <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6 hover:border-blue-500/30 transition-all cursor-pointer group">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400 group-hover:text-blue-300 transition-colors">
            {icon}
          </div>
          {count > 0 && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-600/20 text-blue-400">
              {count} items
            </span>
          )}
        </div>
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">{title}</h3>
        <p className="text-slate-400 text-sm mb-4">{description}</p>
        <div className="flex items-center gap-2 text-blue-400 group-hover:gap-3 transition-all text-sm font-medium">
          Manage <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  )
}

function QuickLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between p-3 rounded-lg bg-slate-700/20 hover:bg-slate-600/30 transition-all group"
    >
      <span className="text-sm text-slate-300 group-hover:text-white transition-colors">{label}</span>
      <ArrowRight size={16} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
    </Link>
  )
}
