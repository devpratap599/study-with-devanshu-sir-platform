# Supabase Database Activation Guide

This guide describes how to run and verify the database migration SQL script required to activate the full-stack database schema for the "Study With Devanshu Sir" platform.

---

## Step 1: Access Supabase SQL Editor

1. Open the [Supabase Dashboard](https://supabase.com/dashboard) and navigate to your project.
2. In the left-side navigation panel, click on the **SQL Editor** icon (represented by `SQL` symbol).
3. Click **New query** (or **New Query** button) to open a blank SQL input sheet.
4. Name the query something recognizable, such as `Phase 3 Core Schema`.

---

## Step 2: Paste and Run Migration SQL

1. Open the migration file in the project codebase:
   `platform/supabase/migrations/001_phase3_core_schema.sql`
2. Copy the **entire contents** of this file.
3. Paste the copied SQL text into the Supabase SQL Editor window.
4. Click the **Run** button (or press `Ctrl + Enter` / `Cmd + Enter`) at the bottom right of the editor.

### Expected Success Output
If applied successfully, the console should output:
```text
Success. No rows returned.
```
The execution logs will confirm that table creations, indexes, functions, views, grants, policies, and triggers were registered successfully.

---

## Step 3: Verification & Auditing

To ensure the migration took effect correctly, check the following sections in your Supabase Dashboard:

### 1. Table Verification
Go to **Table Editor** in the left sidebar and confirm the existence of these 4 tables under the `public` schema:
* `lessons` (Stores published syllabus topics and detail contents)
* `quizzes` (Stores base quizzes containing questions & answers)
* `quiz_attempts` (Logs student quiz scores and submissions history)
* `contact_messages` (Logs contact query inquiries and status flags)

### 2. View Verification
Go to **Database** -> **Views** in the left sidebar (or run a query in the SQL Editor):
* Confirm `public_quizzes_preview` view is created.
* Run this testing query in the SQL Editor:
  ```sql
  SELECT * FROM public.public_quizzes_preview;
  ```
* **Security Validation Check**: Verify that the column `questions` in this view is a JSONB array that **does not** contain the `"correct"` key on any question options. It must only contain `'id'`, `'prompt'`, and `'options'`.

### 3. Row Level Security (RLS) Verification
Go to **Database** -> **Policies** in the left sidebar:
* Ensure that RLS is toggled **ON** (Enabled) for:
  * `lessons`
  * `quizzes`
  * `quiz_attempts`
  * `contact_messages`
* Verify the following rules exist on these tables:
  * `quizzes` table has **no select** rules for public/authenticated roles (read access is strictly restricted to staff/admin roles).
  * `contact_messages` has an insert rule allowing anyone (`true`) to write, but select access is restricted to `public.is_teacher_or_admin()`.

---

## Step 4: Common Errors and Troubleshooting

### Error 1: "relation 'public.courses' does not exist"
* **Reason**: The `lessons` and `quizzes` tables reference `public.courses(id)`. If the base `courses` table is missing, the creation will fail.
* **Resolution**: Ensure you have run the initial schema draft first. Check that `public.courses` exists in your database. If not, apply `platform/supabase/schema.sql` first.

### Error 2: "function public.update_modified_column() does not exist"
* **Reason**: The triggers on `lessons` and `quizzes` expect the modification timestamp function.
* **Resolution**: Make sure `platform/supabase/schema.sql` has been run first, as it declares this global utility procedure.

### Error 3: "policy ... already exists"
* **Reason**: Trying to create a policy that was already registered without using DROP first.
* **Resolution**: The SQL script contains `DROP POLICY IF EXISTS` guards. Ensure they are executed in order before the `CREATE POLICY` statements.
