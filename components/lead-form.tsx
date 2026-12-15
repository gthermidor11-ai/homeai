"use client"

import { useState } from "react"
import { getTranslation } from "@/lib/translations"
import { useLocale } from "@/lib/locale-context"
import { Input } from "@/components/ui/input"
import { 
  Wrench, 
  Flame, 
  Home, 
  AlertCircle, 
  Droplet, 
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
  Settings,
  ArrowLeft,
  Sparkles
} from "lucide-react"

interface FormData {
  workType: string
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

const quebecCities = [
  "Laval",
  "Montréal (Île de Montréal)",
  "Rive-Nord",
  "Rive-Sud de Montréal",
  "Blainville",
  "Longueuil",
  "Terrebonne",
  "Mirabel",
  "Brossard",
  "Repentigny",
  "Saint-Eustache",
  "Saint-Jérôme",
  "Saint-Sauveur",
  "Châteauguay",
  "Saint-Jean-sur-Richelieu",
]

export default function LeadForm() {
  const { locale } = useLocale()
  const t = getTranslation(locale)
  const [step, setStep] = useState(1)
  const [isCalculating, setIsCalculating] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState<FormData>({
    workType: "",
    quantity: "",
    capacity: "",
    brand: "",
    city: "",
    timeline: "",
    name: "",
    email: "",
    phone: "",
    postalCode: "",
  })

  const totalSteps = 6
  const progress = (step / totalSteps) * 100

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const goToNextStep = () => {
    if (step === 5) {
      setIsCalculating(true)
      setTimeout(() => {
        setIsCalculating(false)
        setStep(step + 1)
      }, 1500)
    } else {
      setStep(step + 1)
    }
  }

  const goToPreviousStep = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.postalCode) {
      setError(locale === "fr" ? "Veuillez remplir tous les champs obligatoires" : "Please fill all required fields")
      return
    }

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
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit form")
      }

      // Track Google Ads conversion
      if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
        (window as any).gtag("event", "conversion", {
          send_to: "AW-17876672727/zmjRCLCroOQbENfBocxC",
          value: 1.0,
          currency: "CAD",
        })
      }
      
      // Redirect immediately after successful submission
      window.location.href = "/merci"
    } catch (err) {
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

  const canProceedStep4 = formData.city !== "" && formData.timeline !== ""
  const canSubmit = formData.name !== "" && formData.email !== "" && formData.phone !== "" && formData.postalCode !== ""

  if (isCalculating) {
    return (
      <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-12 border-4 border-cyan-500">
        <div className="flex flex-col items-center justify-center min-h-[400px] space-y-6">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-cyan-200 rounded-full animate-spin border-t-cyan-600" />
            <Sparkles className="w-10 h-10 text-cyan-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-slate-800">{t.wizard.calculating}</h3>
            <p className="text-slate-600">{locale === "fr" ? "Analyse de votre projet en cours..." : "Analyzing your project..."}</p>
          </div>
        </div>
      </div>
    )
  }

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
            {t.wizard.progress} {Math.round(progress)}% {t.wizard.complete}
          </span>
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4 text-cyan-600" />
            <span className="hidden sm:inline">{t.wizard.trust}</span>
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

          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                updateFormData("workType", "Installation")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-3 sm:p-6 rounded-xl border-3 transition-all duration-200 hover:scale-105 active:scale-95 flex flex-col items-center justify-center min-h-[110px] sm:min-h-[140px] ${
                formData.workType === "Installation"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg bg-white"
              }`}
            >
              <Home className="w-10 h-10 sm:w-12 sm:h-12 mb-1.5 sm:mb-2 text-cyan-600" />
              <h3 className="text-xs sm:text-lg font-bold text-slate-800 leading-tight text-center">{t.workTypes.newInstall}</h3>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("workType", "Réparation")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-3 sm:p-6 rounded-xl border-3 transition-all duration-200 hover:scale-105 active:scale-95 flex flex-col items-center justify-center min-h-[110px] sm:min-h-[140px] ${
                formData.workType === "Réparation"
                  ? "border-cyan-600 bg-cyan-50 shadow-xl"
                  : "border-slate-300 hover:border-cyan-400 hover:shadow-lg bg-white"
              }`}
            >
              <Settings className="w-10 h-10 sm:w-12 sm:h-12 mb-1.5 sm:mb-2 text-blue-600" />
              <h3 className="text-xs sm:text-lg font-bold text-slate-800 leading-tight text-center">{t.workTypes.repair}</h3>
            </button>

            <button
              type="button"
              onClick={() => {
                updateFormData("workType", "Urgence")
                setTimeout(goToNextStep, 200)
              }}
              className={`p-3 sm:p-6 rounded-xl border-3 transition-all duration-200 hover:scale-105 active:scale-95 flex flex-col items-center justify-center min-h-[110px] sm:min-h-[140px] ${
                formData.workType === "Urgence"
                  ? "border-red-600 bg-red-50 shadow-xl"
                  : "border-slate-300 hover:border-red-400 hover:shadow-lg bg-white"
              }`}
            >
              <AlertCircle className="w-10 h-10 sm:w-12 sm:h-12 mb-1.5 sm:mb-2 text-red-600" />
              <h3 className="text-xs sm:text-lg font-bold text-slate-800 leading-tight text-center">{t.workTypes.emergency}</h3>
            </button>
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
              <Flame className="w-14 h-14 mx-auto mb-4 text-cyan-600" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">40 Gal</h3>
              <p className="text-sm text-slate-600">{locale === "fr" ? "2-3 personnes" : "2-3 people"}</p>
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
              <Flame className="w-16 h-16 mx-auto mb-4 text-cyan-600" />
              <h3 className="text-2xl font-bold text-slate-800 mb-2">60 Gal</h3>
              <p className="text-sm text-slate-600">{locale === "fr" ? "4-6 personnes" : "4-6 people"}</p>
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
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-cyan-600" />
                {t.form.city}
              </label>
              <select
                value={formData.city}
                onChange={(e) => updateFormData("city", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base bg-white"
              >
                <option value="">{t.form.selectCity}</option>
                {quebecCities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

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
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-sm font-medium text-left ${
                      formData.timeline === key
                        ? "border-cyan-600 bg-cyan-50 shadow-lg"
                        : "border-slate-300 hover:border-cyan-400"
                    }`}
                  >
                    <span className="block">{t.timelines[key]}</span>
                    {key === "week" && (
                      <span className="block text-xs text-emerald-600 font-semibold mt-0.5">
                        {locale === "fr" ? "Meilleur prix garanti" : "Best price guaranteed"}
                      </span>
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
              disabled={!canProceedStep4}
              className={`flex-1 py-4 px-8 rounded-xl font-bold text-lg transition-all duration-200 ${
                canProceedStep4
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
            <p className="text-slate-600">{t.wizard.step6Subtitle}</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <User className="w-5 h-5 text-cyan-600" />
                {t.form.name}
              </label>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => updateFormData("name", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder={locale === "fr" ? "Jean Tremblay" : "John Smith"}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Mail className="w-5 h-5 text-cyan-600" />
                {t.form.email}
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => updateFormData("email", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder="exemple@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <Phone className="w-5 h-5 text-cyan-600" />
                {t.form.phone}
              </label>
              <Input
                type="tel"
                value={formData.phone}
                onChange={(e) => updateFormData("phone", e.target.value)}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder="(514) 555-1234"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                <MapPinned className="w-5 h-5 text-cyan-600" />
                {t.form.postalCode}
              </label>
              <Input
                type="text"
                value={formData.postalCode}
                onChange={(e) => updateFormData("postalCode", e.target.value.toUpperCase())}
                className="w-full p-4 rounded-lg border-2 border-slate-300 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200 text-base h-12"
                placeholder="H7V 1A1"
                maxLength={7}
              />
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-lg text-red-700 text-sm">{error}</div>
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
              className={`flex-1 py-5 px-8 rounded-xl font-black text-xl transition-all duration-200 ${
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
