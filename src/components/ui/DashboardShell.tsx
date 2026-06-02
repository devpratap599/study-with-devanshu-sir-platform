"use client";

import React from "react";
import { PageBackground } from "./PageBackground";
import { motion } from "framer-motion";

interface DashboardShellProps {
  children: React.ReactNode;
  className?: string;
  animate?: boolean;
}

export function DashboardShell({
  children,
  className = "",
  animate = true,
}: DashboardShellProps) {
  return (
    <div className="relative min-h-screen pb-16">
      <PageBackground />
      
      {animate ? (
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 ${className}`}
        >
          {children}
        </motion.main>
      ) : (
        <main className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 ${className}`}>
          {children}
        </main>
      )}
    </div>
  );
}
