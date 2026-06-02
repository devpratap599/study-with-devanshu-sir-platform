import { require_any_role } from '@/lib/auth'

export default async function TeacherLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Verify TEACHER or ADMIN role on the server side
  await require_any_role(['TEACHER', 'ADMIN'])
  
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-900">
      {/* Teacher Sidebar/Navbar Placeholder */}
      <main className="flex-1">{children}</main>
    </div>
  )
}
