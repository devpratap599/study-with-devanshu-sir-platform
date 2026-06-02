"use client";

import React from "react";
import { Sparkles, Shield, User, GraduationCap } from "lucide-react";

interface StatusBadgeProps {
  type: "STUDENT" | "TEACHER" | "ADMIN" | "PREMIUM" | "FREE" | "TEACHER_PREMIUM";
  size?: "sm" | "md";
}

export function StatusBadge({ type, size = "md" }: StatusBadgeProps) {
  const isSm = size === "sm";
  const sizeClasses = isSm ? "px-2 py-0.5 text-xs gap-1" : "px-3 py-1 text-sm gap-1.5";

  switch (type) {
    case "ADMIN":
      return (
        <span className={`inline-flex items-center rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 font-medium ${sizeClasses}`}>
          <Shield className={isSm ? "w-3 h-3" : "w-4 h-4"} />
          Admin
        </span>
      );
    case "TEACHER":
    case "TEACHER_PREMIUM":
      return (
        <span className={`inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-medium ${sizeClasses}`}>
          <GraduationCap className={isSm ? "w-3 h-3" : "w-4 h-4"} />
          Teacher {type === "TEACHER_PREMIUM" && "Premium"}
        </span>
      );
    case "PREMIUM":
      return (
        <span className={`inline-flex items-center rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30 font-medium animate-pulseGlow ${sizeClasses}`}>
          <Sparkles className={isSm ? "w-3 h-3" : "w-4 h-4"} />
          Premium
        </span>
      );
    case "FREE":
      return (
        <span className={`inline-flex items-center rounded-full bg-zinc-500/10 text-zinc-400 border border-zinc-500/30 font-medium ${sizeClasses}`}>
          Free Tier
        </span>
      );
    case "STUDENT":
    default:
      return (
        <span className={`inline-flex items-center rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 font-medium ${sizeClasses}`}>
          <User className={isSm ? "w-3 h-3" : "w-4 h-4"} />
          Student
        </span>
      );
  }
}
