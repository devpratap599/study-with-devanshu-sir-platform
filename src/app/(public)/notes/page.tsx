import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  BookOpen
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ResourceGrid } from "./ResourceGrid";
import { getFreeResources, getPremiumResourcePreviews } from "@/lib/actions/resources";

interface PageProps {
  searchParams: Promise<{ grade?: string; type?: string }>;
}

export const metadata: Metadata = {
  title: "CBSE CS & IT Notes | Devanshu Sir",
  description: "Class 9 se Class 12 tak Computer Science, IT 402, Python, SQL aur board revision notes — easy Hinglish explanation ke saath.",
};

export default async function NotesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const activeGrade = params.grade || "all";
  const activeType = params.type || "all";

  const grades = [
    { label: "All Grades", value: "all" },
    { label: "Class 9 IT", value: "class-9" },
    { label: "Class 10 IT 402", value: "class-10" },
    { label: "Class 11 CS", value: "class-11" },
    { label: "Class 12 CS", value: "class-12" }
  ];

  const types = [
    { label: "All Tiers", value: "all" },
    { label: "Free Resources", value: "free" },
    { label: "Premium locked", value: "premium" }
  ];

  // Fetch from DB actions (with mocks fallback)
  const [freeResources, premiumResources] = await Promise.all([
    getFreeResources(),
    getPremiumResourcePreviews()
  ]);

  const resources = [...freeResources, ...premiumResources];

  const getFilterUrl = (gradeVal: string, typeVal: string) => {
    const parts = [];
    if (gradeVal && gradeVal !== "all") parts.push(`grade=${gradeVal}`);
    if (typeVal && typeVal !== "all") parts.push(`type=${typeVal}`);
    return parts.length > 0 ? `/notes?${parts.join("&")}` : "/notes";
  };

  const steps = [
    { title: "1. Read Notes", desc: "Start with short digital revision sheets to revise concepts." },
    { title: "2. Watch Video", desc: "Watch practical board dry-run lectures on YouTube." },
    { title: "3. Attempt Quiz", desc: "Perform multiple-choice syllabus check practices." },
    { title: "4. Solve Worksheet", desc: "Download descriptive premium papers to review mistakes." }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            CBSE Study Resources
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            CBSE CS & IT <span className="gradient-text">Notes Library</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Class 9 se Class 12 tak Computer Science, IT 402, Python, SQL aur board revision notes — easy Hinglish explanation ke saath.
          </p>
        </div>

        {/* Dynamic Filters UI */}
        <div className="flex flex-col gap-4 mb-10 max-w-4xl mx-auto">
          {/* Grade Selector Row */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold uppercase text-zinc-400 tracking-wider">Select Class Level:</span>
            <div className="flex flex-wrap gap-2">
              {grades.map((grade) => {
                const isActive = activeGrade === grade.value;
                return (
                  <Link
                    key={grade.value}
                    href={getFilterUrl(grade.value, activeType)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      isActive
                        ? "bg-zinc-900 border-zinc-900 text-white shadow-sm"
                        : "bg-white/70 border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
                  >
                    {grade.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Type Selector Row */}
          <div className="flex flex-col gap-1.5">
            <span className="text-[10px] font-extrabold uppercase text-zinc-400 tracking-wider">Select Resource Type:</span>
            <div className="flex flex-wrap gap-2">
              {types.map((type) => {
                const isActive = activeType === type.value;
                return (
                  <Link
                    key={type.value}
                    href={getFilterUrl(activeGrade, type.value)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                      isActive
                        ? "bg-emerald-500 border-emerald-500 text-zinc-950 shadow-sm"
                        : "bg-white/70 border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50"
                    }`}
                  >
                    {type.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Resources Grid */}
        <div className="mb-20 max-w-7xl mx-auto w-full">
          <ResourceGrid 
            initialResources={resources} 
            activeGrade={activeGrade} 
            activeType={activeType} 
          />
        </div>

        {/* How to Use Notes Workflow */}
        <section className="mb-20">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Study Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              How to Study Notes Efficiently
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <GlassPanel key={idx} hoverGlow className="border-zinc-200/80 p-5 flex flex-col gap-2">
                <h4 className="text-sm font-bold text-zinc-900">{step.title}</h4>
                <p className="text-xs text-zinc-500 leading-normal">{step.desc}</p>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* Board Exam Revision Strategy */}
        <section className="max-w-4xl mx-auto mb-12">
          <GlassPanel className="p-8 md:p-10 border-zinc-200/80 shadow-md">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900 mb-4 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-emerald-500" />
              Board Exam Revision Strategy
            </h2>
            <div className="flex flex-col gap-4 text-xs sm:text-sm text-zinc-600 leading-relaxed text-left">
              <p>
                <strong>1. Keyword-based answer writing:</strong> Board exam checkers match answers against a key markup sheet. Essay descriptions are ignored; technical words are rewarded.
              </p>
              <p>
                <strong>2. Trace Python loops carefully:</strong> Tracing iteration tables during your dry-run ensures you catch off-by-one errors before submission.
              </p>
              <p>
                <strong>3. Practice Relational Joins:</strong> SQL join queries, aggregate groups (like <code>GROUP BY</code>), and filter checks (like <code>HAVING</code>) are high scoring board questions.
              </p>
            </div>
          </GlassPanel>
        </section>
      </main>

      <Footer />
    </div>
  );
}
