import { createClient as createSupabaseClient } from '@supabase/supabase-js'

/**
 * Creates a server-only Supabase client using the superuser service_role key.
 * This client BYPASSES Row Level Security (RLS).
 * 
 * CRITICAL WARNING:
 * This MUST NEVER be imported, referenced, or executed in any client-side components.
 * It is designated strictly for secure Server Actions and API Route handlers.
 */
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!url || !serviceRoleKey) {
    throw new Error('Supabase admin environment variables are missing in this environment.')
  }

  return createSupabaseClient(url, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  })
}
