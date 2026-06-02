'use server'

import { get_current_user_profile } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'

/**
 * Strict server-side security gate.
 * Validates that the calling user has an authenticated session and is an Admin.
 */
async function requireAdmin() {
  const profile = await get_current_user_profile()
  if (!profile || profile.role !== 'ADMIN') {
    throw new Error('Access Denied. Administrative privileges required.')
  }
  return profile
}

/**
 * Administrative Server Action to fetch all user profiles.
 * Also queries subscription tables to present tier status.
 */
export async function getAllUsersAction() {
  try {
    await requireAdmin()

    const adminSupabase = createAdminClient()
    const { data: users, error } = await adminSupabase
      .from('profiles')
      .select(`
        *,
        subscriptions (
          plan_type,
          status,
          expires_at
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      return { error: error.message }
    }

    return { success: true, users }
  } catch (err: any) {
    return { error: err.message }
  }
}

/**
 * Administrative Server Action to update any user's role.
 * Validates role categories ('STUDENT', 'TEACHER', 'ADMIN').
 */
export async function updateUserRoleAction(userId: string, role: 'STUDENT' | 'TEACHER' | 'ADMIN') {
  try {
    await requireAdmin()

    if (!userId) {
      return { error: 'User ID is required.' }
    }

    if (role !== 'STUDENT' && role !== 'TEACHER' && role !== 'ADMIN') {
      return { error: 'Invalid role selection.' }
    }

    const adminSupabase = createAdminClient()
    const { error } = await adminSupabase
      .from('profiles')
      .update({ role })
      .eq('id', userId)

    if (error) {
      return { error: error.message }
    }

    return { success: true, message: `User role has been successfully updated to ${role}.` }
  } catch (err: any) {
    return { error: err.message }
  }
}

/**
 * Administrative Server Action to activate/deactivate user status.
 * Forces immediate session lockouts on subsequent requests.
 */
export async function toggleUserActiveAction(userId: string, isActive: boolean) {
  try {
    await requireAdmin()

    if (!userId) {
      return { error: 'User ID is required.' }
    }

    const adminSupabase = createAdminClient()
    const { error } = await adminSupabase
      .from('profiles')
      .update({ is_active: isActive })
      .eq('id', userId)

    if (error) {
      return { error: error.message }
    }

    const statusText = isActive ? 'activated' : 'deactivated'
    return { success: true, message: `User account has been successfully ${statusText}.` }
  } catch (err: any) {
    return { error: err.message }
  }
}

// =======================================================================
// PREMIUM SUBSCRIPTION COMMAND ACTIONS (PHASE 4)
// =======================================================================

/**
 * Administrative Server Action to query any user's subscription profile.
 */
export async function getUserSubscriptionAction(userId: string) {
  try {
    await requireAdmin()
    
    if (!userId) return { error: 'User ID is required.' }

    const adminSupabase = createAdminClient()
    const { data, error } = await adminSupabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle()

    if (error) {
      return { error: error.message }
    }

    return { success: true, subscription: data }
  } catch (err: any) {
    return { error: err.message }
  }
}

/**
 * Administrative Server Action to update or initialize a subscription for any user.
 */
export async function updateUserSubscriptionAction(
  userId: string,
  planType: 'FREE' | 'STUDENT_PREMIUM' | 'TEACHER_PREMIUM' | 'SCHOOL',
  status: 'ACTIVE' | 'EXPIRED' | 'CANCELLED' | 'PENDING',
  expiresAtStr: string | null
) {
  try {
    await requireAdmin()

    if (!userId) return { error: 'User ID is required.' }

    if (
      planType !== 'FREE' && 
      planType !== 'STUDENT_PREMIUM' && 
      planType !== 'TEACHER_PREMIUM' && 
      planType !== 'SCHOOL'
    ) {
      return { error: 'Invalid plan type selection.' }
    }

    if (
      status !== 'ACTIVE' && 
      status !== 'EXPIRED' && 
      status !== 'CANCELLED' && 
      status !== 'PENDING'
    ) {
      return { error: 'Invalid status selection.' }
    }

    const expiresAt = expiresAtStr ? new Date(expiresAtStr) : null
    const startsAt = status === 'ACTIVE' ? new Date() : null

    const adminSupabase = createAdminClient()

    // Determine if user has a record in the database
    const { data: existingSub, error: queryError } = await adminSupabase
      .from('subscriptions')
      .select('id')
      .eq('user_id', userId)
      .maybeSingle()

    if (queryError) {
      return { error: queryError.message }
    }

    let saveError = null
    if (existingSub) {
      // Update existing record
      const { error: updateError } = await adminSupabase
        .from('subscriptions')
        .update({
          plan_type: planType,
          status: status,
          starts_at: startsAt ? startsAt.toISOString() : null,
          expires_at: expiresAt ? expiresAt.toISOString() : null,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
      saveError = updateError
    } else {
      // Insert new record
      const { error: insertError } = await adminSupabase
        .from('subscriptions')
        .insert({
          user_id: userId,
          plan_type: planType,
          status: status,
          starts_at: startsAt ? startsAt.toISOString() : null,
          expires_at: expiresAt ? expiresAt.toISOString() : null
        })
      saveError = insertError
    }

    if (saveError) {
      return { error: saveError.message }
    }

    return { success: true, message: `Successfully configured user subscription to ${planType} (${status}).` }
  } catch (err: any) {
    return { error: err.message }
  }
}

/**
 * Administrative Server Action to cancel a subscription, resetting to Free tier.
 */
export async function cancelUserSubscriptionAction(userId: string) {
  return await updateUserSubscriptionAction(userId, 'FREE', 'CANCELLED', null)
}

/**
 * Administrative Server Action to activate/grant premium tier for a specified duration in days.
 */
export async function activatePremiumAction(
  userId: string,
  planType: 'STUDENT_PREMIUM' | 'TEACHER_PREMIUM' | 'SCHOOL',
  durationDays: number
) {
  if (durationDays <= 0) {
    return { error: 'Duration days must be a positive integer.' }
  }

  const expiry = new Date()
  expiry.setDate(expiry.getDate() + durationDays)
  return await updateUserSubscriptionAction(userId, planType, 'ACTIVE', expiry.toISOString())
}

/**
 * Administrative Server Action to retrieve contact messages.
 */
export async function getContactMessagesAction() {
  try {
    await requireAdmin()

    const adminSupabase = createAdminClient()
    const { data: messages, error } = await adminSupabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      if (error.code === '42P01') {
        return { success: true, messages: [], warning: 'contact_messages table does not exist.' }
      }
      return { error: error.message }
    }

    return { success: true, messages }
  } catch (err: any) {
    return { error: err.message }
  }
}

/**
 * Administrative Server Action to update contact message status.
 */
export async function updateContactMessageStatusAction(messageId: string, status: string) {
  try {
    await requireAdmin()

    const adminSupabase = createAdminClient()
    const { error } = await adminSupabase
      .from('contact_messages')
      .update({ status })
      .eq('id', messageId)

    if (error) {
      return { error: error.message }
    }

    return { success: true, message: 'Message status updated successfully.' }
  } catch (err: any) {
    return { error: err.message }
  }
}
