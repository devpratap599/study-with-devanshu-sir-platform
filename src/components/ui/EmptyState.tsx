"use client";

import React from "react";
import { GlassPanel } from "./GlassPanel";
import { HelpCircle } from "lucide-react";
import { iconMap, IconName } from "./StatCard";

interface EmptyStateProps {
  iconName?: IconName | string;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({
  iconName,
  title,
  description,
  action,
}: EmptyStateProps) {
  const Icon = iconName ? (iconMap[iconName as IconName] || HelpCircle) : HelpCircle;
  return (
    <GlassPanel className="flex flex-col items-center justify-center text-center p-12 py-16">
      <div className="p-4 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-500 mb-4 animate-floatY">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-zinc-900 mb-1">{title}</h3>
      <p className="text-sm text-zinc-600 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {action && <div>{action}</div>}
    </GlassPanel>
  );
}
