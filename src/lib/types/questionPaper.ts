import type { ClassLevel, SubjectCode, DifficultyLevel } from './lessonPlan'

export type QuestionPaperType = 'Class Test' | 'Unit Test' | 'Periodic Assessment' | 'Half Yearly Practice' | 'Board Practice'

export interface QPInput {
  classLevel: ClassLevel
  subject: SubjectCode
  unitChapter: string
  topic: string
  totalMarks: number
  difficultyLevel: DifficultyLevel | 'Mixed'
  paperType: QuestionPaperType
  includeAnswerKey: boolean
  includeMarkingScheme: boolean
  num1Mark: number
  num2Mark: number
  num3Mark: number
  num4Mark: number
  num5Mark: number
}

export interface QPQuestion {
  id: string
  text: string
  marks: number
  answerKey?: string
  markingScheme?: string[]
}

export interface QPSection {
  name: string
  description: string
  marksPerQuestion: number
  questions: QPQuestion[]
}

export interface QPContent {
  schoolName: string
  schoolAddress: string
  paperTitle: string
  classLevel: string
  subject: string
  topicUnit: string
  maxMarks: number
  timeAllowed: string
  generalInstructions: string[]
  sections: QPSection[]
}

export interface SavedQuestionPaper {
  id: string
  teacher_id: string
  title: string
  subject: string
  class_level: string
  total_marks: number
  questions: QPContent
  created_at: string
}
