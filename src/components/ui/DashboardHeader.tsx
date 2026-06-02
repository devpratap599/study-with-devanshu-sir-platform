"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "./LogoutButton";
import { GlassPanel } from "./GlassPanel";
import { StatusBadge } from "./StatusBadge";
import { ArrowLeft, User, GraduationCap, Shield } from "lucide-react";

interface DashboardHeaderProps {
  userEmail?: string;
  userRole?: "STUDENT" | "TEACHER" | "ADMIN";
  planType?: "FREE" | "PREMIUM" | "TEACHER_PREMIUM" | "SCHOOL";
  title?: string;
}

export function DashboardHeader({
  userEmail,
  userRole = "STUDENT",
  planType = "FREE",
  title = "Study With Devanshu Sir",
}: DashboardHeaderProps) {
  const pathname = usePathname();
  const isDashboard = pathname?.endsWith("/dashboard");

  // Determine back link based on user role
  const getBackLink = () => {
    if (userRole === "ADMIN") return "/admin/dashboard";
    if (userRole === "TEACHER") return "/teacher/dashboard";
    return "/student/dashboard";
  };

  const getRoleIcon = () => {
    switch (userRole) {
      case "ADMIN":
        return <Shield className="w-5 h-5 text-purple-400" />;
      case "TEACHER":
        return <GraduationCap className="w-5 h-5 text-emerald-400" />;
      default:
        return <User className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <GlassPanel animate={false} className="py-4 px-6 mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-zinc-200/80 rounded-2xl">
      <div className="flex items-center gap-4">
        {!isDashboard && (
          <Link
            href={getBackLink()}
            className="p-2 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-500 hover:text-zinc-900 hover:border-zinc-300 active:scale-[0.98] transition-all"
            title="Back to Dashboard"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
        )}
        <div>
          <Link href={getBackLink()} className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-zinc-900 hover:text-emerald-500 transition-colors">
              {title}
            </span>
          </Link>
          {userEmail && (
            <p className="text-xs text-zinc-500 font-mono mt-0.5">{userEmail}</p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 border border-zinc-200/60">
          {getRoleIcon()}
          <StatusBadge size="sm" type={userRole} />
          {planType && planType !== "FREE" && (
            <StatusBadge size="sm" type={planType === "TEACHER_PREMIUM" ? "TEACHER_PREMIUM" : "PREMIUM"} />
          )}
        </div>
        <LogoutButton className="bg-zinc-100 border border-zinc-200/60 text-zinc-700 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-600" />
      </div>
    </GlassPanel>
  );
}
