# Admin & Role Promotion SQL Snippets

To assign roles in the system, you can use the SQL Editor inside the Supabase Dashboard. 

> [!WARNING]
> Database constraints restrict role values to exact uppercase configurations:
> * `'STUDENT'`
> * `'TEACHER'`
> * `'ADMIN'`
>
> lowercase entries (e.g. `'admin'`) will fail due to check constraints: `check (role in ('STUDENT', 'TEACHER', 'ADMIN'))`.

---

## 1. Promote to Administrator (`ADMIN`)
Run this snippet to promote your initial account, replacing the placeholder email:

```sql
UPDATE public.profiles
SET role = 'ADMIN'
WHERE email = 'your-email-address@domain.com';
```

---

## 2. Promote to Educator (`TEACHER`)
Run this to grant access to teacher dashboard tools and Generators:

```sql
UPDATE public.profiles
SET role = 'TEACHER'
WHERE email = 'teacher-email-address@domain.com';
```

---

## 3. Demote/Reset to Scholar (`STUDENT`)
Run this to reset user access back to default students limits:

```sql
UPDATE public.profiles
SET role = 'STUDENT'
WHERE email = 'student-email-address@domain.com';
```

---

## 4. Verify Role Status Check
To view active roles assigned to profiles, run:

```sql
SELECT id, full_name, email, role, is_active, created_at 
FROM public.profiles 
ORDER BY role ASC;
```
