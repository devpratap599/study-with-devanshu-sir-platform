"use client";

import React from "react";
import { GlassPanel } from "./GlassPanel";
import {
  Flame,
  Sparkles,
  BookOpen,
  Users,
  Shield,
  Clock,
  Database,
  CreditCard,
  Code,
  FileText,
  GraduationCap,
  Lock,
  CheckCircle,
  Trophy,
  Brain,
  Bot,
  Activity,
  Wallet,
  Upload,
  UserCheck,
  Settings,
  BarChart3,
  Calendar,
  Award,
} from "lucide-react";

export const iconMap = {
  Flame,
  Sparkles,
  BookOpen,
  Users,
  Shield,
  Clock,
  Database,
  CreditCard,
  Code,
  FileText,
  GraduationCap,
  Lock,
  CheckCircle,
  Trophy,
  Brain,
  Bot,
  Activity,
  Wallet,
  Upload,
  UserCheck,
  Settings,
  BarChart3,
  Calendar,
  Award,
};

export type IconName = keyof typeof iconMap;

interface StatCardProps {
  iconName: IconName | string;
  label: string;
  value: string | number;
  description?: string;
  delay?: number;
  accentColor?: "emerald" | "purple" | "blue" | "orange";
}

export function StatCard({
  iconName,
  label,
  value,
  description,
  delay = 0,
  accentColor = "emerald",
}: StatCardProps) {
  const accentClasses = {
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    orange: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  };

  const Icon = iconMap[iconName as IconName] || Sparkles;

  return (
    <GlassPanel hoverGlow delay={delay} className="flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-500">{label}</span>
        <div className={`p-2 rounded-lg border ${accentClasses[accentColor]}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4">
        <h3 className="text-3xl font-bold text-zinc-900 tracking-tight">{value}</h3>
        {description && <p className="text-xs text-zinc-600 mt-1">{description}</p>}
      </div>
    </GlassPanel>
  );
}
