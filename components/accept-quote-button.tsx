"use client"

import { useState } from "react"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface Props {
  token: string
  quoteNumber: string
  name: string
  service: string
  description: string
  total: number
  city: string
  contact: string
}

type Status = "idle" | "sending" | "accepted" | "error" | "expired" | "invalid-address"

export function AcceptQuoteButton({ token, quoteNumber, name, service, description, total, city, contact }: Props) {
  const [status, setStatus] = useState<Status>("idle")

  async function accept(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const address = {
      street: String(form.get("street") ?? ""),
      unit: String(form.get("unit") ?? ""),
      city: String(form.get("city") ?? ""),
      postalCode: String(form.get("postalCode") ?? ""),
    }

    setStatus("sending")
    try {
      const response = await fetch("/api/accept-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, address }),
      })
      if (response.ok) return setStatus("accepted")
      const data = await response.json().catch(() => null)
      if (data?.error === "EXPIRED") return setStatus("expired")
      setStatus(data?.error === "INVALID_ADDRESS" ? "invalid-address" : "error")
    } catch {
      setStatus("error")
    }
  }

  const amount = total.toLocaleString("fr-CA", { style: "currency", currency: "CAD" })

  if (status === "accepted") {
    return (
      <div className="flex flex-col items-center gap-3 text-center" role="status">
        <CheckCircle2 className="size-14 text-primary" aria-hidden="true" />
        <h1 className="text-2xl font-bold text-primary text-balance">Soumission acceptée</h1>
        <p className="text-pretty">
          Merci {name}! Nous avons bien reçu votre acceptation de la soumission <strong>{quoteNumber}</strong> ainsi que
          l’adresse des travaux. Nous vous contacterons sous peu pour confirmer les détails.
        </p>
        <Contact contact={contact} />
      </div>
    )
  }

  return (
    <form onSubmit={accept} className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-primary text-balance">Accepter la soumission {quoteNumber}</h1>
        <p className="text-accent">{service} de chauffe-eau électrique</p>
      </div>
      <p>Bonjour {name}, confirmez-vous que vous acceptez cette soumission?</p>
      <div className="flex items-center justify-between gap-4 rounded-lg bg-primary px-4 py-3 text-primary-foreground">
        <div className="flex flex-col">
          <span className="text-sm font-bold">Total avant taxes applicables</span>
          {description ? <span className="text-xs opacity-80">{description}</span> : null}
        </div>
        <span className="whitespace-nowrap text-xl font-bold">{amount}</span>
      </div>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-1 text-sm font-bold uppercase tracking-wider text-primary">
          Adresse exacte des travaux
        </legend>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="street">Numéro et nom de rue</Label>
          <Input
            id="street"
            name="street"
            autoComplete="address-line1"
            placeholder="123 rue Exemple"
            required
            maxLength={120}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="unit">Appartement / unité (facultatif)</Label>
          <Input id="unit" name="unit" autoComplete="address-line2" maxLength={40} />
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex flex-1 flex-col gap-1.5">
            <Label htmlFor="city">Ville</Label>
            <Input id="city" name="city" autoComplete="address-level2" defaultValue={city} required maxLength={80} />
          </div>
          <div className="flex flex-col gap-1.5 sm:w-40">
            <Label htmlFor="postalCode">Code postal</Label>
            <Input
              id="postalCode"
              name="postalCode"
              autoComplete="postal-code"
              placeholder="H7N 1A1"
              required
              maxLength={7}
              pattern="[A-Za-z]\d[A-Za-z][ \-]?\d[A-Za-z]\d"
              title="Code postal canadien, par exemple H7N 1A1"
            />
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-4 text-lg font-bold text-accent-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
        {status === "sending" ? "Envoi en cours…" : "Accepter la soumission"}
      </button>
      <p role="alert" className="min-h-5 text-center text-sm text-destructive">
        {status === "error" ? "Une erreur est survenue. Veuillez réessayer ou nous écrire directement." : null}
        {status === "expired" ? "Cette soumission a expiré. Écrivez-nous pour en recevoir une nouvelle." : null}
        {status === "invalid-address" ? "Veuillez vérifier l’adresse et le code postal." : null}
      </p>
      <Contact contact={contact} />
    </form>
  )
}

function Contact({ contact }: { contact: string }) {
  return (
    <p className="text-center text-sm text-muted-foreground text-pretty">
      Pour plus d’information, écrivez-nous à{" "}
      <a className="font-semibold text-accent underline" href={`mailto:${contact}`}>
        {contact}
      </a>{" "}
      ou répondez au courriel de la soumission.
    </p>
  )
}
