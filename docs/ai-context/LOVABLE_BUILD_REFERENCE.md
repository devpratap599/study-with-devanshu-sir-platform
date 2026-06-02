# Lovable Build Reference Guide

This document captures the functional specifications of the target Lovable build, outlining the desired frontend look-and-feel, layout structures, and SEO setups.

---

## 1. Rebuilt Frontend Pages & Layouts

### Homepage Elements
* **Announcement Strip**: Prominent banner displaying the signature quote: *&ldquo;Pehle logic samjho, syntax baad me easy ho jayega.&rdquo;*
* **Navbar (Header)**: Light glassmorphism menu showing links for Courses, Notes, Practice, Videos, Premium, About, and Contact.
* **Hero Header**: Bold title: *"Master Computer Science & IT with Devanshu Sir"* alongside floating language badges (Python, SQL, IT 402, Excel).
* **Curriculum Paths**: 4 cards showing structured paths for Class 9, Class 10 Board, Class 11, and Class 12 Board.
* **YouTube Section**: Clear block highlighting Hinglish video lectures with a direct link to the channel.
* **Premium CTA Section**: Visual block prompting students and teachers to request manual subscription key upgrades.

### Courses Page (`/courses`)
* Section header: *"Choose Your CBSE Learning Path"*.
* Dynamic class selectors with Free vs Premium features list.

### Course Details Page (`/courses/[slug]`)
* Mapped routes: `/courses/class-9-it`, `/courses/class-10-it`, `/courses/class-11-cs`, `/courses/class-12-cs`.
* Custom section items: CBSE board strategy notes, common syllabus mistakes checklist, and direct lesson contents.

### Notes Page (`/notes`)
* Title: *"CBSE CS & IT Notes Library"*.
* Grade-level selectors. Lists files as either free previews or premium locked resources displaying lock icons.

### Practice Page (`/practice`)
* MCQ quiz list, instant progress roadmap, and exam checking tips.

### Videos Page (`/videos`)
* Aggregated link list to YouTube playlists mapped by category.

### Premium Plans Page (`/premium`)
* Comparison of Student Premium vs Teacher Premium vs School plans. Includes WhatsApp and Email callouts to request manual keys, with detailed FAQs.

### About Page (`/about`)
* Detailed history of Devanshu Sir, teaching values ("Logic Before Syntax", "Board Checker perspective").

### Contact Page (`/contact`)
* Inquiry submission form with inquiry reasons selector (Technical issue, Pricing, Bulk keys, General feedback) alongside contact channel details.

---

## 2. Design System Target
* **Background**: Clean white/light base background.
* **Gradients**: Vibrant emerald-to-teal and blue-to-indigo gradients.
* **Blobs**: Smooth, floating, animated CSS gradient blobs in background layers.
* **Cards**: Glassmorphism cards (`rgba(255,255,255,0.7)`) with slate-200 borders, large rounded corners (`rounded-3xl` / `1.5rem`), and light shadows.
* **Aesthetic**: Premium Indian EdTech SaaS feel. No heavy animation library overrides (only simple lightweight CSS/Tailwind transitions).

---

## 3. SEO & GSC Setup
* **Meta Tags**: Open Graph headers (`og:title`, `og:description`, `og:url`, `canonical`).
* **Sitemap**: `sitemap.xml` containing exactly 12 public routes.
* **Robots**: `robots.txt` allowing public route indexing while explicitly blocking index tracking on `/admin`, `/teacher`, and `/student` folders.
* **Structured Data**:
  * `EducationalOrganization` on the homepage.
  * `Course` & `BreadcrumbList` schemas on Course detail paths.
  * `FAQPage` schema on the `/premium` page.
