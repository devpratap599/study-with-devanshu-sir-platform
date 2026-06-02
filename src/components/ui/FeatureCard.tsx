"use client";

import React from "react";
import Link from "next/link";
import { GlassPanel } from "./GlassPanel";
import { Lock, ArrowRight, Sparkles } from "lucide-react";
import { iconMap, IconName } from "./StatCard";

interface FeatureCardProps {
  iconName: IconName | string;
  title: string;
  description: string;
  href: string;
  locked?: boolean;
  badge?: string;
  buttonText?: string;
  delay?: number;
}

export function FeatureCard({
  iconName,
  title,
  description,
  href,
  locked = false,
  badge,
  buttonText = "Launch Tools",
  delay = 0,
}: FeatureCardProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https");
  const Component = isExternal ? "a" : Link;
  const linkProps = isExternal ? { href, target: "_blank", rel: "noopener noreferrer" } : { href };

  const Icon = iconMap[iconName as IconName] || Sparkles;

  return (
    <GlassPanel hoverGlow delay={delay} className="flex flex-col justify-between h-full group">
      <div>
        <div className="flex items-start justify-between">
          <div className="p-3 rounded-xl bg-zinc-100 border border-zinc-200 text-emerald-600 group-hover:text-emerald-500 group-hover:border-emerald-500/30 transition-all duration-300">
            <Icon className="w-6 h-6" />
          </div>
          {locked ? (
            <span className="flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/30">
              <Lock className="w-3 h-3" /> Premium Locked
            </span>
          ) : (
            badge && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 border border-emerald-500/30">
                {badge}
              </span>
            )
          )}
        </div>

        <h3 className="text-xl font-bold text-zinc-900 mt-5 group-hover:text-emerald-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-zinc-600 mt-2 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-zinc-200/60">
        {/* @ts-ignore */}
        <Component
          {...linkProps}
          className={`w-full inline-flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${
            locked
              ? "bg-zinc-100 text-zinc-500 cursor-not-allowed hover:bg-zinc-200/50"
              : "bg-emerald-500/10 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white"
          }`}
          onClick={(e) => {
            if (locked && !isExternal) {
              e.preventDefault();
              window.location.href = "/premium-lock";
            }
          }}
        >
          <span>{locked ? "Upgrade to Unlock" : buttonText}</span>
          {!locked && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
        </Component>
      </div>
    </GlassPanel>
  );
}
