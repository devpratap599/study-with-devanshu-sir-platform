'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { 
  CreditCard, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Key, 
  DollarSign, 
  Users, 
  Calendar,
  Plus,
  TrendingUp
} from 'lucide-react'

export default function AdminSubscriptionsPage() {
  const [promoCodes, setPromoCodes] = useState([
    { code: 'BOARD100', discount: '100% OFF (Full Access)', duration: '60 Days', uses: 12, maxUses: 50, active: true },
    { code: 'DEVANSHUSIR50', discount: '50% OFF Partner Code', duration: '365 Days', uses: 48, maxUses: 100, active: true },
    { code: 'BPSCHOOL_FREE', discount: 'BPS School License Key', duration: '180 Days', uses: 24, maxUses: 30, active: true },
    { code: 'CLASS10_EARLY', discount: 'IT 402 Starter Key', duration: '30 Days', uses: 5, maxUses: 10, active: false }
  ])
  const [newCode, setNewCode] = useState({ code: '', discount: '100% OFF (Full Access)', duration: '30 Days', maxUses: 50 })
  const [success, setSuccess] = useState<string | null>(null)

  const handleCreateCode = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCode.code) return

    setPromoCodes([
      ...promoCodes,
      {
        code: newCode.code.toUpperCase(),
        discount: newCode.discount,
        duration: newCode.duration,
        uses: 0,
        maxUses: Number(newCode.maxUses),
        active: true
      }
    ])
    setSuccess(`Promo code ${newCode.code.toUpperCase()} created successfully!`)
    setNewCode({ code: '', discount: '100% OFF (Full Access)', duration: '30 Days', maxUses: 50 })
    setTimeout(() => setSuccess(null), 3000)
  }

  const handleToggleCode = (codeStr: string) => {
    setPromoCodes(prev =>
      prev.map(c => (c.code === codeStr ? { ...c, active: !c.active } : c))
    )
  }

  const recentTransactions = [
    { id: 'TXN-9021', name: 'Dev Sharma', email: 'dev.sharma@gmail.com', method: 'Manual WhatsApp Request', date: '2026-06-02', amount: '₹999', plan: 'STUDENT_PREMIUM' },
    { id: 'TXN-8984', name: 'Priya Verma', email: 'priya10@yahoo.com', method: 'Syllabus Activation Key', date: '2026-06-01', amount: '₹0 (BOARD100)', plan: 'STUDENT_PREMIUM' },
    { id: 'TXN-8761', name: 'Sanjay Gupta', email: 'sanjay.bps@school.in', method: 'Manual Invoice activation', date: '2026-05-28', amount: '₹4,999', plan: 'SCHOOL' },
    { id: 'TXN-8541', name: 'Ritu Chaudhary', email: 'ritu.c@gmail.com', method: 'Manual Email Request', date: '2026-05-25', amount: '₹999', plan: 'STUDENT_PREMIUM' }
  ]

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
              <CreditCard className="h-7 w-7 text-black" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">Billing & Plans</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                Subscriptions & Activation Vault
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

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Gross MRR</div>
            <div className="text-2xl font-black text-white">₹31,968</div>
            <div className="text-[10px] text-emerald-400 flex items-center gap-1 font-mono">
              <TrendingUp className="h-3 w-3" />
              +12.4% vs last month
            </div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Active Students</div>
            <div className="text-2xl font-black text-white">28 Accounts</div>
            <div className="text-[10px] text-zinc-500 font-mono">Class 10-12 target</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Active Teachers</div>
            <div className="text-2xl font-black text-white">4 Accounts</div>
            <div className="text-[10px] text-zinc-500 font-mono">Lesson Planner suite active</div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-5 rounded-2xl flex flex-col gap-2">
            <div className="text-zinc-500 text-xs font-bold uppercase tracking-wider">Activation Codes</div>
            <div className="text-2xl font-black text-white">89 Used</div>
            <div className="text-[10px] text-zinc-500 font-mono">Offline / WhatsApp channels</div>
          </div>
        </div>

        {/* Create Code & Existing Codes split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Create Code Form */}
          <div className="lg:col-span-1 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="h-4.5 w-4.5 text-emerald-400" />
              Generate Access Key
            </h3>
            
            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 text-xs text-emerald-400">
                {success}
              </div>
            )}

            <form onSubmit={handleCreateCode} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Key Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CBSE2027"
                  value={newCode.code}
                  onChange={(e) => setNewCode({ ...newCode, code: e.target.value })}
                  className="bg-black border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Plan Category</label>
                <select
                  value={newCode.discount}
                  onChange={(e) => setNewCode({ ...newCode, discount: e.target.value })}
                  className="bg-black border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                >
                  <option value="100% OFF (Full Access)">100% OFF (Full Access)</option>
                  <option value="50% OFF (Hinglish Special)">50% OFF (Hinglish Special)</option>
                  <option value="School License Pack">School License Pack</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Validity Period</label>
                <select
                  value={newCode.duration}
                  onChange={(e) => setNewCode({ ...newCode, duration: e.target.value })}
                  className="bg-black border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                >
                  <option value="30 Days">30 Days</option>
                  <option value="60 Days">60 Days</option>
                  <option value="180 Days">180 Days</option>
                  <option value="365 Days">365 Days</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Max Limit uses</label>
                <input
                  type="number"
                  required
                  value={newCode.maxUses}
                  onChange={(e) => setNewCode({ ...newCode, maxUses: Number(e.target.value) })}
                  className="bg-black border border-zinc-800 rounded-xl py-2 px-3 text-xs text-zinc-200 outline-none focus:border-emerald-500"
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-tr from-emerald-500 to-teal-400 text-black text-xs font-bold py-2.5 rounded-xl mt-2 flex items-center justify-center gap-1.5 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Generate Key
              </button>
            </form>
          </div>

          {/* Existing Codes list */}
          <div className="lg:col-span-2 bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="h-4.5 w-4.5 text-emerald-400" />
              Active System Promotion Keys
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800/80 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="pb-3">Code</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">Duration</th>
                    <th className="pb-3">Uses</th>
                    <th className="pb-3">Status</th>
                    <th className="pb-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/40">
                  {promoCodes.map((codeItem) => (
                    <tr key={codeItem.code} className="hover:bg-zinc-800/10 transition-colors">
                      <td className="py-3 font-mono font-bold text-emerald-400">{codeItem.code}</td>
                      <td className="py-3 text-zinc-400">{codeItem.discount}</td>
                      <td className="py-3 text-zinc-400">{codeItem.duration}</td>
                      <td className="py-3 font-mono text-zinc-400">
                        {codeItem.uses}/{codeItem.maxUses}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                          codeItem.active
                            ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                            : 'text-red-400 bg-red-500/10 border border-red-500/20'
                        }`}>
                          {codeItem.active ? 'ACTIVE' : 'INACTIVE'}
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <button
                          onClick={() => handleToggleCode(codeItem.code)}
                          className={`text-[10px] font-bold py-1 px-2.5 rounded-md border transition-all cursor-pointer ${
                            codeItem.active
                              ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20'
                              : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20'
                          }`}
                        >
                          {codeItem.active ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Transactions log desk */}
        <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <DollarSign className="h-4.5 w-4.5 text-emerald-400" />
            Activation Audit & Transactions Log
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800/80 text-zinc-500 font-bold uppercase tracking-wider">
                  <th className="pb-3">TXN ID</th>
                  <th className="pb-3">Subscriber</th>
                  <th className="pb-3">Plan Mapped</th>
                  <th className="pb-3">Method</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/40 text-zinc-300">
                {recentTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-800/10">
                    <td className="py-3 font-mono text-zinc-500">{tx.id}</td>
                    <td className="py-3">
                      <div className="flex flex-col">
                        <span className="font-bold text-white">{tx.name}</span>
                        <span className="text-[10px] text-zinc-500">{tx.email}</span>
                      </div>
                    </td>
                    <td className="py-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">
                        {tx.plan}
                      </span>
                    </td>
                    <td className="py-3 text-zinc-400">{tx.method}</td>
                    <td className="py-3 font-bold text-white">{tx.amount}</td>
                    <td className="py-3 font-mono text-zinc-500">{tx.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
