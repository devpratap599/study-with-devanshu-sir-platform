"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import { submitContactMessage } from "@/lib/actions/contact";

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "Premium access",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await submitContactMessage(formData);
      if (res.ok) {
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          reason: "Premium access",
          message: ""
        });
      } else {
        setError(res.error || "An error occurred while submitting your ticket.");
      }
    } catch (err) {
      setError("Failed to establish server connection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center gap-6 text-center py-10 animate-scaleIn bg-emerald-50/10 border border-emerald-500/20 rounded-3xl p-8">
        <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-bounce">
          <Sparkles className="h-8 w-8 text-emerald-500" />
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-extrabold text-zinc-900">Message Received!</h3>
          <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed max-w-sm mx-auto">
            Hinglish verification: Aapki request humare database records me lock ho gayi hai. Devanshu Sir will reply soon!
          </p>
        </div>
        <button
          onClick={() => setSuccess(false)}
          className="px-6 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left bg-white/70 border border-zinc-200/80 rounded-3xl p-6 sm:p-8 shadow-md backdrop-blur-xl">
      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-3.5 text-xs font-semibold leading-normal animate-fadeIn">
          ⚠️ {error}
        </div>
      )}

      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500" htmlFor="name">
          Your Name
        </label>
        <input
          id="name"
          type="text"
          required
          placeholder="Enter your name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          disabled={loading}
          className="w-full bg-white border border-zinc-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-50"
        />
      </div>

      {/* Email Address */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500" htmlFor="email">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          required
          placeholder="name@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          disabled={loading}
          className="w-full bg-white border border-zinc-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-50"
        />
      </div>

      {/* Inquiry Reason */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500" htmlFor="reason">
          Inquiry Reason
        </label>
        <select
          id="reason"
          value={formData.reason}
          onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
          disabled={loading}
          className="w-full bg-white border border-zinc-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-zinc-900 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-50"
        >
          <option value="Premium access">Premium access request</option>
          <option value="Doubt">Class syllabus doubt</option>
          <option value="Collaboration">Collaboration / Business</option>
          <option value="Website issue">Website technical issue</option>
          <option value="Other">Other general inquiry</option>
        </select>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500" htmlFor="message">
          Your Message
        </label>
        <textarea
          id="message"
          required
          rows={4}
          placeholder="Write your query details..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          disabled={loading}
          className="w-full bg-white border border-zinc-200 rounded-xl py-3 px-4 text-xs sm:text-sm text-zinc-900 placeholder-zinc-400 outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 disabled:opacity-50 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-tr from-emerald-500 to-teal-400 text-zinc-950 font-bold rounded-xl py-3.5 mt-2 flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-50 shadow-md shadow-emerald-500/10"
      >
        {loading ? (
          <>
            <Loader2 className="h-4.5 w-4.5 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <MessageSquare className="h-4.5 w-4.5" />
            Send Inquiry
          </>
        )}
      </button>
    </form>
  );
}
