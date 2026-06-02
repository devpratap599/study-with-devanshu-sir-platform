import React from "react";
import Link from "next/link";
import { get_current_user_profile } from "@/lib/auth";
import { LogoutButton } from "@/components/ui/LogoutButton";
import { Lock, Sparkles, ArrowLeft, Mail, CheckCircle2, XCircle } from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";

export const dynamic = "force-dynamic";

export default async function PremiumLockPage() {
  const profile = await get_current_user_profile();
  const userDashboard = profile?.role === "TEACHER" ? "/teacher/dashboard" : "/student/dashboard";

  return (
    <div className="min-h-screen text-zinc-200 flex items-center justify-center p-4 sm:p-6 font-sans relative overflow-hidden">
      <PageBackground />

      <GlassPanel hoverGlow className="w-full max-w-xl p-8 relative overflow-hidden z-10 flex flex-col items-center gap-6">
        {/* Glow accent top */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

        {/* Lock Animation with multiple rings */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-amber-500/20 blur-md animate-ping duration-1000" />
          <div className="h-16 w-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center animate-pulse">
            <Lock className="h-7 w-7 text-amber-400" />
          </div>
        </div>

        {/* Message Headers */}
        <div className="flex flex-col gap-1 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">
            Premium Reserve
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Elevate Your Study Experience
          </h1>
          <p className="text-sm text-zinc-400 max-w-sm mt-1 leading-relaxed">
            This module requires an upgraded subscription plan. Unlock complete EdTech capability.
          </p>
        </div>

        {/* Comparison Feature Grid */}
        <div className="w-full bg-zinc-950/60 border border-zinc-900 rounded-2xl p-5 text-left flex flex-col gap-3">
          <h3 className="text-xs font-bold uppercase text-zinc-500 tracking-wider">
            Plan Comparison
          </h3>
          <div className="grid grid-cols-2 gap-4 border-b border-zinc-900 pb-3">
            <div>
              <p className="text-xs text-zinc-400 font-semibold mb-2">Free Tier</p>
              <ul className="flex flex-col gap-2">
                <li className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>Syllabus AI Tutor</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>Lesson Plan Gen</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-zinc-500">
                  <XCircle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                  <span>Question Paper Gen</span>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs text-emerald-400 font-bold mb-2">Premium Tier</p>
              <ul className="flex flex-col gap-2">
                <li className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>24/7 Custom RAG Tutor</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>School Format Plans</span>
                </li>
                <li className="flex items-center gap-1.5 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>CBSE Question Papers</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-zinc-500 leading-normal">
            To activate Student Premium, Teacher Premium, or School plans, request your access key.
          </p>
        </div>

        {/* Upgrade Actions */}
        <div className="w-full flex flex-col gap-3">
          <a
            href="mailto:devanshu.bps599@gmail.com?subject=Study%20with%20Devanshu%20Sir%20-%20Subscription%20Upgrade"
            className="w-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-extrabold rounded-xl py-3.5 text-sm flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer shadow-lg shadow-emerald-500/10"
          >
            <Mail className="h-4.5 w-4.5" />
            Request Upgrade via Devanshu Sir
          </a>

          <div className="grid grid-cols-2 gap-3 mt-1.5">
            <Link
              href={userDashboard}
              className="bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs hover:text-white transition-all flex items-center justify-center gap-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Return Home
            </Link>
            <LogoutButton className="bg-zinc-950 border border-zinc-900 hover:border-red-500/10 hover:border-red-500/30 text-zinc-300 font-semibold py-2.5 rounded-xl text-xs hover:text-red-400 justify-center" />
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}
