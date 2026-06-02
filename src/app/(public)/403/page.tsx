export default function ForbiddenPage() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="text-center space-y-4 max-w-md p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl">
        <h1 className="text-4xl font-bold text-red-500">403</h1>
        <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-100">Access Denied</h2>
        <p className="text-slate-600 dark:text-slate-400">
          You do not have permission to access this page. 
        </p>
        {/* 
          SECURITY RULES (as requested):
          - AI Tutor is not public.
          - Teacher Tools are not public.
          - Direct URL access is blocked by middleware and server layouts.
          - API routes must also verify roles using helper functions in src/lib/auth.ts.
          - Premium file access will later use signed URLs from Cloudflare R2.
        */}
        <div className="pt-4">
          <a href="/" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Go Home
          </a>
        </div>
      </div>
    </div>
  )
}
