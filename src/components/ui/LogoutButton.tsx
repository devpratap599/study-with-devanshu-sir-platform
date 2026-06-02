'use client'

import React, { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { logoutAction } from '@/lib/actions/auth'
import { LogOut, Loader2 } from 'lucide-react'

/**
 * Universal, highly interactive Logout Button component.
 * Can be imported and dropped into any Sidebar, Navbar, or dashboard page.
 */
export function LogoutButton({ className = '' }: { className?: string }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  async function handleLogout() {
    startTransition(async () => {
      try {
        await logoutAction()
        router.refresh() // Flush router cache
        router.push('/login')
      } catch (err) {
        console.error('Logout failed:', err)
      }
    })
  }

  return (
    <button
      onClick={handleLogout}
      disabled={isPending}
      className={`flex items-center gap-2 py-2 px-3 rounded-lg text-sm font-medium text-zinc-400 hover:text-red-400 hover:bg-red-500/5 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer ${className}`}
      title="Sign out of your session"
    >
      {isPending ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <LogOut className="h-4 w-4" />
      )}
      <span>{isPending ? 'Logging out...' : 'Sign Out'}</span>
    </button>
  )
}
