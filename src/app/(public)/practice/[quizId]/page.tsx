import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Sparkles, AlertTriangle } from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getQuizForAttempt } from "@/lib/actions/practice";
import { QuizAttemptForm } from "./QuizAttemptForm";

interface PageProps {
  params: Promise<{ quizId: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  return {
    title: "Attempt Quiz | Study With Devanshu Sir",
    description: "Check your CBSE IT & Computer Science knowledge with interactive mock quizzes.",
  };
}

export default async function QuizAttemptPage({ params }: PageProps) {
  const { quizId } = await params;
  const res = await getQuizForAttempt(quizId);

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Navigation Breadcrumb */}
        <Link 
          href="/practice" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-600 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Back to Practice Desk
        </Link>

        {res.success && res.quiz && res.questions ? (
          <div className="flex flex-col gap-8">
            {/* Header Hero */}
            <div className="text-left flex flex-col gap-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide w-fit">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                Active MCQ Session
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight leading-tight">
                {res.quiz.title}
              </h1>
              {res.quiz.description && (
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-2xl">
                  {res.quiz.description}
                </p>
              )}
            </div>

            {/* Attempt Form Component */}
            <QuizAttemptForm 
              quizId={quizId} 
              title={res.quiz.title} 
              description={res.quiz.description} 
              questions={res.questions} 
            />
          </div>
        ) : (
          <div className="glass-card premium-border p-8 text-center max-w-md mx-auto shadow-md flex flex-col items-center gap-4">
            <div className="h-12 w-12 rounded-xl bg-red-50 border border-red-100 text-red-500 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-zinc-950 font-sans">
              Attempt Blocked
            </h2>
            <p className="text-xs text-zinc-500 leading-relaxed">
              {res.error || "Failed to load quiz attempt. Make sure your account permissions are active."}
            </p>
            <Link 
              href="/practice" 
              className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl text-xs transition-all mt-2"
            >
              Return to Practice list
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
