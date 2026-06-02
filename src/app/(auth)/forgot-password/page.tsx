'use client'

import React, { useState, useTransition } from 'react'
import Link from 'next/link'
import { forgotPasswordAction } from '@/lib/actions/auth'
import { Mail, ShieldAlert, Sparkles, Loader2, KeyRound } from 'lucide-react'

/**
 * Premium Forgot Password Page for the Study with Devanshu Sir platform.
 * Triggers password recovery via forgotPasswordAction server action.
 */
export default function ForgotPasswordPage() {
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)

    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      try {
        const result = await forgotPasswordAction(formData)
        if (result?.error) {
          setError(result.error)
        } else if (result?.success) {
          setSuccessMessage(result.message || 'Password reset link sent!')
        }
      } catch (err) {
        setError('A network error occurred. Please try again.')
      }
    })
  }

  if (successMessage) {
    return (
      <div className="flex flex-col items-center gap-6 text-center py-4">
        <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-bounce">
          <Sparkles className="h-8 w-8 text-emerald-400" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Link Sent!
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
            {successMessage}
          </p>
        </div>
        <Link 
          href="/login" 
          className="w-full bg-zinc-950/60 border border-zinc-800 hover:border-zinc-700 font-semibold rounded-xl py-3 mt-4 text-sm text-white hover:bg-zinc-900/60 active:scale-[0.99] transition-all flex items-center justify-center cursor-pointer"
        >
          Return to Login
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <KeyRound className="h-6 w-6 text-black" />
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white mt-2">
          Reset Password
        </h1>
        <p className="text-sm text-zinc-400 max-w-xs">
          Enter your email address and we will send you a password recovery link.
        </p>
      </div>

      {/* Error Panel */}
      {error && (
        <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/20 rounded-xl p-4 animate-fadeIn">
          <ShieldAlert className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
          <div className="text-sm text-red-200 leading-relaxed">
            {error}
          </div>
        </div>
      )}

      {/* Form */}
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

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-semibold rounded-xl py-3 mt-2 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50"
        >
          {isPending ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Sending Link...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Send Recovery Link
            </>
          )}
        </button>
      </form>

      {/* Back to Login Link */}
      <div className="text-center text-sm">
        <Link 
          href="/login" 
          className="text-zinc-400 hover:text-white transition-colors"
        >
          Back to Sign In
        </Link>
      </div>
    </div>
  )
}
