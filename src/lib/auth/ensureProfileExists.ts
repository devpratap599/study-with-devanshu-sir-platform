import { createAdminClient } from '@/lib/supabase/admin'

/**
 * Server-only helper to guarantee that a user profile row exists in public.profiles.
 * If the row does not exist, it securely initializes the record using the admin client.
 * 
 * Safe development telemetry logs are produced to verify operations.
 */
export async function ensureProfileExists(user: any) {
  if (!user) return null

  const adminSupabase = createAdminClient()

  // 1. Inspect if user profile already exists (bypassing RLS safely on server-side)
  const { data: profile, error } = await adminSupabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (profile) {
    console.log(`[AUTH LOG] User ID: "${user.id}" - profile found successfully inside public.profiles.`);
    return profile
  }

  // 2. Profile row is missing. Create a secure, structured record.
  console.log(`[AUTH LOG] User ID: "${user.id}" - profile is missing from public.profiles. Initializing fallback profile...`);
  
  const emailPrefix = user.email ? user.email.split('@')[0] : 'user'
  const fullName = user.user_metadata?.full_name || emailPrefix

  const newProfile = {
    id: user.id,
    email: user.email,
    full_name: fullName,
    role: 'STUDENT', // Default to STUDENT
    is_active: true  // Default active
  }

  const { data: createdProfile, error: createError } = await adminSupabase
    .from('profiles')
    .insert(newProfile)
    .select('*')
    .single()

  if (createError || !createdProfile) {
    console.error(`[AUTH LOG] Profile sync failed for User ID: "${user.id}":`, createError?.message);
    throw new Error('Failed to synchronize profile record.')
  }

  console.log(`[AUTH LOG] Fallback profile generated successfully for User ID: "${user.id}".`);
  return createdProfile
}
