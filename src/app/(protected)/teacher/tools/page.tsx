import React from "react";
import { require_auth, requireTeacherPremium } from "@/lib/auth";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Database, FileText, Upload } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TeacherToolsPage() {
  const profile = await require_auth();
  await requireTeacherPremium(profile.id);

  return (
    <DashboardShell>
      <DashboardHeader
        userEmail={profile.email}
        userRole="TEACHER"
        planType="PREMIUM"
        title="Reference Base & RAG Manager"
      />

      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
          Knowledge Base Controls
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight mt-0.5 flex items-center gap-2">
          Reference Base & RAG Manager
        </h1>
        <p className="text-sm text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Supply the platform's AI engine with custom textbook notes, syllabus checklists, and school resources to align generated content.
        </p>
      </div>

      <GlassPanel hoverGlow className="p-8 shadow-2xl flex flex-col gap-6">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Database className="h-5 w-5 text-emerald-400" />
          Curriculum Textbook & PDF Uploads
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Upload reference files (e.g. CBSE chapters, school question banks, IT 402/CS 083 guides). The platform indexes these files so that generators align with exact curriculum targets.
        </p>

        <div className="border-2 border-dashed border-zinc-800 rounded-xl p-12 text-center bg-zinc-950/40 flex flex-col items-center justify-center gap-4 hover:border-emerald-500/30 transition-all cursor-pointer group">
          <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-500 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all">
            <Upload className="h-8 w-8" />
          </div>
          <div>
            <p className="text-sm text-zinc-200 font-semibold group-hover:text-white transition-colors">
              Click to select files or drop here
            </p>
            <p className="text-xs text-zinc-500 mt-1">
              Supports PDF, DOCX, and TXT syllabus guides up to 25MB.
            </p>
          </div>
        </div>
      </GlassPanel>
    </DashboardShell>
  );
}
