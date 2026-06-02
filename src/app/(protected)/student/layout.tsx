import { require_auth } from '@/lib/auth'

export default async function StudentLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Verify auth on the server side
  await require_auth()
  
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-900">
      {/* Student Sidebar/Navbar Placeholder */}
      <main className="flex-1">{children}</main>
    </div>
  )
}
