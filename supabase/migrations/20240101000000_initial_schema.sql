-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  role text check (role in ('STUDENT', 'TEACHER', 'ADMIN')) default 'STUDENT',
  avatar_url text,
  is_active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- SUBSCRIPTIONS
create table public.subscriptions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  plan_type text check (plan_type in ('FREE', 'STUDENT_PREMIUM', 'TEACHER_PREMIUM', 'SCHOOL')),
  status text check (status in ('ACTIVE', 'EXPIRED', 'CANCELLED', 'PENDING')),
  starts_at timestamp with time zone,
  expires_at timestamp with time zone,
  razorpay_customer_id text,
  razorpay_subscription_id text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- AI_USAGE
create table public.ai_usage (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  tool_type text check (tool_type in ('AI_TUTOR', 'TEACHER_TOOL')),
  tokens_used integer default 0,
  request_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RAG_DOCUMENTS
create table public.rag_documents (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  file_url text not null,
  file_type text,
  subject text,
  class_level text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  indexed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- COURSES
create table public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  class_level text,
  subject text,
  description text,
  is_premium boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- PREMIUM_RESOURCES
create table public.premium_resources (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  resource_type text,
  file_key text not null,
  class_level text,
  subject text,
  is_premium boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ENABLE ROW LEVEL SECURITY
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.ai_usage enable row level security;
alter table public.rag_documents enable row level security;
alter table public.courses enable row level security;
alter table public.premium_resources enable row level security;

-- PROFILES POLICIES
-- Users can read their own profile
create policy "Users can view own profile."
  on public.profiles for select
  using ( auth.uid() = id );

-- Users can update their own profile
create policy "Users can update own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- Admin can read all profiles
create policy "Admins can view all profiles."
  on public.profiles for select
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );

-- Admin can update all profiles
create policy "Admins can update all profiles."
  on public.profiles for update
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );


-- SUBSCRIPTIONS POLICIES
create policy "Users can view own subscriptions."
  on public.subscriptions for select
  using ( auth.uid() = user_id );

create policy "Admins can view all subscriptions."
  on public.subscriptions for select
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );

create policy "Admins can insert/update all subscriptions."
  on public.subscriptions for all
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );


-- AI_USAGE POLICIES
create policy "Users can view own usage."
  on public.ai_usage for select
  using ( auth.uid() = user_id );

-- Insert policies will depend on server-side logic bypassing RLS (using service_role key)
-- or we can allow users to insert their own logs. Here we allow service_role to insert.

create policy "Admins can view all ai_usage."
  on public.ai_usage for select
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );


-- RAG_DOCUMENTS POLICIES
-- Only admins can manage RAG documents
create policy "Admins can manage rag_documents."
  on public.rag_documents for all
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );


-- COURSES POLICIES
-- Anyone can view courses
create policy "Courses are viewable by everyone."
  on public.courses for select
  using ( true );

create policy "Admins can manage courses."
  on public.courses for all
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );


-- PREMIUM_RESOURCES POLICIES
-- For premium resources, we don't expose public access directly in RLS for file_keys
-- Server-side code will check if the user has an active subscription.
-- RLS: Only admins can manage. Students/Teachers can only view metadata if authenticated.
create policy "Admins can manage premium_resources."
  on public.premium_resources for all
  using ( (select role from public.profiles where id = auth.uid()) = 'ADMIN' );

create policy "Authenticated users can view premium_resources metadata."
  on public.premium_resources for select
  using ( auth.role() = 'authenticated' );

-- Function to handle new user registration
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email, 'STUDENT');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
