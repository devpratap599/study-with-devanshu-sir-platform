"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  Loader2, 
  Award, 
  RotateCcw,
  Sparkles
} from "lucide-react";
import { submitQuizAttempt, type QuizQuestion } from "@/lib/actions/practice";

interface QuizAttemptFormProps {
  quizId: string;
  title: string;
  description: string | null;
  questions: QuizQuestion[];
}

export function QuizAttemptForm({ quizId, title, description, questions }: QuizAttemptFormProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    score: number;
    total: number;
    percentage: number;
    feedback: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (questions.length === 0) {
    return (
      <div className="text-center py-12 bg-zinc-50 border border-zinc-200 border-dashed rounded-3xl p-6">
        <HelpCircle className="w-12 h-12 text-zinc-300 mx-auto mb-3" />
        <h3 className="text-sm font-bold text-zinc-950 font-sans">No Questions Available</h3>
        <p className="text-xs text-zinc-500 mt-1 max-w-xs mx-auto">This quiz doesn't have any questions configured yet.</p>
        <Link 
          href="/practice" 
          className="inline-block mt-4 text-xs font-bold text-emerald-600 hover:underline"
        >
          Return to Practice Desk
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];
  const totalQuestions = questions.length;

  const handleSelectOption = (option: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: option
    });
  };

  const handleNext = () => {
    if (currentIdx < totalQuestions - 1) {
      setCurrentIdx(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);

    try {
      const res = await submitQuizAttempt(quizId, selectedAnswers);
      if (res.success && res.score !== undefined && res.total !== undefined && res.percentage !== undefined) {
        setResult({
          score: res.score,
          total: res.total,
          percentage: res.percentage,
          feedback: res.feedback || "Good job!"
        });
      } else {
        setError(res.error || "Failed to calculate quiz score.");
      }
    } catch (err) {
      setError("A server timeout occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setCurrentIdx(0);
    setResult(null);
    setError(null);
  };

  // Render Scorecard/Result
  if (result) {
    return (
      <div className="glass-card premium-border p-8 text-center max-w-xl mx-auto shadow-xl flex flex-col items-center gap-6 animate-scaleIn">
        <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center animate-bounce">
          <Award className="h-8 w-8 text-emerald-500" />
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-black text-zinc-900">Quiz Completed!</h2>
          <p className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Score Report</p>
        </div>

        <div className="bg-zinc-950 text-white rounded-3xl py-6 px-8 flex flex-col items-center w-full max-w-xs shadow-md">
          <span className="text-4xl sm:text-5xl font-black tracking-tight text-emerald-400">
            {result.score} / {result.total}
          </span>
          <span className="text-xs text-zinc-400 mt-1 uppercase font-mono tracking-widest">
            Correct Answers
          </span>
          <div className="h-px bg-zinc-800 w-full my-3" />
          <span className="text-base font-bold text-zinc-200">
            {result.percentage}% Score
          </span>
        </div>

        <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl px-6 py-4 max-w-md">
          <p className="text-xs sm:text-sm font-semibold text-emerald-800 leading-relaxed font-mono">
            📢 {result.feedback}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-sm mt-2">
          <button
            onClick={handleRetry}
            className="w-full bg-zinc-100 border border-zinc-200 text-zinc-700 font-bold py-3 rounded-xl text-xs hover:bg-zinc-200/50 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Try Again
          </button>
          <Link
            href="/practice"
            className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-emerald-400" />
            Practice list
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-6 text-left">
      {/* Progress Bar & Header */}
      <div className="flex justify-between items-center bg-white/70 border border-zinc-200/60 rounded-2xl p-4 shadow-sm backdrop-blur-xl">
        <div>
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Quiz Progress</span>
          <h2 className="text-sm font-bold text-zinc-900 mt-0.5">
            Question {currentIdx + 1} of {totalQuestions}
          </h2>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest font-mono">Answered</span>
          <p className="text-sm font-bold text-emerald-600 mt-0.5">
            {Object.keys(selectedAnswers).length} / {totalQuestions}
          </p>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full h-1 bg-zinc-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-emerald-500 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / totalQuestions) * 100}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="glass-card premium-border p-6 sm:p-8 border-zinc-200/80 shadow-md bg-white">
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 rounded-xl p-3 mb-4 text-xs font-semibold">
            ⚠️ {error}
          </div>
        )}

        <h3 className="text-base sm:text-lg font-bold text-zinc-900 leading-snug mb-6">
          {currentQuestion.prompt}
        </h3>

        <div className="flex flex-col gap-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswers[currentQuestion.id] === option;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(option)}
                disabled={submitting}
                className={`w-full text-left p-4 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                  isSelected 
                    ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm"
                    : "bg-zinc-50 border-zinc-200 hover:border-zinc-300 text-zinc-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 text-[10px] font-bold ${
                    isSelected 
                      ? "border-emerald-500 bg-emerald-500 text-zinc-950" 
                      : "border-zinc-300 text-zinc-400 bg-white"
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex justify-between items-center mt-2">
        <button
          onClick={handlePrev}
          disabled={currentIdx === 0 || submitting}
          className="px-5 py-3 border border-zinc-200 bg-white rounded-xl text-xs font-bold text-zinc-600 hover:bg-zinc-50 disabled:opacity-40 transition-all cursor-pointer"
        >
          Previous
        </button>

        {currentIdx === totalQuestions - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={submitting || !selectedAnswers[currentQuestion.id]}
            className="px-6 py-3 bg-emerald-500 text-zinc-950 font-bold rounded-xl text-xs hover:bg-emerald-400 transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-50 cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Grading Quiz...
              </>
            ) : (
              <>
                Submit Quiz
                <CheckCircle2 className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!selectedAnswers[currentQuestion.id]}
            className="px-6 py-3 bg-zinc-900 text-white font-bold rounded-xl text-xs hover:bg-zinc-800 transition-all flex items-center gap-1.5 shadow-sm disabled:opacity-50 cursor-pointer"
          >
            Next Question
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
          </button>
        )}
      </div>
    </div>
  );
}
