import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export { ensureProfileExists } from './ensureProfileExists'
export * from './premium'

export async function get_current_user_profile() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return profile
}

export async function require_auth() {
  const profile = await get_current_user_profile()
  if (!profile) {
    redirect('/login')
  }
  return profile
}

export async function require_role(role: 'STUDENT' | 'TEACHER' | 'ADMIN') {
  const profile = await require_auth()
  if (profile.role !== role) {
    redirect('/403')
  }
  return profile
}

export async function require_any_role(roles: ('STUDENT' | 'TEACHER' | 'ADMIN')[]) {
  const profile = await require_auth()
  if (!roles.includes(profile.role as any)) {
    redirect('/403')
  }
  return profile
}

export async function is_admin() {
  const profile = await get_current_user_profile()
  return profile?.role === 'ADMIN'
}

export async function is_teacher_or_admin() {
  const profile = await get_current_user_profile()
  return profile?.role === 'TEACHER' || profile?.role === 'ADMIN'
}

export async function has_active_subscription(user_id: string) {
  const supabase = await createClient()
  const { data: sub } = await supabase
    .from('subscriptions')
    .select('status, expires_at')
    .eq('user_id', user_id)
    .eq('status', 'ACTIVE')
    .single()

  if (!sub) return false
  
  // Check if expired
  if (sub.expires_at && new Date(sub.expires_at) < new Date()) {
    return false
  }

  return true
}
