'use client'

import React, { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { registerAction } from '@/lib/actions/auth'
import { User, Mail, Lock, ShieldAlert, Sparkles, Loader2, GraduationCap, Briefcase } from 'lucide-react'

/**
 * Premium Register Page for the Study with Devanshu Sir platform.
 * Supports role toggling ('STUDENT' vs 'TEACHER') with premium glassmorphism styling.
 */
export default function RegisterPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [selectedRole, setSelectedRole] = useState<'STUDENT' | 'TEACHER'>('STUDENT')
  const [isPending, startTransition] = useTransition()

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSuccessMessage(null)

    const formData = new FormData(e.currentTarget)
    formData.set('role', selectedRole)

    const password = formData.get('password') as string
    const confirmPassword = formData.get('confirmPassword') as string

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    startTransition(async () => {
      try {
        const result = await registerAction(formData)
        if (result?.error) {
          setError(result.error)
        } else if (result?.success) {
          if (result.sessionActive && result.redirectUrl) {
            // User was automatically logged in, redirect them
            router.push(result.redirectUrl)
          } else {
            // Email verification required
            setSuccessMessage(result.message || 'Registration successful! Please check your inbox.')
          }
        }
      } catch (err) {
        setError('A network error occurred. Please try again.')
      }
    })
  }

  // If successfully registered and waiting for email confirmation
  if (successMessage) {
    return (
      <div className="flex flex-col items-center gap-6 text-center py-4">
        <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-bounce">
          <Sparkles className="h-8 w-8 text-emerald-400" />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-white">
            Verify Your Email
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
      {/* Branding Header */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Create Account
        </h1>
        <p className="text-sm text-zinc-400">
          Sign up to begin your personalized learning journey.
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

      {/* Registration Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Role Toggle Tabs */}
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            I am registering as a
          </span>
          <div className="grid grid-cols-2 gap-2 bg-zinc-950/60 border border-zinc-800 rounded-xl p-1">
            <button
              type="button"
              disabled={isPending}
              onClick={() => setSelectedRole('STUDENT')}
              className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                selectedRole === 'STUDENT'
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <GraduationCap className="h-4 w-4" />
              Student
            </button>
            <button
              type="button"
              disabled={isPending}
              onClick={() => setSelectedRole('TEACHER')}
              className={`flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                selectedRole === 'TEACHER'
                  ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              Teacher
            </button>
          </div>
        </div>

        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400" htmlFor="fullName">
            Full Name
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-3.5 h-5 w-5 text-zinc-500" />
            <input
              id="fullName"
              name="fullName"
              type="text"
              placeholder="Devanshu Sir"
              required
              disabled={isPending}
              className="w-full bg-zinc-950/60 border border-zinc-800 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 disabled:opacity-50"
            />
          </div>
        </div>

        {/* Email Address */}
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

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400" htmlFor="password">
            Password
          </label>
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

        {/* Confirm Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-zinc-400" htmlFor="confirmPassword">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-3.5 h-5 w-5 text-zinc-500" />
            <input
              id="confirmPassword"
              name="confirmPassword"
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
              Registering Account...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              Create Account
            </>
          )}
        </button>
      </form>

      {/* Redirect back to Login */}
      <div className="text-center text-sm text-zinc-500">
        Already have an account?{' '}
        <Link 
          href="/login" 
          className="text-emerald-400 font-medium hover:text-emerald-300 hover:underline transition-colors"
        >
          Sign In
        </Link>
      </div>
    </div>
  )
}
