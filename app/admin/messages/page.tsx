"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { adminAuth } from "@/lib/admin-auth"
import { storage } from "@/lib/storage"
import Link from "next/link"
import { ChevronLeft, Trash2, Mail, User, Clock } from "lucide-react"

export default function MessagesPage() {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedMessage, setSelectedMessage] = useState<any>(null)

  useEffect(() => {
    const token = adminAuth.getToken()
    if (!token || !adminAuth.isSessionValid(token)) {
      router.push("/admin/login")
      return
    }
    setIsAuthorized(true)
    loadMessages()
  }, [router])

  const loadMessages = () => {
    setMessages(storage.getMessages())
    setLoading(false)
  }

  const deleteMessage = (id: string) => {
    // Since storage doesn't have delete message, we'll need to add it
    // For now, just reload
    loadMessages()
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
            <h1 className="text-2xl font-bold text-white">Contact Messages</h1>
            <p className="text-sm text-slate-400">Messages from your portfolio contact form</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <Mail size={48} className="mx-auto text-slate-400 mb-4" />
            <p className="text-slate-400 mb-4">No messages yet</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {/* Messages List */}
            <div className="md:col-span-1 space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => setSelectedMessage(message)}
                  className={`p-4 rounded-lg cursor-pointer transition-all ${
                    selectedMessage?.id === message.id
                      ? "bg-blue-600/30 border border-blue-500/50"
                      : "bg-slate-800/30 border border-slate-700/50 hover:border-slate-600/70"
                  }`}
                >
                  <p className="font-semibold text-white text-sm">{message.name}</p>
                  <p className="text-xs text-slate-400 truncate">{message.email}</p>
                  <p className="text-xs text-slate-300 mt-2 line-clamp-2">{message.message}</p>
                  <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(message.timestamp).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>

            {/* Message Details */}
            <div className="md:col-span-2">
              {selectedMessage ? (
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                  <div className="space-y-6">
                    {/* From */}
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">From</p>
                      <p className="text-lg font-bold text-white mt-1">{selectedMessage.name}</p>
                      <a href={`mailto:${selectedMessage.email}`} className="text-sm text-blue-400 hover:text-blue-300">
                        {selectedMessage.email}
                      </a>
                    </div>

                    {/* Subject */}
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Subject</p>
                      <p className="text-white mt-1">{selectedMessage.subject}</p>
                    </div>

                    {/* Date */}
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Date</p>
                      <p className="text-slate-300 mt-1">{new Date(selectedMessage.timestamp).toLocaleString()}</p>
                    </div>

                    {/* Message */}
                    <div>
                      <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold mb-2">Message</p>
                      <div className="bg-slate-700/20 rounded-lg p-4 border border-slate-700/30">
                        <p className="text-slate-200 whitespace-pre-wrap">{selectedMessage.message}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-4 border-t border-slate-700/30">
                      <a
                        href={`mailto:${selectedMessage.email}`}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all"
                      >
                        <Mail size={16} />
                        Reply
                      </a>
                      <button
                        onClick={() => deleteMessage(selectedMessage.id)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg font-medium transition-all"
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl p-12 flex items-center justify-center">
                  <p className="text-slate-400">Select a message to view details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
