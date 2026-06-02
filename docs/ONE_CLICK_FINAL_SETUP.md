# One-Click Final Setup Guide (Hinglish Version)

Aapka project setup complete aur ready hai! Ye guide aapko website ko launch karne aur live database se connect karne me help karegi. Steps ko ek-ek karke perform karein.

---

## Step 1: Environment Variables Setup (Hosting Settings)
Hosting platform (Vercel ya Netlify) ke Environment Variables configuration screen par niche diye gaye keys ko setup karein:

1. `NEXT_PUBLIC_SUPABASE_URL`: Supabase project url (Settings -> API).
2. `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public anonymous API key.
3. `SUPABASE_SERVICE_ROLE_KEY`: Server-only secret key (**NEVER** prefix with `NEXT_PUBLIC_`).
4. `NEXT_PUBLIC_SITE_URL`: Aapka active live website domain (e.g., `https://studywithdevanshusir.netlify.app`).

---

## Step 2: Database Table Creation (Supabase SQL Editor)
Supabase project me SQL schemas aur tables ko execute karna zaroori hai.

1. Open karein **Supabase Dashboard**.
2. **SQL Editor** tab par click karein.
3. [SUPABASE_SQL_TO_RUN.md](file:///d:/WEBSITE%20BUILD%20DATA/1.%20Antigravity/Study%20with%20Devanshu%20Sir/platform/docs/SUPABASE_SQL_TO_RUN.md) ke query blocks ko copy karein.
4. Editor me paste karein aur **Run** (or `Ctrl + Enter`) dabaayein.
5. Console check karein, "Success. No rows returned." aana chahiye.

---

## Step 3: Seed Sample Data (Optional)
Syllabus lessons aur mock quizzes ko verify karne ke liye test data load karein.

1. Supabase SQL Editor me new query page open karein.
2. File `platform/supabase/seed_phase3_sample_data.sql` ke pure code ko copy-paste karein.
3. **Run** click karein. Ab aapke pass sample syllabus items visible ho jayenge.

---

## Step 4: Create & Promote Admin Account

### A. Register Account
1. Apni website live domain (ya local dev) par `/register` route open karein.
2. Naya form details (Name, Email, Password) submit karein.
3. Initial registration par automatically aapki role `STUDENT` set ho jayegi.

### B. Promote to ADMIN
1. Supabase **SQL Editor** me new query sheet open karein.
2. Apne registered email ke through role column update karne ke liye ye command execute karein:
   ```sql
   UPDATE public.profiles 
   SET role = 'ADMIN' 
   WHERE email = 'aapka-email-id@domain.com';
   ```
3. Ab `/admin/dashboard` open karke verify karein.

---

## Step 5: Run Local Development Server
Local system par check karne ke liye:

1. Local root directory `platform/` me `.env.local` file create karein aur details setup karein.
2. Terminal me execute karein:
   ```bash
   npm run dev
   ```
3. Open karein: `http://localhost:3000`

---

## Step 6: Deploy to Live Server

### Git Commit & Push
1. Sabhi details ko commit karein:
   ```bash
   git add .
   git commit -m "feat: complete platform wiring and activation config"
   git push origin master
   ```
2. Netlify / Vercel hooks automatically new build start kar denge.

---

## Step 7: Final QA Verification
Deployment ke baad [FINAL_QA_CHECKLIST.md](file:///d:/WEBSITE%20BUILD%20DATA/1.%20Antigravity/Study%20with%20Devanshu%20Sir/platform/docs/FINAL_QA_CHECKLIST.md) ke checklist points ko use karke system test karein. Agar koi issue na mile, toh aapka portal operational hai!
