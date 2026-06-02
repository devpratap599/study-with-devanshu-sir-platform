import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { ensureProfileExists } from '@/lib/auth/ensureProfileExists'

/**
 * Route Handler to capture PKCE/OAuth auth codes and exchange them 
 * for browser session cookies, performing role-based redirection.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')

  if (code) {
    const supabase = await createClient()
    
    // Exchange token code for an active browser session
    const { data: { user }, error } = await supabase.auth.exchangeCodeForSession(code)
    
    if (error || !user) {
      return NextResponse.redirect(`${origin}/login?error=callback_failed`)
    }

    // Guarantee that profile exists inside the public.profiles database table
    let profile = null
    try {
      profile = await ensureProfileExists(user)
    } catch (err) {
      return NextResponse.redirect(`${origin}/login?error=profile_failed`)
    }

    if (!profile) {
      return NextResponse.redirect(`${origin}/login?error=profile_failed`)
    }

    // Lockout: Inactive profiles are immediately logged out
    if (!profile.is_active) {
      await supabase.auth.signOut()
      return NextResponse.redirect(`${origin}/login?error=inactive`)
    }

    // Role-based target dashboard routing
    let targetPath = '/student/dashboard'
    if (profile.role === 'ADMIN') {
      targetPath = '/admin/dashboard'
    } else if (profile.role === 'TEACHER') {
      targetPath = '/teacher/dashboard'
    }

    return NextResponse.redirect(`${origin}${targetPath}`)
  }

  // fallback if code parameter is missing
  return NextResponse.redirect(`${origin}/login?error=callback_failed`)
}
