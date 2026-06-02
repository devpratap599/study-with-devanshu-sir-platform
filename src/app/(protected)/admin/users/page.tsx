'use client'

import React, { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { 
  getAllUsersAction, 
  updateUserRoleAction, 
  toggleUserActiveAction,
  cancelUserSubscriptionAction,
  activatePremiumAction
} from '@/lib/actions/admin'
import { LogoutButton } from '@/components/ui/LogoutButton'
import { Shield, Users, ArrowLeft, Loader2, ShieldAlert, Sparkles, Check, Info, Calendar } from 'lucide-react'

/**
 * Premium Admin User Management Dashboard.
 * Allows managing user roles, status, and custom subscriptions in real-time.
 */
export default function AdminUsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [mutatingId, setMutatingId] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  // Load all user profiles on initial mount
  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    setLoading(true)
    setError(null)
    try {
      const result = await getAllUsersAction()
      if (result?.error) {
        setError(result.error)
      } else if (result?.users) {
        setUsers(result.users)
      }
    } catch (err) {
      setError('Failed to query user records from the database.')
    } finally {
      setLoading(false)
    }
  }

  // Handle active status toggle
  async function handleToggleActive(userId: string, currentActive: boolean) {
    setError(null)
    setSuccess(null)
    setMutatingId(userId)

    const nextActive = !currentActive
    
    startTransition(async () => {
      try {
        const result = await toggleUserActiveAction(userId, nextActive)
        if (result?.error) {
          setError(result.error)
        } else {
          setSuccess(result?.message || 'User status updated successfully.')
          // Local state update
          setUsers(prev =>
            prev.map(u => (u.id === userId ? { ...u, is_active: nextActive } : u))
          )
        }
      } catch (err) {
        setError('A network error occurred. Failed to toggle status.')
      } finally {
        setMutatingId(null)
      }
    })
  }

  // Handle role category updates
  async function handleRoleChange(userId: string, newRole: 'STUDENT' | 'TEACHER' | 'ADMIN') {
    setError(null)
    setSuccess(null)
    setMutatingId(userId)

    startTransition(async () => {
      try {
        const result = await updateUserRoleAction(userId, newRole)
        if (result?.error) {
          setError(result.error)
        } else {
          setSuccess(result?.message || 'User role successfully adjusted.')
          // Local state update
          setUsers(prev =>
            prev.map(u => (u.id === userId ? { ...u, role: newRole } : u))
          )
        }
      } catch (err) {
        setError('A network error occurred. Failed to adjust user role.')
      } finally {
        setMutatingId(null)
      }
    })
  }

  // Handle subscription adjustments (Phase 4)
  async function handleSubscriptionChange(
    userId: string, 
    nextPlan: 'FREE' | 'STUDENT_PREMIUM' | 'TEACHER_PREMIUM' | 'SCHOOL'
  ) {
    setError(null)
    setSuccess(null)
    setMutatingId(userId)

    startTransition(async () => {
      try {
        let result
        if (nextPlan === 'FREE') {
          result = await cancelUserSubscriptionAction(userId)
        } else {
          result = await activatePremiumAction(userId, nextPlan, 30) // Grant active access for 30 days
        }

        if (result?.error) {
          setError(result.error)
        } else {
          setSuccess(result?.message || 'Subscription plan adjusted successfully.')
          // Re-fetch users to populate the fresh nested subscriptions state from PostgreSQL
          await fetchUsers()
        }
      } catch (err) {
        setError('A network error occurred. Failed to update subscription.')
      } finally {
        setMutatingId(null)
      }
    })
  }

  // Resolve active plan type
  function getUserPlanType(user: any) {
    const sub = user.subscriptions && user.subscriptions.length > 0 ? user.subscriptions[0] : null
    if (!sub || sub.status !== 'ACTIVE') return 'FREE'
    if (sub.expires_at && new Date(sub.expires_at) < new Date()) return 'FREE'
    return sub.plan_type
  }

  // Utility to determine subscription badge
  function renderSubscription(user: any) {
    const sub = user.subscriptions && user.subscriptions.length > 0 ? user.subscriptions[0] : null
    if (!sub || sub.status !== 'ACTIVE') {
      return (
        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
          Free Tier
        </span>
      )
    }
    const isExpired = sub.expires_at && new Date(sub.expires_at) < new Date()
    if (isExpired) {
      return (
        <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider line-through">
          {sub.plan_type.replace('_', ' ')} (Expired)
        </span>
      )
    }

    const expiryStr = sub.expires_at ? new Date(sub.expires_at).toLocaleDateString() : 'Never'

    return (
      <div className="flex flex-col gap-0.5">
        <span className="inline-flex items-center gap-1 self-start text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-md">
          {sub.plan_type.replace('_', ' ')}
        </span>
        <span className="text-[9px] text-zinc-500 flex items-center gap-1 mt-0.5">
          <Calendar className="h-3 w-3 shrink-0" />
          Exp: {expiryStr}
        </span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-200 p-8 font-sans relative overflow-hidden flex flex-col justify-between">
      {/* Dynamic dark radial space overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/20 via-zinc-950/98 to-black pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10 flex flex-col gap-8 flex-1">
        {/* Navigation Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-zinc-800 pb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Users className="h-7 w-7 text-black" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Vault Controls</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight mt-0.5">
                User & Role Management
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
            <LogoutButton className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 font-semibold py-2.5 px-4 rounded-xl text-zinc-300 hover:text-red-400" />
          </div>
        </div>

        {/* Notifications and Error panels */}
        {error && (
          <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4 animate-fadeIn">
            <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div className="text-sm text-red-200 leading-relaxed">{error}</div>
          </div>
        )}

        {success && (
          <div className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 animate-fadeIn">
            <Check className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-sm text-emerald-200 leading-relaxed">{success}</div>
          </div>
        )}

        {/* Users Table / List */}
        <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-700/30 to-transparent" />

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
              <Loader2 className="h-10 w-10 text-emerald-400 animate-spin" />
              <p className="text-sm text-zinc-400">Loading user profiles database...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center gap-2">
              <Info className="h-10 w-10 text-zinc-500" />
              <p className="text-sm font-semibold text-white">No users found</p>
              <p className="text-xs text-zinc-500 max-w-xs leading-relaxed">
                There are currently no registered profiles inside public.profiles.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-zinc-800/80 text-zinc-500 text-xs font-bold uppercase tracking-wider">
                    <th className="pb-4 font-semibold">User Details</th>
                    <th className="pb-4 font-semibold">Security Role</th>
                    <th className="pb-4 font-semibold">Active Status</th>
                    <th className="pb-4 font-semibold">Subscription Status</th>
                    <th className="pb-4 font-semibold">Created Date</th>
                    <th className="pb-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {users.map(user => {
                    const isMutating = mutatingId === user.id || isPending
                    return (
                      <tr key={user.id} className="text-zinc-300 hover:bg-zinc-800/10 transition-colors">
                        {/* Column 1: Details */}
                        <td className="py-4">
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-white leading-normal">
                              {user.full_name || 'N/A'}
                            </span>
                            <span className="text-xs text-zinc-500 leading-normal mt-0.5">
                              {user.email || 'N/A'}
                            </span>
                          </div>
                        </td>

                        {/* Column 2: Role */}
                        <td className="py-4">
                          {user.role === 'ADMIN' ? (
                            <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider text-red-400 bg-red-500/10 border border-red-500/25 px-2.5 py-0.5 rounded-md">
                              ADMIN
                            </span>
                          ) : user.role === 'TEACHER' ? (
                            <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider text-purple-400 bg-purple-500/10 border border-purple-500/25 px-2.5 py-0.5 rounded-md">
                              TEACHER
                            </span>
                          ) : (
                            <span className="inline-flex items-center text-[10px] font-extrabold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/25 px-2.5 py-0.5 rounded-md">
                              STUDENT
                            </span>
                          )}
                        </td>

                        {/* Column 3: Status */}
                        <td className="py-4">
                          <span className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            user.is_active
                              ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                              : 'text-red-400 bg-red-500/10 border border-red-500/20'
                          }`}>
                            {user.is_active ? 'ACTIVE' : 'DISABLED'}
                          </span>
                        </td>

                        {/* Column 4: Billing Tier */}
                        <td className="py-4">
                          {renderSubscription(user)}
                        </td>

                        {/* Column 5: Created At */}
                        <td className="py-4 text-xs font-mono text-zinc-500">
                          {new Date(user.created_at).toLocaleDateString()}
                        </td>

                        {/* Column 6: Actions */}
                        <td className="py-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            {/* Role Select Dropdown */}
                            <select
                              value={user.role}
                              disabled={isMutating}
                              onChange={(e) => handleRoleChange(user.id, e.target.value as any)}
                              className="bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-300 rounded-lg p-1.5 focus:border-emerald-500/50 outline-none cursor-pointer disabled:opacity-50"
                              title="Update user profile role"
                            >
                              <option value="STUDENT">STUDENT</option>
                              <option value="TEACHER">TEACHER</option>
                              <option value="ADMIN">ADMIN</option>
                            </select>

                            {/* Plan Select Dropdown */}
                            <select
                              value={getUserPlanType(user)}
                              disabled={isMutating}
                              onChange={(e) => handleSubscriptionChange(user.id, e.target.value as any)}
                              className="bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-300 rounded-lg p-1.5 focus:border-emerald-500/50 outline-none cursor-pointer disabled:opacity-50"
                              title="Set subscription billing plan"
                            >
                              <option value="FREE">FREE TIER</option>
                              <option value="STUDENT_PREMIUM">STUDENT PREMIUM</option>
                              <option value="TEACHER_PREMIUM">TEACHER PREMIUM</option>
                              <option value="SCHOOL">SCHOOL PLAN</option>
                            </select>

                            {/* Status Toggle Switch Button */}
                            <button
                              disabled={isMutating}
                              onClick={() => handleToggleActive(user.id, user.is_active)}
                              className={`py-1.5 px-3 rounded-lg text-xs font-semibold active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 ${
                                user.is_active
                                  ? 'bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400'
                                  : 'bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400'
                              }`}
                            >
                              {isMutating && mutatingId === user.id ? (
                                <Loader2 className="h-3 w-3 animate-spin inline mr-1" />
                              ) : null}
                              {user.is_active ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      {/* Footer */}
      <footer className="border-t border-zinc-900 py-6 bg-zinc-950/20 text-center text-xs text-zinc-500 mt-10">
        &copy; {new Date().getFullYear()} Study With Devanshu Sir. Admin Command Vault.
      </footer>
    </div>
  )
}
