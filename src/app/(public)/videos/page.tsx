import React from "react";
import type { Metadata } from "next";
import { 
  Sparkles, 
  Play, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Video 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Custom inline YouTube icon SVG since lucide-react does not export it
const YoutubeIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107C0 8.053 0 12 0 12s0 3.948.502 5.837a3.003 3.003 0 0 0 2.11 2.107c1.883.51 9.388.51 9.388.51s7.505 0 9.388-.51a3.002 3.002 0 0 0 2.11-2.107C24 15.948 24 12 24 12s0-3.947-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export const metadata: Metadata = {
  title: "CBSE CS & IT Videos | Devanshu Sir",
  description: "Python, SQL, IT 402 aur board exam topics ko easy Hinglish explanation ke saath video format me seekho.",
};

export default function VideosPage() {
  const channelUrl = "https://www.youtube.com/@DevanshuSirCS";


  const videoCategories = [
    {
      title: "Class 10 IT 402 Board Lectures",
      desc: "Complete unit-wise coverage. Mail merge, templates, macro setups, SQL database commands and security controls.",
      count: "12 Lectures",
      duration: "approx 15 Hours"
    },
    {
      title: "Class 11 Python Foundations",
      desc: "Logic building from scratch. Learn flowcharts, if-else, nested loops, list operations, tuples and dict key checks.",
      count: "18 Lectures",
      duration: "approx 22 Hours"
    },
    {
      title: "Class 12 Computer Science 083",
      desc: "Detailed functions walkthrough, CSV/binary file handling, stacks implementation, and SQL relationship joins.",
      count: "24 Lectures",
      duration: "approx 30 Hours"
    },
    {
      title: "SQL & Relational Databases Series",
      desc: "Complete SQL practice from basic SELECT queries to advanced aggregate GROUP BY, HAVING, and table updates.",
      count: "8 Lectures",
      duration: "approx 10 Hours"
    },
    {
      title: "Digital Documentation & Spreadsheets",
      desc: "Practical checklists and keyboard shortcut mappings. Perfect for Class 9 and Class 10 practical board marks.",
      count: "6 Lectures",
      duration: "approx 8 Hours"
    }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/25 text-red-600 text-xs font-extrabold uppercase tracking-wide">
            <YoutubeIcon className="h-3.5 w-3.5 text-red-500" />
            Lectures Playlist
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Video Lessons by <span className="gradient-text">Devanshu Sir</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Python, SQL, IT 402 aur board exam topics ko easy Hinglish explanation ke saath video format me seekho.
          </p>
        </div>

        {/* Video Playlists Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {videoCategories.map((cat, idx) => (
            <GlassPanel key={idx} hoverGlow className="flex flex-col justify-between border-zinc-200/80 shadow-md">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 flex items-center justify-center">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
                    Playlist Category
                  </span>
                </div>
                
                <h3 className="text-base sm:text-lg font-bold text-zinc-900 leading-snug">
                  {cat.title}
                </h3>
                
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  {cat.desc}
                </p>

                <div className="flex items-center gap-4 mt-4 text-[10px] text-zinc-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Video className="w-3.5 h-3.5" />
                    {cat.count}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {cat.duration}
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100">
                <a
                  href={channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <YoutubeIcon className="w-3.5 h-3.5" />
                  Open Playlist on YouTube
                </a>
              </div>
            </GlassPanel>
          ))}
        </div>

        {/* Channel Details CTA Card */}
        <section className="max-w-4xl mx-auto mb-12">
          <div className="glass-card premium-border p-8 md:p-12 shadow-2xl relative overflow-hidden bg-zinc-950 text-white rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="absolute top-0 right-0 w-[40%] h-[100%] bg-red-600/10 blur-[100px] pointer-events-none" />
            
            <div className="max-w-2xl flex flex-col gap-4 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-red-500 font-mono">
                Official YouTube Channel
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Devanshu Sir Computer Science
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Subscribing to my channel ensures you never miss live board exam revision sessions, sample paper solving checklists, and Python coding crash courses.
              </p>
              <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400 font-mono mt-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Hinglish Explanations
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" /> 100% CBSE Aligned
                </span>
              </div>
            </div>

            <a
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 shrink-0 transition-all active:scale-95"
            >
              <YoutubeIcon className="h-5 w-5" />
              Subscribe Channel
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
