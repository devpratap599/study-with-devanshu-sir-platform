import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { 
  Sparkles, 
  Check, 
  Mail, 
  MessageSquare, 
  ArrowRight, 
  Lock,
  Zap, 
  HelpCircle 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Premium CS & IT Notes | Devanshu Sir",
  description: "Upgrade to premium worksheets, PPT resources, custom RAG AI tutor, and CBSE question paper generators curated by Devanshu Sir.",
};

export default function PremiumPage() {
  const adminEmail = "devanshu.bps599@gmail.com";
  const whatsappUrl = "https://wa.me/919999999999?text=Hello%20Devanshu%20Sir,%20I%20would%20like%20to%20request%20Premium%20access%20keys%20for%20my%20account.";

  const studentFeatures = [
    "Premium Handwritten Chapter Notes & PDFs",
    "High-Yield Solved Board-Style Worksheets",
    "Personalized RAG AI Tutor (24/7 custom doubts)",
    "Chapter-wise Quick Revision Formula Sheets",
    "Detailed Answer-Writing Key Checklists"
  ];

  const teacherFeatures = [
    "School-formatted descriptive Worksheets",
    "Class Presentation slides (PPTs) for all units",
    "Bhagirath Public School format Lesson Plans",
    "Custom CBSE Question Paper generator controls",
    "Direct exam marking scheme builders"
  ];

  const faqs = [
    {
      q: "Premium account subscription access kaise milega?",
      a: "Aap email ya WhatsApp message bhej kar humse sample access key request kar sakte hain. Keys receive hone ke baad admin direct settings panel se user accounts update karenge."
    },
    {
      q: "Kya website par direct credit card ya payment gateway setup hai?",
      a: "Nahi, transaction security aur high compliance fee save karne ke liye direct online gateway setup nahi kiya gaya hai. Pricing checks aur activation setup direct personal communication se handles hote hain."
    },
    {
      q: "Request bhejne ke baad premium activate hone me kitna time lagta hai?",
      a: "WhatsApp validation ke baad generic verification steps me only 10-30 minutes lagte hain. Setup verify hone par admin instant account profile state 'is_active' enable karte hain."
    },
    {
      q: "Teacher resources tier aur Student Premium tier me kya difference hai?",
      a: "Student tier focused hai learning dashboards aur AI RAG tutors par. Teacher tier custom lesson builders, descriptive PPT presentations, and offline question paper generators select karne ke rules provide karta hai."
    },
    {
      q: "Kya free resource preview registers available hain?",
      a: "Haan, simple syllabus checklists, basic coding lab sandbox playgrounds aur free notes category files registry validation without premium access allow karti hain."
    }
  ];

  return (
    <div className="relative min-h-screen text-zinc-800 font-sans flex flex-col justify-between overflow-x-hidden bg-white">
      <PageBackground />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10 w-full">
        {/* Header Hero */}
        <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-600 text-xs font-extrabold uppercase tracking-wide">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            Premium Reserve
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Premium Board-Ready <span className="gradient-text">Resources</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Descriptive worksheets, slides (PPTs), personalized RAG AI tutor aur lesson builders tak unlock access paayein. Easy Hinglish board guidelines keys ke saath.
          </p>
        </div>

        {/* Two Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          
          {/* Student Premium Card */}
          <GlassPanel hoverGlow className="flex flex-col justify-between border-zinc-200/80 p-8 shadow-md">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600">
                  Student Tier
                </span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">
                Student Premium
              </h3>
              
              <p className="text-xs text-zinc-500 mt-1">
                Designed for Class 9-12 scholars wanting board checker strategy inputs.
              </p>

              <ul className="flex flex-col gap-3 mt-6">
                {studentFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600">
                    <Check className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-500/10"
              >
                <MessageSquare className="w-4 h-4" />
                Request Student Key via WhatsApp
              </a>
            </div>
          </GlassPanel>

          {/* Teacher Premium Card */}
          <GlassPanel hoverGlow className="flex flex-col justify-between border-zinc-200/80 p-8 shadow-md bg-zinc-50/50">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-600">
                  Teacher Tier
                </span>
              </div>
              
              <h3 className="text-xl sm:text-2xl font-black text-zinc-900">
                Teacher Premium
              </h3>
              
              <p className="text-xs text-zinc-500 mt-1">
                Designed for secondary school educators to streamline worksheets & lessons.
              </p>

              <ul className="flex flex-col gap-3 mt-6">
                {teacherFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-600">
                    <Check className="w-4.5 h-4.5 text-violet-500 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-100 flex flex-col gap-3">
              <a
                href={`mailto:${adminEmail}?subject=Teacher%20Premium%20Upgrade%20Key%20Inquiry`}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 bg-zinc-900 text-white hover:bg-zinc-800 rounded-xl text-xs font-bold transition-all shadow-md"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                Inquire Teacher Key via Email
              </a>
            </div>
          </GlassPanel>
        </div>

        {/* Manual Activation Flow Steps */}
        <section className="mb-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 font-mono">
              Simple Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Manual Activation Process
            </h2>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1">
              Follow these simple checkpoints to upgrade your user account role features.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-left">
            {[
              { num: "01", title: "WhatsApp / Email", desc: "WhatsApp key link request ya profile update details email bhejien." },
              { num: "02", title: "Verify Account", desc: "Devanshu Sir direct requirements check aur plans specifications discuss karenge." },
              { num: "03", title: "Admin Activation", desc: "Admin dashboard se instant user profiles validation status updates select hogi." },
              { num: "04", title: "Resources Unlocked", desc: "Syllabus notes PDFs downloader keys aur RAG AI widgets instantly verify ho jayengi." }
            ].map((step, idx) => (
              <div key={idx} className="glass-card premium-border p-5 border-zinc-200/80 flex flex-col gap-2">
                <span className="text-xs font-extrabold text-emerald-500 font-mono">{step.num}</span>
                <h4 className="text-sm font-bold text-zinc-900">{step.title}</h4>
                <p className="text-[11px] text-zinc-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs Accordion Grid */}
        <section className="max-w-3xl mx-auto mb-12">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 font-mono">
              Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="glass-card premium-border p-6 border-zinc-200/80 shadow-sm text-left">
                <h4 className="text-sm font-bold text-zinc-900 mb-2 flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-zinc-500 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
