# Do Not Break: Critical Project Constraints

This document details the essential constraints, security parameters, and architectural boundaries that must be strictly preserved.

---

## 1. Backend Security & RLS Rules
* **Bypass Prevention**: Do not modify RLS triggers or create queries in server files that bypass RLS checks for general users. `createAdminClient` (which uses the superuser service role key) must **only** be invoked for secure internal checks like validating subscriptions, managing roles, or writing generated lesson sheets to teacher-owned tables.
* **RLS Recursion**: Do not write policies that fetch records from the active table through check expressions. Always query via Security Definer wrappers (e.g. `get_current_user_role()`) to prevent infinite recursion bugs.

---

## 2. Authentication & Roles
* **Syncing Profiles**: The auth register pipeline (`lib/actions/auth.ts`) relies on `ensureProfileExists` to synchronize credentials on signup. Do not change this loop; otherwise, users will face page resolution issues on their initial dashboard route mount.
* **Redirection Paths**: Maintain role paths checks. `ADMIN` redirects to `/admin/dashboard`, `TEACHER` redirects to `/teacher/dashboard`, and `STUDENT` redirects to `/student/dashboard`.

---

## 3. Storage & Signed Link Boundaries
* **Bucket Settings**: Do not toggle the premium bucket to "Public". Keep all file resources private.
* **Signed Links**: File downloads must occur **only** via server-generated, short-lived signed URLs (`createSignedUrl` with an expiration limit under 3600 seconds).

---

## 4. MCQ Quiz Evaluations
* **Answer Concealment**: Never pass correct question solutions to client-side page assets. All calculations, evaluation checks, and scores must execute server-side via Server Actions in `src/lib/actions/practice.ts`.

---

## 5. Serializability Rules (Client/Server Boundaries)
* **React Node Props**: Do not pass Lucide react icon component references (e.g. `icon={Flame}`) from Server pages to Client UI components. Next.js serialization rules only allow plain JSON-serializable parameters.
* **Icon Resolution**: Pass icons as simple string properties (e.g., `iconName="Flame"`) and map them using the static `iconMap` inside `StatCard.tsx`.

---

## 6. Secrets Protection
* **No Commits**: Never add live client keys, connection links, or Supabase service roles to files under directories tracked by Git. Use `.env.local` references.
* **No Printing**: Never log or print the value of `SUPABASE_SERVICE_ROLE_KEY` or other database keys inside server terminal logs.
