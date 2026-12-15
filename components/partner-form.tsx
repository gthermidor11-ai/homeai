"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, Send, Building2 } from "lucide-react"
import type { Locale } from "@/lib/translations"

const content = {
  fr: {
    title: "Inscription Partenaire",
    responseTime: "Réponse en moins de 48h",
    contactName: "Nom du contact *",
    email: "Courriel *",
    phone: "Téléphone *",
    companyName: "Nom de l'entreprise",
    details: "Marques vendues, services offerts, secteurs desservis...",
    submit: "Envoyer ma demande",
    submitting: "Envoi en cours...",
    note: "Un membre de notre équipe vous contactera rapidement pour valider votre admissibilité.",
    successTitle: "Demande envoyée!",
    successMessage: "Un membre de notre équipe vous contactera rapidement pour valider votre admissibilité.",
    error: "Une erreur est survenue. Veuillez réessayer.",
  },
  en: {
    title: "Partner Registration",
    responseTime: "Response within 48h",
    contactName: "Contact Name *",
    email: "Email *",
    phone: "Phone *",
    companyName: "Company Name",
    details: "Brands sold, services offered, areas served...",
    submit: "Apply to become a partner",
    submitting: "Submitting...",
    note: "A member of our team will contact you shortly to validate your eligibility.",
    successTitle: "Request sent!",
    successMessage: "A member of our team will contact you shortly to validate your eligibility.",
    error: "An error occurred. Please try again.",
  },
}

export default function PartnerForm({ locale = "fr" }: { locale?: Locale }) {
  const t = content[locale]
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    contactName: "",
    email: "",
    phone: "",
    companyName: "",
    details: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/submit-partner", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          sourceUrl: window.location.href,
          sourcePage: window.location.pathname,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit form")
      }

      setIsSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? `${locale === "fr" ? "Erreur" : "Error"}: ${err.message}` : t.error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 text-center">
        <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{t.successTitle}</h3>
        <p className="text-slate-400">{t.successMessage}</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white">{t.title}</h2>
          <p className="text-xs text-slate-400">{t.responseTime}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Input
            type="text"
            placeholder={t.contactName}
            aria-label={t.contactName}
            autoComplete="name"
            required
            value={formData.contactName}
            onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 h-11 focus:border-cyan-500"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <Input
            type="email"
            placeholder={t.email}
            aria-label={t.email}
            autoComplete="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 h-11 focus:border-cyan-500"
          />
          <Input
            type="tel"
            placeholder={t.phone}
            aria-label={t.phone}
            autoComplete="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 h-11 focus:border-cyan-500"
          />
        </div>

        <div>
          <Input
            type="text"
            placeholder={t.companyName}
            aria-label={t.companyName}
            autoComplete="organization"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 h-11 focus:border-cyan-500"
          />
        </div>

        <div>
          <Textarea
            placeholder={t.details}
            aria-label={t.details}
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 min-h-[80px] focus:border-cyan-500 resize-none"
          />
        </div>

        {error && <div className="bg-red-500/20 border border-red-500 rounded-lg p-3 text-white text-sm">{error}</div>}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-12 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white font-bold text-base rounded-lg shadow-lg disabled:opacity-50"
        >
          <Send className="w-5 h-5 mr-2" />
          {isSubmitting ? t.submitting : t.submit}
        </Button>

        <p className="text-xs text-slate-500 text-center">{t.note}</p>
      </form>
    </div>
  )
}
