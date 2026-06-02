import { createAdminClient } from '@/lib/supabase/admin'
import { redirect } from 'next/navigation'

/**
 * Server-only helper to fetch the user's active subscription.
 * Bypasses RLS strictly to verify billing credentials before rendering pages.
 */
export async function getUserActiveSubscription(userId: string) {
  if (!userId) return null
  const adminSupabase = createAdminClient()
  const { data, error } = await adminSupabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'ACTIVE')
    .single()

  if (error || !data) return null

  // Double check if expired
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return null
  }

  return data
}

/**
 * Checks if the user has the ADMIN role in profiles.
 */
async function isAdminUser(userId: string): Promise<boolean> {
  if (!userId) return false
  const adminSupabase = createAdminClient()
  const { data } = await adminSupabase
    .from('profiles')
    .select('role')
    .eq('id', userId)
    .single()
  return data?.role === 'ADMIN'
}

/**
 * Checks if the user has an active Student Premium or School subscription.
 */
export async function hasStudentPremium(userId: string): Promise<boolean> {
  if (await isAdminUser(userId)) return true
  const sub = await getUserActiveSubscription(userId)
  if (!sub) return false
  return ['STUDENT_PREMIUM', 'SCHOOL'].includes(sub.plan_type)
}

/**
 * Checks if the user has an active Teacher Premium or School subscription.
 */
export async function hasTeacherPremium(userId: string): Promise<boolean> {
  if (await isAdminUser(userId)) return true
  const sub = await getUserActiveSubscription(userId)
  if (!sub) return false
  return ['TEACHER_PREMIUM', 'SCHOOL'].includes(sub.plan_type)
}

/**
 * Checks if the user has any active premium tier subscription.
 */
export async function hasAnyPremium(userId: string): Promise<boolean> {
  if (await isAdminUser(userId)) return true
  const sub = await getUserActiveSubscription(userId)
  return !!sub
}

/**
 * Route protection gate: Ensures user has at least one active premium tier, 
 * otherwise redirects to /premium-lock.
 */
export async function requirePremium(userId: string) {
  const active = await hasAnyPremium(userId)
  if (!active) {
    redirect('/premium-lock')
  }
}

/**
 * Route protection gate: Ensures user has a Teacher Premium or School subscription,
 * otherwise redirects to /premium-lock.
 */
export async function requireTeacherPremium(userId: string) {
  const active = await hasTeacherPremium(userId)
  if (!active) {
    redirect('/premium-lock')
  }
}
