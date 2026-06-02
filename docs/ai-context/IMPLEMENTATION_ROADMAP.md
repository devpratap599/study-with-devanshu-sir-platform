# Implementation Roadmap

This document outlines the step-by-step roadmap to migrate from the current Antigravity Next.js codebase to the target Lovable build specifications.

---

## Phase 1 — Foundation Cleanup (Completed)
* **Goal**: Fix imports, typecheck issues, set up global Header/Footer components, and define styling variables.
* **Files**:
  * `globals.css` (Updated)
  * `src/components/layout/Header.tsx` (Created)
  * `src/components/layout/Footer.tsx` (Created)
  * `src/components/ui/StatCard.tsx` (Updated text colors)
  * `src/components/ui/FeatureCard.tsx` (Updated text colors)
  * `src/components/ui/EmptyState.tsx` (Updated text colors)
  * `src/components/ui/DashboardHeader.tsx` (Updated borders/colors)
* **Validation**: Run `npx tsc --noEmit` and confirm zero typescript compilation issues.

---

## Phase 2 — Public Frontend Pages
* **Goal**: Rebuild the 11 public pages, converting root static HTML structures into modular, interactive Next.js components.
* **Files**:
  * `src/app/page.tsx` (Rebuilt)
  * `src/app/(public)/courses/page.tsx` (Courses list)
  * `src/app/(public)/courses/[slug]/page.tsx` (Dynamic class detailed syllabi pages)
  * `src/app/(public)/notes/page.tsx` (Notes library list)
  * `src/app/(public)/practice/page.tsx` (MCQ practice zone)
  * `src/app/(public)/videos/page.tsx` (YouTube video index)
  * `src/app/(public)/premium/page.tsx` (Manual Paywall page)
  * `src/app/(public)/about/page.tsx` (Philosophies and biography)
  * `src/app/(public)/contact/page.tsx` (Support inquiry dashboard)
  * `src/app/(auth)/signup/page.tsx` (Routing alias to `/register`)
* **Validation**: All 11 public pages resolve in local browser and render correctly with correct style alignment.
* **Stop Condition**: Public pages are complete and verified.

---

## Phase 3 — Backend & Schema Expansion
* **Goal**: Expand database tables, RLS policies, and server actions to support lessons, quizzes, and contact logs.
* **Files**:
  * `supabase/schema.sql` (Extended database layout)
  * `src/lib/actions/practice.ts` (MCQ checking server actions)
  * `src/lib/actions/contact.ts` (Contact message logging actions)
  * `src/lib/actions/resources.ts` (Supabase storage signed URL creator)
* **Tasks**:
  1. Add `lessons`, `quizzes`, `quiz_attempts`, and `contact_messages` tables in Supabase.
  2. Apply strict RLS policies on all new tables.
  3. Implement secure MCQ evaluation on server actions.
  4. Implement `resources.ts` to output secure temporary URLs for notes.
* **Validation**: Migrations compile with zero database RLS policy violations. Signed URLs resolve target files securely.
* **Stop Condition**: Backend expansion completed.

---

## Phase 4 — Dashboard Integration
* **Goal**: Connect user dashboards with dynamic content databases and premium status checks.
* **Files**:
  * `src/app/(protected)/student/dashboard/page.tsx` (Student UI)
  * `src/app/(protected)/teacher/dashboard/page.tsx` (Teacher UI)
  * `src/app/(protected)/admin/dashboard/page.tsx` (Admin UI)
* **Validation**: Student dashboard shows locked/unlocked state features dynamically based on status.
* **Stop Condition**: Role dashboards fetch dynamic content.

---

## Phase 5 — Security Hardening
* **Goal**: Run strict security checks on RLS, private storage keys, and authentication redirects.
* **Files**:
  * `src/middleware.ts` (Session validation)
  * `supabase/schema.sql` (Policy validation)
* **Validation**: Guest users accessing protected subdirectories are routed instantly to `/login`. Direct database queries on premium notes fail without signed URL keys.
* **Stop Condition**: Safety checks verified.

---

## Phase 6 — SEO & GSC Setup
* **Goal**: Implement dynamic search indexing layouts and sitemaps.
* **Files**:
  * `src/app/sitemap.ts` (Dynamic list of public routes)
  * `src/app/robots.ts` (Restricts crawler paths)
  * `src/app/layout.tsx` (OG tags, dynamic title)
* **Validation**: Accessing `/sitemap.xml` generates clean XML. Accessing `/robots.txt` displays valid search crawler rules.
* **Stop Condition**: SEO layouts render cleanly.

---

## Phase 7 — Final QA
* **Goal**: Validate complete build outputs, typecheck, and confirm UX loops.
* **Validation**: `npm run build` generates output files with no compilation warnings.
* **Stop Condition**: Final build verification succeeds.
