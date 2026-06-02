# Current Repository Audit: Study With Devanshu Sir

This document presents the detailed architectural audit of the current Antigravity Next.js repository.

---

## 1. Tech Stack
* **Framework**: Next.js 16.2.6 (App Router)
* **Core Library**: React 19.2.4
* **Styling**: Tailwind CSS v4, custom css variables in `globals.css`
* **Animations**: Framer Motion 12.40.0
* **Icons**: Lucide React 1.17.0
* **Backend Database & Storage**: Supabase (Auth, RLS-hardened PostgreSQL, Storage Buckets)
* **Package Manager**: npm

---

## 2. Folder Structure
```text
platform/
├── supabase/
│   ├── schema.sql                     # Complete DB tables, triggers, and RLS policies
│   └── migrations/                    # Database migrations
├── src/
│   ├── app/
│   │   ├── (auth)/                    # login, register, forgot-password
│   │   ├── (protected)/               # admin, student, teacher role routes
│   │   ├── (public)/                  # 403 error page
│   │   ├── auth/                      # callback route
│   │   ├── page.tsx                   # Rebuilt light-theme homepage
│   │   ├── layout.tsx                 # Root layout font definitions
│   │   └── globals.css                # Global tailwind imports and variable theme tokens
│   ├── components/
│   │   ├── layout/                    # Global Header and Footer components
│   │   ├── teacher/                   # Lesson & exam forms
│   │   └── ui/                        # StatCard, FeatureCard, EmptyState, GlassPanel
│   └── lib/
│       ├── actions/                   # Server Actions (auth.ts, admin.ts, teacher.ts)
│       ├── auth/                      # Session and premium checks
│       ├── generators/                # Offline lesson & exam builders
│       └── supabase/                  # Clients (server, client, admin, middleware)
```

---

## 3. Backend Client Setup
* **`supabase/server.ts`**: Builds Next.js server-side clients accessing cookies dynamically.
* **`supabase/client.ts`**: Builds browser clients accessing `process.env.NEXT_PUBLIC_SUPABASE_URL` and `process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY`.
* **`supabase/admin.ts`**: Builds clients utilizing the `SUPABASE_SERVICE_ROLE_KEY` to bypass Row Level Security constraints strictly on server workflows.
* **`supabase/middleware.ts`**: Refreshes Supabase access sessions in background route filters.

---

## 4. Strengths
* **Highly Secure Database**: All 9 database tables are locked behind RLS policies. Recursive infinite loops on policies are avoided using clean security definer functions.
* **Fully Typed**: Zero TypeScript compile errors are present across the dashboard and action structures.
* **Cost-free Builders**: Bhagirath Public School lesson plan formatting and CBSE marking schemes are generated algorithmically offline in TypeScript, eliminating OpenAI or Gemini token costs.

---

## 5. Major Gaps & Gaps in Antigravity
* **Missing Public Pages**: The Next.js routing tree lacks pages for `/courses`, Dynamic course details `/courses/[slug]`, `/notes`, `/practice`, `/videos`, `/premium`, `/about`, and `/contact`.
* **Database Models**: The Supabase schema is missing:
  * `lessons` table (linked to `courses`)
  * `quizzes` table (defining question sets)
  * `quiz_attempts` table (logging student scores)
  * `contact_messages` table (logging contact desk submissions)
* **SEO Configuration**: Dynamic Next.js sitemaps (`sitemap.ts`) and robot constraints (`robots.ts`) are currently missing.
* **Signed Storage Links**: Code mapping signed URLs to allow secure private note downloads is pending implementation.
