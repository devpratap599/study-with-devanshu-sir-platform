import React from "react";
import { require_auth, requirePremium } from "@/lib/auth";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Bot, Send, Sparkles } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AITutorPage() {
  const profile = await require_auth();
  await requirePremium(profile.id);

  return (
    <DashboardShell>
      <DashboardHeader
        userEmail={profile.email}
        userRole="STUDENT"
        planType="PREMIUM"
        title="AI Personal Tutor Workspace"
      />

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-400 font-mono">
          Interactive Study Space
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2">
          AI Personal Tutor <Sparkles className="w-6 h-6 text-purple-400 animate-pulseGlow" />
        </h1>
        <p className="text-sm text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Ask questions about CBSE IT 402, Python programming, database schema structures, or network protocols to receive specialized conceptual breakdowns.
        </p>
      </div>

      <GlassPanel hoverGlow className="flex flex-col justify-between gap-6 shadow-2xl min-h-[480px]">
        {/* Chat Feed */}
        <div className="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[400px] pr-2">
          {/* Bot greeting */}
          <div className="flex gap-3.5 items-start max-w-2xl">
            <div className="h-9 w-9 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0 border border-purple-500/20">
              <Bot className="h-5 w-5 text-purple-400" />
            </div>
            <div className="bg-zinc-950/80 border border-zinc-900 p-4 rounded-2xl rounded-tl-none text-sm leading-relaxed text-zinc-300">
              Hello <span className="font-bold text-white">{profile.full_name}</span>! I am your AI Computer Science Tutor, loaded with syllabus context. I can help you with Python loops, database normalization, or network handshakes. What should we study today?
            </div>
          </div>

          {/* Student message */}
          <div className="flex gap-3.5 items-start max-w-2xl self-end justify-end">
            <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-2xl rounded-tr-none text-sm leading-relaxed text-zinc-300">
              Explain the difference between primary keys and foreign keys in SQL databases.
            </div>
            <div className="h-9 w-9 rounded-xl bg-zinc-800 flex items-center justify-center shrink-0 border border-zinc-700">
              <span className="text-xs font-bold text-white uppercase">
                {profile.full_name ? profile.full_name.slice(0, 2) : "ST"}
              </span>
            </div>
          </div>

          {/* Bot reply */}
          <div className="flex gap-3.5 items-start max-w-2xl">
            <div className="h-9 w-9 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0 border border-purple-500/20">
              <Bot className="h-5 w-5 text-purple-400" />
            </div>
            <div className="bg-zinc-950/80 border border-zinc-900 p-4 rounded-2xl rounded-tl-none text-sm leading-relaxed text-zinc-300 flex flex-col gap-2">
              <span>In SQL relational databases:</span>
              <ul className="list-disc pl-5 flex flex-col gap-2">
                <li>
                  <strong className="text-purple-400">Primary Key (PK)</strong>: A unique identifier for every row in a table. It cannot contain NULL values (e.g. <code className="bg-zinc-900 px-1 py-0.5 rounded text-xs text-white">user_id</code> inside <code className="bg-zinc-900 px-1 py-0.5 rounded text-xs text-white">profiles</code>).
                </li>
                <li>
                  <strong className="text-purple-400">Foreign Key (FK)</strong>: A field that links to a primary key in another table, enforcing referential integrity (e.g. <code className="bg-zinc-900 px-1 py-0.5 rounded text-xs text-white">user_id</code> inside <code className="bg-zinc-900 px-1 py-0.5 rounded text-xs text-white">subscriptions</code> pointing to <code className="bg-zinc-900 px-1 py-0.5 rounded text-xs text-white">profiles.id</code>).
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Input Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Ask your tutor anything..."
            className="w-full bg-zinc-950/80 border border-zinc-900 rounded-xl py-3.5 pl-4 pr-14 text-sm text-white placeholder-zinc-600 outline-none transition-all focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/20"
          />
          <button className="absolute right-2 top-2 h-9 w-9 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-500 flex items-center justify-center text-zinc-950 hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-md shadow-purple-500/10">
            <Send className="h-4.5 w-4.5" />
          </button>
        </div>
      </GlassPanel>
    </DashboardShell>
  );
}
