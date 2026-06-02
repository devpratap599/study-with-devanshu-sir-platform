"use client";

import React from "react";
import Link from "next/link";
import { 
  Sparkles, 
  GraduationCap, 
  Code, 
  BookOpen, 
  ArrowRight, 
  CheckCircle2, 
  Play, 
  Mail, 
  Award, 
  ShieldCheck, 
  Zap 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";

export default function HomePage() {
  const pathways = [
    {
      classLevel: "Class 9 IT",
      title: "Class 9 IT Foundations",
      description: "Get comfortable with Digital Documentation, Spreadsheets, and ICT basics. Perfect entry point to IT concepts.",
      color: "blue",
      badge: "Class 9",
      href: "/courses/class-9-it",
      tip: "Exam Tip: Practice formatting and table creation tools."
    },
    {
      classLevel: "Class 10 IT",
      title: "Class 10 IT (Code 402)",
      description: "Master Advanced Document templates, Mail Merge, DBMS/SQL basics, and Web Applications for your first board exam.",
      color: "emerald",
      badge: "Class 10 Board",
      href: "/courses/class-10-it",
      tip: "Exam Tip: DBMS relationships and SQL queries are highly scoring."
    },
    {
      classLevel: "Class 11 CS",
      title: "Class 11 CS (Python)",
      description: "Build robust logical problem-solving foundations. Master Python flow control, loop structures, and lists.",
      color: "purple",
      badge: "Class 11",
      href: "/courses/class-11-cs",
      tip: "Exam Tip: Focus heavily on nested loops and list operations."
    },
    {
      classLevel: "Class 12 CS",
      title: "Class 12 CS (Code 083)",
      description: "Complete your board preparations. Deep-dive into Python Data Structures, Relational Databases (SQL), and Computer Networks.",
      color: "orange",
      badge: "Class 12 Board",
      href: "/courses/class-12-cs",
      tip: "Exam Tip: Practicing SQL Joins and Network protocols is a must."
    }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />

      {/* Announcement Strip */}
      <div className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 py-2.5 text-center text-xs font-bold text-zinc-950 px-4">
        📢 &ldquo;Pehle logic samjho, syntax baad me easy ho jayega.&rdquo; &mdash; Start board exam prep with Devanshu Sir today!
      </div>

      {/* Global Header */}
      <Header />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex-1 flex flex-col justify-center relative z-10 w-full">
        <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto mb-16">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold tracking-wider uppercase animate-pulseGlow"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            CBSE Class 9-12 Computer Science & IT Special
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-7xl font-black text-zinc-900 tracking-tight leading-none"
          >
            Master Computer Science & IT with{" "}
            <span className="gradient-text">Devanshu Sir</span>
          </motion.h1>

          {/* Hinglish Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-base sm:text-xl leading-relaxed max-w-2xl mt-2"
          >
            Python code ko ratna nahi, use logical visualization se feel karna hai! Clear your board exam concepts with board checker tips.
          </motion.p>

          {/* Hero CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mt-6"
          >
            <Link
              href="/register"
              className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-zinc-950 font-extrabold rounded-xl hover:bg-emerald-400 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 cursor-pointer"
            >
              Start Free Learning
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/courses"
              className="w-full sm:w-auto px-8 py-4 bg-zinc-100 border border-zinc-200 text-zinc-700 font-bold rounded-xl hover:border-zinc-300 hover:bg-zinc-200/50 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Explore Learning Paths
            </Link>
          </motion.div>

          {/* Floating Language Chips */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <span className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 text-xs font-extrabold tracking-wider uppercase shadow-sm">
              🐍 Python Programming
            </span>
            <span className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-extrabold tracking-wider uppercase shadow-sm">
              🗄️ SQL Databases
            </span>
            <span className="px-4 py-2 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 text-xs font-extrabold tracking-wider uppercase shadow-sm">
              📄 IT Code 402
            </span>
            <span className="px-4 py-2 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 text-xs font-extrabold tracking-wider uppercase shadow-sm">
              📊 Excel Spreadsheets
            </span>
          </div>
        </div>

        {/* Why This Website is Different Section */}
        <section className="my-20 w-full max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Learning Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Why Study With Devanshu Sir?
            </h2>
            <p className="text-zinc-500 text-sm mt-2 max-w-xl mx-auto">
              We focus on building strong logical problem-solving foundations rather than simple code memorization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GlassPanel hoverGlow className="flex flex-col gap-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Logic Before Syntax</h3>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Syntax is just syntax, logic runs the program! We dry-run Python loops and build network diagrams so you understand what is happening under the hood.
              </p>
            </GlassPanel>

            <GlassPanel hoverGlow className="flex flex-col gap-4">
              <div className="h-12 w-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Award className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">Board Evaluator Strategy</h3>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Board checks require specific technical keywords. Our resources show you exactly how board paper checkers grade, saving you from silly marking scheme mistakes.
              </p>
            </GlassPanel>

            <GlassPanel hoverGlow className="flex flex-col gap-4">
              <div className="h-12 w-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-zinc-900">CBSE-Aligned Roadmap</h3>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                From Class 9 IT to Class 12 Computer Science (083), our curriculum maps 100% to CBSE guidelines, making board exam syllabus revision structured.
              </p>
            </GlassPanel>
          </div>
        </section>

        {/* Pathways Section */}
        <section className="my-16 w-full max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600 font-mono">
              Class Modules
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Choose Your Learning Path
            </h2>
            <p className="text-zinc-500 text-sm mt-2 max-w-xl mx-auto">
              Select your class module to browse dedicated syllabus topics, digital revision notes, and exam practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pathways.map((path, idx) => (
              <GlassPanel
                key={idx}
                hoverGlow
                className="flex flex-col justify-between border-zinc-200 shadow-sm"
              >
                <div>
                  <span className="inline-block text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-500">
                    {path.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-zinc-900 mt-4">
                    {path.title}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    {path.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-100">
                  <div className="bg-zinc-50 border border-zinc-200/60 rounded-lg p-2.5 mb-4 text-[10px] text-zinc-600 leading-normal text-left">
                    💡 {path.tip}
                  </div>
                  <Link
                    href={path.href}
                    className="w-full inline-flex items-center justify-between px-3 py-2 bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white rounded-lg text-xs font-bold transition-all"
                  >
                    Start Course
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </GlassPanel>
            ))}
          </div>
        </section>

        {/* YouTube Video Section */}
        <section className="my-16 w-full max-w-6xl mx-auto">
          <GlassPanel className="p-8 md:p-12 shadow-2xl relative overflow-hidden bg-zinc-950 text-white rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-red-600/10 blur-[100px] pointer-events-none" />
            
            <div className="max-w-2xl flex flex-col gap-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">
                YouTube Channel
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Learn Python & SQL in Hinglish for Free
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Watch step-by-step lecture series, CBSE revision playlists, and coding tutorials on my official YouTube channel. Simple language me complex ideas solve karo.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-mono mt-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Free Playlists
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Board Q&A Reviews
                </span>
              </div>
            </div>

            <a
              href="https://www.youtube.com/@DevanshuSirCS"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-red-600 hover:bg-red-500 active:scale-95 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 shrink-0 transition-all"
            >
              <Play className="h-5 w-5" />
              Subscribe on YouTube
            </a>
          </GlassPanel>
        </section>

        {/* Premium Upgrade Segment */}
        <section className="my-16 w-full max-w-4xl mx-auto text-center">
          <div className="bg-zinc-50 border border-zinc-200 rounded-3xl p-8 md:p-12 flex flex-col items-center gap-6 shadow-sm">
            <div className="h-14 w-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
              <Zap className="h-7 w-7" />
            </div>
            <h2 className="text-3xl font-extrabold text-zinc-900 tracking-tight">
              Unlock the Ultimate EdTech Classroom Experience
            </h2>
            <p className="text-zinc-600 text-sm max-w-xl leading-relaxed">
              Get access to the premium RAG-enabled AI Tutor, school-formatted Lesson Plan Builders, and CBSE test generation engines today.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center mt-2">
              <Link
                href="/premium"
                className="w-full sm:w-auto px-6 py-3 bg-zinc-900 text-white hover:bg-zinc-800 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-1.5"
              >
                View Premium Details
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="mailto:devanshu.bps599@gmail.com?subject=Upgrade%20to%20Premium"
                className="w-full sm:w-auto px-6 py-3 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl font-bold text-sm transition-all"
              >
                Request Access Key
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
