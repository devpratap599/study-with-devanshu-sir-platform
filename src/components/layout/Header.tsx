"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, Menu, X, ArrowRight, User } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    
    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function fetchProfile(userId: string) {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();
      
      if (!error && data) {
        setProfile(data);
      }
    } catch (err) {
      console.error("Error fetching profile inside header:", err);
    } finally {
      setLoading(false);
    }
  }

  // Resolve dashboard URL based on user role
  const getDashboardUrl = () => {
    if (!profile) return "/student/dashboard";
    if (profile.role === "ADMIN") return "/admin/dashboard";
    if (profile.role === "TEACHER") return "/teacher/dashboard";
    return "/student/dashboard";
  };

  const navLinks = [
    { label: "Courses", href: "/courses" },
    { label: "Notes", href: "/notes" },
    { label: "Practice", href: "/practice" },
    { label: "Videos", href: "/videos" },
    { label: "Premium", href: "/premium" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200/80 bg-white/70 backdrop-blur-xl transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <Sparkles className="h-5 w-5 text-zinc-950" />
          </div>
          <span className="font-extrabold text-zinc-900 text-lg tracking-tight group-hover:text-emerald-600 transition-colors">
            Study With <span className="text-emerald-500">Devanshu Sir</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive(link.href)
                  ? "text-emerald-600 bg-emerald-50/50"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          {loading ? (
            <div className="h-9 w-20 bg-zinc-100 animate-pulse rounded-xl" />
          ) : session ? (
            <Link
              href={getDashboardUrl()}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl transition-all shadow-md shadow-emerald-500/10 active:scale-[0.98]"
            >
              <User className="h-4 w-4" />
              My Workspace
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-zinc-600 hover:text-zinc-900 px-4 py-2 rounded-xl transition-all"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center gap-1 text-sm font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 px-4 py-2 rounded-xl transition-all shadow-md shadow-emerald-500/10 active:scale-[0.98]"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl hover:bg-zinc-50 text-zinc-600 hover:text-zinc-900 transition-all"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-100 bg-white/95 backdrop-blur-xl animate-slideDown absolute top-16 left-0 right-0 p-4 flex flex-col gap-3 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`w-full px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                isActive(link.href)
                  ? "text-emerald-600 bg-emerald-50"
                  : "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-zinc-100 my-1" />
          {loading ? (
            <div className="h-10 w-full bg-zinc-100 animate-pulse rounded-xl" />
          ) : session ? (
            <Link
              href={getDashboardUrl()}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full justify-center inline-flex items-center gap-1.5 px-4 py-3 text-sm font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 rounded-xl transition-all"
            >
              <User className="h-4 w-4" />
              My Workspace
            </Link>
          ) : (
            <div className="flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-sm font-bold text-zinc-600 hover:text-zinc-900 py-3 rounded-xl hover:bg-zinc-50 transition-all border border-zinc-200"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-sm font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 py-3 rounded-xl transition-all flex items-center justify-center gap-1"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
