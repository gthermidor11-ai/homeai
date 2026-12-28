# Host on Vercel (chauffeeausos@gmail.com)

Production for **www.remplacementchauffeeau.ca** must run on the **chauffeeausos-6228's projects** team, not the v0 / other account where env vars were added before.

Repository (public): https://github.com/gthermidor11-ai/homeai  
Production branch: `main`

## 1. Import the project (one-time, in the browser)

1. Sign in at [vercel.com](https://vercel.com) as **chauffeeausos@gmail.com**.
2. Open: [Import `gthermidor11-ai/homeai`](https://vercel.com/new/clone?repository-url=https://github.com/gthermidor11-ai/homeai)
3. Choose team **chauffeeausos-6228's projects**.
4. Project name suggestion: `remplacementchauffeeau`.
5. Framework: **Next.js** (auto-detected).
6. If GitHub asks to connect **gthermidor11-ai**, approve under [GitHub → Vercel app](https://github.com/settings/installations) → Configure → repository access for `homeai` (or all repos you control).

Deploy once before moving the domain.

## 2. Environment variables (Production)

In **Project → Settings → Environment Variables**, enable **Production** for each:

| Variable | Notes |
|----------|--------|
| `ADMIN_PASSWORD` | 8+ characters for `/admin` |
| `SUPABASE_URL` | `https://wcwerghfzqkrrsvbjnqe.supabase.co` |
| `SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret / service_role key |
| `RESEND_API_KEY` | Quote emails (copy from the old Vercel project if needed) |

Redeploy Production after saving.

Verify: https://www.remplacementchauffeeau.ca/api/admin/setup-check should show `"adminPassword": "ok"` after the domain points here.

## 3. Move custom domains

1. On the **new** project: **Settings → Domains** → add `www.remplacementchauffeeau.ca` and `remplacementchauffeeau.ca`.
2. On the **old** v0 project: remove the same domains so Vercel can attach them here.
3. DNS can stay on Vercel nameservers; no change usually required when moving between projects on the same registrar.

## 4. Auto-deploy on `git push`

After GitHub is connected to `gthermidor11-ai/homeai`, every push to `main` deploys automatically.

If GitHub is only linked as a **public** repo (`github-limited`) and pushes do not deploy, grant the Vercel GitHub app access to `gthermidor11-ai/homeai` (step 1).

## 5. Copy secrets from the old project

On the **old** Vercel account that currently serves the site:

**Project → Settings → Environment Variables**

Copy values (do not paste secrets in chat) into the chauffeeausos project.