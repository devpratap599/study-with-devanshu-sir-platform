'use server'

import { createClient as createServerClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { get_current_user_profile, hasAnyPremium } from '@/lib/auth'

export interface ResourceItem {
  id: string
  title: string
  resource_type: 'DIGITAL_NOTE' | 'HANDWRITTEN_NOTE' | 'PRESENTATION' | 'QUIZ_DECK'
  class_level: string | null
  subject: string | null
  desc?: string
  is_premium: boolean
  created_at?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// STATIC FALLBACK DATA (For unmigrated database or static testing)
// ─────────────────────────────────────────────────────────────────────────────
const MOCK_RESOURCES: (ResourceItem & { file_key: string; desc: string })[] = [
  {
    id: "mock-class-10-free-notes",
    title: "Class 10 IT 402 Free Notes",
    resource_type: "DIGITAL_NOTE",
    class_level: "class-10",
    subject: "IT 402",
    desc: "Complete reference notes for Unit 1: Digital Documentation (Advanced). Full details on Styles, Templates, and Mail Merge.",
    is_premium: false,
    file_key: "free/class10-doc-notes.pdf"
  },
  {
    id: "mock-class-11-free-python",
    title: "Class 11 Python Practice Questions",
    resource_type: "DIGITAL_NOTE",
    class_level: "class-11",
    subject: "CS 083",
    desc: "Chapter-wise basic loop and list program practices for Class 11 CS beginners.",
    is_premium: false,
    file_key: "free/class11-python-practice.pdf"
  },
  {
    id: "mock-class-12-sql-cheatsheet",
    title: "Class 12 SQL Quick Reference",
    resource_type: "DIGITAL_NOTE",
    class_level: "class-12",
    subject: "CS 083",
    desc: "SQL JOINs, DDL/DML, GROUP BY, and HAVING cheatsheet. Essential for 100/100 scoring.",
    is_premium: true,
    file_key: "premium/class12-sql-cheatsheet.pdf"
  },
  {
    id: "mock-class-9-free-doc",
    title: "Digital Documentation Revision Sheet",
    resource_type: "DIGITAL_NOTE",
    class_level: "class-9",
    subject: "IT 402",
    desc: "Short quick revision points for Class 9 IT students. Keyboard shortcuts and basic formatting.",
    is_premium: false,
    file_key: "free/class9-doc-revision.pdf"
  },
  {
    id: "mock-class-12-premium-worksheet",
    title: "Premium Board Exam Worksheet Preview",
    resource_type: "DIGITAL_NOTE",
    class_level: "class-12",
    subject: "CS 083",
    desc: "Descriptive stack and file handling solved worksheet. Extracted directly from board checkers keys.",
    is_premium: true,
    file_key: "premium/class12-stack-worksheet.pdf"
  }
];

// ─────────────────────────────────────────────────────────────────────────────
// ACTIONS IMPLEMENTATIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Server Action: getFreeResources
 * Fetches published, non-premium resources from premium_resources (using preview view)
 * Falls back to free MOCK_RESOURCES if unmigrated.
 */
export async function getFreeResources(): Promise<ResourceItem[]> {
  try {
    const supabase = await createServerClient()
    const { data, error } = await supabase
      .from('public_resources_preview')
      .select('*')
      .eq('is_premium', false)

    if (error) {
      console.warn('[getFreeResources] DB Warning (using mocks):', error.message)
      return MOCK_RESOURCES.filter(r => !r.is_premium)
    }

    return (data as ResourceItem[]) || MOCK_RESOURCES.filter(r => !r.is_premium)
  } catch (err) {
    return MOCK_RESOURCES.filter(r => !r.is_premium)
  }
}

/**
 * Server Action: getPremiumResourcePreviews
 * Fetches published, premium resources metadata from premium_resources (using preview view)
 * Falls back to premium MOCK_RESOURCES if unmigrated.
 */
export async function getPremiumResourcePreviews(): Promise<ResourceItem[]> {
  try {
    const supabase = await createServerClient()
    const { data, error } = await supabase
      .from('public_resources_preview')
      .select('*')
      .eq('is_premium', true)

    if (error) {
      console.warn('[getPremiumResourcePreviews] DB Warning (using mocks):', error.message)
      return MOCK_RESOURCES.filter(r => r.is_premium)
    }

    return (data as ResourceItem[]) || MOCK_RESOURCES.filter(r => r.is_premium)
  } catch (err) {
    return MOCK_RESOURCES.filter(r => r.is_premium)
  }
}

/**
 * Server Action: getResourceSignedUrl
 * Generates a short-lived private storage signed URL for a file download.
 * Performs user checks and premium status validation before generating link.
 */
export async function getResourceSignedUrl(resourceId: string): Promise<{
  success: boolean
  url?: string
  error?: string
}> {
  try {
    let fileKey = ''
    let isPremium = false

    // 1. Handle Mock Resources
    if (resourceId.startsWith('mock-')) {
      const mockRes = MOCK_RESOURCES.find(r => r.id === resourceId)
      if (!mockRes) {
        return { success: false, error: 'Resource not found.' }
      }
      fileKey = mockRes.file_key
      isPremium = mockRes.is_premium

      // Simulating a dummy signed URL download link for testing fallbacks
      if (isPremium) {
        const profile = await get_current_user_profile()
        if (!profile) return { success: false, error: 'Authentication required.' }
        const premiumActive = await hasAnyPremium(profile.id)
        if (!premiumActive) return { success: false, error: 'Upgrade required. Please purchase Premium access.' }
      }

      // Return a safe placeholder link
      return { success: true, url: `https://www.youtube.com/@DevanshuSirCS?note=${resourceId}` }
    }

    // 2. Fetch live resource using Admin client (table query restricted to Admin only)
    const adminSupabase = createAdminClient()
    const { data: res, error } = await adminSupabase
      .from('premium_resources')
      .select('*')
      .eq('id', resourceId)
      .single()

    if (error || !res) {
      return { success: false, error: 'Resource not found or database table is missing.' }
    }

    fileKey = res.file_key
    isPremium = res.is_premium

    // 3. Subscription checks
    if (isPremium) {
      const profile = await get_current_user_profile()
      if (!profile) {
        return { success: false, error: 'Authentication required for premium resources.' }
      }
      const premiumActive = await hasAnyPremium(profile.id)
      if (!premiumActive) {
        return { success: false, error: 'Premium subscription required to access this resource.' }
      }
    }

    // 4. Generate 1-hour signed download URL from private storage bucket
    const { data: signed, error: storageError } = await adminSupabase
      .storage
      .from('premium_resources')
      .createSignedUrl(fileKey, 3600)

    if (storageError || !signed?.signedUrl) {
      console.error('[getResourceSignedUrl] Storage URL Generation failed:', storageError?.message)
      return { success: false, error: 'Failed to generate download link from file vault.' }
    }

    return { success: true, url: signed.signedUrl }
  } catch (err) {
    console.error('[getResourceSignedUrl] Catch error:', err)
    return { success: false, error: 'Failed to compile resource links.' }
  }
}
