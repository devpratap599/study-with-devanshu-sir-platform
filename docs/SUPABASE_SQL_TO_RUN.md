# Supabase Database Migration SQL Guide

Execute the following complete SQL script in your Supabase SQL Editor to setup tables, security policies, indexes, and views.

---

## 1. Complete Migration SQL Script

```sql
-- Study with Devanshu Sir - Schema Expansion Migration (Hardened)
-- Location: platform/supabase/migrations/001_phase3_core_schema.sql
-- Description: Creates lessons, quizzes, quiz_attempts, and contact_messages tables with hardened RLS, view layers, and indexes.

-- =======================================================================
-- 1. TABLE CREATION WITH RELATIONSHIPS
-- =======================================================================

-- A. LESSONS TABLE
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete cascade,
  title text not null,
  slug text,
  description text,
  content text,
  unit text,
  class_level text,
  subject text,
  order_index integer default 0,
  is_published boolean default false,
  is_premium boolean default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- B. QUIZZES TABLE (Base table containing correct answers. Closed from public direct SELECT)
create table if not exists public.quizzes (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete set null,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  description text,
  class_level text,
  subject text,
  topic text,
  difficulty text default 'Beginner',
  estimated_minutes integer default 10,
  questions jsonb not null default '[]'::jsonb, -- Direct select closed from public to prevent answer leaks.
  is_published boolean default false,
  is_premium boolean default false,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- C. QUIZ ATTEMPTS TABLE
create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references public.quizzes(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete set null,
  user_email text,
  score integer not null default 0,
  total_questions integer not null default 0,
  percentage numeric default 0,
  answers jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- D. CONTACT MESSAGES TABLE (Hardened with length constraints & email regex)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  email text check (email is null or email ~* '^[A-Za-z0-9._%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$'),
  phone text,
  reason text,
  message text not null check (char_length(message) >= 10),
  status text default 'new',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =======================================================================
-- 2. INDEX CREATION FOR OPTIMIZATION
-- =======================================================================
create index if not exists idx_lessons_course on public.lessons(course_id);
create index if not exists idx_lessons_published_premium on public.lessons(is_published, is_premium);
create index if not exists idx_quizzes_published_premium on public.quizzes(is_published, is_premium);
create index if not exists idx_quiz_attempts_user on public.quiz_attempts(user_id);
create index if not exists idx_contact_messages_created on public.contact_messages(created_at);

-- =======================================================================
-- 3. ENABLE ROW LEVEL SECURITY (RLS)
-- =======================================================================
alter table public.lessons enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.contact_messages enable row level security;

-- =======================================================================
-- 4. SAFE UTILITY FUNCTION (STRIPS CORRECT ANSWERS FROM JSONB ARRAY)
-- =======================================================================
create or replace function public.sanitize_questions(questions jsonb)
returns jsonb as $$
declare
  q jsonb;
  sanitized jsonb := '[]'::jsonb;
begin
  if jsonb_typeof(questions) != 'array' then
    return '[]'::jsonb;
  end if;
  for q in select * from jsonb_array_elements(questions) loop
    sanitized := sanitized || jsonb_build_object(
      'id', q->'id',
      'prompt', q->'prompt',
      'options', q->'options'
    );
  end loop;
  return sanitized;
end;
$$ language plpgsql immutable security definer set search_path = public;

-- =======================================================================
-- 5. SECURED PUBLIC QUIZZES VIEW (INHERITS DEFINER PRIVILEGE SAFE FILTER)
-- =======================================================================
create or replace view public.public_quizzes_preview as
select 
  id, 
  course_id, 
  lesson_id, 
  title, 
  description, 
  class_level, 
  subject, 
  topic, 
  difficulty, 
  estimated_minutes, 
  is_published, 
  is_premium, 
  public.sanitize_questions(questions) as questions, -- Correct options stripped entirely
  jsonb_array_length(questions) as question_count,
  created_at
from public.quizzes
where 
  is_published = true
  and (
    is_premium = false
    or (
      auth.uid() is not null 
      and (public.has_active_subscription() or public.is_teacher_or_admin())
    )
  );

-- Grant select permission on the sanitized view to public roles
grant select on public.public_quizzes_preview to authenticated;
grant select on public.public_quizzes_preview to anon;

-- =======================================================================
-- 6. ROW LEVEL SECURITY (RLS) POLICIES
-- =======================================================================

-- A. LESSONS POLICIES
drop policy if exists "Everyone can view published free lessons" on public.lessons;
create policy "Everyone can view published free lessons"
  on public.lessons for select
  using ( is_published = true and is_premium = false );

drop policy if exists "Premium users and staff can view all published lessons" on public.lessons;
create policy "Premium users and staff can view all published lessons"
  on public.lessons for select
  using ( is_published = true and (public.has_active_subscription() or public.is_teacher_or_admin()) );

drop policy if exists "Staff can manage lessons" on public.lessons;
create policy "Staff can manage lessons"
  on public.lessons for all
  using ( public.is_teacher_or_admin() )
  with check ( public.is_teacher_or_admin() );

-- B. QUIZZES POLICIES (Closed from public/anon SELECT entirely)
drop policy if exists "Staff can manage quizzes" on public.quizzes;
create policy "Staff can manage quizzes"
  on public.quizzes for all
  using ( public.is_teacher_or_admin() )
  with check ( public.is_teacher_or_admin() );

-- C. QUIZ ATTEMPTS POLICIES
drop policy if exists "Authenticated users can insert own quiz attempts" on public.quiz_attempts;
create policy "Authenticated users can insert own quiz attempts"
  on public.quiz_attempts for insert
  with check ( auth.uid() = user_id );

drop policy if exists "Users can view own quiz attempts" on public.quiz_attempts;
create policy "Users can view own quiz attempts"
  on public.quiz_attempts for select
  using ( auth.uid() = user_id or public.is_admin() );

-- D. CONTACT MESSAGES POLICIES
drop policy if exists "Anyone can insert contact messages" on public.contact_messages;
create policy "Anyone can insert contact messages"
  on public.contact_messages for insert
  with check ( true );

drop policy if exists "Staff can view contact messages" on public.contact_messages;
create policy "Staff can view contact messages"
  on public.contact_messages for select
  using ( public.is_teacher_or_admin() );

drop policy if exists "Admins can manage all contact messages" on public.contact_messages;
create policy "Admins can manage all contact messages"
  on public.contact_messages for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- =======================================================================
-- 7. TRIGGER DEFINITIONS
-- =======================================================================

-- Trigger assignments to auto-update modified timestamps
drop trigger if exists update_lessons_modtime on public.lessons;
create trigger update_lessons_modtime before update on public.lessons for each row execute procedure public.update_modified_column();

drop trigger if exists update_quizzes_modtime on public.quizzes;
create trigger update_quizzes_modtime before update on public.quizzes for each row execute procedure public.update_modified_column();
```

---

## 2. Expected Output
When run successfully, the editor console reports:
```text
Success. No rows returned.
```

---

## 3. Verification Queries
You can run these statements to audit that the schemas are active:

```sql
-- Check lessons table schema
SELECT * FROM public.lessons LIMIT 1;

-- Check contact messages inserted
SELECT * FROM public.contact_messages ORDER BY created_at DESC LIMIT 5;

-- Audit view columns (verify correct answer does not leak)
SELECT id, title, questions FROM public.public_quizzes_preview;
```

---

## 4. Common Setup Errors & Fixes
* **Error**: `"relation 'public.courses' does not exist"`
  * **Fix**: Run `platform/supabase/schema.sql` first. The tables references courses which must be set up beforehand.
* **Error**: `"function public.update_modified_column() does not exist"`
  * **Fix**: Ensure that `schema.sql` was executed successfully. This function registers the column updater trigger.
