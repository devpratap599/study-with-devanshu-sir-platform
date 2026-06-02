import { require_role } from '@/lib/auth'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Verify ADMIN role on the server side
  await require_role('ADMIN')
  
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-900">
      {/* Admin Sidebar/Navbar Placeholder */}
      <main className="flex-1">{children}</main>
    </div>
  )
}
