"use client";

import React from "react";

export function PageBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-background">
      {/* Faint CSS Grid Texture */}
      <div className="absolute inset-0 bg-grid opacity-60 pointer-events-none" />

      {/* Radiant glow orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[120px] animate-pulseGlow pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-500/10 blur-[120px] animate-pulseGlow pointer-events-none stagger-2" />
      
      {/* Floating dynamic blurs */}
      <div className="absolute top-[30%] right-[15%] w-72 h-72 rounded-full bg-emerald-600/5 blur-[80px] animate-floatYSlow pointer-events-none" />
      <div className="absolute bottom-[25%] left-[10%] w-96 h-96 rounded-full bg-teal-600/5 blur-[100px] animate-floatY pointer-events-none stagger-3" />
    </div>
  );
}
