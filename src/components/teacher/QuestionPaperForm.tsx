'use client'

import React, { useState, useTransition, useRef, useEffect } from 'react'
import { generateQuestionPaperAction } from '@/lib/actions/teacher'
import type { QPContent, SavedQuestionPaper, QuestionPaperType } from '@/lib/types/questionPaper'
import type { SubjectCode } from '@/lib/types/lessonPlan'
import {
  BookOpen, Loader2, Copy, Printer, RotateCcw, ChevronDown, ChevronUp,
  CheckCircle, AlertTriangle, History, Eye, EyeOff
} from 'lucide-react'

interface QuestionPaperFormProps {
  initialHistory: SavedQuestionPaper[]
}

// ─────────────────────────────────────────────────────────────────────────────
// Printable Output Component
// ─────────────────────────────────────────────────────────────────────────────
function QPOutput({
  paper,
  savedId,
  onGenerateAgain,
}: {
  paper: QPContent
  savedId?: string
  onGenerateAgain: () => void
}) {
  const [copied, setCopied] = useState(false)
  const printRef = useRef<HTMLDivElement>(null)

  const hasAnswerKeyOrScheme = paper.sections.some(s => s.questions.some(q => q.answerKey || (q.markingScheme && q.markingScheme.length > 0)))

  const getPlainText = (): string => {
    const lines: string[] = []
    lines.push(paper.schoolName)
    lines.push(paper.schoolAddress)
    lines.push('')
    lines.push(paper.paperTitle)
    lines.push('')
    lines.push(`Class: ${paper.classLevel}`)
    lines.push(`Subject: ${paper.subject}`)
    lines.push(`Topic / Unit: ${paper.topicUnit}`)
    lines.push(`Maximum Marks: ${paper.maxMarks}`)
    lines.push(`Time: ${paper.timeAllowed}`)
    lines.push('')
    lines.push('General Instructions:')
    paper.generalInstructions.forEach((inst, i) => lines.push(`${i + 1}. ${inst}`))
    lines.push('')

    let qCounter = 1;
    paper.sections.forEach(section => {
      lines.push(`${section.name}: ${section.description}`)
      lines.push('')
      section.questions.forEach((q) => {
        lines.push(`Q${qCounter}. ${q.text}  [${q.marks}]`)
        qCounter++
      })
      lines.push('')
    })

    if (hasAnswerKeyOrScheme) {
      lines.push('--------------------------------------------------')
      lines.push('ANSWER KEY & MARKING SCHEME')
      lines.push('--------------------------------------------------')
      
      let keyQCounter = 1;
      paper.sections.forEach(section => {
        section.questions.forEach((q) => {
          if (q.answerKey || (q.markingScheme && q.markingScheme.length > 0)) {
            lines.push(`Q${keyQCounter}. ${q.text}`)
            if (q.answerKey) lines.push(`Ans: ${q.answerKey}`)
            if (q.markingScheme) {
              lines.push('Marking Scheme:')
              q.markingScheme.forEach(m => lines.push(`  - ${m}`))
            }
            lines.push('')
          }
          keyQCounter++;
        })
      })
    }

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
          <title>${paper.paperTitle} - ${paper.topicUnit}</title>
          <style>
            @page { margin: 2cm; }
            body { font-family: 'Times New Roman', Times, serif; font-size: 14px; color: #000; margin: 0; line-height: 1.5; background: #fff; }
            .header-center { text-align: center; font-weight: bold; }
            .school-name { font-size: 18px; }
            .school-address { font-size: 14px; }
            .paper-title { font-size: 16px; margin-top: 16px; margin-bottom: 24px; text-decoration: underline; }
            .meta { display: grid; grid-template-columns: 1fr 1fr; margin-bottom: 24px; }
            .meta-left { text-align: left; }
            .meta-right { text-align: right; }
            .instructions-title { font-weight: bold; margin-bottom: 4px; }
            .instructions { margin-bottom: 24px; }
            .instructions ol { margin: 0; padding-left: 20px; }
            .section-title { font-weight: bold; text-align: center; text-decoration: underline; margin-top: 32px; margin-bottom: 16px; }
            .question-row { display: flex; justify-content: space-between; margin-bottom: 12px; }
            .question-text { flex-grow: 1; padding-right: 16px; }
            .question-marks { font-weight: bold; white-space: nowrap; }
            .page-break { page-break-before: always; }
            .key-title { font-weight: bold; font-size: 16px; text-align: center; text-decoration: underline; margin-bottom: 24px; }
            .key-item { margin-bottom: 16px; }
            .key-ans { font-weight: bold; margin-top: 4px; }
            .key-scheme { margin-top: 4px; font-style: italic; }
            .key-scheme ul { margin: 0; padding-left: 20px; }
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
          Question Paper saved successfully!
        </div>
      )}

      {/* Action toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-base font-extrabold text-white tracking-tight flex-1">
          📋 Generated Question Paper Preview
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
          className="flex items-center gap-1.5 text-xs font-semibold bg-gradient-to-tr from-blue-600 to-indigo-500 text-white py-2 px-3 rounded-lg hover:opacity-90 transition-all"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Generate Again
        </button>
      </div>

      {/* Printable Paper Canvas */}
      <div className="bg-white text-black p-8 sm:p-12 rounded-lg shadow-xl mx-auto w-full max-w-4xl overflow-x-auto font-serif" style={{ minHeight: '1056px' }}>
        <div ref={printRef} className="text-[15px] leading-relaxed">
          
          {/* Header */}
          <div className="header-center">
            <div className="school-name">{paper.schoolName}</div>
            <div className="school-address">{paper.schoolAddress}</div>
            <div className="paper-title">{paper.paperTitle}</div>
          </div>

          {/* Meta Information */}
          <div className="meta">
            <div className="meta-left">
              <div><strong>Class:</strong> {paper.classLevel}</div>
              <div><strong>Subject:</strong> {paper.subject}</div>
              <div><strong>Topic / Unit:</strong> {paper.topicUnit}</div>
            </div>
            <div className="meta-right">
              <div><strong>Maximum Marks:</strong> {paper.maxMarks}</div>
              <div><strong>Time:</strong> {paper.timeAllowed}</div>
            </div>
          </div>

          {/* General Instructions */}
          <div className="instructions">
            <div className="instructions-title">General Instructions:</div>
            <ol>
              {paper.generalInstructions.map((inst, i) => (
                <li key={i}>{inst}</li>
              ))}
            </ol>
          </div>

          {/* Sections */}
          {(() => {
            let qCounter = 1;
            return paper.sections.map((section, sIdx) => (
              <div key={sIdx}>
                <div className="section-title">
                  {section.name}: {section.description}
                </div>
                <div>
                  {section.questions.map((q) => {
                    const currentQ = qCounter++;
                    return (
                      <div key={q.id} className="question-row">
                        <div className="question-text">
                          <strong>Q{currentQ}.</strong> {q.text}
                        </div>
                        <div className="question-marks">[{q.marks}]</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          })()}

          {/* Answer Key & Marking Scheme (Page Break) */}
          {hasAnswerKeyOrScheme && (
            <>
              <div className="page-break" style={{ pageBreakBefore: 'always', marginTop: '40px', borderTop: '2px dashed #ccc', paddingTop: '40px' }} />
              <div className="key-title">ANSWER KEY & MARKING SCHEME</div>
              
              {(() => {
                let keyQCounter = 1;
                return paper.sections.map((section, sIdx) => (
                  <div key={`key-${sIdx}`}>
                    {section.questions.map((q) => {
                      const currentQ = keyQCounter++;
                      if (!q.answerKey && (!q.markingScheme || q.markingScheme.length === 0)) return null
                      return (
                        <div key={`key-q-${q.id}`} className="key-item">
                          <div><strong>Q{currentQ}.</strong> {q.text}</div>
                          {q.answerKey && (
                            <div className="key-ans">Ans: <span style={{ fontWeight: 'normal' }}>{q.answerKey}</span></div>
                          )}
                          {q.markingScheme && q.markingScheme.length > 0 && (
                            <div className="key-scheme">
                              <strong>Marking Scheme:</strong>
                              <ul>
                                {q.markingScheme.map((m, mIdx) => (
                                  <li key={mIdx}>{m}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                ))
              })()}
            </>
          )}

        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// History Section
// ─────────────────────────────────────────────────────────────────────────────
function HistorySection({ papers }: { papers: SavedQuestionPaper[] }) {
  const [expanded, setExpanded] = useState<string | null>(null)

  if (papers.length === 0) {
    return (
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 text-center">
        <History className="h-8 w-8 text-zinc-600 mx-auto mb-2" />
        <p className="text-sm font-semibold text-zinc-400">No question papers yet</p>
        <p className="text-xs text-zinc-600 mt-1">Your generated question papers will appear here.</p>
      </div>
    )
  }

  return (
    <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-zinc-400" />
        <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
          Recent Question Papers ({papers.length})
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        {papers.map((paper) => (
          <div key={paper.id} className="border border-zinc-800 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between p-4 hover:bg-zinc-800/20 transition-colors cursor-pointer"
              onClick={() => setExpanded(expanded === paper.id ? null : paper.id)}>
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-bold text-white truncate">{paper.title}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-zinc-500 font-mono">{paper.class_level}</span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-[10px] text-zinc-500">{paper.subject}</span>
                    <span className="text-zinc-700">·</span>
                    <span className="text-[10px] text-zinc-500 font-mono">{paper.total_marks} Marks</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[10px] text-zinc-500 font-mono hidden sm:block">
                  {new Date(paper.created_at).toLocaleDateString('en-IN')}
                </span>
                <div className="flex items-center gap-1 text-xs text-zinc-400">
                  {expanded === paper.id ? <><EyeOff className="h-3.5 w-3.5" /> Hide</> : <><Eye className="h-3.5 w-3.5" /> View</>}
                </div>
                {expanded === paper.id ? <ChevronUp className="h-4 w-4 text-zinc-500" /> : <ChevronDown className="h-4 w-4 text-zinc-500" />}
              </div>
            </div>

            {expanded === paper.id && (
              <div className="border-t border-zinc-800 p-4 bg-zinc-950/80">
                <QPOutput
                  paper={paper.questions as QPContent}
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

const inputClass = "w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-xs text-white outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all placeholder-zinc-600"
const selectClass = "w-full bg-zinc-950/80 border border-zinc-800 rounded-xl p-3 text-xs text-zinc-200 outline-none focus:border-blue-500/50 cursor-pointer"

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
export default function QuestionPaperForm({ initialHistory }: QuestionPaperFormProps) {
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)
  const [generatedPaper, setGeneratedPaper] = useState<QPContent | null>(null)
  const [savedId, setSavedId] = useState<string | undefined>(undefined)
  const [history, setHistory] = useState<SavedQuestionPaper[]>(initialHistory)
  const formRef = useRef<HTMLFormElement>(null)
  const outputRef = useRef<HTMLDivElement>(null)

  // Dynamic state
  const [subject, setSubject] = useState<SubjectCode>('Information Technology (IT 402)' as any)
  const [classLevel, setClassLevel] = useState<string>('Class IX')
  const [totalMarks, setTotalMarks] = useState<number>(20)

  // Question counts state to enforce sum = totalMarks
  const [q1, setQ1] = useState(5)
  const [q2, setQ2] = useState(3)
  const [q3, setQ3] = useState(3)
  const [q4, setQ4] = useState(0)
  const [q5, setQ5] = useState(0)

  const currentSum = (q1 * 1) + (q2 * 2) + (q3 * 3) + (q4 * 4) + (q5 * 5)

  useEffect(() => {
    if (subject.includes('IT 402')) {
      if (!classLevel.includes('IX') && !classLevel.includes('X')) setClassLevel('Class IX')
    } else if (subject.includes('CS 083')) {
      if (!classLevel.includes('XI') && !classLevel.includes('XII')) setClassLevel('Class XI')
    }
  }, [subject])

  // Simple auto-balancer when total marks changes
  useEffect(() => {
    if (totalMarks === 10) { setQ1(5); setQ2(1); setQ3(1); setQ4(0); setQ5(0) }
    else if (totalMarks === 20) { setQ1(5); setQ2(3); setQ3(3); setQ4(0); setQ5(0) }
    else if (totalMarks === 25) { setQ1(5); setQ2(4); setQ3(4); setQ4(0); setQ5(0) }
    else if (totalMarks === 30) { setQ1(5); setQ2(5); setQ3(5); setQ4(0); setQ5(0) }
    else if (totalMarks === 40) { setQ1(10); setQ2(5); setQ3(4); setQ4(2); setQ5(0) }
    else if (totalMarks === 50) { setQ1(10); setQ2(5); setQ3(5); setQ4(0); setQ5(3) }
    else if (totalMarks === 70) { setQ1(15); setQ2(10); setQ3(5); setQ4(5); setQ5(0) }
  }, [totalMarks])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)

    if (currentSum !== totalMarks) {
      setError(`Sum of questions (${currentSum} marks) must equal Total Marks (${totalMarks}). Please adjust counts.`)
      return
    }

    const formData = new FormData(e.currentTarget)
    // Add controlled states to FormData
    formData.set('num1Mark', q1.toString())
    formData.set('num2Mark', q2.toString())
    formData.set('num3Mark', q3.toString())
    formData.set('num4Mark', q4.toString())
    formData.set('num5Mark', q5.toString())

    startTransition(async () => {
      const result = await generateQuestionPaperAction(formData)
      if (result.error) {
        setError(result.error)
      } else if (result.paper) {
        setGeneratedPaper(result.paper as QPContent)
        setSavedId(result.savedId)
        if (result.savedId) {
          const newHistoryItem: SavedQuestionPaper = {
            id: result.savedId,
            teacher_id: '',
            title: `${formData.get('topic')} - ${formData.get('paperType')}`,
            subject: result.paper.subject,
            class_level: result.paper.classLevel,
            total_marks: result.paper.maxMarks,
            questions: result.paper as QPContent,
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
    setGeneratedPaper(null)
    setSavedId(undefined)
    setError(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="flex flex-col gap-8">
      {/* ── FORM PANEL ─────────────────────────────────────────────────────── */}
      <div className="bg-zinc-900/40 border border-zinc-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center gap-2 mb-6">
          <BookOpen className="h-4 w-4 text-blue-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-400">
            Generate Question Paper (BPS Format)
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

          <FormField label="Topic / Chapter Title *">
            <input
              name="topic"
              type="text"
              required
              placeholder="e.g. Communication Skills - I"
              className={inputClass}
            />
          </FormField>

          <FormField label="Unit / Chapter No. (Optional)">
            <input
              name="unitChapter"
              type="text"
              placeholder="e.g. Unit 1"
              className={inputClass}
            />
          </FormField>

          <FormField label="Paper Type">
            <select name="paperType" className={selectClass}>
              <option value="Class Test">Class Test</option>
              <option value="Unit Test">Unit Test</option>
              <option value="Periodic Assessment">Periodic Assessment</option>
              <option value="Half Yearly Practice">Half Yearly Practice</option>
              <option value="Board Practice">Board Practice</option>
            </select>
          </FormField>

          <FormField label="Difficulty Level">
            <select name="difficultyLevel" className={selectClass} defaultValue="Standard">
              <option value="Basic">Basic</option>
              <option value="Standard">Standard</option>
              <option value="Advanced">Advanced</option>
              <option value="Mixed">Mixed</option>
            </select>
          </FormField>

          <div className="sm:col-span-2 border-t border-zinc-800 pt-5 mt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-4">Marks & Question Distribution</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-4">
              <FormField label="Total Marks">
                <select
                  name="totalMarks"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(parseInt(e.target.value))}
                  className={selectClass}
                >
                  <option value={10}>10 Marks</option>
                  <option value={20}>20 Marks</option>
                  <option value={25}>25 Marks</option>
                  <option value={30}>30 Marks</option>
                  <option value={40}>40 Marks</option>
                  <option value={50}>50 Marks</option>
                  <option value={70}>70 Marks</option>
                </select>
              </FormField>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-zinc-500">Current Sum:</span>
                <span className={`text-sm font-bold ${currentSum === totalMarks ? 'text-emerald-400' : 'text-red-400'}`}>
                  {currentSum} / {totalMarks}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <FormField label="1 Mark Qs">
                <input type="number" value={q1} onChange={e => setQ1(parseInt(e.target.value)||0)} min={0} className={inputClass} />
              </FormField>
              <FormField label="2 Mark Qs">
                <input type="number" value={q2} onChange={e => setQ2(parseInt(e.target.value)||0)} min={0} className={inputClass} />
              </FormField>
              <FormField label="3 Mark Qs">
                <input type="number" value={q3} onChange={e => setQ3(parseInt(e.target.value)||0)} min={0} className={inputClass} />
              </FormField>
              <FormField label="4 Mark Qs">
                <input type="number" value={q4} onChange={e => setQ4(parseInt(e.target.value)||0)} min={0} className={inputClass} />
              </FormField>
              <FormField label="5 Mark Qs">
                <input type="number" value={q5} onChange={e => setQ5(parseInt(e.target.value)||0)} min={0} className={inputClass} />
              </FormField>
            </div>
          </div>

          <div className="sm:col-span-2 border-t border-zinc-800 pt-5 mt-2 flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" name="includeAnswerKey" value="true" defaultChecked className="w-4 h-4 bg-zinc-900 border-zinc-700 rounded text-blue-500 focus:ring-blue-500 focus:ring-offset-zinc-900" />
              <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors">Include Answer Key</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" name="includeMarkingScheme" value="true" defaultChecked className="w-4 h-4 bg-zinc-900 border-zinc-700 rounded text-blue-500 focus:ring-blue-500 focus:ring-offset-zinc-900" />
              <span className="text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors">Include Marking Scheme</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isPending || currentSum !== totalMarks}
            className="sm:col-span-2 bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-extrabold rounded-xl py-4 mt-4 flex items-center justify-center gap-2 text-sm hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isPending ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Generating Paper...</>
            ) : (
              <><BookOpen className="h-4 w-4" /> Generate Question Paper</>
            )}
          </button>
        </form>
      </div>

      {/* ── OUTPUT PANEL ───────────────────────────────────────────────────── */}
      {generatedPaper && (
        <div ref={outputRef}>
          <QPOutput
            paper={generatedPaper}
            savedId={savedId}
            onGenerateAgain={handleGenerateAgain}
          />
        </div>
      )}

      {/* ── HISTORY SECTION ────────────────────────────────────────────────── */}
      <div>
        <HistorySection papers={history} />
      </div>
    </div>
  )
}
