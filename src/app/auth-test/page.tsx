import { createClient } from '@/lib/supabase/server'
import { LogoutButton } from '@/components/ui/LogoutButton'
import Link from 'next/link'
import { Shield, Sparkles, User, Key, CheckCircle, AlertTriangle, ArrowRight, ArrowLeft, CreditCard } from 'lucide-react'
import { getUserActiveSubscription } from '@/lib/auth'

// Forces fresh server-side evaluation on every visit
export const dynamic = 'force-dynamic'

/**
 * secure development-only verification page displaying current session state,
 * profile role, active state, and quick triggers to test authentication constraints safely.
 */
export default async function AuthTestPage() {
  const supabase = await createClient()
  
  // Read current user session from cookies
  const { data: { user } } = await supabase.auth.getUser()
  
  let profile = null
  let profileError = null
  let activeSub = null
  
  if (user) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    
    profile = data
    profileError = error

    if (data) {
      activeSub = await getUserActiveSubscription(user.id)
    }
  }

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 p-8 font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/15 via-zinc-950/98 to-black pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 flex flex-col gap-8">
        {/* Navigation Header */}
        <div className="flex justify-between items-center border-b border-zinc-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <Shield className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                Authentication Portal Verification Desk
              </h1>
              <p className="text-xs text-zinc-400">
                Verify session tokens, automatic profiles, RLS policies, and middleware routing.
              </p>
            </div>
          </div>
          <Link 
            href="/" 
            className="flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Site
          </Link>
        </div>

        {/* Live Session Telemetry Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Session Status */}
          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-xl p-6 flex flex-col gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Key className="h-4 w-4 text-emerald-400" />
              Supabase Session
            </h2>
            <div className="flex-1 flex flex-col justify-center">
              {user ? (
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 self-start px-2 py-1 text-xs font-medium rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="h-3 w-3" />
                    Active Session
                  </span>
                  <p className="text-xs text-zinc-400 font-mono break-all mt-1">
                    UID: {user.id}
                  </p>
                  <p className="text-xs text-zinc-400">
                    Email: {user.email}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <span className="inline-flex items-center gap-1.5 self-start px-2 py-1 text-xs font-medium rounded-md bg-zinc-800 text-zinc-400 border border-zinc-700">
                    <AlertTriangle className="h-3 w-3" />
                    No Active Session
                  </span>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                    You are currently unauthenticated. Access control limits will trigger.
                  </p>
                </div>
              )}
            </div>
            {!user && (
              <div className="flex gap-2">
                <Link 
                  href="/login" 
                  className="flex-1 bg-gradient-to-tr from-emerald-500 to-teal-400 text-black text-center py-2 text-xs font-semibold rounded-lg hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  Sign In
                </Link>
                <Link 
                  href="/register" 
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-center py-2 text-xs font-semibold rounded-lg transition-all"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Card 2: Database Profile Metadata */}
          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-xl p-6 flex flex-col gap-4 md:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <User className="h-4 w-4 text-emerald-400" />
              Automatic Profiles Creation Desk
            </h2>
            <div className="flex-1">
              {user ? (
                profile ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold text-zinc-500">Full Name</span>
                      <span className="text-sm text-white font-medium">{profile.full_name || 'N/A'}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold text-zinc-500">Database Role</span>
                      <span className="text-sm text-emerald-400 font-semibold">{profile.role}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold text-zinc-500">Account Status</span>
                      <span className={`text-sm font-semibold ${profile.is_active ? 'text-emerald-400' : 'text-red-400'}`}>
                        {profile.is_active ? 'ACTIVE (Permitted)' : 'DEACTIVATED (Locked)'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold text-zinc-500">Synchronized At</span>
                      <span className="text-xs text-zinc-400 font-mono">{new Date(profile.created_at).toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-[10px] uppercase font-bold text-zinc-500">Premium Billing Plan</span>
                      <span className={`text-sm font-semibold uppercase ${activeSub ? 'text-emerald-400' : 'text-zinc-500'}`}>
                        {activeSub ? activeSub.plan_type.replace('_', ' ') : 'FREE TIER'}
                      </span>
                    </div>
                    {activeSub && activeSub.expires_at && (
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] uppercase font-bold text-zinc-500">Subscription Expiration</span>
                        <span className="text-xs text-zinc-400 font-mono">{new Date(activeSub.expires_at).toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex flex-col gap-2">
                    <div className="font-semibold flex items-center gap-1.5">
                      <AlertTriangle className="h-4 w-4" />
                      Automatic Profile Trigger Failed or Pending
                    </div>
                    <p className="text-xs leading-relaxed text-red-200">
                      We detected a session, but no matching database profile exists under `public.profiles`. Check trigger status inside Supabase dashboard schema log.
                    </p>
                    {profileError && (
                      <code className="text-[10px] text-red-300 font-mono bg-black/40 p-2 rounded block mt-1 overflow-x-auto">
                        SQL Error: {profileError.message}
                      </code>
                    )}
                  </div>
                )
              ) : (
                <div className="h-full flex items-center justify-center text-center text-xs text-zinc-500 py-6">
                  Sign in or register to inspect automatic profile creation trigger outcomes.
                </div>
              )}
            </div>
            {user && (
              <div className="self-end border-t border-zinc-800 pt-4 w-full flex justify-end">
                <LogoutButton className="bg-zinc-800 border border-zinc-700 text-white font-semibold py-2 px-4 rounded-xl hover:bg-zinc-700" />
              </div>
            )}
          </div>
        </div>

        {/* Middleware Routing Test Desk */}
        <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-xl p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-400" />
              Interactive Middleware Access Testing Desk
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Click the dashboards below to test whether your middleware successfully allows/blocks access according to the current session role.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Student Dashboard Test */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Student Dashboard</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Accessible to: **STUDENT, TEACHER, ADMIN**
                </p>
              </div>
              <Link 
                href="/student/dashboard" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Path `/student`
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Teacher Dashboard Test */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Teacher Dashboard</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Accessible to: **TEACHER, ADMIN**
                </p>
              </div>
              <Link 
                href="/teacher/dashboard" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Path `/teacher`
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Admin Dashboard Test */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Admin Dashboard</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Accessible to: **ADMIN** only
                </p>
              </div>
              <Link 
                href="/admin/dashboard" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Path `/admin`
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Premium Subscription Access Testing Desk */}
        <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800/80 rounded-xl p-6 flex flex-col gap-6">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-emerald-400" />
              Interactive Premium Subscription Access Testing Desk
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Click the protected premium links below to verify that your subscription guards successfully allow or block (redirect to `/premium-lock`) users based on active tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Student AI Tutor */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Student AI Tutor</h3>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Requires: **STUDENT_PREMIUM, TEACHER_PREMIUM, SCHOOL, or ADMIN**
                </p>
              </div>
              <Link 
                href="/student/ai-tutor" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test AI Tutor
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Teacher Tools */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Teacher Tools Desk</h3>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Requires: **TEACHER_PREMIUM, SCHOOL, or ADMIN**
                </p>
              </div>
              <Link 
                href="/teacher/tools" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Reference Base
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Lesson Plan Generator */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Lesson Planner</h3>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Requires: **TEACHER_PREMIUM, SCHOOL, or ADMIN**
                </p>
              </div>
              <Link 
                href="/teacher/lesson-plan-generator" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Lesson Planner
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Question Paper Generator */}
            <div className="bg-zinc-950/60 border border-zinc-800 rounded-xl p-4 flex flex-col justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-white">Exam Sheet Generator</h3>
                <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                  Requires: **TEACHER_PREMIUM, SCHOOL, or ADMIN**
                </p>
              </div>
              <Link 
                href="/teacher/question-paper-generator" 
                className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline transition-all"
              >
                Test Generator
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
