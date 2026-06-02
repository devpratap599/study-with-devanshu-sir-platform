'use server'

import { createClient } from '@/lib/supabase/server'

interface ContactInput {
  name: string
  email?: string
  phone?: string
  reason?: string
  message: string
}

/**
 * Server Action: submitContactMessage
 * Validates the contact form input and inserts it into the database.
 * Fails gracefully if the database schema is not yet applied.
 */
export async function submitContactMessage(input: ContactInput): Promise<{
  ok: boolean
  message?: string
  error?: string
}> {
  try {
    const name = input.name.trim()
    const email = input.email?.trim() || null
    const phone = input.phone?.trim() || null
    const reason = input.reason?.trim() || 'General'
    const message = input.message.trim()

    // 1. Validations
    if (name.length < 2) {
      return { ok: false, error: 'Name must be at least 2 characters.' }
    }
    if (message.length < 10) {
      return { ok: false, error: 'Message must be at least 10 characters.' }
    }
    if (email) {
      const emailRegex = /^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+\.[A-Za-z]+$/
      if (!emailRegex.test(email)) {
        return { ok: false, error: 'Please enter a valid email address.' }
      }
    }

    // 2. Database client connection
    const supabase = await createClient()
    const { error: dbError } = await supabase
      .from('contact_messages')
      .insert({
        name,
        email,
        phone,
        reason,
        message,
        status: 'new'
      })

    if (dbError) {
      console.error('[submitContactMessage] Database Error:', dbError.message)
      // Check if table is missing
      if (dbError.code === '42P01' || dbError.message.includes('does not exist')) {
        return {
          ok: false,
          error: 'Message system is being activated. Please contact through WhatsApp/email for now.'
        }
      }
      return { ok: false, error: 'Failed to record your message. Please try again.' }
    }

    return { ok: true, message: 'Your support ticket has been received. Devanshu Sir will reply soon!' }
  } catch (err: unknown) {
    console.error('[submitContactMessage] Catch error:', err)
    return { ok: false, error: 'An unexpected connection error occurred. Please try again.' }
  }
}
