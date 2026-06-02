import React from "react";
import { require_auth, requireTeacherPremium } from "@/lib/auth";
import { getMyLessonPlansAction } from "@/lib/actions/teacher";
import LessonPlanForm from "@/components/teacher/LessonPlanForm";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";
import type { SavedLessonPlan } from "@/lib/types/lessonPlan";

export const dynamic = "force-dynamic";

export default async function LessonPlanGeneratorPage() {
  // Auth & Premium Gate
  const profile = await require_auth();
  await requireTeacherPremium(profile.id);

  // Pre-fetch history server-side
  const historyResult = await getMyLessonPlansAction();
  const initialHistory: SavedLessonPlan[] = historyResult.plans || [];

  return (
    <DashboardShell>
      <DashboardHeader
        userEmail={profile.email}
        userRole="TEACHER"
        planType="PREMIUM"
        title="Lesson Plan Architect"
      />

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
          BPS Layout Builder
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight mt-0.5">
          Lesson Plan Generator
        </h1>
        <p className="text-sm text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Design CBSE IT 402 and CS 083 class lesson plans formatted strictly to Bhagirath Public School guidelines.
        </p>
      </div>

      <LessonPlanForm initialHistory={initialHistory} />
    </DashboardShell>
  );
}
