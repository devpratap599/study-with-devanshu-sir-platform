# Master Instructions for Continuation Agent

You are taking over the development of **Study With Devanshu Sir**—a premium full-stack CBSE Class 9-12 Computer Science & IT EdTech platform. Your goal is to continue implementing public frontend routes, backend database expansion, and dashboard features.

---

## 1. Where We Stand
1. **Serialization Fixes**: We have fixed a breaking Next.js serialization error by ensuring no Lucide React components are passed from Server pages to Client UI components. Instead, we use `iconName: string` props which map to local imports.
2. **Phase 1 Complete**: We successfully transitioned `globals.css` to a clean light/white theme background with emerald/teal gradients, updated all key UI cards, and set up dynamic global `Header` and `Footer` components.
3. **Phase 2 Started**: Rebuilt `src/app/page.tsx` as a beautiful light-themed homepage.

---

## 2. Your Immediate Tasks
Resume work on **Phase 2 (Public Frontend Pages)** by creating these paths inside `src/app/(public)/`:

1. **Courses Directory (`/courses`)**: Rebuild using the light theme grid. Compare free vs premium learning orders.
2. **Course Details Dynamic Route (`/courses/[slug]`)**: Create pages for `/class-9-it`, `/class-10-it`, `/class-11-cs`, `/class-12-cs` detailing CBSE syllabus structures and common mistakes.
3. **Notes (`/notes`)**: Build a library showing PDF note items. Implement free preview cards and locked cards with CTA redirection triggers.
4. **Practice (`/practice`)**: Display MCQs. Ensure you set up Phase 3 database connections later to fetch questions safely.
5. **Videos, About, Contact, Premium**: Rebuild pages using copywriting context from root legacy `.html` files.

---

## 3. Architecture & Security Warnings
* **Do Not Break Auth**: Redirections in `lib/actions/auth.ts` and `middleware.ts` depend on user roles (`STUDENT`, `TEACHER`, `ADMIN`). Do not alter these access boundaries.
* **RLS Recurse Warning**: If creating database migrations, query via security definers to prevent recursive policy crashes.
* **Storage Protection**: Keep storage buckets private. Signed URLs must be generated server-side for PDF notes.
* **MCQ Privacy**: Do not send correct MCQ answers to client bundles. Grade attempts strictly in Server Actions.

---

## 4. Helpful Reference Files
Read these files to understand the target architecture before code adjustments:
* Detailed specifications: `docs/ai-context/PROJECT_OVERVIEW.md`
* Target styles and features: `docs/ai-context/LOVABLE_BUILD_REFERENCE.md`
* Gaps analysis: `docs/ai-context/GAP_ANALYSIS.md`
* Implementation Roadmap: `docs/ai-context/IMPLEMENTATION_ROADMAP.md`
* Verification checklists: `docs/ai-context/DO_NOT_BREAK.md`

---

## 5. Development Command Flow
Use these commands to verify edits:
```bash
# Verify TypeScript compiles with no errors
npx tsc --noEmit

# Run local development server
npm run dev
```
Ensure typecheck passes with **0 errors** at the end of every task iteration!
