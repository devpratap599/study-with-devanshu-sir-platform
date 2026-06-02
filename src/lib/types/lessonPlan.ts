// ─────────────────────────────────────────────────────────────────────────────
// Bhagirath Public School Lesson Plan — Type Definitions
// ─────────────────────────────────────────────────────────────────────────────

export type ClassLevel = 'IX' | 'X' | 'XI' | 'XII'
export type SubjectCode = 'IT 402' | 'CS 083'
export type DifficultyLevel = 'Basic' | 'Standard' | 'Advanced'
export type LessonType = 'Theory' | 'Practical' | 'Theory + Practical'

/**
 * Input form data for generating a Bhagirath Public School lesson plan.
 */
export interface BPSLessonPlanInput {
  classLevel: ClassLevel
  subject: SubjectCode
  topic: string
  duration: string          // Date range string e.g. "06.04.2026 to 15.04.2026"
  unitChapter?: string      // Optional unit/chapter reference
  difficultyLevel: DifficultyLevel
  lessonType: LessonType
  numAssessmentQuestions: number  // Default: 8
  numActivities: number           // Default: 5
}

/**
 * Structured content of a Bhagirath Public School lesson plan.
 * Stored as JSONB in public.lesson_plans.content
 */
export interface BPSLessonPlanContent {
  // School metadata
  schoolName: string
  schoolAddress: string
  teacherName: string

  // Plan metadata
  classLevel: string
  subject: string
  topic: string
  duration: string
  unitChapter?: string
  difficultyLevel: string
  lessonType: string

  // Section 1: Learning Objectives
  learningObjectives: {
    cognitive: string      // Knowledge/Understanding objective
    affective: string      // Attitude/Appreciation objective
    psychomotor: string    // Skill/Application objective
  }

  // Section 2: Content Analysis
  contentAnalysis: {
    conceptsIdentified: string[]      // 6–10 topic-wise concepts
    skills21stCentury: string[]       // 3–5 21st century skills
    lifeSkills: string[]              // 3–5 real-life applications
  }

  // Section 3: Concept Mapping
  conceptMapping: string   // "A → B → C → D → E"

  // Section 4: Instructional Aids
  instructionalAids: string[]

  // Section 5: Activities
  activities: string[]

  // Section 6: Assessment
  assessmentQuestions: string[]   // 1-mark board-style questions

  // Section 7: Home Assignment
  homeAssignment: string[]

  // Section 8: Feedback
  feedback: string[]
}

/**
 * A saved lesson plan record from public.lesson_plans
 */
export interface SavedLessonPlan {
  id: string
  teacher_id: string
  topic: string
  subject: string
  class_level: string
  duration_minutes: number | null
  content: BPSLessonPlanContent
  created_at: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Legacy types kept for backward compatibility with any existing DB rows
// ─────────────────────────────────────────────────────────────────────────────
export interface LessonPlanInput {
  topic: string
  subject: string
  classLevel: string
  durationMinutes: number
  learningObjectives?: string
  teachingAids?: string
  priorKnowledge?: string
  teachingMethod?: string
  assessmentType?: string
}

export type LessonPlanContent = BPSLessonPlanContent
