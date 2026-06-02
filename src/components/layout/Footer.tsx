"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, Play, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-zinc-50/50 py-12 md:py-16 mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center">
              <Sparkles className="h-4.5 w-4.5 text-zinc-950" />
            </div>
            <span className="font-bold text-zinc-900 tracking-tight">
              Study With <span className="text-emerald-500">Devanshu Sir</span>
            </span>
          </Link>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Premium CBSE Class 9–12 Computer Science & IT EdTech companion. Pehle logic samjho, syntax baad me easy ho jayega.
          </p>
          <div className="flex items-center gap-3 mt-1">
            <a
              href="https://www.youtube.com/@DevanshuSirCS"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all"
              title="Watch on YouTube"
            >
              <Play className="h-4 w-4" />
            </a>
            <a
              href="mailto:devanshu.bps599@gmail.com"
              className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all"
              title="Send an Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Column 2: CBSE Pathways */}
        <div>
          <h3 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest mb-4">
            CBSE Courses
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link href="/courses/class-9-it" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Class 9 IT Foundations
              </Link>
            </li>
            <li>
              <Link href="/courses/class-10-it" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Class 10 IT (Code 402)
              </Link>
            </li>
            <li>
              <Link href="/courses/class-11-cs" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Class 11 CS (Python)
              </Link>
            </li>
            <li>
              <Link href="/courses/class-12-cs" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Class 12 CS (Code 083)
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Resources */}
        <div>
          <h3 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest mb-4">
            Practice Lab
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link href="/notes" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Revision Notes Library
              </Link>
            </li>
            <li>
              <Link href="/practice" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Interactive MCQ Quizzes
              </Link>
            </li>
            <li>
              <Link href="/videos" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                YouTube Video Lessons
              </Link>
            </li>
            <li>
              <Link href="/premium" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Premium Upgrades
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Legal & Contact */}
        <div>
          <h3 className="text-xs font-extrabold text-zinc-900 uppercase tracking-widest mb-4">
            About & Contact
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link href="/about" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Teaching Philosophy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Contact Support Desk
              </Link>
            </li>
            <li>
              <a href="/disclaimer.html" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Disclaimer
              </a>
            </li>
            <li>
              <a href="/privacy.html" className="text-xs text-zinc-600 hover:text-emerald-600 transition-colors">
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-[11px] text-zinc-500">
          &copy; {new Date().getFullYear()} Study With Devanshu Sir. Engineered for board exam success.
        </p>
        <p className="text-[11px] text-zinc-400 font-mono">
          Logic Before Syntax.
        </p>
      </div>
    </footer>
  );
}
