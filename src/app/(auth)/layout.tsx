import React, { Suspense } from 'react'

/**
 * Premium glassmorphism layout for all authentication pages.
 * Features HSL-curated dark space gradients, smooth background blurs,
 * and high-contrast styling tailored for educational branding.
 */
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] text-zinc-200 overflow-hidden relative font-sans">
      {/* Subtle cosmos-themed gradient overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/40 via-zinc-950/95 to-black pointer-events-none" />
      
      {/* Dynamic blurred radial nodes for depth */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />

      {/* Main card container with premium border glow */}
      <div className="w-full max-w-md p-4 relative z-10">
        <div className="bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          {/* Subtle top edge lighting */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent" />
          
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center py-12 gap-3">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
              <p className="text-sm text-zinc-400">Loading form...</p>
            </div>
          }>
            {children}
          </Suspense>
        </div>
      </div>
    </div>
  )
}

