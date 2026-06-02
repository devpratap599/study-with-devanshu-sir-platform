'use server'

import { createClient as createServerClient } from '@/lib/supabase/server'

export interface LessonItem {
  id: string
  title: string
  slug: string
  description: string | null
  content: string | null
  unit: string | null
  class_level: string | null
  subject: string | null
  order_index: number
  is_premium: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// STATIC FALLBACK LESSON DATA
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_LESSONS: Record<string, LessonItem[]> = {
  "class-9-it": [
    {
      id: "mock-l9-1",
      title: "Unit 1: Introduction to IT-ITeS Industry",
      slug: "intro-to-it-ites",
      description: "Understand the basic structure and utility of the IT and enabled services sector in India.",
      content: "Detailed logic of ICT frameworks and industry pathways.",
      unit: "Unit 1",
      class_level: "class-9-it",
      subject: "IT 402",
      order_index: 1,
      is_premium: false
    },
    {
      id: "mock-l9-2",
      title: "Unit 2: Data Entry & Keyboarding Skills",
      slug: "data-entry-typing",
      description: "Learn ergonomics, positioning, touch typing mechanics, and keyboard shortcuts.",
      content: "Fingers positioning guides and speed verification checklists.",
      unit: "Unit 2",
      class_level: "class-9-it",
      subject: "IT 402",
      order_index: 2,
      is_premium: false
    }
  ],
  "class-10-it": [
    {
      id: "mock-l10-1",
      title: "Unit 1: Advanced Styles & Templates",
      slug: "advanced-styles-templates",
      description: "Learn to construct and apply Page, Character, and Paragraph styles to speed up documentation formatting.",
      content: "Creating styling sheets and templates rules.",
      unit: "Unit 1",
      class_level: "class-10-it",
      subject: "IT 402",
      order_index: 1,
      is_premium: false
    },
    {
      id: "mock-l10-2",
      title: "Unit 2: Mail Merge Step-by-Step",
      slug: "mail-merge-guide",
      description: "Combine standard documents with data sources to automate customized letters for bulk deliveries.",
      content: "Data fields mapping, envelope labeling, and merged file downloads.",
      unit: "Unit 1",
      class_level: "class-10-it",
      subject: "IT 402",
      order_index: 2,
      is_premium: false
    },
    {
      id: "mock-l10-3",
      title: "Unit 3: Relational Database & SQL SELECT",
      slug: "rdbms-sql-basics",
      description: "Understand relational schemas, table constraints (Primary vs Foreign Keys), and basic data retrieval queries.",
      content: "Select constraints, table relationships, and SQL templates.",
      unit: "Unit 3",
      class_level: "class-10-it",
      subject: "IT 402",
      order_index: 3,
      is_premium: true
    }
  ],
  "class-11-cs": [
    {
      id: "mock-l11-1",
      title: "Unit 1: Number Systems & Conversions",
      slug: "number-systems-conversions",
      description: "Learn how to convert numbers between Binary, Octal, Decimal, and Hexadecimal formats cleanly.",
      content: "Base multipliers, remainder tables, and bit alignments.",
      unit: "Unit 1",
      class_level: "class-11-cs",
      subject: "CS 083",
      order_index: 1,
      is_premium: false
    },
    {
      id: "mock-l11-2",
      title: "Unit 2: Tracing Python For Loops",
      slug: "python-loop-tracing",
      description: "Master output predictions of nested ranges and variable step increments by drawing dry-run index tables.",
      content: "Memory status tracking, loops checks, and range bounds rules.",
      unit: "Unit 2",
      class_level: "class-11-cs",
      subject: "CS 083",
      order_index: 2,
      is_premium: false
    }
  ],
  "class-12-cs": [
    {
      id: "mock-l12-1",
      title: "Unit 1: Functions, Scopes & Parameters",
      slug: "python-functions-scopes",
      description: "Trace variable scopes (Local vs Global) and parameter matching rules in complex function outputs.",
      content: "LEGB rules, global keyword declarations, and return executions.",
      unit: "Unit 1",
      class_level: "class-12-cs",
      subject: "CS 083",
      order_index: 1,
      is_premium: false
    },
    {
      id: "mock-l12-2",
      title: "Unit 2: Stack push() and pop() Algorithms",
      slug: "stack-algorithms-lists",
      description: "Implement Stack data structures using Python lists. Write clean logic for push and pop checking underflow constraints.",
      content: "LIFO, list index matching, underflow checks, and display functions.",
      unit: "Unit 1",
      class_level: "class-12-cs",
      subject: "CS 083",
      order_index: 2,
      is_premium: true
    }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// ACTIONS IMPLEMENTATIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Server Action: getLessonsByCourseSlug
 * Fetches all published lessons matching a course slug.
 * Falls back to MOCK_LESSONS if database tables are unmigrated.
 */
export async function getLessonsByCourseSlug(slug: string): Promise<LessonItem[]> {
  try {
    const supabase = await createServerClient()
    const { data, error } = await supabase
      .from('lessons')
      .select('*')
      .eq('class_level', slug)
      .eq('is_published', true)
      .order('order_index', { ascending: true })

    if (error) {
      console.warn('[getLessonsByCourseSlug] DB Warning (using mocks):', error.message)
      return MOCK_LESSONS[slug] || []
    }

    return (data as LessonItem[]) || MOCK_LESSONS[slug] || []
  } catch (err) {
    return MOCK_LESSONS[slug] || []
  }
}
