"use client"

import Link from "next/link"
import { CheckCircle2 } from "lucide-react"
import { getTranslation } from "@/lib/translations"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"

export default function ThankYouClient() {
  const { locale } = useLocale()
  const t = getTranslation(locale)

  return (
    <>
      <div className="min-h-screen bg-slate-50 flex items-start justify-center px-3 py-4 sm:py-8">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-4 sm:mb-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mx-auto mb-3 shadow-xl">
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" strokeWidth={3} />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 leading-tight">
              {t.thankYou.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 px-2">
              {locale === "fr"
                ? "Nous avons bien reçu votre demande. Sur le Grand Montréal, nous facilitons la comparaison de soumissions pour chauffe-eau électriques résidentiels auprès d’installateurs partenaires vérifiés. Selon les disponibilités dans votre secteur, jusqu’à 3 soumissions gratuites peuvent vous être présentées — sans obligation."
                : "We’ve received your request. In Greater Montreal, we help you compare quotes for residential electric water heaters from verified partner installers. Depending on availability in your area, you may receive up to 3 free quotes — with no obligation."}
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-700 font-medium px-2">
              {locale === "fr"
                ? "Nous communiquerons avec vous par téléphone ou par courriel d’ici 24 heures pour donner suite à votre demande."
                : "We’ll reach out by phone or email within 24 hours to follow up on your request."}
            </p>

            <p className="mt-2 text-xs sm:text-sm text-slate-500 px-2">
              {locale === "fr"
                ? "Ce message ne confirme pas de rendez-vous, d’installation, de soumission garantie ni d’un envoi sur place."
                : "This does not confirm an appointment, installation, guaranteed quote, or on-site dispatch."}
            </p>
          </div>

          <div className="text-center mt-4 sm:mt-6">
            <Link
              href={localizedPath("/", locale)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold transition-colors text-sm"
            >
              {t.thankYou.backHome}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}