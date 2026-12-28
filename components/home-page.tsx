import { serviceAreas } from "@/lib/service-areas"
import ServiceAreaDirectory from "@/components/service-area-directory"
import LeadForm from "@/components/lead-form"
import QuoteHeading from "@/components/quote-heading"
import QuotePhoto from "@/components/quote-photo"
import HomeHighlights from "@/components/home-highlights"
import ProductInsights from "@/components/product-insights"
import { quoteService } from "@/lib/seo"
import { localizedPath } from "@/lib/locale"
import { getTranslation, type Locale } from "@/lib/translations"

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getTranslation(locale)
  const regions = serviceAreas(locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(quoteService(locale === "fr" ? "Grand Montréal" : "Greater Montreal", "/", locale)),
        }}
      />
      <div className="bg-slate-50 relative">
        <div className="relative z-10 flex flex-col">
          <main className="flex items-start pt-1 pb-2 sm:py-6 lg:py-8 px-4 sm:px-6">
            <div className="container mx-auto max-w-7xl w-full">
              <QuoteHeading locale={locale} />

              <div className="grid items-start gap-5 md:grid-cols-2 md:items-center md:gap-8 max-w-6xl mx-auto">
                <QuotePhoto locale={locale} />

                <div id="soumission" className="scroll-mt-24 w-full max-w-lg mx-auto md:mx-0">
                  <LeadForm regions={regions} />
                </div>
              </div>
            </div>
          </main>
        </div>

        <HomeHighlights locale={locale} />
        <ProductInsights locale={locale} />
        <ServiceAreaDirectory regions={regions} locale={locale} />

        <footer className="bg-gradient-to-b from-slate-800 to-slate-900 text-white py-8 border-t-4 border-cyan-500">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mb-6">
              <div>
                <h3 className="font-bold text-lg mb-2 text-cyan-400">{t.footer.siteName}</h3>
                <p className="text-sm text-slate-300">
                  {locale === "fr"
                    ? "Jusqu’à 3 soumissions · chauffe-eau électriques · Grand Montréal"
                    : "Up to 3 quotes · electric water heaters · Greater Montreal"}
                </p>
              </div>
              <div>
                <h3 className="font-bold mb-2 text-white">{locale === "fr" ? "Liens" : "Links"}</h3>
                <ul className="text-sm text-slate-300 space-y-2">
                  <li><a href="#soumission" className="underline underline-offset-4">{t.hero.subtitle}</a></li>
                  <li><a href="#secteurs" className="underline underline-offset-4">{t.footer.regions}</a></li>
                  <li><a href={localizedPath("/faq", locale)} className="underline underline-offset-4">{t.nav.faq}</a></li>
                  <li><a href={localizedPath("/comment-ca-marche", locale)} className="underline underline-offset-4">{t.nav.how}</a></li>
                  <li><a href={localizedPath("/reparer-ou-remplacer", locale)} className="underline underline-offset-4">{t.nav.repairReplace}</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-2 text-white">{t.footer.partnersTitle}</h3>
                <a
                  href={localizedPath("/partenaires", locale)}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2.5 rounded-lg font-bold text-sm transition-colors"
                >
                  {t.footer.becomePartner}
                </a>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-5 text-center sm:text-left">
              <p className="text-sm text-slate-400">© 2025 RemplacementChauffeEau.ca · {t.footer.rights}</p>
              <p className="text-xs text-slate-500 mt-1">
                <a href={localizedPath("/confidentialite", locale)} className="text-cyan-400 hover:text-cyan-300">
                  {t.footer.privacy}
                </a>
                {" · "}
                {t.footer.disclaimer}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
