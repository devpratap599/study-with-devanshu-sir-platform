# Gap Analysis: Antigravity vs Lovable Target

This document highlights the detailed gaps between the current Antigravity repository state and the target Lovable build direction.

---

## 1. State Comparison

| Feature Area | Current Antigravity State | Target Lovable Build State | Gap Level |
| :--- | :--- | :--- | :--- |
| **Theme Base** | White background variables defined; cards remodeled to light glass panels. Dashboards require review to ensure text contrasts are visible. | Clean white background, soft shadow glass cards, emerald/teal gradients. | **Low** (Foundation set in CSS) |
| **Public Routes** | Homepage rebuilt. Login and Register polished. All other pages missing in Next.js. | 11 fully functional public routes displaying CBSE curriculum paths and contact details. | **High** (Need to create pages) |
| **Sitemap / SEO** | Exists in root directory but not integrated into the Next.js `platform` App router. | Native App Router sitemap and robots configs displaying 12 valid paths. | **Medium** (Need `sitemap.ts`) |
| **Database Schema** | Has 9 core tables. RLS enabled. | Database extended with `lessons`, `quizzes`, `quiz_attempts`, and `contact_messages`. | **Medium** (Need migrations) |
| **MCQ Practice** | Quiz dashboard structure exists but has no database table or secure scoring actions. | Quizzes evaluate scores on the server, ensuring answers are never leaked to clients. | **Medium** (Need secure actions) |

---

## 2. What Must Be Preserved
* **Auth redirected pages**: Do not disrupt role permissions check logic inside Server Actions and `middleware.ts`.
* **Algorithmic generators**: Keep the static templates for lesson plans and question papers to avoid LLM API billing requirements.
* **Database security policies**: Keep the security definer policies that bypass infinite recursion loops during RLS calls.

---

## 3. What Must Be Rebuilt
* **Sign-in / Sign-up Forms**: Redesign `/login` and `/register` layouts to support the light-mode EdTech SaaS look.
* **Public Landing Page**: Rebuild homepage styling components. (Done)

---

## 4. High-Risk Areas
* **RLS Recursion**: Modifying schemas or adding new security definer checks can break database access if not formatted exactly to prevent recursive calls.
* **Server/Client Serialization**: Passing custom Lucide icons as parameters to client components (which caused the initial boundary errors) must be avoided; use `iconName: string` mappings.
* **State Hydration Mismatch**: Next.js can trigger hydration errors when rendering local date-strings on the server. Always process formatting on safe mount cycles or use `.toLocaleDateString()` inside formatted string properties.
* **MCQ Answer Leaks**: Do not query the correct MCQ answers directly in public payloads. Perform comparison checks strictly inside backend Server Actions.
