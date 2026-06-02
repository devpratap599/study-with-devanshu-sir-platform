import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  Play, 
  Award, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  Layers,
  ArrowRightLeft
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

import { getPublishedQuizPreviews } from "@/lib/actions/practice";

export const metadata: Metadata = {
  title: "CBSE CS & IT Quizzes | Devanshu Sir",
  description: "Topic-wise MCQs, instant scoring aur explanation ke saath apni preparation check karo.",
};

export default async function PracticePage() {
  const quizzes = await getPublishedQuizPreviews();

  const steps = [
    { num: "1", title: "Read Chapter Notes", desc: "Digital library se key definitions revise karo." },
    { num: "2", title: "Attempt Topic Quiz", desc: "Time limit ke under MCQs attempt karo." },
    { num: "3", title: "Review Score & Answers", desc: "Detailed evaluation sheet me mistake check karo." },
    { num: "4", title: "Repeat Until Clear", desc: "Doubt clearing RAG AI tutor use karo." }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Practice Zone
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Practice & Quizzes for <span className="gradient-text">CBSE CS and IT</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Topic-wise MCQs, instant scoring aur explanation ke saath apni preparation check karo.
          </p>

          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-5 py-2.5 mt-2 max-w-md">
            <p className="text-xs font-bold text-emerald-700 font-mono">
              💡 &ldquo;Galtiyan practice me karo, board exam me nahi.&rdquo;
            </p>
          </div>
        </div>

        {/* Quizzes list */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {quizzes.map((quiz, idx) => (
            <div key={idx} className="glass-card premium-border p-6 border-zinc-200/80 shadow-md flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{quiz.class_level || "General"}</span>
                  <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                    quiz.is_premium 
                      ? "bg-amber-500/10 border border-amber-500/25 text-amber-600" 
                      : "bg-emerald-500/10 border border-emerald-500/25 text-emerald-600"
                  }`}>
                    {quiz.is_premium ? "Premium" : "Free"}
                  </span>
                </div>
                
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 leading-snug">
                  {quiz.title}
                </h3>
                
                <p className="text-xs text-zinc-500 mt-2">
                  Topic: <strong>{quiz.topic || "Various"}</strong>
                </p>

                <div className="flex items-center gap-4 mt-4 text-[11px] text-zinc-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-500" />
                    {quiz.estimated_minutes} Min
                  </span>
                  <span className="flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
                    {quiz.question_count} Qs
                  </span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-zinc-500" />
                    {quiz.difficulty}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100">
                <Link
                  href={`/practice/${quiz.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-bold transition-all"
                >
                  Start Practice Quiz
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Practice Roadmap */}
        <section className="mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Learning Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Revision & Practice Roadmap
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={idx} className="glass-card premium-border p-5 border-zinc-200/80 flex flex-col gap-2">
                <div className="h-8 w-8 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-extrabold">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-zinc-900">{step.title}</h4>
                <p className="text-xs text-zinc-500 leading-normal">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Board exam practice tips */}
        <section className="max-w-4xl mx-auto mb-12">
          <div className="glass-card premium-border p-8 md:p-10 border-zinc-200/80 shadow-md">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 mb-4 flex items-center gap-2">
              <Award className="w-6 h-6 text-emerald-500" />
              Board Exam Preparation Tips
            </h2>
            <ul className="flex flex-col gap-4 text-xs sm:text-sm text-zinc-600 leading-relaxed list-disc pl-5">
              <li>
                <strong>Don't skip Employability Skills:</strong> Part A accounts for 10 marks in Class 10 IT 402. Score validation rules are straightforward, so study green skills and entrepreneurship models.
              </li>
              <li>
                <strong>Dry-run nested loops with values:</strong> While practicing Python questions, draw a table with values of variables on each iteration. This guarantees no syntax/logical errors in descriptive answers.
              </li>
              <li>
                <strong>Re-run failed quizzes:</strong> Mark questions where you failed and revisit your study notes library. Correcting errors before the final board checks keeps scores high.
              </li>
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
