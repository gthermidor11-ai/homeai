"use client"

import { useState } from "react"

type SetupHint = "missing_password" | "short_password" | "ok"

export function AdminLogin({ setup }: { setup: SetupHint }) {
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [pending, setPending] = useState(false)

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setPending(true)
    setError("")
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })
      if (response.ok) {
        window.location.reload()
        return
      }
      const data = await response.json().catch(() => null)
      setError(data?.error === "RATE_LIMITED" ? "Trop d’essais. Réessayez plus tard." : "Mot de passe incorrect.")
    } catch {
      setError("Connexion impossible. Réessayez.")
    } finally {
      setPending(false)
    }
  }

  if (setup !== "ok") {
    return (
      <div className="max-w-md space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        {setup === "short_password" ? (
          <p>
            La variable <strong>ADMIN_PASSWORD</strong> est définie, mais elle doit contenir au moins{" "}
            <strong>8 caractères</strong> (sans espaces en trop au début ou à la fin).
          </p>
        ) : (
          <p>
            La variable <strong>ADMIN_PASSWORD</strong> n’est pas visible par le serveur de production (Vercel).
          </p>
        )}
        <ul className="list-disc space-y-1 pl-5">
          <li>
            Vercel → le projet lié à <strong>remplacementchauffeeau.ca</strong> → Settings → Environment Variables
          </li>
          <li>Nom exact : <strong>ADMIN_PASSWORD</strong> (ou <strong>RCE_ADMIN_PASSWORD</strong>)</li>
          <li>Cases cochées : <strong>Production</strong></li>
          <li>Puis redeploy du dernier déploiement Production</li>
        </ul>
        <p className="text-xs text-amber-900/80">
          Diagnostic :{" "}
          <a href="/api/admin/setup-check" className="font-semibold underline underline-offset-2">
            /api/admin/setup-check
          </a>
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="mx-auto flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Admin</h1>
      <p className="text-sm text-slate-600">Suivi des soumissions RemplacementChauffeEau.ca</p>
      <label className="text-sm font-semibold text-slate-700" htmlFor="admin-password">
        Mot de passe
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="h-11 rounded-lg border border-slate-300 px-3"
        required
      />
      <button
        type="submit"
        disabled={pending}
        className="h-11 rounded-lg bg-cyan-700 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "Vérification…" : "Entrer"}
      </button>
      {error ? <p role="alert" className="text-sm text-red-700">{error}</p> : null}
    </form>
  )
}
