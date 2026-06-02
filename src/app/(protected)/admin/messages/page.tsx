'use client'

import React, { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { 
  MessageSquare, 
  ArrowLeft, 
  Sparkles, 
  Mail, 
  Phone, 
  Calendar, 
  Check, 
  Info, 
  Loader2,
  AlertTriangle
} from 'lucide-react'
import { getContactMessagesAction, updateContactMessageStatusAction } from '@/lib/actions/admin'

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState<'all' | 'new' | 'replied' | 'closed'>('all')
  const [mutatingId, setMutatingId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  // Mock messages fallback in case database table is unmigrated or empty
  const MOCK_MESSAGES = [
    { id: 'mock-msg-1', name: 'Dev Sharma', email: 'dev.sharma@gmail.com', phone: '+91 98765 43210', reason: 'Premium access', message: 'Hello Devanshu Sir, I want to purchase the Class 12 Computer Science premium notes. Please share the details.', status: 'new', created_at: new Date().toISOString() },
    { id: 'mock-msg-2', name: 'Priya Verma', email: 'priya10@yahoo.com', phone: null, reason: 'Doubt', message: 'Sir, I am confused between relative vs absolute addressing in Class 10 spreadsheets. Please help!', status: 'replied', created_at: new Date(Date.now() - 86400000).toISOString() },
    { id: 'mock-msg-3', name: 'Sanjay Kumar', email: 'sanjay.k@gmail.com', phone: '+91 99999 88888', reason: 'Collaboration', message: 'Looking for group student licenses for our coaching institute in Delhi.', status: 'closed', created_at: new Date(Date.now() - 172800000).toISOString() }
  ]

  useEffect(() => {
    fetchMessages()
  }, [])

  async function fetchMessages() {
    setLoading(true)
    setError(null)
    try {
      const res = await getContactMessagesAction()
      if (res?.error) {
        setError(res.error)
        setMessages(MOCK_MESSAGES)
      } else if (res?.messages && res.messages.length > 0) {
        setMessages(res.messages)
      } else {
        // Fallback to mock data if DB empty
        setMessages(MOCK_MESSAGES)
      }
    } catch (err) {
      setError('Connection failed. Displaying static fallback tickets.')
      setMessages(MOCK_MESSAGES)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = (messageId: string, nextStatus: 'new' | 'replied' | 'closed') => {
    setError(null)
    setSuccess(null)
    setMutatingId(messageId)

    startTransition(async () => {
      try {
        if (messageId.startsWith('mock-')) {
          setMessages(prev =>
            prev.map(m => (m.id === messageId ? { ...m, status: nextStatus } : m))
          )
          setSuccess('Status updated successfully (mock mode).')
          setMutatingId(null)
          return
        }

        const res = await updateContactMessageStatusAction(messageId, nextStatus)
        if (res?.error) {
          setError(res.error)
        } else {
          setSuccess(res?.message || 'Message status updated.')
          setMessages(prev =>
            prev.map(m => (m.id === messageId ? { ...m, status: nextStatus } : m))
          )
        }
      } catch (err) {
        setError('Network error occurred. Failed to update status.')
      } finally {
        setMutatingId(null)
      }
    })
  }

  const filteredMessages = messages.filter(msg => {
    if (activeFilter === 'all') return true
    return msg.status === activeFilter
  })

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 p-8 font-sans relative overflow-hidden flex flex-col justify-between">
      {/* Dark radial space background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-zinc-950/98 to-black pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col gap-8 flex-1">
        {/* Navigation Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800 pb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <MessageSquare className="h-7 w-7 text-black" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">Communications Desk</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                Support & Inquiry Tickets
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link 
              href="/admin/dashboard" 
              className="text-xs font-semibold bg-zinc-900 border border-zinc-800 py-2.5 px-4 rounded-xl text-zinc-300 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-1.5"
            >
              <ArrowLeft className="h-4 w-4" />
              Command Desk
            </Link>
          </div>
        </div>

        {/* Notifications */}
        {error && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4 animate-fadeIn">
            <AlertTriangle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div className="text-sm text-red-200 leading-relaxed">{error}</div>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 animate-fadeIn">
            <Check className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-sm text-emerald-200 leading-relaxed">{success}</div>
          </div>
        )}

        {/* Filters and Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {(['all', 'new', 'replied', 'closed'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border ${
                  activeFilter === filter
                    ? "bg-zinc-900 border-zinc-800 text-white shadow-sm"
                    : "bg-zinc-950/40 border-zinc-800/80 text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {filter} tickets
              </button>
            ))}
          </div>

          <button
            onClick={fetchMessages}
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5"
          >
            Refresh database
          </button>
        </div>

        {/* Tickets container */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
            <Loader2 className="h-10 w-10 text-emerald-400 animate-spin" />
            <p className="text-sm text-zinc-400">Querying support tickets...</p>
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-16 text-center flex flex-col items-center gap-2">
            <Info className="h-10 w-10 text-zinc-500" />
            <p className="text-sm font-semibold text-white">No tickets found</p>
            <p className="text-xs text-zinc-500">There are no messages matching the active filter.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filteredMessages.map((msg) => {
              const isMutating = mutatingId === msg.id || isPending
              return (
                <div 
                  key={msg.id} 
                  className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col gap-4"
                >
                  {/* Status header strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800/60 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-white">{msg.name}</span>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">
                        {msg.reason || 'General Inquiry'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
                        msg.status === 'new'
                          ? 'text-red-400 bg-red-500/10 border border-red-500/20'
                          : msg.status === 'replied'
                          ? 'text-amber-400 bg-amber-500/10 border border-amber-500/20'
                          : 'text-zinc-400 bg-zinc-800/50 border border-zinc-700/35'
                      }`}>
                        {msg.status}
                      </span>
                    </div>
                  </div>

                  {/* Body query */}
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed whitespace-pre-line text-left">
                    {msg.message}
                  </p>

                  {/* Meta stats and action buttons */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-zinc-800/60 text-zinc-500 text-[10px] font-mono">
                    <div className="flex flex-wrap gap-4">
                      {msg.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5" />
                          {msg.email}
                        </span>
                      )}
                      {msg.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {msg.phone}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {new Date(msg.created_at).toLocaleString()}
                      </span>
                    </div>

                    {/* Actions status setter */}
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] uppercase font-bold text-zinc-500">Mark status:</span>
                      <button
                        disabled={isMutating}
                        onClick={() => handleUpdateStatus(msg.id, 'new')}
                        className={`px-2 py-1 rounded-md border text-[9px] font-bold cursor-pointer ${
                          msg.status === 'new'
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-300'
                            : 'bg-zinc-950/40 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        New
                      </button>
                      <button
                        disabled={isMutating}
                        onClick={() => handleUpdateStatus(msg.id, 'replied')}
                        className={`px-2 py-1 rounded-md border text-[9px] font-bold cursor-pointer ${
                          msg.status === 'replied'
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-300'
                            : 'bg-zinc-950/40 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        Replied
                      </button>
                      <button
                        disabled={isMutating}
                        onClick={() => handleUpdateStatus(msg.id, 'closed')}
                        className={`px-2 py-1 rounded-md border text-[9px] font-bold cursor-pointer ${
                          msg.status === 'closed'
                            ? 'bg-zinc-800 border-zinc-700 text-zinc-300'
                            : 'bg-zinc-950/40 border-zinc-800 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        Closed
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 bg-zinc-950/20 text-center text-xs text-zinc-500 mt-10">
        &copy; {new Date().getFullYear()} Study With Devanshu Sir. Admin Command Vault.
      </footer>
    </div>
  )
}
