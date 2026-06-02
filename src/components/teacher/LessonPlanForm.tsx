'use client'

import React, { useState, useTransition, useRef, useEffect } from 'react'
import { generateLessonPlanAction } from '@/lib/actions/teacher'
import type { BPSLessonPlanContent, SavedLessonPlan, SubjectCode } from '@/lib/types/lessonPlan'
import {
  Sparkles, Loader2, Copy, Printer, RotateCcw, ChevronDown, ChevronUp,
  CheckCircle, AlertTriangle, History, Eye, EyeOff
} from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Props
// ─────────────────────────────────────────────────────────────────────────────
interface LessonPlanFormProps {
  initialHistory: SavedLessonPlan[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Bhagirath Public School - Printable Output Component
// ─────────────────────────────────────────────────────────────────────────────
function BPSLessonPlanOutput({
  plan,
  savedId,
  onGenerateAgain,
}: {
  plan: BPSLessonPlanContent
  savedId?: string
  onGenerateAgain: () => void
}) {
  const [copied, setCopied] = useState(false)
  const printRef = useRef<HTMLDivElement>(null)

  const getPlainText = (): string => {
    const lines: string[] = []
    lines.push(plan.schoolName)
    lines.push(plan.schoolAddress)
    lines.push('LESSON PLAN')
    lines.push('')
    lines.push(`Name: ${plan.teacherName}`)
    lines.push(`Class: ${plan.classLevel}`)
    lines.push(`Subject: ${plan.subject}`)
    lines.push(`Topic: ${plan.topic}`)
    lines.push(`Duration: ${plan.duration}`)
    lines.push('')
    lines.push('Learning Objectives:')
    lines.push('Students will be able to:')
    lines.push(`1. ${plan.learningObjectives.cognitive}`)
    lines.push(`2. ${plan.learningObjectives.affective}`)
    lines.push(`3. ${plan.learningObjectives.psychomotor}`)
    lines.push('')
    lines.push('Content Analysis:')
    lines.push('1. Concept Identified:')
    plan.contentAnalysis.conceptsIdentified.forEach(c => lines.push(`• ${c}`))
    lines.push('')
    lines.push('2. Skill (21st Century Skills):')
    plan.contentAnalysis.skills21stCentury.forEach(s => lines.push(`• ${s}`))
    lines.push('')
    lines.push('3. Life Skill (Application):')
    plan.contentAnalysis.lifeSkills.forEach(l => lines.push(`• ${l}`))
    lines.push('')
    lines.push('Concept Mapping:')
    lines.push(plan.conceptMapping)
    lines.push('')
    lines.push('Instructional Aids:')
    plan.instructionalAids.forEach(a => lines.push(`• ${a}`))
    lines.push('')
    lines.push('Activity:')
    plan.activities.forEach(a => lines.push(`• ${a}`))
    lines.push('')
    lines.push('Assessment (1 Mark Questions):')
    plan.assessmentQuestions.forEach((q, i) => lines.push(`${i + 1}. ${q}`))
    lines.push('')
    lines.push('Home Assignment:')
    plan.homeAssignment.forEach(h => lines.push(`• ${h}`))
    lines.push('')
    lines.push('Feedback:')
    plan.feedback.forEach(f => lines.push(`• ${f}`))
    return lines.join('\n')
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(getPlainText()).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    })
  }

  const handlePrint = () => {
    if (!printRef.current) return
    const printWindow = window.open('', '_blank')
    if (!printWindow) return
    printWindow.document.write(`
      <html>
        <head>
          <title>Lesson Plan - ${plan.topic}</title>
          <style>
            @page { margin: 2cm; }
            body { font-family: 'Times New Roman', Times, serif; font-size: 14px; color: #000; margin: 0; line-height: 1.5; background: #fff; }
            .header-center { text-align: center; margin-bottom: 24px; font-weight: bold; }
            .header-center div { margin-bottom: 4px; }
            .meta { margin-bottom: 24px; }
            .meta-row { display: flex; margin-bottom: 4px; }
            .meta-label { width: 100px; font-weight: bold; }
            .section-title { font-weight: bold; text-decoration: underline; margin-top: 20px; margin-bottom: 8px; }
            .sub-section-title { font-weight: bold; margin-top: 12px; margin-bottom: 4px; }
            ul { margin: 0; padding-left: 20px; list-style-type: disc; }
            ol { margin: 0; padding-left: 20px; }
            li { margin-bottom: 4px; }
            .concept-map { font-style: italic; font-weight: bold; }
          </style>
        </head>
        <body>
          ${printRef.current.innerHTML}
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => { printWindow.print(); printWindow.close() }, 500)
  }

  return (
    <div className="flex flex-col gap-6 mt-2">
      {savedId && (
        <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold px-4 py-3 rounded-xl">
          <CheckCircle className="h-4 w-4 shrink-0" />
          Lesson plan saved successfully! (ID: {savedId.slice(0, 8)}...)
        </div>
      )}

      {/* Action toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-base font-extrabold text-white tracking-tight flex-1">
          📋 Generated Lesson Plan Preview
        </h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs font-semibold bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-zinc-300 hover:text-white py-2 px-3 rounded-lg transition-all"
        >
          {copied ? <CheckCircle className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Copied!' : 'Copy Text'}
        </button>
        <button
          onClick={handlePrint}
          className="flex items-center gap-1.5 text-xs font-semibold bg-zinc-800 border border-zinc-700 hover:border-zinc-600 text-zinc-300 hover:text-white py-2 px-3 rounded-lg transition-all"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Document
        </button>
        <button
          onClick={onGenerateAgain}
          className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-tr from-emerald-600 to-teal-500 text-black py-2 px-3 rounded-lg hover:opacity-90 transition-all"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Generate Again
        </button>
      </div>

      {/* Printable Paper Canvas */}
      <div className="bg-white text-black p-8 sm:p-12 rounded-lg shadow-xl mx-auto w-full max-w-4xl overflow-x-auto font-serif" style={{ minHeight: '1056px' }}>
        <div ref={printRef} className="text-[15px] leading-relaxed">
          
          {/* Header */}
          <div className="text-center font-bold mb-6">
            <div className="text-xl">{plan.schoolName}</div>
            <div className="text-lg">{plan.schoolAddress}</div>
            <div className="text-lg mt-2 underline">LESSON PLAN</div>
          </div>

          {/* Meta Information */}
          <div className="mb-6 flex flex-col gap-1">
            <div className="flex"><span className="w-24 font-bold">Name:</span> {plan.teacherName}</div>
            <div className="flex"><span className="w-24 font-bold">Class:</span> {plan.classLevel}</div>
            <div className="flex"><span className="w-24 font-bold">Subject:</span> {plan.subject}</div>
            <div className="flex"><span className="w-24 font-bold">Topic:</span> {plan.topic}</div>
            <div className="flex"><span className="w-24 font-bold">Duration:</span> {plan.duration}</div>
          </div>

          {/* 1. Learning Objectives */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Learning Objectives:</div>
            <div>Students will be able to:</div>
            <ol className="list-decimal pl-5 mt-1 space-y-1">
              <li>{plan.learningObjectives.cognitive}</li>
              <li>{plan.learningObjectives.affective}</li>
              <li>{plan.learningObjectives.psychomotor}</li>
            </ol>
          </div>

          {/* 2. Content Analysis */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Content Analysis:</div>
            
            <div className="font-bold mt-2">1. Concept Identified:</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.contentAnalysis.conceptsIdentified.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="font-bold mt-3">2. Skill (21st Century Skills):</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.contentAnalysis.skills21stCentury.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="font-bold mt-3">3. Life Skill (Application):</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.contentAnalysis.lifeSkills.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* 3. Concept Mapping */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Concept Mapping:</div>
            <div className="font-bold italic mt-1">{plan.conceptMapping}</div>
          </div>

          {/* 4. Instructional Aids */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Instructional Aids:</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.instructionalAids.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* 5. Activity */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Activity:</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.activities.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* 6. Assessment */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Assessment (1 Mark Questions):</div>
            <ol className="list-decimal pl-5 mt-1 space-y-1">
              {plan.assessmentQuestions.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ol>
          </div>

          {/* 7. Home Assignment */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Home Assignment:</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.homeAssignment.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          {/* 8. Feedback */}
          <div className="mb-4">
            <div className="font-bold underline mb-1">Feedback:</div>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              {plan.feedback.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// History Section
// ─────────────────────────────────────────────────────────────────────────────
function HistorySection({ plans }: { plans: SavedLessonPlan[] }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  if (plans.length === 0) {
    return (
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 text-center">
        <History className="h-8 w-8 text-zinc-600 mx-auto mb-2" />
        <p className="text-sm font-semibold text-zinc-400">No lesson plans yet</p>
        <p className="text-xs text-zinc-600 mt-1">Your generated lesson plans will appear here.</p>
      </div>
    )
  }

  return (
    <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-zinc-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
          Recent Plans ({plans.length})
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        {plans.map((plan) => (
          <div key={plan.id} className="border border-zinc-800 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 hover:bg-zinc-800/20 transition-colors cursor-pointer"
              onClick={() => setExpanded(expanded === plan.id ? null : plan.id)}>
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-white truncate">{plan.topic}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-zinc-500 font-mono">{plan.class_level}</span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-[10px] text-zinc-500">{plan.subject}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-zinc-500 font-mono hidden sm:block">
                  {new Date(plan.created_at).toLocaleDateString('en-IN')}
                </span>
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  {expanded === plan.id ? <><EyeOff className="h-3.5 w-3.5" /> Hide</> : <><Eye className="h-3.5 w-3.5" /> View</>}
                </div>
                {expanded === plan.id ? <ChevronUp className="h-4 w-4 text-zinc-500" /> : <ChevronDown className="h-4 w-4 text-zinc-500" />}
              </div>
            </div>

            {expanded === plan.id && (
              <div className="border-t border-zinc-800 p-4 bg-zinc-950/80">
                <BPSLessonPlanOutput
                  plan={plan.content as BPSLessonPlanContent}
                  onGenerateAgain={() => setExpanded(null)}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Form Field Wrapper
// ─────────────────────────────────────────────────────────────────────────────
function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">
        {label}
      </label>
      {children}
    </div>
  )
}

const inputClass = "w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-xs text-white outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all placeholder-zinc-600"
const selectClass = "w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 outline-none focus:border-emerald-500/50 cursor-pointer"

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function LessonPlanForm({ initialHistory }: LessonPlanFormProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [generatedPlan, setGeneratedPlan] = useState<BPSLessonPlanContent | null>(null)
  const [savedId, setSavedId] = useState<string | undefined>(undefined)
  const [history, setHistory] = useState<SavedLessonPlan[]>(initialHistory)
  const formRef = useRef<HTMLFormElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)

  // Auto-switch class defaults based on Subject selection
  const [subject, setSubject] = useState<SubjectCode>('Information Technology (IT 402)' as any)
  const [classLevel, setClassLevel] = useState<string>('Class IX')

  useEffect(() => {
    if (subject.includes('IT 402')) {
      if (!classLevel.includes('IX') && !classLevel.includes('X')) setClassLevel('Class IX')
    } else if (subject.includes('CS 083')) {
      if (!classLevel.includes('XI') && !classLevel.includes('XII')) setClassLevel('Class XI')
    }
  }, [subject])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)

    startTransition(async () => {
      const result = await generateLessonPlanAction(formData)
      if (result.error) {
        setError(result.error)
      } else if (result.plan) {
        setGeneratedPlan(result.plan as BPSLessonPlanContent)
        setSavedId(result.savedId)
        if (result.savedId) {
          const newHistoryItem: SavedLessonPlan = {
            id: result.savedId,
            teacher_id: '',
            topic: result.plan.topic,
            subject: result.plan.subject,
            class_level: result.plan.classLevel,
            duration_minutes: null,
            content: result.plan as BPSLessonPlanContent,
            created_at: new Date().toISOString(),
          }
          setHistory(prev => [newHistoryItem, ...prev].slice(0, 10))
        }
        setTimeout(() => {
          outputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
      }
    })
  }

  const handleGenerateAgain = () => {
    setGeneratedPlan(null)
    setSavedId(undefined)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col gap-8">
      {/* ── FORM PANEL ─────────────────────────────────────────────────────── */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
            Generate BPS Format Lesson Plan
          </h2>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold px-4 py-3 rounded-xl mb-6">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            {error}
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField label="Subject *">
            <select
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value as any)}
              required
              className={selectClass}
            >
              <option value="Information Technology (IT 402)">Information Technology (IT 402)</option>
              <option value="Computer Science (083)">Computer Science (083)</option>
            </select>
          </FormField>

          <FormField label="Class Level *">
            <select
              name="classLevel"
              value={classLevel}
              onChange={(e) => setClassLevel(e.target.value)}
              required
              className={selectClass}
            >
              {subject.includes('IT 402') ? (
                <>
                  <option value="Class IX">Class IX</option>
                  <option value="Class X">Class X</option>
                </>
              ) : (
                <>
                  <option value="Class XI">Class XI</option>
                  <option value="Class XII">Class XII</option>
                </>
              )}
            </select>
          </FormField>

          <FormField label="Topic Title *">
            <input
              name="topic"
              type="text"
              required
              placeholder={subject.includes('IT 402') ? "e.g. Communication Skills" : "e.g. Python Basics"}
              className={inputClass}
            />
          </FormField>

          <FormField label="Duration (Date Range) *">
            <input
              name="duration"
              type="text"
              required
              placeholder="e.g. 06.04.2026 to 15.04.2026"
              className={inputClass}
            />
          </FormField>

          <FormField label="Unit / Chapter (Optional)">
            <input
              name="unitChapter"
              type="text"
              placeholder="e.g. Unit 1"
              className={inputClass}
            />
          </FormField>

          <FormField label="Difficulty Level">
            <select name="difficultyLevel" className={selectClass} defaultValue="Standard">
              <option value="Basic">Basic</option>
              <option value="Standard">Standard</option>
              <option value="Advanced">Advanced</option>
            </select>
          </FormField>

          <FormField label="Lesson Type">
            <select name="lessonType" className={selectClass} defaultValue="Theory + Practical">
              <option value="Theory">Theory</option>
              <option value="Practical">Practical</option>
              <option value="Theory + Practical">Theory + Practical</option>
            </select>
          </FormField>

          <div className="grid grid-cols-2 gap-4">
            <FormField label="Activities count">
              <input name="numActivities" type="number" defaultValue={5} min={2} max={10} className={inputClass} />
            </FormField>
            <FormField label="Assessment count">
              <input name="numAssessmentQuestions" type="number" defaultValue={8} min={3} max={15} className={inputClass} />
            </FormField>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="sm:col-span-2 bg-gradient-to-tr from-emerald-500 to-teal-400 text-black font-extrabold rounded-xl py-4 mt-2 flex items-center justify-center gap-2 text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Generating School Format...</>
            ) : (
              <><Sparkles className="h-4 w-4" /> Generate Lesson Plan</>
            )}
          </button>
        </form>
      </div>

      {/* ── OUTPUT PANEL ───────────────────────────────────────────────────── */}
      {generatedPlan && (
        <div ref={outputRef}>
          <BPSLessonPlanOutput
            plan={generatedPlan}
            savedId={savedId}
            onGenerateAgain={handleGenerateAgain}
          />
        </div>
      )}

      {/* ── HISTORY SECTION ────────────────────────────────────────────────── */}
      <div>
        <HistorySection plans={history} />
      </div>
    </div>
  )
}
