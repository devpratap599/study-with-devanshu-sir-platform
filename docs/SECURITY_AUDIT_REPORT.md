# Security Audit Report

This report documents the security boundaries, data leak protections, and role authorization gates configured in the "Study With Devanshu Sir" platform.

---

## 1. Verified Controls & Hardening

### A. Secret & Keys Leakage Protection
* **Supabase Service Role Key**: The database superuser key (`SUPABASE_SERVICE_ROLE_KEY`) is stored inside `.env.local` and only accessed in secure, server-side environments. It is **never** loaded or referenced in client-side code bundles.
* **Client-Side Admin Guard**: Checked that the superuser client creator `createAdminClient` is imported strictly in server files (`admin.ts`, actions files, server auth helpers). No React client files reference it.

### B. Quiz Answer Protection
* **Separation of Quiz Data**: The base table `public.quizzes` contains the column `questions` which stores options along with their `"correct"` answers. RLS policies on the `quizzes` table **prevent direct SELECT** actions by anyone other than staff/admin users.
* **Sanitized Public View**: Public users (guests & scholars) query quiz lists and prompts from the `public.public_quizzes_preview` view. This view calls a database definer function `public.sanitize_questions(questions)` which strips the `"correct"` field from all question objects before serving it to the API layer.
* **Server-Side Grading**: MCQ evaluations occur strictly server-side inside the `submitQuizAttempt` server action, matching submissions against correct answers retrieved via the secure admin client before logging attempts.

### C. Premium Resources Private Storage
* **Signed Download Links**: Private study sheets, textbooks, and PDF notes are saved in the private `premium_resources` storage bucket using unique object keys.
* **Leak Protection**: The metadata view `public_resources_preview` excludes the raw `file_key` column entirely. Raw object storage paths are never leaked to client bundles or DOM elements.
* **Secure Access Gating**: Files are accessed exclusively via the `getResourceSignedUrl(resourceId)` server action. This action verifies user login, queries the active subscription database, and issues short-lived (1-hour) signed URLs from the private vault only if authorization checks pass.

### D. Support Ticket Isolation
* **Write-Only Public Gate**: The `contact_messages` RLS policies allow anonymous guests to insert data (required for the contact form), but restrict SELECT read commands strictly to `public.is_teacher_or_admin()`.

---

## 2. Dependencies on Supabase Migration

While the Next.js application has been hardened defensively, the absolute safety of data columns depends on applying the database migration (`supabase/migrations/001_phase3_core_schema.sql`):
1. **RLS Activation**: Row Level Security must be enabled on all newly created tables. Without applying the migration script, RLS is default disabled on new tables, making them public-writable.
2. **Definer Views**: The `public_quizzes_preview` sanitized view and `public_resources_preview` view are declared at the PostgreSQL layer and must be migrated.

---

## 3. Remaining Manual Verification Checks
After deployment, verify:
* **View Leaks**: Open your browser network panel, attempt a quiz, and inspect the retrieved quiz payload. Verify that `"correct"` does not appear on options lists.
* **Gated Paths**: Log in as a Student and attempt to navigate directly to `/admin/users` or `/teacher/dashboard`. Confirm you are redirected to `/403` or `/login`.
