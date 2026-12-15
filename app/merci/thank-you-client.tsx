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

            <p className="mt-3 text-sm sm:text-base text-slate-700 font-medium px-2">
              {t.hero.followUp}
            </p>

            <p className="mt-3 text-sm sm:text-base text-slate-600 px-2">
              {locale === "fr"
                ? "Nous transmettons votre demande aux installateurs partenaires vérifiés de votre secteur. Selon leurs disponibilités, vous pourrez comparer jusqu’à 3 soumissions gratuites. Vous êtes libre de toutes les refuser."
                : "We share your request with verified partner installers in your area. Depending on availability, you can compare up to 3 free quotes. You can decline all offers."}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 px-2">
              {locale === "fr"
                ? "Ce message ne confirme pas de rendez-vous, d’installation, de soumission garantie ni d’un envoi sur place."
                : "This does not confirm an appointment, installation, guaranteed quote, or on-site dispatch."}
            </p>
            <Link href={localizedPath("/comment-ca-marche", locale)} className="mt-5 inline-block text-cyan-800 font-semibold underline underline-offset-4">
              {t.hero.checklist}
            </Link>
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