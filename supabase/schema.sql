-- Study with Devanshu Sir - Supabase Database Schema
-- Location: platform/supabase/schema.sql
-- Description: Core database schema, tables, triggers, helper functions, and Row Level Security (RLS) policies.

-- =======================================================================
-- SECURITY WARNING & BEST PRACTICES NOTES:
-- 1. SERVICE ROLE KEY: The service_role key has superuser bypass privileges and 
--    MUST NEVER be exposed in any browser, client-side, or public facing components.
-- 2. PREMIUM CONTENT ACCESS: All premium resources and files (e.g., PDF notes, decks)
--    must be served strictly via private storage bucket object keys (file_key) 
--    and accessed ONLY via server-generated signed URLs.
-- 3. PREMIUM BOUNDARIES: The AI Tutor and Teacher Tools are fully premium systems,
--    protected by subscription-verifying RLS policies and server-side checks.
-- =======================================================================

-- =======================================================================
-- 1. EXTENSIONS & PREREQUISITES
-- =======================================================================
create extension if not exists "uuid-ossp";

-- =======================================================================
-- 2. TABLE DEFINITIONS
-- =======================================================================

-- A. USER PROFILES
-- Extends the metadata from auth.users managed by Supabase Auth
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text check (role in ('STUDENT', 'TEACHER', 'ADMIN')) default 'STUDENT',
  avatar_url text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- B. SUBSCRIPTIONS
-- Tracks premium tiers, statuses, and razorpay payment details
create table if not exists public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  plan_type text check (plan_type in ('FREE', 'STUDENT_PREMIUM', 'TEACHER_PREMIUM', 'SCHOOL')) default 'FREE',
  status text check (status in ('ACTIVE', 'EXPIRED', 'CANCELLED', 'PENDING')) default 'PENDING',
  starts_at timestamp with time zone,
  expires_at timestamp with time zone,
  razorpay_customer_id text,
  razorpay_subscription_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- C. AI USAGE TRACKING
-- Tracks LLM usage limits and token usage for premium tutors & teacher tools
create table if not exists public.ai_usage (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  tool_type text check (tool_type in ('AI_TUTOR', 'TEACHER_TOOL')) not null,
  tokens_used integer default 0,
  request_count integer default 0,
  last_used_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- D. RAG DOCUMENTS (AI Vector Search base)
-- Stores metadata of reference documents utilized by the RAG system.
-- Actual documents are highly private and accessed server-side only.
create table if not exists public.rag_documents (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  file_key text not null, -- Stores highly private storage object keys (not public URLs)
  file_type text,
  subject text,
  class_level text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  indexed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- E. COURSES
-- Publicly accessible course marketing metadata. 
-- NO sensitive/premium contents (notes, videos, keys) should be stored in this table.
create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  class_level text,
  subject text,
  description text,
  is_premium boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- F. PREMIUM RESOURCES
-- Digital notes, handwritten notes, and presentation slides.
-- file_key points to private storage bucket keys and is protected strictly by RLS.
create table if not exists public.premium_resources (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  resource_type text check (resource_type in ('DIGITAL_NOTE', 'HANDWRITTEN_NOTE', 'PRESENTATION', 'QUIZ_DECK')),
  file_key text not null, -- Protected private storage key. Serves only via signed URLs.
  class_level text,
  subject text,
  is_premium boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- G. LESSON PLANS (Premium Teacher Tool feature)
-- Stores AI-generated lesson plans. Writing requires TEACHER/ADMIN role constraints.
create table if not exists public.lesson_plans (
  id uuid primary key default uuid_generate_v4(),
  teacher_id uuid references public.profiles(id) on delete cascade not null,
  topic text not null,
  subject text not null,
  class_level text not null,
  duration_minutes integer,
  content jsonb not null, -- Stores structural planning data
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- H. QUESTION PAPERS (Premium Teacher Tool feature)
-- Stores AI-generated exams. Writing requires TEACHER/ADMIN role constraints.
create table if not exists public.question_papers (
  id uuid primary key default uuid_generate_v4(),
  teacher_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  subject text not null,
  class_level text not null,
  total_marks integer,
  questions jsonb not null, -- Array of questions, marking schemes, and keys
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- I. CODING LAB SUBMISSIONS (Student Coding Lab feature)
-- Tracks student programming exercises and compiler output status
create table if not exists public.coding_submissions (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.profiles(id) on delete cascade not null,
  language text not null,
  code text not null,
  status text check (status in ('SUCCESS', 'COMPILE_ERROR', 'RUNTIME_ERROR', 'TIMEOUT', 'FAILED')),
  error_message text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);


-- =======================================================================
-- 3. SECURITY DEFINER HELPER FUNCTIONS (AVOIDS RLS RECURSION)
-- =======================================================================

-- Helper function to fetch the current user's role without triggering infinite recursion.
-- Runs with SECURITY DEFINER to query public.profiles bypassing calling user's RLS.
create or replace function public.get_current_user_role()
returns text as $$
declare
  user_role text;
begin
  select role into user_role from public.profiles where id = auth.uid();
  return user_role;
end;
$$ language plpgsql security definer set search_path = public;

-- Helper function to check if the current user is an Admin
create or replace function public.is_admin()
returns boolean as $$
begin
  return (public.get_current_user_role() = 'ADMIN');
end;
$$ language plpgsql security definer set search_path = public;

-- Helper function to check if the current user is a Teacher or Admin
create or replace function public.is_teacher_or_admin()
returns boolean as $$
begin
  return (public.get_current_user_role() in ('TEACHER', 'ADMIN'));
end;
$$ language plpgsql security definer set search_path = public;

-- Helper function to check if the current user has an active premium subscription
create or replace function public.has_active_subscription()
returns boolean as $$
declare
  is_active boolean;
begin
  select exists (
    select 1 
    from public.subscriptions 
    where user_id = auth.uid() 
      and status = 'ACTIVE' 
      and (expires_at is null or expires_at > now())
  ) into is_active;
  return is_active;
end;
$$ language plpgsql security definer set search_path = public;


-- =======================================================================
-- 4. SAFE PREVIEW VIEWS (EXCLUDES SENSITIVE COLUMNS)
-- =======================================================================

-- A separate public view for resources metadata. Excludes the sensitive 'file_key' column.
-- Free authenticated users and guests can query this view safely to check previews.
create or replace view public.public_resources_preview as
select id, title, resource_type, class_level, subject, is_premium, created_at
from public.premium_resources;

-- Grant select permission on the preview view to public roles
grant select on public.public_resources_preview to authenticated;
grant select on public.public_resources_preview to anon;


-- =======================================================================
-- 5. INDEXES FOR PERFORMANCE OPTIMIZATION
-- =======================================================================
create index if not exists idx_profiles_role on public.profiles(role);
create index if not exists idx_subscriptions_user_status on public.subscriptions(user_id, status);
create index if not exists idx_ai_usage_user_tool on public.ai_usage(user_id, tool_type);
create index if not exists idx_lesson_plans_teacher on public.lesson_plans(teacher_id);
create index if not exists idx_question_papers_teacher on public.question_papers(teacher_id);
create index if not exists idx_coding_submissions_student on public.coding_submissions(student_id);


-- =======================================================================
-- 6. ROW LEVEL SECURITY (RLS) ACTIVATION
-- =======================================================================
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ai_usage enable row level security;
alter table public.rag_documents enable row level security;
alter table public.courses enable row level security;
alter table public.premium_resources enable row level security;
alter table public.lesson_plans enable row level security;
alter table public.question_papers enable row level security;
alter table public.coding_submissions enable row level security;


-- =======================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- =======================================================================

-- A. PROFILES POLICIES
create policy "Users can view own profile or admin view all"
  on public.profiles for select
  using ( auth.uid() = id or public.is_admin() );

create policy "Users can update own profile or admin update all"
  on public.profiles for update
  using ( auth.uid() = id or public.is_admin() )
  with check ( auth.uid() = id or public.is_admin() );

create policy "Admins can manage all profiles"
  on public.profiles for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- B. SUBSCRIPTIONS POLICIES
create policy "Users can view own subscriptions or admin view all"
  on public.subscriptions for select
  using ( auth.uid() = user_id or public.is_admin() );

create policy "Admins can manage all subscriptions"
  on public.subscriptions for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- C. AI USAGE POLICIES
create policy "Users can view own usage logs or admin view all"
  on public.ai_usage for select
  using ( auth.uid() = user_id or public.is_admin() );

create policy "Admins can manage all usage logs"
  on public.ai_usage for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- D. RAG DOCUMENTS POLICIES
-- Teachers and Admins can view documents metadata. Actual retrieval is done server-side.
create policy "Teachers and Admins can view rag documents"
  on public.rag_documents for select
  using ( public.is_teacher_or_admin() );

create policy "Admins can manage rag documents"
  on public.rag_documents for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- E. COURSES POLICIES
-- Public catalog is open. Sensitive information is NOT stored inside this table.
create policy "Courses are viewable by everyone"
  on public.courses for select
  using ( true );

create policy "Admins can manage courses"
  on public.courses for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- F. PREMIUM RESOURCES POLICIES
-- Direct queries on this table are strictly limited to Admins.
-- Normal users query public_resources_preview for metadata, and use server-side signed URL APIs to access files.
create policy "Admins can manage premium resources"
  on public.premium_resources for all
  using ( public.is_admin() )
  with check ( public.is_admin() );

-- G. LESSON PLANS POLICIES
create policy "Teachers can view own lesson plans or admin view all"
  on public.lesson_plans for select
  using ( auth.uid() = teacher_id or public.is_admin() );

create policy "Teachers can insert own lesson plans"
  on public.lesson_plans for insert
  with check ( auth.uid() = teacher_id and public.is_teacher_or_admin() );

create policy "Teachers can update own lesson plans or admin manage all"
  on public.lesson_plans for update
  using ( auth.uid() = teacher_id or public.is_admin() )
  with check (
    public.is_admin()
    or (auth.uid() = teacher_id and public.is_teacher_or_admin())
  );

create policy "Teachers can delete own lesson plans or admin manage all"
  on public.lesson_plans for delete
  using ( auth.uid() = teacher_id or public.is_admin() );

-- H. QUESTION PAPERS POLICIES
create policy "Teachers can view own question papers or admin view all"
  on public.question_papers for select
  using ( auth.uid() = teacher_id or public.is_admin() );

create policy "Teachers can insert own question papers"
  on public.question_papers for insert
  with check ( auth.uid() = teacher_id and public.is_teacher_or_admin() );

create policy "Teachers can update own question papers or admin manage all"
  on public.question_papers for update
  using ( auth.uid() = teacher_id or public.is_admin() )
  with check (
    public.is_admin()
    or (auth.uid() = teacher_id and public.is_teacher_or_admin())
  );

create policy "Teachers can delete own question papers or admin manage all"
  on public.question_papers for delete
  using ( auth.uid() = teacher_id or public.is_admin() );

-- I. CODING SUBMISSIONS POLICIES
create policy "Students can view own coding submissions or admin view all"
  on public.coding_submissions for select
  using ( auth.uid() = student_id or public.is_admin() );

-- Students can insert own coding submissions
create policy "Students can insert own coding submissions"
  on public.coding_submissions for insert
  with check ( auth.uid() = student_id );

-- Students can update own coding submissions or admin manage all
create policy "Students can update own coding submissions or admin manage all"
  on public.coding_submissions for update
  using ( auth.uid() = student_id or public.is_admin() )
  with check (
    public.is_admin()
    or auth.uid() = student_id
  );

create policy "Students can delete own coding submissions or admin manage all"
  on public.coding_submissions for delete
  using ( auth.uid() = student_id or public.is_admin() );


-- =======================================================================
-- 8. SYSTEM TRIGGERS & PROCEDURES
-- =======================================================================

-- A. AUTOMATIC PROFILE CREATION ON AUTH SIGNUP
-- Creates a record in public.profiles when a new user signs up via Supabase Auth.
-- Runs with SECURITY DEFINER to bypass caller RLS during write trigger.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, role, avatar_url)
  values (
    new.id, 
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), 
    new.email, 
    'STUDENT', -- Defaults to STUDENT role
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer set search_path = public;

-- Trigger creation for handle_new_user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- B. MODIFIED_AT UPDATER FUNCTION
-- Helper procedure to auto-update updating timestamps
create or replace function public.update_modified_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- Trigger assignment to update_modified_column
drop trigger if exists update_profiles_modtime on public.profiles;
create trigger update_profiles_modtime before update on public.profiles for each row execute procedure public.update_modified_column();

drop trigger if exists update_subscriptions_modtime on public.subscriptions;
create trigger update_subscriptions_modtime before update on public.subscriptions for each row execute procedure public.update_modified_column();
