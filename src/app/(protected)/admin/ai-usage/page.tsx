'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  Activity, 
  ArrowLeft, 
  Sparkles, 
  BarChart3, 
  Cpu, 
  Terminal, 
  ShieldAlert, 
  Loader2,
  PieChart
} from 'lucide-react'

export default function AdminAIUsagePage() {
  const [logs, setLogs] = useState([
    { id: 'log-1', user: 'Dev Sharma', model: 'gemini-1.5-flash', category: 'SQL Query Builder', promptTokens: 320, responseTokens: 180, latency: '1.2s' },
    { id: 'log-2', user: 'Priya Verma', model: 'gemini-1.5-pro', category: 'Python Loops RAG', promptTokens: 1200, responseTokens: 650, latency: '3.1s' },
    { id: 'log-3', user: 'Ritu Chaudhary', model: 'gemini-1.5-flash', category: 'Digital Documentation Doubt', promptTokens: 410, responseTokens: 120, latency: '0.8s' },
    { id: 'log-4', user: 'Sanjay Gupta', model: 'gemini-1.5-pro', category: 'Lesson Planner Generator', promptTokens: 2500, responseTokens: 1400, latency: '4.8s' },
    { id: 'log-5', user: 'Scholar 92', model: 'gemini-1.5-flash', category: 'ICT Skills General Qs', promptTokens: 210, responseTokens: 90, latency: '0.6s' }
  ])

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
              <Activity className="h-7 w-7 text-black" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono font-mono">System Monitor</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                AI Usage & Telemetry Vault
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

        {/* Telemetry stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <BarChart3 className="h-3.5 w-3.5 text-emerald-400" />
              Total API Queries
            </div>
            <div className="text-2xl font-black text-white">4,812 Calls</div>
            <div className="text-[10px] text-zinc-500 font-mono">Synced from middleware</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Cpu className="h-3.5 w-3.5 text-purple-400" />
              Tokens Consumed
            </div>
            <div className="text-2xl font-black text-white">3.4M Tokens</div>
            <div className="text-[10px] text-zinc-500 font-mono">Prompt: 2.1M / Resp: 1.3M</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              Estimated Cost
            </div>
            <div className="text-2xl font-black text-white">$4.12</div>
            <div className="text-[10px] text-zinc-500 font-mono">Optimized via caching keys</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider flex items-center gap-1">
              <ShieldAlert className="h-3.5 w-3.5 text-red-400" />
              RAG Cache Hit Rate
            </div>
            <div className="text-2xl font-black text-white">68.2%</div>
            <div className="text-[10px] text-zinc-500 font-mono">Bypasses LLM generation calls</div>
          </div>
        </div>

        {/* Categories breakups */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: category stats */}
          <div className="lg:col-span-1 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <PieChart className="h-4.5 w-4.5 text-emerald-400" />
              Syllabus Requests Split
            </h3>
            
            <div className="flex flex-col gap-3">
              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Class 10 IT 402</span>
                  <span className="font-bold text-white">62%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[62%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Class 12 Computer Science</span>
                  <span className="font-bold text-white">28%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full w-[28%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>Class 11 Computer Science</span>
                  <span className="font-bold text-white">8%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[8%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                  <span>General/Employability Skills</span>
                  <span className="font-bold text-white">2%</span>
                </div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[2%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: raw execution calls logs */}
          <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Terminal className="h-4.5 w-4.5 text-emerald-400" />
              Live Execution Trace
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800/80 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="pb-3">User</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Model</th>
                    <th className="pb-3">Tokens (P/R)</th>
                    <th className="pb-3 text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40 text-zinc-300 font-mono">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-zinc-800/10">
                      <td className="py-3 font-sans font-bold text-white">{log.user}</td>
                      <td className="py-3 text-zinc-400 font-sans">{log.category}</td>
                      <td className="py-3 text-zinc-500">{log.model}</td>
                      <td className="py-3 text-zinc-400">
                        {log.promptTokens} <span className="text-zinc-600">/</span> {log.responseTokens}
                      </td>
                      <td className="py-3 text-right text-emerald-400">{log.latency}</td>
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
