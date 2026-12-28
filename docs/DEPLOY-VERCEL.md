# Hosting on Vercel

Production for **www.remplacementchauffeeau.ca** (and the apex domain `remplacementchauffeeau.ca`) is hosted in **this account**, in the Vercel project that backs this repository/chat:

- Vercel project: `v0-water-heater-lead-platform` (team `rc-ad24ebb5`)
- Repository: https://github.com/gthermidor11-ai/homeai
- Production branch: `main`
- Domains `www.remplacementchauffeeau.ca` and `remplacementchauffeeau.ca` are aliased to the latest production deployment of this project.

There is no separate Vercel project or account for this site. Do not import the repository into another Vercel team or move the domains elsewhere — pushes to `main` must keep deploying to the project above.

## Auto-deploy on `git push`

Every push to `main` deploys automatically through the Git integration in this project. If a push does not trigger a deployment, check **Settings → Git** in this project and confirm the GitHub app still has access to `gthermidor11-ai/homeai`.

## Environment variables (Production)

Set these in **Project → Settings → Environment Variables** with the **Production** environment enabled. Names are defined in the app itself — see `lib/env-status.ts` and `app/api/admin/setup-check/route.ts`.

| Variable | Required | Notes |
|----------|----------|-------|
| `ADMIN_PASSWORD` | Yes | Gate for `/admin`. Must be **at least 8 characters**; a shorter value reports `too_short`. (`RCE_ADMIN_PASSWORD` is accepted as an alias.) |
| `SUPABASE_URL` | Yes | e.g. `https://wcwerghfzqkrrsvbjnqe.supabase.co` (`NEXT_PUBLIC_SUPABASE_URL` is accepted as an alias.) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role key used for quote tracking storage. (`SUPABASE_SECRET_KEY` / `SUPABASE_SERVICE_KEY` are accepted as aliases.) |
| `RESEND_API_KEY` | Yes | Sends quote emails and lead/partner notifications. |

Redeploy Production after changing any variable.

## Verify a deployment

```
GET https://www.remplacementchauffeeau.ca/api/admin/setup-check
```

A healthy production deployment returns:

```json
{ "adminPassword": "ok", "quoteStore": "ok", "ready": true, "vercelEnv": "production" }
```

If `adminPassword` reports `too_short`, set `ADMIN_PASSWORD` to a value of 8+ characters and redeploy. If `quoteStore` reports `missing_url` or `missing_key`, set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.

## Domains

`www.remplacementchauffeeau.ca` and `remplacementchauffeeau.ca` are managed in **this project → Settings → Domains**. If a second Vercel project or account also claims either domain, remove it there so Vercel can keep serving the domain from this project.
