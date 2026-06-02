# Production Verification & QA Checklist

Use this checklist to perform final verification tests on the staging or production deployment of the "Study With Devanshu Sir" platform.

---

## 1. Authentication & Role Redirects
- [ ] **Registration Verification**: Register a new account at `/register`. Ensure profile creates in the database with status `STUDENT`.
- [ ] **Login Gate**: Log in at `/login` with valid credentials. Verify redirect redirects user to `/student/dashboard`.
- [ ] **Role Protection Walls**: Try accessing `/admin/dashboard` or `/teacher/dashboard` as a Student. Verify that middleware or route guards block access (redirecting to `/student/dashboard` or `/login` or displaying a 403 error).

---

## 2. Admin Command Center Console
- [ ] **Dashboard Cards**: Navigate to `/admin/dashboard` as an Admin. Verify statistics widgets (System Health, Vectors Count, Users, Subscribers) render.
- [ ] **Role Adjustment**: Open `/admin/users` and modify a test account's role. Verify the database updates role values.
- [ ] **Billing Key Generator**: Open `/admin/subscriptions`. Generate a test promotion code and verify it lists under active keys.
- [ ] **Vector Sync**: Open `/admin/rag-documents`. Trigger a DB sync and verify completion state.
- [ ] **Support Messages**: Open `/admin/messages`. Verify tickets show sender details, message body, and that status markers (`new`, `replied`, `closed`) update.

---

## 3. Public User Interface
- [ ] **Syllabus Lessons**: Open a course details page (e.g. `/courses/class-10-it`). Ensure the dynamic "Available Chapter Lessons" list renders.
- [ ] **Inquiry Submission**: Fill out the form at `/contact` and submit. Verify success modal pops up and record inserts into `contact_messages`.
- [ ] **Quiz Selection**: Open `/practice`. Verify that quiz decks load from `public_quizzes_preview` (or mock fallback if DB empty).
- [ ] **Interactive MCQ grading**: Attempt a quiz (e.g., `/practice/mock-python-basics`). Complete all questions, submit, and verify that scores and Hinglish motivational feedbacks load without exposing correct answers in the browser network tab.
- [ ] **Quiz Attempts Logging**: Verify that after finishing a quiz as a logged-in student, a row is created in `public.quiz_attempts`.

---

## 4. Premium Resources & File Vault
- [ ] **Notes Filtering**: Open `/notes` and toggle filter chips (Class level, Free, Premium). Verify filters isolate documents.
- [ ] **Storage Wall**: Attempt to download a Free Note. Verify signed URL generates and opens PDF.
- [ ] **Premium Lock**: Attempt to download a Premium Note. Verify download fails or redirects to upgrade request page if user is not a premium subscriber.
- [ ] **Leak Audit**: Inspect the page source or API response when loading notes. Verify that raw private storage pathways (`file_key`) are **never** present.

---

## 5. SEO & Dynamic Feeds
- [ ] **Sitemap Feed**: Navigate to `/sitemap.xml` in your browser. Verify it serves valid XML containing public routes with priority weights.
- [ ] **Robots Guidelines**: Navigate to `/robots.txt`. Verify it contains search agent rules disallowing indexation of private dashboard directories (`/admin/`, `/student/`, `/teacher/`).

---

## 6. Build & Type Verification
- [ ] **Typecheck compilation**: Run `npx tsc --noEmit` and confirm 0 errors.
- [ ] **Production Optimizer**: Run `npm run build` and confirm optimized bundle compilation.
