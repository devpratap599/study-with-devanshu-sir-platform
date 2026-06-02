import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { 
  ArrowLeft, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  BookOpen, 
  HelpCircle,
  Play,
  Award,
  Lock,
  ArrowRight
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { getLessonsByCourseSlug } from "@/lib/actions/lessons";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  
  const titles: Record<string, string> = {
    "class-9-it": "Class 9 IT — Strong Foundation | Devanshu Sir",
    "class-10-it": "Class 10 IT 402 — Board Exam Ready | Devanshu Sir",
    "class-11-cs": "Class 11 CS — Python Logic Building | Devanshu Sir",
    "class-12-cs": "Class 12 CS 083 — Score-Focused Revision | Devanshu Sir",
  };

  const descriptions: Record<string, string> = {
    "class-9-it": "Build strong computer foundations, data entry skills, spreadsheets, and employability basics.",
    "class-10-it": "Master advanced document styles, mail merge, macros, relational database structures, web security and board strategies.",
    "class-11-cs": "Focus on dry-running nested loops, list manipulations, tuples, dictionaries, and algorithm logic.",
    "class-12-cs": "Get board-focused walkthroughs of Python file handling, stacks, SQL queries, joins, and networking protocols.",
  };

  return {
    title: titles[slug] || "CBSE Course Details | Devanshu Sir",
    description: descriptions[slug] || "Explore details and exam syllabus for computer science and IT.",
  };
}

export default async function CourseDetailPage({ params }: PageProps) {
  const { slug } = await params;

  const validSlugs = ["class-9-it", "class-10-it", "class-11-cs", "class-12-cs"];
  if (!validSlugs.includes(slug)) {
    notFound();
  }

  // Fetch dynamic lessons from backend action
  const lessons = await getLessonsByCourseSlug(slug);

  // Define structured data for each class course page
  const courseData: Record<string, any> = {
    "class-9-it": {
      title: "Class 9 IT — Strong Foundation for Digital Skills",
      subtitle: "Get comfortable with basic digital tools and general communication skills.",
      whyMatters: "IT 402 starts here. Digital documentation aur spreadsheet design aage chalke real-world projects aur higher classes me bohot use hote hain.",
      chapters: [
        { name: "Part A: Employability Skills", topics: ["Communication Skills", "Self-Management Skills", "ICT Skills", "Entrepreneurial Skills", "Green Skills"] },
        { name: "Part B: Subject Specific Skills", topics: ["Introduction to IT-ITeS Industry", "Data Entry & Keyboarding Skills", "Digital Documentation", "Electronic Spreadsheet", "Digital Presentation"] }
      ],
      mistakes: [
        "Neglecting keyboarding mechanics (touch typing layouts are rarely practiced).",
        "Mixing up relative vs absolute addressing syntax in Spreadsheets.",
        "Confusing page margins with page indent spacing options."
      ],
      strategy: "Focus heavily on learning keyboard shortcuts and formatting options. Practical exams me format accuracy check hoti hai."
    },
    "class-10-it": {
      title: "Class 10 IT 402 — Board Exam Ready Preparation",
      subtitle: "Focus on scoring a perfect 100/100 in your first board IT exam.",
      whyMatters: "Class 10 board exam me score maintain karne ke liye IT 402 ek critical subject hai. Answer writing me precise keywords score unlock karte hain.",
      chapters: [
        { name: "Unit 1: Digital Documentation (Advanced)", topics: ["Create and Apply Styles in documents", "Insert and use images in documents", "Create and use templates", "Use Mail Merge for bulk mailing"] },
        { name: "Unit 2: Electronic Spreadsheet (Advanced)", topics: ["Analyze data using Consolidation & Subtotals", "Link data across multiple sheets", "Share and review spreadsheets", "Create and use Macros to automate tasks"] },
        { name: "Unit 3: Database Management System", topics: ["Relational Database concepts", "Create tables and write basic SQL Select queries", "Formulate table relationships", "Design Forms and Reports"] },
        { name: "Unit 4: Web Applications and Security", topics: ["Working with Accessibility options", "Networking fundamentals & client-server protocols", "Blog posting and transactional sites", "Workplace safety and security rules"] }
      ],
      mistakes: [
        "Writing vague essay-type answers instead of step-by-step SQL queries or mail merge processes.",
        "Confusing Primary Key vs Foreign Key functional constraints in database tables.",
        "Forgetting macro syntax rules in Spreadsheets."
      ],
      strategy: "Board checker wants technical terms like 'Mail Merge', 'Styles', 'Tuple' and 'Relation'. Bullet points me stepwise answers likho."
    },
    "class-11-cs": {
      title: "Class 11 Computer Science — Python Logic Building",
      subtitle: "Pehle logic samjho, syntax baad me easy ho jayega.",
      whyMatters: "Class 11 CS forms the foundation of Python programming. Coding memory card se nahi, logic aur tracing sheets se sikhi jaati hai.",
      chapters: [
        { name: "Unit 1: Computer Systems and Organisation", topics: ["Basic computer organization & memory types", "Boolean logic (AND, OR, NOT gates)", "Number Systems (Binary, Octal, Hexadecimal)", "Encoding schemes (ASCII, ISCII, UNICODE)"] },
        { name: "Unit 2: Computational Thinking and Programming - 1", topics: ["Introduction to Problem Solving", "Python Variables, Keywords, & Data Types", "Flow Control (Conditional branching & Loop structures)", "Strings, Lists, Tuples, & Dictionaries operations"] },
        { name: "Unit 3: Society, Law and Ethics", topics: ["Digital Footprints and Digital Citizenship", "Cybercrime prevention and licensing structures", "E-waste management & environment laws"] }
      ],
      mistakes: [
        "Confusing local variable scope checks with global variables in Python loops.",
        "IndexError during string/list slicing bounds checks.",
        "Mutable data types (like Lists) properties vs Immutable (like Tuples)."
      ],
      strategy: "Python concepts ko dry-run karo. Tracing outputs (loops matching) are highly tested in exam blocks."
    },
    "class-12-cs": {
      title: "Class 12 Computer Science 083 — Score-Focused Revision",
      subtitle: "Master File Handling, Stack Data Structures, SQL Joins & Networking.",
      whyMatters: "Class 12 Boards need high accuracy. Python data structures, file reads, SQL commands aur networking tables generate 70 marks of board checks.",
      chapters: [
        { name: "Unit 1: Computational Thinking and Programming - 2", topics: ["Functions (Scope, Parameters, Return values)", "File Handling (Text files, Binary files, CSV files)", "Data Structure (Stack using Lists)"] },
        { name: "Unit 2: Computer Networks", topics: ["Evolution of networking & topologies", "Transmission media & network protocols (TCP, IP, HTTP)", "Web services & cybersecurity threats"] },
        { name: "Unit 3: Database Management", topics: ["Relational Database concepts & keys", "SQL commands (DDL, DML commands & Joins)", "Python connectivity with SQL Database (mysql.connector)"] }
      ],
      mistakes: [
        "Forgetting to write pickle.load() inside try-except block when checking End-Of-File (EOFError) in binary files.",
        "Mixing DDL commands (CREATE, ALTER) with DML commands (INSERT, UPDATE) in SQL questions.",
        "Incorrect syntax on SQL 'GROUP BY' when combining it with 'HAVING' clauses."
      ],
      strategy: "Practice exact output questions on functions, SQL commands with GROUP BY, and Stack push/pop algorithms. Keywords fetch marks."
    }
  };

  const details = courseData[slug];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Navigation Breadcrumb */}
        <Link 
          href="/courses" 
          className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-500 hover:text-emerald-600 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
          Back to Courses
        </Link>

        {/* Hero Section */}
        <div className="flex flex-col gap-4 text-left max-w-4xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 text-xs font-extrabold uppercase tracking-wide w-fit">
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            CBSE Syllabus Detailed Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            {details.title}
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base leading-relaxed max-w-2xl">
            {details.subtitle}
          </p>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Syllabus & Units (2 cols wide on desktop) */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <GlassPanel hoverGlow className="border-zinc-200/80 shadow-md">
              <h2 className="text-xl font-extrabold text-zinc-900 mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                Syllabus & Units Covered
              </h2>

              <div className="flex flex-col gap-6">
                {details.chapters.map((chap: any, idx: number) => (
                  <div key={idx} className="border-l-2 border-emerald-500/30 pl-4 py-1">
                    <h3 className="text-base font-bold text-zinc-900 mb-3">{chap.name}</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {chap.topics.map((topic: string, tIdx: number) => (
                        <li key={tIdx} className="flex items-start gap-2 text-xs text-zinc-600">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </GlassPanel>

            {/* Dynamic Lesson List */}
            <GlassPanel hoverGlow className="border-zinc-200/80 shadow-md">
              <h2 className="text-xl font-extrabold text-zinc-900 mb-6 flex items-center gap-2">
                <Play className="w-5 h-5 text-emerald-500" />
                Available Chapter Lessons ({lessons.length})
              </h2>
              {lessons.length > 0 ? (
                <div className="flex flex-col gap-4">
                  {lessons.map((lesson) => (
                    <div key={lesson.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-zinc-50/50 border border-zinc-200/50 gap-4 hover:bg-zinc-100/50 transition-all">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-extrabold text-zinc-400 uppercase tracking-wider">{lesson.unit || "Lesson"}</span>
                        <h4 className="text-sm font-bold text-zinc-900 flex items-center gap-1.5">
                          {lesson.is_premium && <Lock className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                          {lesson.title}
                        </h4>
                        {lesson.description && (
                          <p className="text-xs text-zinc-500 max-w-xl">{lesson.description}</p>
                        )}
                      </div>
                      <div className="shrink-0 flex items-center">
                        {lesson.is_premium ? (
                          <Link 
                            href="/premium"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-500 text-zinc-950 hover:bg-amber-400 transition-all shadow-sm"
                          >
                            <Lock className="w-3.5 h-3.5" />
                            Premium Locked
                          </Link>
                        ) : (
                          <Link
                            href="/notes"
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-zinc-900 text-white hover:bg-zinc-800 transition-all shadow-sm"
                          >
                            View Notes
                            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
                          </Link>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-zinc-500 italic">No specific lessons uploaded yet. Stay tuned!</p>
              )}
            </GlassPanel>

            <GlassPanel hoverGlow className="border-zinc-200/80 shadow-md bg-zinc-50/50">
              <h2 className="text-xl font-extrabold text-zinc-900 mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                Board Exam Evaluation Strategy
              </h2>
              <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                {details.strategy}
              </p>
            </GlassPanel>
          </div>

          {/* Right Column: Mistakes & Prep CTAs (1 col wide) */}
          <div className="flex flex-col gap-8">
            {/* Common Mistakes Card */}
            <GlassPanel hoverGlow className="border-red-200/80 shadow-md bg-red-50/10">
              <h2 className="text-lg font-bold text-zinc-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                Common Student Mistakes
              </h2>
              <ul className="flex flex-col gap-3.5">
                {details.mistakes.map((mistake: string, mIdx: number) => (
                  <li key={mIdx} className="flex gap-2.5 items-start text-xs text-zinc-600">
                    <div className="h-1.5 w-1.5 rounded-full bg-red-500 shrink-0 mt-1.5" />
                    <span className="leading-normal">{mistake}</span>
                  </li>
                ))}
              </ul>
            </GlassPanel>

            {/* Why it Matters Context */}
            <GlassPanel hoverGlow className="border-zinc-200/80 shadow-md">
              <h2 className="text-lg font-bold text-zinc-900 mb-2">
                Why this Syllabus Matters
              </h2>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {details.whyMatters}
              </p>
            </GlassPanel>

            {/* Resources CTA Widgets */}
            <div className="flex flex-col gap-4">
              <Link
                href="/notes"
                className="w-full bg-zinc-900 text-white font-bold p-4 rounded-2xl text-xs sm:text-sm flex items-center justify-between hover:bg-zinc-800 transition-all shadow-md group"
              >
                <span>Read Notes & Formulae</span>
                <BookOpen className="w-4 h-4 group-hover:scale-110 transition-transform text-emerald-400" />
              </Link>
              <Link
                href="/practice"
                className="w-full bg-emerald-500 text-zinc-950 font-bold p-4 rounded-2xl text-xs sm:text-sm flex items-center justify-between hover:bg-emerald-400 transition-all shadow-md group animate-pulseGlow"
              >
                <span>Practice Topic MCQs</span>
                <Play className="w-4 h-4 group-hover:scale-110 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom CTA Block */}
        <section className="text-center max-w-3xl mx-auto py-12 mt-8">
          <div className="bg-zinc-50 border border-zinc-200/80 rounded-3xl p-8 flex flex-col items-center gap-4">
            <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
              Board-level Answer Writing Skills develop karna hai?
            </h2>
            <p className="text-zinc-500 text-xs max-w-md">
              Devanshu Sir ki customized worksheets aur tests se logic build karo aur code syntax ki silly errors avoid karo.
            </p>
            <Link
              href="/premium"
              className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl transition-all text-xs"
            >
              Get Premium Access Keys
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
