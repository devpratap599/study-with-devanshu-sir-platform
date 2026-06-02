'use server'

import { require_auth, hasTeacherPremium } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import { buildLessonPlanContent } from '@/lib/generators/lessonPlan'
import { buildQuestionPaperContent } from '@/lib/generators/questionPaper'
import type { BPSLessonPlanInput, SavedLessonPlan, ClassLevel, SubjectCode, DifficultyLevel, LessonType } from '@/lib/types/lessonPlan'
import type { QPInput, SavedQuestionPaper, QuestionPaperType } from '@/lib/types/questionPaper'

// ─────────────────────────────────────────────────────────────────────────────
// Internal Guard — requires Teacher Premium or Admin access
// ─────────────────────────────────────────────────────────────────────────────
async function requireTeacherAccess() {
  const profile = await require_auth()
  const hasPremium = await hasTeacherPremium(profile.id)
  if (!hasPremium) {
    throw new Error('Access Denied. Teacher Premium or Admin subscription required.')
  }
  return profile
}

// ─────────────────────────────────────────────────────────────────────────────
// ACTION: Generate and save a new lesson plan
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Server Action: generateLessonPlanAction
 * 
 * Validates premium access, runs the BPS template generator, and persists the
 * result into public.lesson_plans using adminClient (bypasses RLS).
 */
export async function generateLessonPlanAction(formData: FormData): Promise<{
  success?: boolean
  plan?: ReturnType<typeof buildLessonPlanContent>
  savedId?: string
  error?: string
}> {
  try {
    // 1. Auth & premium gate
    const profile = await requireTeacherAccess()

    // 2. Extract & validate inputs
    const classLevel = formData.get('classLevel') as ClassLevel
    const subject = formData.get('subject') as SubjectCode
    const topic = (formData.get('topic') as string)?.trim()
    const duration = (formData.get('duration') as string)?.trim()
    const unitChapter = (formData.get('unitChapter') as string)?.trim() || undefined
    const difficultyLevel = (formData.get('difficultyLevel') as DifficultyLevel) || 'Standard'
    const lessonType = (formData.get('lessonType') as LessonType) || 'Theory'
    
    const numAssessmentQuestions = parseInt(formData.get('numAssessmentQuestions') as string, 10) || 8
    const numActivities = parseInt(formData.get('numActivities') as string, 10) || 5

    if (!classLevel) return { error: 'Class Level is required.' }
    if (!subject) return { error: 'Subject is required.' }
    if (!topic || topic.length < 3) return { error: 'Topic is required (minimum 3 characters).' }
    if (!duration) return { error: 'Duration / Date Range is required.' }

    const inputs: BPSLessonPlanInput = {
      classLevel,
      subject,
      topic,
      duration,
      unitChapter,
      difficultyLevel,
      lessonType,
      numAssessmentQuestions,
      numActivities
    }

    // 3. Generate structured BPS content
    // Use teacher's real name from profile, fallback to 'Educator'
    const content = buildLessonPlanContent(inputs, profile.full_name || 'Educator')

    // 4. Persist to database using adminClient
    // Note: duration_minutes is set to null because BPS format uses a duration string instead.
    const adminSupabase = createAdminClient()
    const { data: saved, error: dbError } = await adminSupabase
      .from('lesson_plans')
      .insert({
        teacher_id: profile.id,
        topic,
        subject,
        class_level: classLevel,
        duration_minutes: null, 
        content: content as any // Store the entire structure as JSONB
      })
      .select('id')
      .single()

    if (dbError) {
      console.error('[generateLessonPlanAction] DB Error:', dbError.message)
      return { error: 'Lesson plan was generated but could not be saved. Please try again.' }
    }

    return {
      success: true,
      plan: content,
      savedId: saved.id,
    }
  } catch (err: unknown) {
    const error = err as Error
    return { error: error.message || 'An unexpected error occurred. Please try again.' }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ACTION: Fetch the current teacher's recent lesson plans
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Server Action: getMyLessonPlansAction
 */
export async function getMyLessonPlansAction(): Promise<{
  success?: boolean
  plans?: SavedLessonPlan[]
  error?: string
}> {
  try {
    const profile = await requireTeacherAccess()

    const adminSupabase = createAdminClient()
    const { data, error } = await adminSupabase
      .from('lesson_plans')
      .select('*')
      .eq('teacher_id', profile.id)
      .order('created_at', { ascending: false })
      .limit(10)

    if (error) {
      return { error: error.message }
    }

    return { success: true, plans: (data as SavedLessonPlan[]) || [] }
  } catch (err: unknown) {
    const error = err as Error
    return { error: error.message }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ACTION: Generate and save a new question paper
// ─────────────────────────────────────────────────────────────────────────────

export async function generateQuestionPaperAction(formData: FormData): Promise<{
  success?: boolean
  paper?: ReturnType<typeof buildQuestionPaperContent>
  savedId?: string
  error?: string
}> {
  try {
    const profile = await requireTeacherAccess()

    const classLevel = formData.get('classLevel') as ClassLevel
    const subject = formData.get('subject') as SubjectCode
    const unitChapter = (formData.get('unitChapter') as string)?.trim() || ''
    const topic = (formData.get('topic') as string)?.trim()
    const totalMarks = parseInt(formData.get('totalMarks') as string, 10)
    const difficultyLevel = (formData.get('difficultyLevel') as DifficultyLevel | 'Mixed') || 'Standard'
    const paperType = (formData.get('paperType') as QuestionPaperType) || 'Class Test'
    const includeAnswerKey = formData.get('includeAnswerKey') === 'true'
    const includeMarkingScheme = formData.get('includeMarkingScheme') === 'true'
    
    const num1Mark = parseInt(formData.get('num1Mark') as string, 10) || 0
    const num2Mark = parseInt(formData.get('num2Mark') as string, 10) || 0
    const num3Mark = parseInt(formData.get('num3Mark') as string, 10) || 0
    const num4Mark = parseInt(formData.get('num4Mark') as string, 10) || 0
    const num5Mark = parseInt(formData.get('num5Mark') as string, 10) || 0

    if (!classLevel) return { error: 'Class Level is required.' }
    if (!subject) return { error: 'Subject is required.' }
    if (!topic || topic.length < 3) return { error: 'Topic is required (minimum 3 characters).' }
    if (isNaN(totalMarks) || totalMarks < 10) return { error: 'Total Marks is required and must be at least 10.' }

    // Validate Marks
    const calculatedMarks = (num1Mark * 1) + (num2Mark * 2) + (num3Mark * 3) + (num4Mark * 4) + (num5Mark * 5)
    if (calculatedMarks !== totalMarks) {
      return { error: `Sum of generated questions (${calculatedMarks} marks) does not match Total Marks (${totalMarks}). Please adjust question counts.` }
    }

    const inputs: QPInput = {
      classLevel,
      subject,
      unitChapter,
      topic,
      totalMarks,
      difficultyLevel,
      paperType,
      includeAnswerKey,
      includeMarkingScheme,
      num1Mark,
      num2Mark,
      num3Mark,
      num4Mark,
      num5Mark
    }

    const content = buildQuestionPaperContent(inputs)
    const paperTitle = `${topic} - ${paperType}`

    const adminSupabase = createAdminClient()
    const { data: saved, error: dbError } = await adminSupabase
      .from('question_papers')
      .insert({
        teacher_id: profile.id,
        title: paperTitle,
        subject,
        class_level: classLevel,
        total_marks: totalMarks,
        questions: content as any 
      })
      .select('id')
      .single()

    if (dbError) {
      console.error('[generateQuestionPaperAction] DB Error:', dbError.message)
      return { error: 'Question Paper was generated but could not be saved. Please try again.' }
    }

    return {
      success: true,
      paper: content,
      savedId: saved.id,
    }
  } catch (err: unknown) {
    const error = err as Error
    return { error: error.message || 'An unexpected error occurred.' }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ACTION: Fetch the current teacher's recent question papers
// ─────────────────────────────────────────────────────────────────────────────

export async function getMyQuestionPapersAction(): Promise<{
  success?: boolean
  papers?: SavedQuestionPaper[]
  error?: string
}> {
  try {
    const profile = await requireTeacherAccess()

    const adminSupabase = createAdminClient()
    const { data, error } = await adminSupabase
      .from('question_papers')
      .select('*')
      .eq('teacher_id', profile.id)
      .order('created_at', { ascending: false })
      .limit(10)

    if (error) {
      return { error: error.message }
    }

    return { success: true, papers: (data as SavedQuestionPaper[]) || [] }
  } catch (err: unknown) {
    const error = err as Error
    return { error: error.message }
  }
}
