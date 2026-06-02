import React from "react";
import { require_auth, hasTeacherPremium } from "@/lib/auth";
import { redirect } from "next/navigation";
import QuestionPaperForm from "@/components/teacher/QuestionPaperForm";
import { getMyQuestionPapersAction } from "@/lib/actions/teacher";
import { DashboardShell } from "@/components/ui/DashboardShell";
import { DashboardHeader } from "@/components/ui/DashboardHeader";

export const dynamic = "force-dynamic";

export default async function QuestionPaperGeneratorPage() {
  const profile = await require_auth();
  const isPremium = await hasTeacherPremium(profile.id);

  if (!isPremium) {
    redirect("/premium-lock");
  }

  const { papers, error } = await getMyQuestionPapersAction();

  return (
    <DashboardShell>
      <DashboardHeader
        userEmail={profile.email}
        userRole="TEACHER"
        planType="PREMIUM"
        title="CBSE Exam Architect"
      />

      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 font-mono">
          Assessment Suite
        </span>
        <h1 className="text-3xl font-black text-white tracking-tight mt-0.5">
          Question Paper Generator
        </h1>
        <p className="text-sm text-zinc-400 mt-1 max-w-xl leading-relaxed">
          Generate structured, board-aligned CBSE IT 402 and CS 083 practice worksheets or test sheets.
        </p>
      </div>

      {error ? (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm font-semibold">
          Error loading history: {error}
        </div>
      ) : (
        <QuestionPaperForm initialHistory={papers || []} />
      )}
    </DashboardShell>
  );
}
