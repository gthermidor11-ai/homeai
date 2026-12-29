import type { Metadata } from "next"
import { cookies } from "next/headers"
import { AdminLogin } from "@/components/admin-login"
import { AdminLogout } from "@/components/admin-logout"
import { ADMIN_COOKIE, adminSessionValid } from "@/lib/admin-auth"
import { adminPasswordStatus } from "@/lib/env-status"
import { listQuoteEvents, quoteStoreReady, type StoredQuoteEvent } from "@/lib/quote-track"
import { QUOTE_STATUS_LABELS, summarizeQuotes, type QuoteStatus, type QuoteSummary } from "@/lib/quote-summary"

export const metadata: Metadata = {
  title: "Admin | RemplacementChauffeEau.ca",
  robots: { index: false, follow: false },
}

export const dynamic = "force-dynamic"

const LABELS: Record<string, string> = {
  lead_saved: "Demande reçue",
  quote_scheduled: "Soumission programmée",
  quote_opened: "Courriel ouvert",
  accept_page: "Page Accepter ouverte",
  address_started: "Adresse commencée",
  accept_clicked: "Clic Accepter",
  accept_failed: "Acceptation refusée",
  accept_ok: "Soumission acceptée",
  contact_clicked: "Clic courriel",
}

const STATUS_STYLES: Record<QuoteStatus, string> = {
  accepted: "border-emerald-200 bg-emerald-50 text-emerald-800",
  address_started: "border-cyan-200 bg-cyan-50 text-cyan-800",
  accept_page: "border-cyan-200 bg-cyan-50 text-cyan-800",
  opened: "border-sky-200 bg-sky-50 text-sky-800",
  sent: "border-slate-200 bg-slate-100 text-slate-700",
  no_quote: "border-amber-200 bg-amber-50 text-amber-900",
}

function when(value: string) {
  return new Date(value).toLocaleString("fr-CA", { timeZone: "America/Toronto" })
}

function issuerLabel(value: string) {
  if (value === "site") return "RemplacementChauffeEau.ca"
  if (value === "bluemoon") return "Bluemoon Plumbing"
  return ""
}

function money(amount: number) {
  return amount.toLocaleString("fr-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 })
}

function priceText(quote: QuoteSummary) {
  if (quote.total !== null) {
    const base = quote.quantity && quote.quantity > 1 && quote.unitPrice ? `${quote.quantity} × ${money(quote.unitPrice)} · ` : ""
    return { main: money(quote.total), note: `${base}avant taxes` }
  }
  if (quote.unitPrice !== null) {
    return { main: `${money(quote.unitPrice)} / unité`, note: "quantité non enregistrée" }
  }
  return { main: "—", note: quote.status === "no_quote" ? "soumission manuelle" : "" }
}

function uniqueCount(events: StoredQuoteEvent[], action: string, issuer?: string) {
  const keys = new Set<string>()
  for (const event of events) {
    if (event.action !== action) continue
    const meta = event.metadata || {}
    if (issuer && meta.issuer !== issuer) continue
    keys.add(meta.quoteNumber || meta.email || event.id)
  }
  return keys.size
}

export default async function AdminPage() {
  const jar = await cookies()
  const signedIn = adminSessionValid(jar.get(ADMIN_COOKIE)?.value)

  if (!signedIn) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12">
        <AdminLogin
          setup={
            adminPasswordStatus() === "ok"
              ? "ok"
              : adminPasswordStatus() === "too_short"
                ? "short_password"
                : "missing_password"
          }
        />
      </main>
    )
  }

  const events = quoteStoreReady() ? await listQuoteEvents() : []
  const leads = events.filter((event) => event.action === "lead_saved")
  const quotes = summarizeQuotes(events)

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Suivi des soumissions</h1>
            <p className="mt-1 text-sm text-slate-600">
              Ouvertures et clics pour RemplacementChauffeEau.ca seulement. L’ouverture du courriel dépend du client de messagerie.
            </p>
          </div>
          <AdminLogout />
        </div>

        {!quoteStoreReady() ? (
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
            La base de suivi n’est pas branchée. Les soumissions continuent de partir, mais cette page ne peut pas les lire.
          </p>
        ) : null}

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            ["Demandes", leads.length],
            ["Pages Accepter", uniqueCount(events, "accept_page")],
            ["Clics Accepter", uniqueCount(events, "accept_clicked")],
            ["Acceptées", uniqueCount(events, "accept_ok")],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
              <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold text-slate-900">Soumissions envoyées</h2>
          <p className="mt-1 text-sm text-slate-600">
            Une ligne par soumission. Le statut indique la dernière étape observée.
          </p>
          {quotes.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">Aucune soumission pour l’instant.</p>
          ) : (
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="text-slate-500">
                  <tr>
                    <th scope="col" className="py-2 pr-3 font-semibold">Client</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Soumission</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Prix</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Envoyée</th>
                    <th scope="col" className="py-2 font-semibold">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {quotes.slice(0, 60).map((quote) => {
                    const price = priceText(quote)
                    return (
                    <tr key={quote.key} className="border-t border-slate-100 align-top">
                      <td className="py-2 pr-3">
                        <p className="font-semibold text-slate-900">{quote.name || "—"}</p>
                        <p className="text-slate-600">
                          {[quote.city, quote.capacity, quote.service].filter(Boolean).join(" · ")}
                        </p>
                        <p className="text-xs text-slate-500">
                          {quote.email ? (
                            <a href={`mailto:${quote.email}`} className="hover:underline hover:underline-offset-2">
                              {quote.email}
                            </a>
                          ) : null}
                          {quote.email && quote.phone ? " · " : ""}
                          {quote.phone ? (
                            <a href={`tel:${quote.phone}`} className="hover:underline hover:underline-offset-2">
                              {quote.phone}
                            </a>
                          ) : null}
                        </p>
                      </td>
                      <td className="py-2 pr-3">
                        <p className="font-medium text-slate-900">{quote.quoteNumber || "—"}</p>
                        <p className="text-slate-600">{issuerLabel(quote.issuer)}</p>
                      </td>
                      <td className="py-2 pr-3">
                        <p className="font-semibold text-slate-900">{price.main}</p>
                        <p className="text-xs text-slate-500">{price.note}</p>
                      </td>
                      <td className="py-2 pr-3 text-slate-700">{quote.sentAt ? when(quote.sentAt) : "—"}</td>
                      <td className="py-2">
                        <span
                          className={`inline-block rounded-full border px-2 py-0.5 text-xs font-semibold ${STATUS_STYLES[quote.status]}`}
                        >
                          {QUOTE_STATUS_LABELS[quote.status]}
                        </span>
                        {quote.statusAt ? (
                          <p className="mt-1 text-xs text-slate-500">{when(quote.statusAt)}</p>
                        ) : null}
                        {quote.openCount > 1 ? (
                          <p className="text-xs text-slate-500">{quote.openCount} ouvertures</p>
                        ) : null}
                      </td>
                    </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold text-slate-900">Parcours</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-slate-500">
                <tr>
                  <th className="py-2 pr-3 font-semibold">Étape</th>
                  <th className="py-2 pr-3 font-semibold">Site</th>
                  <th className="py-2 font-semibold">Bluemoon</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Programmée", "quote_scheduled"],
                  ["Courriel ouvert", "quote_opened"],
                  ["Page ouverte", "accept_page"],
                  ["Adresse commencée", "address_started"],
                  ["Acceptée", "accept_ok"],
                ].map(([label, action]) => (
                  <tr key={action} className="border-t border-slate-100">
                    <td className="py-2 pr-3">{label}</td>
                    <td className="py-2 pr-3">{uniqueCount(events, action, "site")}</td>
                    <td className="py-2">{uniqueCount(events, action, "bluemoon")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-bold text-slate-900">Activité récente</h2>
          {events.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">Aucun événement pour l’instant.</p>
          ) : (
            <ul className="mt-3 divide-y divide-slate-100">
              {events.slice(0, 80).map((event) => {
                const meta = event.metadata || {}
                const eventTotal = Number(meta.total)
                const eventUnits = Number(meta.quantity)
                const eventPrice = Number.isFinite(eventTotal) && eventTotal > 0
                  ? `${eventUnits > 1 ? `${eventUnits} unités · ` : ""}${money(eventTotal)}`
                  : ""
                return (
                  <li key={event.id} className="py-3 text-sm">
                    <p className="font-semibold text-slate-900">
                      {LABELS[event.action] || event.action}
                      {meta.quoteNumber ? ` · ${meta.quoteNumber}` : ""}
                    </p>
                    <p className="text-slate-600">
                      {[meta.name, meta.city, issuerLabel(meta.issuer || ""), meta.source, meta.detail, eventPrice].filter(Boolean).join(" · ")}
                    </p>
                    <p className="text-xs text-slate-500">{when(event.created_at)}</p>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}
