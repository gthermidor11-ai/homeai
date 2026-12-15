import LeadForm from "@/components/lead-form"
import ProductInsights from "@/components/product-insights"
import type { Metadata } from "next"
import { getLocale } from "@/lib/locale"
import { getTranslation } from "@/lib/translations"

export const metadata: Metadata = {
  title: "Remplacement Chauffe-Eau Grand Montréal | 3 Soumissions Gratuites | Water Heater Montreal",
  description:
    "Comparez 3 soumissions gratuites de plombiers certifiés RBQ pour le remplacement ou l'installation de votre chauffe-eau dans le Grand Montréal. Compare 3 free quotes from certified plumbers for water heater replacement in Greater Montreal.",
  alternates: {
    canonical: "https://www.remplacementchauffeeau.ca",
    languages: {
      "fr-CA": "https://www.remplacementchauffeeau.ca",
      "en-CA": "https://www.remplacementchauffeeau.ca",
    },
  },
  openGraph: {
    title: "Remplacement Chauffe-Eau Grand Montréal | 3 Soumissions Gratuites",
    description:
      "Comparez 3 soumissions gratuites de plombiers certifiés pour votre chauffe-eau. Service rapide dans tout le Grand Montréal.",
    url: "https://www.remplacementchauffeeau.ca",
    type: "website",
  },
}

export default async function HomePage() {
  const locale = await getLocale()
  const t = getTranslation(locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Remplacement Chauffe-Eau Grand Montréal",
            url: "https://www.remplacementchauffeeau.ca",
            description:
              "Service de comparaison de soumissions gratuites pour le remplacement et l'installation de chauffe-eau dans le Grand Montréal",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://www.remplacementchauffeeau.ca/{search_term_string}",
              "query-input": "required name=search_term_string",
            },
          }),
        }}
      />
      <div className="bg-slate-50 relative">
        <div className="relative z-10 flex flex-col">
          <main className="flex items-start pt-1 pb-2 sm:py-6 lg:py-8 px-4 sm:px-6">
            <div className="container mx-auto max-w-7xl w-full">
              <div className="text-center mb-2 sm:mb-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-800 mb-1 leading-tight px-2">
                  {t.hero.h1Generic}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-cyan-600 font-bold px-4 mb-2">
                  {t.hero.subtitle}
                </p>
                
                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-2 px-2">
                  <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-full border-2 border-cyan-200 shadow-sm">
                    <svg className="w-3.5 h-3.5 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-xs font-bold text-slate-700">Certifié RBQ</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-white px-2.5 py-1.5 rounded-full border-2 border-cyan-200 shadow-sm">
                    <svg className="w-3.5 h-3.5 text-cyan-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                    </svg>
                    <span className="text-xs font-bold text-slate-700">Membre CMMTQ</span>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start lg:items-center max-w-6xl mx-auto">
                <div className="hidden lg:flex flex-col items-center justify-center">
                  <img
                    src="/images/hero-bg.jpg"
                    alt="Chauffe-eau résidentiels Giant Expert Plus, Bradford White et Rheem disponibles pour installation et remplacement dans le Grand Montréal"
                    className="w-full max-w-md h-auto drop-shadow-2xl rounded-lg"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>

                <div className="w-full max-w-lg mx-auto lg:mx-0">
                  <LeadForm />
                </div>
              </div>
            </div>
          </main>
        </div>

        <ProductInsights locale={locale} />

        <footer className="bg-gradient-to-b from-slate-800 to-slate-900 text-white py-10 border-t-4 border-cyan-500">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-3 text-cyan-400">{t.footer.siteName}</h3>
                <p className="text-sm text-slate-300">{t.footer.description}</p>
              </div>
              <div>
                <h3 className="font-bold mb-3 text-white">{t.footer.regions}</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>
                    <a href="/laval" className="hover:text-cyan-400 transition-colors underline">
                      Laval
                    </a>
                  </li>
                  <li>
                    <a href="/montreal" className="hover:text-cyan-400 transition-colors underline">
                      Montréal
                    </a>
                  </li>
                  <li>
                    <a href="/rivesud" className="hover:text-cyan-400 transition-colors underline">
                      Rive-Sud
                    </a>
                  </li>
                  <li>
                    <a href="/rivenord" className="hover:text-cyan-400 transition-colors underline">
                      Rive-Nord
                    </a>
                  </li>
                  <li>
                    <a href="/longueuil" className="hover:text-cyan-400 transition-colors underline">
                      Longueuil
                    </a>
                  </li>
                  <li>
                    <a href="/brossard" className="hover:text-cyan-400 transition-colors underline">
                      Brossard
                    </a>
                  </li>
                  <li>
                    <a href="/terrebonne" className="hover:text-cyan-400 transition-colors underline">
                      Terrebonne
                    </a>
                  </li>
                  <li>
                    <a href="/blainville" className="hover:text-cyan-400 transition-colors underline">
                      Blainville
                    </a>
                  </li>
                  <li>
                    <a href="/mirabel" className="hover:text-cyan-400 transition-colors underline">
                      Mirabel
                    </a>
                  </li>
                  <li>
                    <a href="/steustache" className="hover:text-cyan-400 transition-colors underline">
                      St-Eustache
                    </a>
                  </li>
                  <li>
                    <a href="/stjerome" className="hover:text-cyan-400 transition-colors underline">
                      St-Jérôme
                    </a>
                  </li>
                  <li>
                    <a href="/stsauveur" className="hover:text-cyan-400 transition-colors underline">
                      St-Sauveur
                    </a>
                  </li>
                  <li>
                    <a href="/chateauguay" className="hover:text-cyan-400 transition-colors underline">
                      Châteauguay
                    </a>
                  </li>
                  <li>
                    <a href="/stjean" className="hover:text-cyan-400 transition-colors underline">
                      St-Jean-sur-Richelieu
                    </a>
                  </li>
                  <li>
                    <a href="/repentigny" className="hover:text-cyan-400 transition-colors underline">
                      Repentigny
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-3 text-white">{t.footer.brands}</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  <li>Giant Expert Plus</li>
                  <li>Bradford White</li>
                  <li>John Wood</li>
                  <li>Rheem</li>
                  <li>GSW</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold mb-3 text-white">{t.footer.partnersTitle}</h3>
                <p className="text-sm text-slate-300 mb-4">{t.footer.partnersDesc}</p>
                <a
                  href="/partenaires"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg hover:shadow-emerald-500/25 hover:scale-105"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {t.footer.becomePartner}
                </a>
              </div>
            </div>
            <div className="border-t border-slate-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left">
                <p className="text-sm text-slate-400">© 2025 RemplacementChauffeEau.ca - {t.footer.rights}</p>
                <p className="text-xs text-slate-500 mt-1">{t.footer.disclaimer}</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <a href="/partenaires" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {t.footer.partnerSpace}
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
