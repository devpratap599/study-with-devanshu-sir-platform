'use server'

import { createClient } from '@/lib/supabase/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { ensureProfileExists } from '@/lib/auth/ensureProfileExists'

/**
 * Helper to translate raw database/auth errors into clean, user-friendly messages.
 */
function translateError(error: any): string {
  if (!error) return 'An unexpected authentication error occurred.'
  const msg = error.message.toLowerCase()
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Too many requests. Please wait a few minutes before trying again.'
  }
  if (msg.includes('already registered') || msg.includes('user already exists') || msg.includes('unique constraint')) {
    return 'An account with this email address already exists. Please sign in instead.'
  }
  if (msg.includes('email confirmation') || msg.includes('confirm your email')) {
    return 'An email confirmation is required. Please check your inbox for the verification link.'
  }
  if (msg.includes('invalid login credentials') || msg.includes('invalid credentials')) {
    return 'Incorrect email or password.'
  }
  return error.message
}

const SYNC_ERROR_MESSAGE = 'Your account was created, but profile setup was incomplete. Please try signing in again. If it continues, contact Devanshu Sir.'

/**
 * Server Action to handle Email/Password login
 */
export async function loginAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const supabase = await createClient()

  // Sign in via Supabase Auth
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: translateError(error) }
  }

  // =======================================================================
  // SAFE DEVELOPMENT DEBUG LOGS
  // =======================================================================
  console.log('[DEBUG] --- loginAction Debug Check ---');
  console.log('[DEBUG] Auth user exists:', !!data.user);
  console.log('[DEBUG] Auth user id prefix:', data.user?.id ? data.user.id.slice(0, 8) : 'N/A');
  console.log('[DEBUG] Auth user email:', data.user?.email || 'N/A');
  
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  console.log('[DEBUG] SUPABASE_SERVICE_ROLE_KEY exists:', !!serviceKey, 'length:', serviceKey ? serviceKey.length : 0);

  if (!data.user) {
    return { error: 'Authentication succeeded, but user metadata is missing.' }
  }

  // Strict check: Secure profile existence synchronizer
  let profile = null
  try {
    profile = await ensureProfileExists(data.user)
    console.log('[DEBUG] ensureProfileExists returned profile:', !!profile);
    if (profile) {
      console.log('[DEBUG] Profile role:', profile.role, 'is_active:', profile.is_active);
    }
  } catch (err: any) {
    console.error('[DEBUG] ensureProfileExists threw error:', err.name, '-', err.message);
    // Return safe development message showing the safe error message
    return { 
      error: `${SYNC_ERROR_MESSAGE} (Debug Error: ${err.name} - ${err.message})` 
    }
  }

  if (!profile) {
    return { error: `${SYNC_ERROR_MESSAGE} (Debug Error: ProfileIsNull)` }
  }

  // Strict check: Account status validation
  if (!profile.is_active) {
    await supabase.auth.signOut()
    return { error: 'Your account is currently inactive. Please contact the administrator.' }
  }

  // Determine correct target dashboard path based on RLS-validated role
  let redirectUrl = '/student/dashboard'
  if (profile.role === 'ADMIN') {
    redirectUrl = '/admin/dashboard'
  } else if (profile.role === 'TEACHER') {
    redirectUrl = '/teacher/dashboard'
  }

  return { success: true, redirectUrl }
}

/**
 * Server Action to handle Email/Password signup
 */
export async function registerAction(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const role = formData.get('role') as 'STUDENT' | 'TEACHER'

  if (!email || !password || !fullName || !role) {
    return { error: 'All fields are required.' }
  }

  if (role !== 'STUDENT' && role !== 'TEACHER') {
    return { error: 'Invalid role selection.' }
  }

  const supabase = await createClient()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  // Register user via Supabase Auth with custom PKCE redirect callback
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback`,
      data: {
        full_name: fullName,
      },
    },
  })

  if (error) {
    return { error: translateError(error) }
  }

  if (!data.user) {
    return { error: 'Signup succeeded, but user data is unavailable.' }
  }

  // Secure profile creation instantly to prevent page resolution bugs
  let profile = null
  try {
    profile = await ensureProfileExists(data.user)
  } catch (err: any) {
    return { error: `${SYNC_ERROR_MESSAGE} (Debug Error: ${err.name} - ${err.message})` }
  }

  // Student accounts default to 'STUDENT' automatically.
  // If the user selected the TEACHER role, we elevate their profile.
  if (role === 'TEACHER') {
    const adminSupabase = createAdminClient()
    const { error: updateError } = await adminSupabase
      .from('profiles')
      .update({ role: 'TEACHER' })
      .eq('id', data.user.id)

    if (updateError) {
      console.error(`[AUTH LOG] Teacher role update failed for User ID "${data.user.id}":`, updateError.message)
      return { error: 'Your account was created, but teacher role allocation failed. Please contact Devanshu Sir.' }
    }
    console.log(`[AUTH LOG] Role elevated to TEACHER successfully for User ID: "${data.user.id}".`)
  }

  // Check if session is already active (i.e. email confirmation disabled / auto-logged in)
  if (data.session) {
    let redirectUrl = '/student/dashboard'
    if (role === 'TEACHER') {
      redirectUrl = '/teacher/dashboard'
    }
    return { success: true, redirectUrl, sessionActive: true }
  }

  return { 
    success: true, 
    sessionActive: false, 
    message: 'An email confirmation is required. Please check your inbox for the verification link to activate your profile.' 
  }
}

/**
 * Server Action to handle forgot password requests
 */
export async function forgotPasswordAction(formData: FormData) {
  const email = formData.get('email') as string

  if (!email) {
    return { error: 'Email address is required.' }
  }

  const supabase = await createClient()
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/reset-password`,
  })

  if (error) {
    return { error: translateError(error) }
  }

  return { success: true, message: 'Password recovery link has been sent to your email address.' }
}

/**
 * Server Action to handle session logout
 */
export async function logoutAction() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  return { success: true }
}
