"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverGlow?: boolean;
  animate?: boolean;
  delay?: number;
}

export function GlassPanel({
  children,
  hoverGlow = false,
  animate = true,
  delay = 0,
  className = "",
  ...props
}: GlassPanelProps) {
  const baseClasses = `glass-card premium-border p-6 transition-all duration-300 ${
    hoverGlow ? "hover:border-emerald-500/30 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]" : ""
  } ${className}`;

  if (!animate) {
    return (
      <div className={baseClasses} {...props}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut", delay }}
      className={baseClasses}
      {...(props as any)}
    >
      {children}
    </motion.div>
  );
}
