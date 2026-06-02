'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  Database, 
  ArrowLeft, 
  Sparkles, 
  FileText, 
  RefreshCw, 
  Check, 
  Trash2, 
  Upload, 
  Layers,
  Server
} from 'lucide-react'

export default function AdminRAGDocumentsPage() {
  const [syncing, setSyncing] = useState(false)
  const [documents, setDocuments] = useState([
    { id: 'doc-1', name: 'Class 10 IT 402 Syllabus Guide.pdf', type: 'PDF Syllabus', size: '1.2 MB', vectors: '142 chunks', lastSync: '2026-06-02' },
    { id: 'doc-2', name: 'Class 12 Computer Science Marking Scheme 2026.pdf', type: 'CBSE Rubric', size: '2.4 MB', vectors: '286 chunks', lastSync: '2026-06-02' },
    { id: 'doc-3', name: 'Python Loops & Recursion dry-run handout.txt', type: 'Code Handout', size: '45 KB', vectors: '18 chunks', lastSync: '2026-05-30' },
    { id: 'doc-4', name: 'SQL Joins, Group By Cheatsheet.docx', type: 'Revision Doc', size: '120 KB', vectors: '32 chunks', lastSync: '2026-05-28' },
    { id: 'doc-5', name: 'Employability Skills Part A summary.pdf', type: 'PDF Reference', size: '920 KB', vectors: '110 chunks', lastSync: '2026-05-25' }
  ])
  const [success, setSuccess] = useState<string | null>(null)

  const handleSyncAll = () => {
    setSyncing(true)
    setTimeout(() => {
      setSyncing(false)
      setSuccess('Vector DB store sync complete. Chunks re-indexed successfully.')
      setTimeout(() => setSuccess(null), 3000)
    }, 2000)
  }

  const handleDeleteDoc = (id: string, name: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id))
    setSuccess(`Removed "${name}" from Vector Store index.`)
    setTimeout(() => setSuccess(null), 3000)
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 p-8 font-sans relative overflow-hidden flex flex-col justify-between">
      {/* Background gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-zinc-950/98 to-black pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col gap-8 flex-1">
        {/* Navigation Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800 pb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Database className="h-7 w-7 text-black" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">Knowledge Vault</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                Reference Vault & RAG Storage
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

        {/* Vector DB Telemetry Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Server className="h-3.5 w-3.5 text-emerald-400" />
              Vector Index Store
            </div>
            <div className="text-2xl font-black text-white">588 Chunks</div>
            <div className="text-[10px] text-zinc-500 font-mono">Supabase PGVector active</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-purple-400" />
              Embedding Model
            </div>
            <div className="text-2xl font-black text-white">text-embedding-3-small</div>
            <div className="text-[10px] text-zinc-500 font-mono">1536 Dimensional space</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Average Query Latency
            </div>
            <div className="text-2xl font-black text-white">42ms</div>
            <div className="text-[10px] text-zinc-500 font-mono">Cosine distance threshold: 0.78</div>
          </div>
        </div>

        {/* Action Panel and Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: File uploader mockup and Sync button */}
          <div className="lg:col-span-1 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-5">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="h-4.5 w-4.5 text-emerald-400" />
              Upload Reference File
            </h3>

            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-xs text-emerald-400">
                {success}
              </div>
            )}

            {/* Simulated upload box */}
            <div className="border border-dashed border-zinc-800 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-2 hover:border-emerald-500/50 hover:bg-emerald-500/[0.02] transition-all cursor-pointer">
              <FileText className="h-10 w-10 text-zinc-600" />
              <span className="text-xs font-bold text-zinc-300">Drag files here or Browse</span>
              <span className="text-[9px] text-zinc-500">Supports PDF, DOCX, TXT (Max 10MB)</span>
            </div>

            <div className="h-px bg-zinc-800 w-full" />

            <button
              onClick={handleSyncAll}
              disabled={syncing}
              className="bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border border-emerald-500/30 text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
            >
              {syncing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-emerald-400" />
                  Embedding Knowledge...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4" />
                  Trigger Vector DB Sync
                </>
              )}
            </button>
          </div>

          {/* Right panel: File inventory list */}
          <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-emerald-400" />
              Active Knowledge Files
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800/80 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="pb-3">File Name</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">File Size</th>
                    <th className="pb-3">Dimensions</th>
                    <th className="pb-3">Indexed On</th>
                    <th className="pb-3 text-right">Delete</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40 text-zinc-300">
                  {documents.map((doc) => (
                    <tr key={doc.id} className="hover:bg-zinc-800/10 transition-colors">
                      <td className="py-3 font-semibold text-white max-w-[180px] truncate">{doc.name}</td>
                      <td className="py-3 text-zinc-400">{doc.type}</td>
                      <td className="py-3 text-zinc-400 font-mono">{doc.size}</td>
                      <td className="py-3 font-mono text-emerald-400">{doc.vectors}</td>
                      <td className="py-3 font-mono text-zinc-500">{doc.lastSync}</td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleDeleteDoc(doc.id, doc.name)}
                          className="p-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-lg active:scale-95 transition-all cursor-pointer"
                          title="Delete reference file"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 bg-zinc-950/20 text-center text-xs text-zinc-500 mt-10">
        &copy; {new Date().getFullYear()} Study With Devanshu Sir. Admin Command Vault.
      </footer>
    </div>
  )
}
