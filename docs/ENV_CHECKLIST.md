# Environment Variables Configuration Checklist

This checklist documents the required environment keys for deploying the "Study With Devanshu Sir" platform. 

---

## Required Keys Checklist

| Environment Variable | Target/Scope | Description |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Client & Server | The API URL of your Supabase project (found in Project Settings -> API). |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client & Server | The public anonymous key for Supabase client calls. Safe for browser code. |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server Only** | The secret service role key (bypasses RLS policies). **Must NEVER be exposed to the client.** |
| `NEXT_PUBLIC_SITE_URL` | Client & Server | The final production deployment domain URL (used for SEO Sitemap & Robots resolution). |

---

## Security Best Practices

### 1. Service Role Key Isolation
* The `SUPABASE_SERVICE_ROLE_KEY` has superuser credentials. 
* Do **NOT** prefix this key with `NEXT_PUBLIC_`. In Next.js, only variables prefixed with `NEXT_PUBLIC_` are loaded into the browser bundle. Keeping the prefix off ensures the key is only readable by Node.js server action runtimes.
* Double-check that this key is only imported or referenced in files loaded in server scopes (like `src/lib/supabase/admin.ts`).

### 2. File Safety
* Never commit `.env` or `.env.local` files into Git repositories.
* The `.gitignore` file includes rules to block `.env.local` and `.env.development.local` from being tracked.
* Keep a local example template updated for developers (`.env.local.example`).

---

## Production Deployment Config

When deploying to hosting platforms (like Vercel, Netlify, or Docker servers):
1. Navigate to the **Environment Variables** section of your host settings dashboard.
2. Add the four keys listed above.
3. Configure `NEXT_PUBLIC_SITE_URL` to match your final active domain, e.g.:
   ```text
   NEXT_PUBLIC_SITE_URL=https://studywithdevanshusir.netlify.app
   ```
