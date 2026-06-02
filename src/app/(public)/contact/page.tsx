import React from "react";
import type { Metadata } from "next";
import { 
  Sparkles, 
  Mail, 
  MessageSquare, 
  Play, 
  Globe, 
  Phone,
  CheckCircle2 
} from "lucide-react";
import { PageBackground } from "@/components/ui/PageBackground";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Devanshu Sir | Study With Devanshu Sir",
  description: "Contact Devanshu Sir for CBSE Class 9-12 Computer Science & IT doubts, premium access keys activation, and support.",
};

export default function ContactPage() {
  const adminEmail = "devanshu.bps599@gmail.com";
  const whatsappNumber = "+91 99999 99999";
  const youtubeChannel = "@DevanshuSirCS";

  const contactCards = [
    {
      title: "Direct WhatsApp",
      value: whatsappNumber,
      desc: "Fastest response for Premium keys verification.",
      icon: <Phone className="w-5 h-5 text-emerald-500" />,
      color: "from-emerald-500/10 to-teal-500/10"
    },
    {
      title: "Official Email",
      value: adminEmail,
      desc: "Send bulk keys inquiries or school collaborations.",
      icon: <Mail className="w-5 h-5 text-blue-500" />,
      color: "from-blue-500/10 to-indigo-500/10"
    },
    {
      title: "YouTube Channel",
      value: youtubeChannel,
      desc: "Subscribe for free Hinglish CBSE lectures.",
      icon: <Play className="w-5 h-5 text-red-500 fill-current" />,
      color: "from-red-500/10 to-orange-500/10"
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
            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
            Support Desk
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Contact <span className="gradient-text">Devanshu Sir</span>
          </h1>
          
          <p className="text-zinc-500 text-sm leading-relaxed max-w-2xl">
            Syllabus queries, subscription updates, or school plan requirements? Reach out directly.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
          
          {/* Left Column: Form (3 cols wide on desktop) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <div className="text-left mb-2">
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
                Send an Inquiry Ticket
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Fill out this query ticket. Active verification records are securely managed offline.
              </p>
            </div>
            
            <ContactForm />
          </div>

          {/* Right Column: Contact Cards & Info (2 cols wide) */}
          <div className="lg:col-span-2 flex flex-col gap-8 text-left">
            <div className="mb-2">
              <h2 className="text-xl sm:text-2xl font-black text-zinc-900">
                Direct Channels
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Connect with me on other active networks.
              </p>
            </div>

            <div className="flex flex-col gap-5">
              {contactCards.map((card, idx) => (
                <GlassPanel key={idx} hoverGlow className="p-5 border-zinc-200/80 shadow-sm flex items-start gap-4">
                  <div className={`h-10 w-10 rounded-xl bg-gradient-to-tr ${card.color} flex items-center justify-center shrink-0`}>
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-zinc-900">{card.title}</h4>
                    <p className="text-xs font-bold text-zinc-800 font-mono mt-0.5">{card.value}</p>
                    <p className="text-[11px] text-zinc-500 mt-1 leading-normal">{card.desc}</p>
                  </div>
                </GlassPanel>
              ))}
            </div>

            <GlassPanel className="p-6 border-zinc-200/80 shadow-sm bg-zinc-50/50 flex flex-col gap-3">
              <h4 className="text-sm font-bold text-zinc-950">Response Standard Mappings:</h4>
              <ul className="flex flex-col gap-2 text-xs text-zinc-600">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>WhatsApp replies: 10 - 60 minutes.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Email ticket answers: Within 24 hours.</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Doubt resolution checks: Chapter specific.</span>
                </li>
              </ul>
            </GlassPanel>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
