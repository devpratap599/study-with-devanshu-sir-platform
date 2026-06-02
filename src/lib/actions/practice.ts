'use server'

import { createClient as createServerClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { get_current_user_profile, hasStudentPremium } from '@/lib/auth'

export interface QuizPreview {
  id: string
  course_id?: string | null
  lesson_id?: string | null
  title: string
  description: string | null
  class_level: string | null
  subject: string | null
  topic: string | null
  difficulty: string
  estimated_minutes: number
  question_count: number
  is_premium: boolean
  created_at?: string
}

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
}

// ─────────────────────────────────────────────────────────────────────────────
// STATIC FALLBACK DATA (For offline testing / unmigrated DB)
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_QUIZZES: QuizPreview[] = [
  {
    id: "mock-python-basics",
    title: "Python Basics Quiz",
    description: "Test your understanding of Python variables, keywords, and simple flow control.",
    class_level: "Class 11 CS",
    subject: "Computer Science",
    topic: "Python Fundamentals",
    difficulty: "Beginner",
    estimated_minutes: 10,
    question_count: 3,
    is_premium: false
  },
  {
    id: "mock-class-10-it-doc",
    title: "Class 10 IT Digital Documentation",
    description: "Mock test on styles, template creations, and Mail Merge operations.",
    class_level: "Class 10 IT",
    subject: "Information Technology",
    topic: "Digital Documentation",
    difficulty: "Intermediate",
    estimated_minutes: 15,
    question_count: 2,
    is_premium: false
  },
  {
    id: "mock-sql-basics",
    title: "SQL Basics Quiz",
    description: "Database keys, DDL vs DML commands, and simple SELECT statements.",
    class_level: "Class 12 CS",
    subject: "Computer Science",
    topic: "Database Management",
    difficulty: "Beginner",
    estimated_minutes: 12,
    question_count: 2,
    is_premium: false
  }
];

const MOCK_QUESTIONS_DB: Record<string, Array<{ id: string; prompt: string; options: string[]; correct: string }>> = {
  "mock-python-basics": [
    {
      id: "q1",
      prompt: "Which of the following is a valid Python variable name?",
      options: ["2variables", "var-name", "var_name", "break"],
      correct: "var_name"
    },
    {
      id: "q2",
      prompt: "What is the output of print(2 ** 3) in Python?",
      options: ["6", "8", "9", "5"],
      correct: "8"
    },
    {
      id: "q3",
      prompt: "Which keyword is used to define a function in Python?",
      options: ["func", "define", "def", "function"],
      correct: "def"
    }
  ],
  "mock-class-10-it-doc": [
    {
      id: "q1",
      prompt: "Which option in Mail Merge is used to combine the document with data source?",
      options: ["Merge to New Document", "Insert Field", "Filter", "Preview"],
      correct: "Merge to New Document"
    },
    {
      id: "q2",
      prompt: "Styles in a document help to achieve:",
      options: ["Consistency", "Readability", "Faster Formatting", "All of the above"],
      correct: "All of the above"
    }
  ],
  "mock-sql-basics": [
    {
      id: "q1",
      prompt: "Which of the following is a DML command?",
      options: ["CREATE", "ALTER", "INSERT", "DROP"],
      correct: "INSERT"
    },
    {
      id: "q2",
      prompt: "What does SQL stand for?",
      options: ["Structured Query Language", "Simple Query Language", "Structured Queue Layout", "Standard Query Link"],
      correct: "Structured Query Language"
    }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// ACTIONS IMPLEMENTATIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Server Action: getPublishedQuizPreviews
 * Fetches all published quizzes from public_quizzes_preview view.
 * Falls back to MOCK_QUIZZES if table/view doesn't exist.
 */
export async function getPublishedQuizPreviews(): Promise<QuizPreview[]> {
  try {
    const supabase = await createServerClient()
    const { data, error } = await supabase
      .from('public_quizzes_preview')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.warn('[getPublishedQuizPreviews] DB Warning (using mock fallbacks):', error.message)
      return MOCK_QUIZZES
    }

    return (data as QuizPreview[]) || MOCK_QUIZZES
  } catch (err) {
    console.error('[getPublishedQuizPreviews] Connection error, returning mocks:', err)
    return MOCK_QUIZZES
  }
}

/**
 * Server Action: getQuizForAttempt
 * Fetches prompts & options for a quiz by ID. Strips out correct answers.
 * Handles both mock IDs and live database IDs.
 */
export async function getQuizForAttempt(quizId: string): Promise<{
  success: boolean
  quiz?: { title: string; description: string | null; is_premium: boolean }
  questions?: QuizQuestion[]
  error?: string
}> {
  try {
    // 1. Handle Mock Quizzes
    if (quizId.startsWith('mock-')) {
      const mockQuiz = MOCK_QUIZZES.find(q => q.id === quizId)
      const mockQuestions = MOCK_QUESTIONS_DB[quizId]
      if (!mockQuiz || !mockQuestions) {
        return { success: false, error: 'Quiz not found.' }
      }
      return {
        success: true,
        quiz: {
          title: mockQuiz.title,
          description: mockQuiz.description,
          is_premium: mockQuiz.is_premium
        },
        questions: mockQuestions.map(q => ({ id: q.id, prompt: q.prompt, options: q.options }))
      }
    }

    // 2. Fetch live quiz from public_quizzes_preview
    const supabase = await createServerClient()
    const { data: quiz, error } = await supabase
      .from('public_quizzes_preview')
      .select('*')
      .eq('id', quizId)
      .single()

    if (error || !quiz) {
      return { success: false, error: 'Quiz not found or database table is missing.' }
    }

    // 3. Premium verification gate
    if (quiz.is_premium) {
      const profile = await get_current_user_profile()
      if (!profile) {
        return { success: false, error: 'Authentication required for premium quizzes.' }
      }
      const hasPremium = await hasStudentPremium(profile.id)
      if (!hasPremium) {
        return { success: false, error: 'Premium subscription required to attempt this quiz.' }
      }
    }

    // 4. Return sanitized questions (correct keys already deleted by view layer)
    const questionsArray = Array.isArray(quiz.questions) ? quiz.questions : []
    return {
      success: true,
      quiz: {
        title: quiz.title,
        description: quiz.description,
        is_premium: quiz.is_premium
      },
      questions: questionsArray as QuizQuestion[]
    }
  } catch (err) {
    return { success: false, error: 'Failed to retrieve quiz details.' }
  }
}

/**
 * Server Action: submitQuizAttempt
 * Compares submitted answers against correct answers on the server side.
 * Logs attempt in quiz_attempts for authenticated users.
 */
export async function submitQuizAttempt(
  quizId: string,
  submittedAnswers: Record<string, string>
): Promise<{
  success: boolean
  score?: number
  total?: number
  percentage?: number
  feedback?: string
  error?: string
}> {
  try {
    let quizTitle = ''
    let questionsList: Array<{ id: string; correct: string }> = []
    let isPremium = false

    // 1. Handle Mock Quizzes
    if (quizId.startsWith('mock-')) {
      const mockQuiz = MOCK_QUIZZES.find(q => q.id === quizId)
      const mockQuestions = MOCK_QUESTIONS_DB[quizId]
      if (!mockQuiz || !mockQuestions) {
        return { success: false, error: 'Quiz not found.' }
      }
      quizTitle = mockQuiz.title
      questionsList = mockQuestions
      isPremium = mockQuiz.is_premium
    } else {
      // 2. Fetch live quiz from base quizzes table using admin client (bypasses RLS since table is private)
      const adminSupabase = createAdminClient()
      const { data: quiz, error } = await adminSupabase
        .from('quizzes')
        .select('*')
        .eq('id', quizId)
        .single()

      if (error || !quiz) {
        return { success: false, error: 'Quiz not found or database table is missing.' }
      }

      quizTitle = quiz.title
      questionsList = Array.isArray(quiz.questions) ? quiz.questions : []
      isPremium = quiz.is_premium
    }

    // 3. Premium Gate (Additional verification on submit)
    const profile = await get_current_user_profile()
    if (isPremium) {
      if (!profile) {
        return { success: false, error: 'Authentication required for premium quizzes.' }
      }
      const hasPremium = await hasStudentPremium(profile.id)
      if (!hasPremium) {
        return { success: false, error: 'Premium subscription required.' }
      }
    }

    // 4. Grade Answers Server-Side
    let score = 0
    const total = questionsList.length

    questionsList.forEach((q) => {
      const userAnswer = submittedAnswers[q.id]
      if (userAnswer && userAnswer.trim() === q.correct.trim()) {
        score++
      }
    })

    const percentage = total > 0 ? parseFloat(((score / total) * 100).toFixed(2)) : 0

    // Generate Hinglish motivational feedback
    let feedback = 'Practice harder! Logic ko samajhne ki koshish karo.'
    if (percentage === 100) {
      feedback = 'Shabash! Perfect score! Devanshu Sir points clear hain.'
    } else if (percentage >= 75) {
      feedback = 'Bohot achhe! Commendable score, just a few revisions left.'
    } else if (percentage >= 40) {
      feedback = 'Acha attempt hai! Re-read note sheets aur tracing dry run karo.'
    }

    // 5. Persist Attempt (only if user is authenticated)
    if (profile && !quizId.startsWith('mock-')) {
      const supabase = await createServerClient()
      const { error: dbError } = await supabase
        .from('quiz_attempts')
        .insert({
          quiz_id: quizId,
          user_id: profile.id,
          user_email: profile.email,
          score,
          total_questions: total,
          percentage,
          answers: submittedAnswers
        })

      if (dbError) {
        console.error('[submitQuizAttempt] Failed to save attempt logs:', dbError.message)
      }
    }

    return {
      success: true,
      score,
      total,
      percentage,
      feedback
    }
  } catch (err) {
    console.error('[submitQuizAttempt] Catch error:', err)
    return { success: false, error: 'Failed to process quiz submission.' }
  }
}
