import LeadForm from "@/components/lead-form"
import ProductInsights from "@/components/product-insights"
import { pageMetadata, quoteService } from "@/lib/seo"
import { getLocale } from "@/lib/locale"
import { getTranslation } from "@/lib/translations"

export const metadata = pageMetadata(
  "/",
  "Remplacement de chauffe-eau | Soumissions dans le Grand Montréal",
  "Demandez une soumission gratuite pour remplacer votre chauffe-eau dans le Grand Montréal. Comparez les prix installés, les garanties et les délais.",
)

export default async function HomePage() {
  const locale = await getLocale()
  const t = getTranslation(locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(quoteService(locale === "fr" ? "Grand Montréal" : "Greater Montreal", "/", locale === "en")),
        }}
      />
      <div className="bg-slate-50 relative">
        <div className="relative z-10 flex flex-col">
          <main className="flex items-start pt-1 pb-2 sm:py-6 lg:py-8 px-4 sm:px-6">
            <div className="container mx-auto max-w-7xl w-full">
              <div className="text-center mb-7 sm:mb-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-slate-800 mb-1 leading-tight px-2">
                  {t.hero.h1Generic}
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-cyan-600 font-bold px-4 mb-2">
                  {t.hero.subtitle}
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start lg:items-center max-w-6xl mx-auto">
                <div className="hidden lg:flex flex-col items-center justify-center">
                  <img
                    src="/images/hero-bg.jpg"
                    alt={locale === "fr" ? "Modèles de chauffe-eau résidentiels" : "Residential water heater models"}
                    className="w-full max-w-md h-auto drop-shadow-2xl rounded-lg"
                    width={1024}
                    height={885}
                    loading="lazy"
                    fetchPriority="high"
                  />
                </div>

                <div id="soumission" className="scroll-mt-24 w-full max-w-lg mx-auto lg:mx-0">
                  <LeadForm />
                </div>
              </div>
            </div>
          </main>
        </div>

        <section id="verification" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-8 sm:py-12">
          <h2 className="text-2xl font-bold text-slate-800">{t.hero.compareTitle}</h2>
          <p className="mt-3 leading-relaxed text-slate-700">{t.hero.compareDesc}</p>
          <h3 className="mt-6 text-lg font-bold text-slate-800">
            {locale === "fr" ? "Comment vérifier un installateur au Québec?" : "How do I check an installer in Quebec?"}
          </h3>
          <p className="mt-2 leading-relaxed text-slate-700">
            {locale === "fr"
              ? "Demandez le nom légal de l’entreprise et son numéro de licence. Vérifiez que la licence est valide pour les travaux proposés et que le nom sur le contrat correspond à celui du registre."
              : "Ask for the company’s legal name and licence number. Check that the licence covers the proposed work and that the name on the contract matches the registry."}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-cyan-800 underline underline-offset-4">
            <a href="https://www.rbq.gouv.qc.ca/vous-etes/citoyen/verifier-la-licence-dun-entrepreneur/">
              {locale === "fr" ? "Vérifier la licence RBQ" : "Check the RBQ licence"}
            </a>
            <a href="https://www.cmmtq.org/boutique/repertoire_membres_cmmtq.php">
              {locale === "fr" ? "Consulter le répertoire de la CMMTQ" : "Search the CMMTQ directory"}
            </a>
          </div>
        </section>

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
