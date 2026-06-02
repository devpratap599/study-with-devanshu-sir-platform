# Admin Account Setup Guide

This guide explains how to initialize and configure an administrative (`ADMIN`) account to gain access to the Command Center Console (`/admin/dashboard`) on the "Study With Devanshu Sir" platform.

---

## Casing Conventions

> [!IMPORTANT]
> The database schema enforces uppercase text constraints for user roles. The acceptable values are:
> * `STUDENT` (Default role assigned automatically during signup)
> * `TEACHER` (Access to educator workspaces and lesson generators)
> * `ADMIN` (Superuser access to systems, user management, and billing)

---

## Step-by-Step Initial Admin Setup

### 1. Register a New Account
1. Open the platform URL in your browser and navigate to `/register` (or click Sign Up).
2. Enter your name, email, and choose a secure password.
3. Submit the registration form. (This creates a user in `auth.users` and automatically triggers a profile creation in `public.profiles` with the default role of `STUDENT`).

### 2. Promote the Profile to Admin in Supabase
Because administrative privileges bypass security rules, promoting a user requires access to the Supabase Database Console (it cannot be done by a standard user).

1. Log into your **Supabase Dashboard**.
2. Open the **SQL Editor** tab.
3. Paste and execute the following SQL command, replacing the email placeholder with your registered email address:

```sql
-- Promote user account to ADMIN role (enforce uppercase)
UPDATE public.profiles 
SET role = 'ADMIN' 
WHERE email = 'YOUR_EMAIL_HERE';
```

4. Alternatively, you can navigate to the **Table Editor**, open the `profiles` table, find your row, double-click the `role` cell, and update it manually to `ADMIN`.

---

## Verify Console Access

1. Log into the website using the newly promoted admin credentials.
2. The global header component will automatically identify the `ADMIN` role metadata and redirect you to the Command Desk.
3. Alternatively, type `/admin/dashboard` directly in your browser.
4. Verify that you can view the stats cards (System Health, Total Users, Subscribers Count) and navigate to users, subscriptions, vector docs, AI usage, and support message lists.

---

## Managing Roles in Production

### 1. Promoting a Teacher
To delegate lesson planners or exam paper generator privileges to an educator account:
* Option A: Use the **Admin Users Desk** (`/admin/users`) directly on the website. Find the user profile and toggle the role dropdown selector to `TEACHER`.
* Option B: Run this SQL query in the Supabase SQL Editor:
  ```sql
  UPDATE public.profiles 
  SET role = 'TEACHER' 
  WHERE email = 'TEACHER_EMAIL_HERE';
  ```

### 2. Revoking Privileges
To demote any user or revert them to standard features:
* Use the **Admin Users Desk** (`/admin/users`) or update their role cell to `STUDENT`.

---

## Security Warnings

> [!WARNING]
> * Never expose the `ADMIN` role or toggle buttons to unauthenticated public paths.
> * Confirm Row Level Security (RLS) is active. The `public.profiles` policies ensure that only users with the `ADMIN` role or matching `auth.uid() = id` can modify or view profiles.
