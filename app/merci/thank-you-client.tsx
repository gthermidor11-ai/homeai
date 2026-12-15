"use client"

import { useEffect, useState } from "react"
import Script from "next/script"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, LockOpen, TrendingUp, ShieldCheck, Phone } from "lucide-react"
import { getTranslation } from "@/lib/translations"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"

export default function ThankYouClient() {
  const { locale } = useLocale()
  const t = getTranslation(locale)
  const [showContent, setShowContent] = useState(false)
  const [checkmarkScale, setCheckmarkScale] = useState(0)

  useEffect(() => {
    // Animate checkmark
    const scaleTimer = setTimeout(() => {
      setCheckmarkScale(1)
    }, 100)

    // Show content after checkmark animation
    const contentTimer = setTimeout(() => {
      setShowContent(true)
    }, 600)

    return () => {
      clearTimeout(scaleTimer)
      clearTimeout(contentTimer)
    }
  }, [])

  return (
    <>
      <Script id="google-ads-conversion" strategy="afterInteractive">
        {`
          gtag('event', 'conversion', {
              'send_to': 'AW-17876672727/zmjRCLCroOQbENfBocxC',
              'value': 1.0,
              'currency': 'CAD'
          });
        `}
      </Script>

      <div className="min-h-screen bg-slate-50 flex items-start justify-center px-3 py-4 sm:py-8">
        <div className="max-w-2xl w-full">
          {/* Confirmation Header */}
          <div className="text-center mb-4 sm:mb-6">
            <div 
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center mx-auto mb-3 shadow-xl transition-transform duration-500 ease-out"
              style={{ 
                transform: `scale(${checkmarkScale})`,
              }}
            >
              <CheckCircle2 className="w-10 h-10 sm:w-12 sm:h-12 text-white" strokeWidth={3} />
            </div>

            <h1 
              className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 leading-tight transition-opacity duration-500"
              style={{ opacity: showContent ? 1 : 0 }}
            >
              {locale === "fr" ? "Demande reçue avec succès !" : "Request received successfully!"}
            </h1>

            <p 
              className="text-sm sm:text-base text-slate-600 px-2 transition-opacity duration-500 delay-100"
              style={{ opacity: showContent ? 1 : 0 }}
            >
              {locale === "fr"
                ? "Vos coordonnées et les détails du projet ont été transmis à un installateur partenaire vérifié pour préparer une soumission. Cette demande ne confirme pas un rendez-vous et ne vous engage à rien."
                : "Your contact and project details were sent to a verified partner installer to prepare a quote. This request does not book an appointment or commit you to any work."}
            </p>
          </div>

          {/* Next steps & optional priority contact */}
          <div 
            className="bg-white rounded-xl shadow-2xl p-4 sm:p-6 border-4 border-amber-400 transition-opacity duration-500 delay-300"
            style={{ opacity: showContent ? 1 : 0 }}
          >
            {/* Key Selling Points */}
            <div className="space-y-3 mb-4 sm:mb-6">
              <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg border-2 border-emerald-200">
                <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0">
                  <LockOpen className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-0.5">
                    {locale === "fr" ? "Liberté Totale" : "Total Freedom"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-snug">
                    {locale === "fr" 
                      ? "En tant que propriétaire, vous allez pouvoir vous faire servir par n'importe quel plombier ou technicien disponible en cas d'urgence. Ne restez pas dans l'eau froide ou avec un dégât d'eau pendant que la compagnie locative est complète pour la semaine."
                      : "As an owner, you can be served by any plumber or technician available in an emergency. Don't stay in cold water or with water damage while the rental company is fully booked for the week."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-lg border-2 border-cyan-200">
                <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-0.5">
                    {locale === "fr" ? "Économies Garanties" : "Guaranteed Savings"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-snug">
                    {locale === "fr"
                      ? "Profitez de tarifs fixes sans aucune hausse mensuelle ou frais de location cachés au fil des ans."
                      : "Enjoy fixed rates with no monthly increases or hidden rental fees over the years."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg border-2 border-amber-200">
                <div className="w-8 h-8 rounded-full bg-amber-600 flex items-center justify-center flex-shrink-0">
                  <ShieldCheck className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm mb-0.5">
                    {locale === "fr" ? "Grade Professionnel" : "Professional Grade"}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-snug">
                    {locale === "fr"
                      ? "Accédez à des modèles de haute qualité, plus robustes et durables que les produits standards de grande surface."
                      : "Access high-quality models, more robust and durable than standard big-box products."}
                  </p>
                </div>
              </div>
            </div>

            {/* Exclusive Offer */}
            <div className="bg-gradient-to-r from-cyan-600 to-blue-700 rounded-lg p-4 text-white mb-3 sm:mb-4">
              <div className="text-center mb-3">
                <div className="inline-block bg-white text-cyan-600 px-3 py-1 rounded-full text-xs font-black mb-2">
                  {locale === "fr" ? "OFFRE EXCLUSIVE" : "EXCLUSIVE OFFER"}
                </div>
                <h3 className="text-xl sm:text-2xl font-black mb-1">
                  {locale === "fr" ? "Ligne Prioritaire" : "Priority Line"}
                </h3>
                <p className="text-cyan-100 text-xs sm:text-sm">
                  {locale === "fr"
                    ? "Réservé exclusivement aux demandes en ligne"
                    : "Reserved exclusively for online requests"}
                </p>
              </div>

              <div className="bg-white rounded-lg p-4 mb-3 border-2 border-cyan-200 shadow-lg">
                <p className="text-slate-800 font-bold text-sm sm:text-base text-center mb-3">
                  {locale === "fr"
                    ? "Mentionnez le code à l'agent pour débloquer votre Tarification Exclusive:"
                    : "Mention the code to the agent to unlock your Exclusive Pricing:"}
                </p>
                <div className="bg-slate-800 rounded-lg py-3 px-4 border-2 border-slate-700">
                  <p className="text-white text-center font-black text-xl sm:text-2xl tracking-wider">
                    SoumissionRC
                  </p>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="tel:+15143871434"
                className="block w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-white px-4 py-4 rounded-xl font-black text-base sm:text-lg transition-all shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center justify-center gap-2 animate-pulse"
              >
                <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                {locale === "fr" ? "APPELER LA LIGNE PRIORITAIRE" : "CALL PRIORITY LINE"}
              </a>
            </div>

            {/* Secondary Confirmation */}
            <div className="text-center">
              <p className="text-xs sm:text-sm text-slate-600">
                {locale === "fr"
                  ? "Votre guide gratuit 'Achat vs Location' a été envoyé à votre adresse courriel."
                  : "Your free 'Buy vs Rent' guide has been sent to your email address."}
              </p>
            </div>
          </div>

          {/* Back to Home Link */}
          <div className="text-center mt-4 sm:mt-6">
            <Link
              href={localizedPath("/", locale)}
              className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-semibold transition-colors text-sm"
            >
              {locale === "fr" ? "← Retour à l'accueil" : "← Back to home"}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
