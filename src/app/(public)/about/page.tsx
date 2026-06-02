import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  Award, 
  BookOpen, 
  Heart, 
  CheckCircle2, 
  ArrowRight, 
  Layers 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "About Devanshu Sir | CS & IT Teacher",
  description: "Learn about Devanshu Sir's mission, values, and teaching philosophy of 'Logic Before Syntax' for CBSE Computer Science & IT.",
};

export default function AboutPage() {
  const philosophies = [
    {
      title: "Logic Before Syntax",
      desc: "Syntax is just standard keywords, but logic runs the program! We dry-run Python loops and build database relationships so you understand what is happening under the hood."
    },
    {
      title: "Board-focused Strategy",
      desc: "Descriptive answers need precise key terminology to secure maximum grading marks. Our chapter notes highlights what board checkers expect in final checking grids."
    },
    {
      title: "Easy Hinglish Explanation",
      desc: "Complex computing concepts, number systems, and networks are explained in a conversational mix of Hindi and English. Simple language leads to better understanding."
    },
    {
      title: "Student-first Learning",
      desc: "Every student learns at a different pace. Our platform provides basic sandboxes and premium custom RAG chatbots to support everyone's learning speed."
    }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide">
            <Heart className="h-3.5 w-3.5 text-emerald-500" />
            Biography & Philosophy
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            About <span className="gradient-text">Devanshu Sir</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Computer Science (083) aur Information Technology (IT 402) ko practical visualization se simplify karne ka mission.
          </p>
        </div>

        {/* Brand/Teacher Biography */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="flex flex-col gap-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 leading-tight">
              Devanshu Sir's Story & Mission
            </h2>
            <div className="flex flex-col gap-4 text-xs sm:text-sm text-zinc-600 leading-relaxed">
              <p>
                Namaste! I am Devanshu Sir. Over the years, I have seen secondary school students struggle with programming syntax. The root cause? Rote learning instead of understanding the core logic.
              </p>
              <p>
                Whether it is Class 9 IT foundations, Class 10 IT board preps, Class 11 programming or Class 12 CS revision, my goal is to make computers simple and interactive. 
              </p>
              <p>
                By building this EdTech workspace, I wanted to combine step-by-step Hinglish lectures with notes, quiz validations, coding sandboxes, and premium lesson plan creators for teachers.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 text-xs text-zinc-500 font-mono mt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Board Exam Evaluator Strategy
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Logic-first dry runs
              </span>
            </div>
          </div>

          <GlassPanel className="p-8 border-zinc-200/80 shadow-md bg-zinc-50/50 flex flex-col gap-4">
            <div className="h-12 w-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-950">My Commitment to You</h3>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
              &ldquo;I promise to focus on dry-running code statements line-by-line. We will not proceed to writing complex programs until you understand the memory state and index loops. Syntax is just keyboard entries; logic is how you structure solutions.&rdquo;
            </p>
            <span className="text-xs font-bold text-zinc-900 font-mono mt-1">&mdash; Devanshu Sir</span>
          </GlassPanel>
        </div>

        {/* Teaching Philosophies Grid */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Core Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              My Teaching Philosophy
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {philosophies.map((phil, idx) => (
              <GlassPanel key={idx} hoverGlow className="p-6 border-zinc-200/80 shadow-sm flex flex-col gap-3 text-left">
                <h4 className="text-base sm:text-lg font-bold text-zinc-900 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-emerald-500 shrink-0" />
                  {phil.title}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed">
                  {phil.desc}
                </p>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* Bottom CTA Block */}
        <section className="text-center max-w-3xl mx-auto py-8">
          <div className="bg-zinc-50 border border-zinc-200/80 rounded-3xl p-8 sm:p-12 flex flex-col items-center gap-4">
            <h2 className="text-2xl font-black text-zinc-900 tracking-tight">
              Ready to Ace Your CBSE Exam?
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
              Start exploring the syllabus structure, download notes previews, or get in touch for personal queries.
            </p>
            <div className="flex gap-4 mt-2">
              <Link
                href="/courses"
                className="px-6 py-3 bg-emerald-500 text-zinc-950 font-bold rounded-xl hover:bg-emerald-400 transition-all text-xs flex items-center gap-1.5"
              >
                Browse Syllabus
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 bg-zinc-100 border border-zinc-200 text-zinc-700 font-bold rounded-xl hover:bg-zinc-200/50 transition-all text-xs"
              >
                Contact Me
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
