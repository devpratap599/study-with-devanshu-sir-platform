'use client'

import React, { useState, useEffect, useTransition } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { loginAction } from '@/lib/actions/auth'
import { LogIn, Mail, Lock, ShieldAlert, Sparkles, Loader2 } from 'lucide-react'

/**
 * Premium Login Page for the Study with Devanshu Sir platform.
 * Fully interactive with status notifications, loading states, 
 * and custom-designed error panels.
 */
export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  // Dynamic Query Parameter Error Catching
  useEffect(() => {
    const err = searchParams.get('error')
    if (err === 'inactive') {
      setError('Your account is currently inactive. Please contact the administrator to restore access.')
    } else if (err === 'callback_failed') {
      setError('Security callback validation failed. Please try signing in again.')
    } else if (err === 'profile_failed') {
      setError('Failed to synchronize your user profile record. Please contact support.')
    } else if (err === 'role_failed') {
      setError('Failed to configure your account role permissions. Please contact support.')
    }
  }, [searchParams])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    
    const formData = new FormData(e.currentTarget)
    
    startTransition(async () => {
      try {
        const result = await loginAction(formData)
        if (result?.error) {
          setError(result.error)
        } else if (result?.success && result?.redirectUrl) {
          router.push(result.redirectUrl)
        }
      } catch (err) {
        setError('A connection timeout occurred. Please check your network and try again.')
      }
    })
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Branding Header */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <Sparkles className="h-6 w-6 text-black" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white mt-2">
          Welcome Back
        </h1>
        <p className="text-sm text-zinc-400">
          Sign in to access your dashboard and learning tools.
        </p>
      </div>

      {/* Error Notification Banner */}
      {error && (
        <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4 animate-fadeIn">
          <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
          <div className="text-sm text-red-200 leading-relaxed">
            {error}
          </div>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-3.5 h-5 w-5 text-zinc-500" />
            <input
              id="email"
              name="email"
              type="email"
              placeholder="name@example.com"
              required
              disabled={isPending}
              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400" htmlFor="password">
              Password
            </label>
            <Link 
              href="/forgot-password" 
              className="text-xs text-emerald-400 hover:text-emerald-300 hover:underline transition-colors"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-zinc-500" />
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              disabled={isPending}
              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-semibold rounded-xl py-3 mt-2 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Authenticating...
            </>
          ) : (
            <>
              <LogIn className="h-5 w-5" />
              Sign In
            </>
          )}
        </button>
      </form>

      {/* Redirect Link to Register */}
      <div className="text-center text-sm text-zinc-500">
        Don&apos;t have an account?{' '}
        <Link 
          href="/register" 
          className="text-emerald-400 font-medium hover:text-emerald-300 hover:underline transition-colors"
        >
          Create an account
        </Link>
      </div>
    </div>
  )
}
