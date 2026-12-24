"use client"

import { useEffect, useRef, useState } from "react"
import { track } from "@vercel/analytics"
import { getTranslation } from "@/lib/translations"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"
import { markFormStep, readVisitSource } from "@/components/visit-tracker"
import type { ServiceAreas } from "@/lib/service-areas"
import { Input } from "@/components/ui/input"
import {
  Wrench,
  Home,
  HelpCircle,
  MapPin,
  Clock,
  User,
  Mail,
  Phone,
  MapPinned,
  Award,
  CheckCircle2,
  Zap,
  ArrowLeft,
} from "lucide-react"

interface FormData {
  workType: "Nouvelle installation" | "Remplacement" | "Réparation" | ""
  quantity: string
  capacity: string
  brand: string
  city: string
  timeline: string
  name: string
  email: string
  phone: string
  postalCode: string
}

function TankIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" className={className} fill="none" aria-hidden>
      <path d="M22 16h6M36 16h6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 16v6M40 16v6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <rect x="16" y="22" width="32" height="46" rx="6" stroke="currentColor" strokeWidth="3" />
      <rect x="26" y="34" width="12" height="16" rx="2" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="32" cy="58" r="2" fill="currentColor" />
    </svg>
  )
}

const GOOGLE_ADS_CONVERSION_SEND_TO = "AW-17876672727/zmjRCLCroOQbENfBocxC"
const CONVERSION_REDIRECT_FALLBACK_MS = 1000

function isSuccessfulLeadResponse(result: unknown): result is { success: true } {
  return (
    typeof result === "object" &&
    result !== null &&
    "success" in result &&
    result.success === true
  )
}

function trackLeadConversionAndRedirect(redirectUrl: string) {
  let redirected = false
  const redirect = () => {
    if (redirected) return
    redirected = true
    window.location.href = redirectUrl
  }

  try {
    const gtag = typeof window !== "undefined" ? (window as { gtag?: (...args: unknown[]) => void }).gtag : undefined
    if (typeof gtag === "function") {
      gtag("event", "conversion", {
        send_to: GOOGLE_ADS_CONVERSION_SEND_TO,
        value: 1.0,
        currency: "CAD",
        event_callback: redirect,
      })
      window.setTimeout(redirect, CONVERSION_REDIRECT_FALLBACK_MS)
    } else {
      redirect()
    }
  } catch {
    redirect()
  }
}

export default function LeadForm({ regions, current }: { regions: ServiceAreas; current?: string }) {
  const { locale } = useLocale()
  const t = getTranslation(locale)
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const submitInFlightRef = useRef(false)

  const [formData, setFormData] = useState<FormData>(() => ({
    workType: "",
    quantity: "",
    capacity: "",
    brand: "",
    city: regions.flatMap(({ areas }) => areas).find(({ slug }) => slug === current)?.value ?? "",
    timeline: "",
    name: "",
    email: "",
    phone: "",
    postalCode: "",
  }))

  const totalSteps = 6
  const progress = (step / totalSteps) * 100
  const choices = [
    { value: "Remplacement", label: t.workTypes.installationGroup, icon: TankIcon },
    { value: "Réparation", label: t.workTypes.repair, icon: Wrench },
    { value: "Nouvelle installation", label: t.workTypes.newInstallation, icon: Home },
  ] as const

  const updateFormData = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const goToNextStep = () => {
    setStep(step + 1)
  }

  const goToPreviousStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (submitInFlightRef.current || isSubmitting) return

    if (!formData.name || !formData.email || !formData.phone || (formData.city === "Autre" && !formData.postalCode.trim())) {
      setError(locale === "fr" ? "Veuillez remplir tous les champs obligatoires" : "Please fill all required fields")
      return
    }

    submitInFlightRef.current = true
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch("/api/submit-lead", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          sourceUrl: typeof window !== "undefined" ? window.location.href : "",
          sourcePage: typeof window !== "undefined" ? window.location.pathname : "",
          source: readVisitSource(),
        }),
      })

      const result = await response.json()

      if (!response.ok || !isSuccessfulLeadResponse(result)) {
        const code = typeof result === "object" && result !== null && "error" in result ? result.error : null
        const messages: Record<string, string> = locale === "fr"
          ? {
              INVALID_REQUEST: "Veuillez vérifier vos renseignements et réessayer.",
              RATE_LIMITED: "Trop de demandes. Veuillez réessayer plus tard.",
            }
          : {
              INVALID_REQUEST: "Please check your information and try again.",
              RATE_LIMITED: "Too many requests. Please try again later.",
            }
        throw new Error(
          typeof code === "string" && messages[code]
            ? messages[code]
            : locale === "fr" ? "Impossible de confirmer l’envoi. Veuillez réessayer." : "Could not confirm your request. Please try again.",
        )
      }

      trackLeadConversionAndRedirect(localizedPath("/merci", locale))
    } catch (err) {
      submitInFlightRef.current = false
      setError(
        err instanceof Error
          ? `${locale === "fr" ? "Erreur" : "Error"}: ${err.message}`
          : locale === "fr"
            ? "Une erreur est survenue. Veuillez réessayer."
            : "An error occurred. Please try again.",
      )
      setIsSubmitting(false)
    }
  }

  const canProceedStep5 =
    formData.city !== "" &&
    formData.timeline !== "" &&
    (formData.city !== "Autre" || formData.postalCode.trim() !== "")
  const canSubmit = formData.name !== "" && formData.email !== "" && formData.phone !== ""

  useEffect(() => {
    if (!markFormStep(step)) return
    track("Form step", { step: String(step), source: readVisitSource() })
  }, [step])

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-8 border-4 border-cyan-500 relative">
      {/* Expert Badge */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 sm:px-6 py-1.5 sm:py-2 rounded-full shadow-lg flex items-center gap-2 text-xs sm:text-sm font-bold whitespace-nowrap">
        <Award className="w-4 h-4 sm:w-5 sm:h-5" />
        {t.wizard.expertBadge}
      </div>

      {/* Progress Bar */}
      <div className="mb-4 sm:mb-6 mt-3 sm:mt-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs sm:text-sm font-semibold text-slate-700">
            {t.wizard.progress} {step} {t.wizard.complete} {totalSteps}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-600" />
            <span>{t.wizard.trust}</span>
          </span>
        </div>
        <div className="w-full h-2 sm:h-3 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step 1: Service Type */}
      {step === 1 && (
        <div className="space-y-3 sm:space-y-4 animate-in fade-in duration-300">
          <div className="text-center mb-3 sm:mb-5">
            <h2 className="text-xl sm:text-3xl font-black text-slate-800 mb-1 sm:mb-2">{t.wizard.step1Title}</h2>
            <p className="text-sm sm:text-base text-slate-600 mb-2">{t.wizard.step1Subtitle}</p>
            <p className="text-xs sm:text-sm text-cyan-700 font-semibold flex items-center justify-center gap-1">
              <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
              {t.wizard.socialProof}
            </p>
          </div>

          <div className="grid auto-rows-fr grid-cols-3 gap-2">
            {choices.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                value={value}
                aria-pressed={formData.workType === value}
                onClick={() => {
                  updateFormData("workType", value)
                  goToNextStep()
                }}
                className="flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-slate-300 px-1 py-3 text-center text-xs font-bold text-slate-800 transition-colors hover:border-cyan-500 hover:bg-cyan-50 aria-pressed:border-cyan-600 aria-pressed:bg-cyan-50 sm:min-h-36 sm:text-sm"
              >
                <Icon aria-hidden className="size-8 shrink-0 text-cyan-600 sm:size-10" />
                <span className="text-balance leading-tight">{label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Quantity */}
      {step === 2 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">{t.wizard.step2Title}</h2>
            <p className="text-slate-600">{t.wizard.step2Subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => {
                updateFormData("quantity", "1")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.quantity === "1"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <div className="text-5xl font-black text-cyan-600 mb-4">1</div>
              <h3 className="text-xl font-bold text-slate-800">{locale === "fr" ? "Un chauffe-eau" : "One water heater"}</h3>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("quantity", "2")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.quantity === "2"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <div className="text-5xl font-black text-cyan-600 mb-4">2</div>
              <h3 className="text-xl font-bold text-slate-800">{locale === "fr" ? "Deux chauffe-eau" : "Two water heaters"}</h3>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("quantity", "3+")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.quantity === "3+"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <div className="text-5xl font-black text-cyan-600 mb-4">3+</div>
              <h3 className="text-xl font-bold text-slate-800">{locale === "fr" ? "Trois ou plus" : "Three or more"}</h3>
            </button>
          </div>

          <button
            type="button"
            onClick={goToPreviousStep}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mx-auto mt-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.wizard.back}
          </button>
        </div>
      )}

      {/* Step 3: Capacity */}
      {step === 3 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">{t.wizard.step3Title}</h2>
            <p className="text-slate-600">{t.wizard.step3Subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => {
                updateFormData("capacity", "40 Gal")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.capacity === "40 Gal"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <Zap className="w-14 h-14 mx-auto mb-4 text-cyan-600" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">40 Gal</h3>
              <p className="text-sm text-slate-600">{locale === "fr" ? "Usage modéré" : "Moderate use"}</p>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("capacity", "60 Gal")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.capacity === "60 Gal"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <Zap className="w-16 h-16 mx-auto mb-4 text-cyan-600" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">60 Gal</h3>
              <p className="text-sm text-slate-600">{locale === "fr" ? "Usage plus fréquent" : "Higher demand"}</p>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("capacity", "Autre")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-8 rounded-xl border-3 transition-all duration-200 ${
                formData.capacity === "Autre"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
              }`}
            >
              <HelpCircle className="w-14 h-14 mx-auto mb-4 text-slate-600" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{t.wizard.notSure}</h3>
              <p className="text-sm text-slate-600">{locale === "fr" ? "Besoin de conseils" : "Need advice"}</p>
            </button>
          </div>

          <button
            type="button"
            onClick={goToPreviousStep}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mx-auto mt-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.wizard.back}
          </button>
        </div>
      )}

      {/* Step 4: Brand */}
      {step === 4 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">{t.wizard.step4Title}</h2>
            <p className="text-slate-600">{t.wizard.step4Subtitle}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
            {["Giant", "Bradford White", "Rheem", "John Wood", t.form.anyBrand].map((brand) => (
              <button
                type="button"
                key={brand}
                onClick={() => {
                  updateFormData("brand", brand)
                  setTimeout(goToNextStep, 200)
                }}
                className={`p-6 sm:p-8 rounded-xl border-3 transition-all duration-200 ${
                  formData.brand === brand
                    ? "border-cyan-600 bg-cyan-50 shadow-xl scale-105"
                    : "border-slate-300 hover:border-cyan-400 hover:shadow-lg"
                }`}
              >
                <div className="text-lg sm:text-xl font-bold text-slate-800">{brand}</div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={goToPreviousStep}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mx-auto mt-6"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.wizard.back}
          </button>
        </div>
      )}

      {/* Step 5: Location & Timeline */}
      {step === 5 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">{t.wizard.step5Title}</h2>
            <p className="text-slate-600">{t.wizard.step5Subtitle}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="service-area" className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-600" />
                {t.form.city}
              </label>
              <select
                id="service-area"
                value={formData.city}
                onChange={(e) => {
                  const city = e.target.value
                  updateFormData("city", city)
                  if (city !== "Autre") updateFormData("postalCode", "")
                }}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base bg-white"
              >
                <option value="">{t.form.selectCity}</option>
                {regions.map(({ name, areas }) => (
                  <optgroup label={name} key={name}>
                    {areas.map(({ slug, value, label }) => (
                      <option key={slug} value={value}>{label}</option>
                    ))}
                  </optgroup>
                ))}
                <option value="Autre">{t.form.otherCity}</option>
              </select>
            </div>

            {formData.city === "Autre" && (
              <div>
                <label htmlFor="lead-postal" className="text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                  <MapPinned className="w-5 h-5 text-cyan-600" />
                  {t.form.postalCode}
                </label>
                <Input
                  id="lead-postal"
                  autoComplete="postal-code"
                  type="text"
                  value={formData.postalCode}
                  onChange={(e) => updateFormData("postalCode", e.target.value.toUpperCase())}
                  className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                  placeholder="H7V 1A1"
                  maxLength={7}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-cyan-600" />
                {t.form.timeline}
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["asap", "week", "month", "other"] as const).map((key) => (
                  <button
                    type="button"
                    key={key}
                    onClick={() => updateFormData("timeline", key)}
                    aria-pressed={formData.timeline === key}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-sm font-medium text-left ${
                      formData.timeline === key
                        ? "border-cyan-600 bg-cyan-50 shadow-lg"
                        : "border-slate-300 hover:border-cyan-400"
                    }`}
                  >
                    <span className="block">{t.timelines[key]}</span>
                    {key === "week" && (
                      <span className="mt-1 block text-xs font-semibold text-cyan-800">{t.timelines.weekNote}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={goToPreviousStep}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.wizard.back}
            </button>
            <button
              type="button"
              onClick={goToNextStep}
              disabled={!canProceedStep5}
              className={`flex-1 py-4 px-8 rounded-xl font-bold text-lg transition-all duration-200 ${
                canProceedStep5
                  ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:shadow-xl hover:scale-105"
                  : "bg-slate-300 text-slate-500 cursor-not-allowed"
              }`}
            >
              {t.wizard.continue}
            </button>
          </div>
        </div>
      )}

      {/* Step 6: Contact Info */}
      {step === 6 && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-800 mb-2">{t.wizard.step6Title}</h2>
            <p className="text-slate-600">{t.hero.followUp}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="lead-name" className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <User className="w-5 h-5 text-cyan-600" />
                {t.form.name}
              </label>
              <Input
                id="lead-name"
                autoComplete="name"
                type="text"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder={locale === "fr" ? "Jean Tremblay" : "John Smith"}
              />
            </div>

            <div>
              <label htmlFor="lead-email" className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Mail className="w-5 h-5 text-cyan-600" />
                {t.form.email}
              </label>
              <Input
                id="lead-email"
                autoComplete="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder="exemple@email.com"
              />
            </div>

            <div>
              <label htmlFor="lead-phone" className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Phone className="w-5 h-5 text-cyan-600" />
                {t.form.phone}
              </label>
              <Input
                id="lead-phone"
                autoComplete="tel"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData("phone", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder="(514) 555-1234"
              />
            </div>

          </div>

          <p className="text-sm text-slate-600">{t.form.disclosure}</p>

          {error && (
            <div role="alert" className="p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
          )}

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={goToPreviousStep}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.wizard.back}
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!canSubmit || isSubmitting}
              className={`flex-1 py-4 px-3 sm:px-6 rounded-xl font-black text-base sm:text-lg transition-all duration-200 ${
                canSubmit && !isSubmitting
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-2xl hover:scale-105"
                  : "bg-slate-300 text-slate-500 cursor-not-allowed"
              }`}
            >
              {isSubmitting ? t.form.submitting : t.form.submit}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
