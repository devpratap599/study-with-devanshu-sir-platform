import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  ArrowRight, 
  Check, 
  X, 
  BookOpen, 
  Video, 
  Award, 
  HelpCircle, 
  BookOpenCheck 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "CBSE CS & IT Courses | Devanshu Sir",
  description: "Class 9 se Class 12 tak Computer Science & IT ko Devanshu Sir ke easy Hinglish, logic-first aur board-focused style me seekho.",
};

export default function CoursesPage() {
  const courses = [
    {
      slug: "class-9-it",
      badge: "CBSE Class 9",
      title: "Class 9 IT Foundations",
      focus: "Digital skills, ICT basics, communication, and employability foundation.",
      topics: ["Introduction to IT-ITeS Industry", "Data Entry & Keyboarding Skills", "Digital Documentation", "Electronic Spreadsheet"],
      color: "from-blue-500 to-indigo-500"
    },
    {
      slug: "class-10-it",
      badge: "CBSE Class 10 Board",
      title: "Class 10 IT (Code 402)",
      focus: "Advanced Digital Documentation, Electronic Spreadsheets, DBMS, Web Applications & Security, and Employability Skills.",
      topics: ["Advanced Documentation (Templates & Mail Merge)", "Advanced Spreadsheet (Macros & Scenarios)", "Database Management System (SQL)", "Web Applications & Security"],
      color: "from-emerald-500 to-teal-500"
    },
    {
      slug: "class-11-cs",
      badge: "CBSE Class 11",
      title: "Class 11 Computer Science",
      focus: "Python programming fundamentals, variables, data types, operators, flow control, and core logic building.",
      topics: ["Computer Systems & Organization", "Computational Thinking & Python Programming", "Flowcharts & Pseudocode", "Lists, Tuples & Dictionaries"],
      color: "from-violet-500 to-purple-500"
    },
    {
      slug: "class-12-cs",
      badge: "CBSE Class 12 Board",
      title: "Class 12 CS (Code 083)",
      focus: "Advanced Python revision, Functions, File Handling, Data Structures, SQL, and Computer Networks.",
      topics: ["Computational Thinking & Programming-2 (File Handling)", "Computer Networks", "Database Management (SQL & Interface)", "Data Structures (Stack)"],
      color: "from-orange-500 to-amber-500"
    }
  ];

  const steps = [
    {
      num: "01",
      title: "Watch Concept",
      desc: "Hinglish lectures me logical explanation aur dry-run samjho."
    },
    {
      num: "02",
      title: "Read Notes",
      desc: "Formula sheets, sample papers aur board evaluator points dekho."
    },
    {
      num: "03",
      title: "Practice Quiz",
      desc: "Syllabus checkpoints aur topic-wise MCQs solve karo."
    },
    {
      num: "04",
      title: "Revise Mistakes",
      desc: "Score and answer checks me key definition errors correct karo."
    },
    {
      num: "05",
      title: "Premium Worksheets",
      desc: "High-yield descriptive worksheets solve karke board ready ho jao."
    }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Study With Devanshu Sir
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Choose Your CBSE <span className="gradient-text">Learning Path</span>
          </h1>
          
          <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-2xl">
            Class 9 se Class 12 tak Computer Science & IT ko Devanshu Sir ke easy Hinglish, logic-first aur board-focused style me seekho.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-2">
            {["CBSE Class 9–12", "Python", "SQL", "IT 402", "Board Exam Focused"].map((badge, idx) => (
              <span key={idx} className="px-3 py-1 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600 text-xs font-medium">
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* 4 Premium Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {courses.map((course, idx) => (
            <GlassPanel key={idx} hoverGlow className="flex flex-col justify-between border-zinc-200/80 shadow-md">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-500">
                    {course.badge}
                  </span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-black text-zinc-900 leading-tight">
                  {course.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-zinc-500 mt-2 leading-relaxed">
                  {course.focus}
                </p>

                <div className="mt-4">
                  <h4 className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Key Topics Covered:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {course.topics.map((topic, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-1.5 text-xs text-zinc-600">
                        <BookOpenCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between">
                <Link
                  href={`/courses/${course.slug}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-xl text-xs font-bold transition-all"
                >
                  Explore Course Syllabus
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </GlassPanel>
          ))}
        </div>

        {/* Recommended Learning Order */}
        <section className="mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Succeed Step-by-Step
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Recommended Learning Order
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1 max-w-md mx-auto">
              Follow this logical path designed by board check evaluators to maximize your score.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {steps.map((step, idx) => (
              <GlassPanel key={idx} hoverGlow className="text-center flex flex-col items-center gap-3 border-zinc-200/80 p-5">
                <div className="h-10 w-10 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-extrabold">
                  {step.num}
                </div>
                <h4 className="text-sm font-bold text-zinc-900">{step.title}</h4>
                <p className="text-[11px] text-zinc-500 leading-normal">{step.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* Free vs Premium comparison table */}
        <section className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-mono">
              Pricing Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Compare Features
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1">
              Upgrade manually for custom exam creators, AI chatbots, and board checklist keys.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white/70 backdrop-blur-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 bg-zinc-50/50">
                  <th className="p-4 text-xs font-extrabold text-zinc-800 uppercase tracking-wider">Features</th>
                  <th className="p-4 text-xs font-extrabold text-zinc-800 uppercase tracking-wider text-center">Free Tier</th>
                  <th className="p-4 text-xs font-extrabold text-emerald-600 uppercase tracking-wider text-center">Premium Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">Topic-wise Syllabus Checklists</td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">Digital Notes Preview</td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">Interactive Coding Lab Sandbox</td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">Handwritten Revision Notes (Private storage)</td>
                  <td className="p-4 text-center"><X className="h-4 w-4 text-zinc-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">24/7 AI Tutor (RAG verified notes)</td>
                  <td className="p-4 text-center"><X className="h-4 w-4 text-zinc-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">Teacher Lesson Plan Builder</td>
                  <td className="p-4 text-center"><X className="h-4 w-4 text-zinc-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-zinc-700">CBSE Question Paper Generator</td>
                  <td className="p-4 text-center"><X className="h-4 w-4 text-zinc-300 mx-auto" /></td>
                  <td className="p-4 text-center"><Check className="h-4 w-4 text-emerald-500 mx-auto" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="text-center max-w-3xl mx-auto py-8">
          <div className="bg-zinc-50 border border-zinc-200/80 rounded-3xl p-8 sm:p-12 flex flex-col items-center gap-4">
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 tracking-tight">
              Start Learning with Devanshu Sir
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm max-w-md">
              Create an account now to start with free chapter resources, or request a premium upgrade directly.
            </p>
            <div className="flex gap-4 mt-2">
              <Link
                href="/register"
                className="px-6 py-3 bg-emerald-500 text-zinc-950 font-bold rounded-xl hover:bg-emerald-400 transition-all text-xs flex items-center gap-1.5"
              >
                Sign Up for Free
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/premium"
                className="px-6 py-3 bg-zinc-100 border border-zinc-200 text-zinc-700 font-bold rounded-xl hover:bg-zinc-200/50 transition-all text-xs"
              >
                View Premium Plans
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
