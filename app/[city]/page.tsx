import type { Metadata } from "next"
import { notFound } from "next/navigation"
import LeadForm from "@/components/lead-form"
import ProductInsights from "@/components/product-insights"
import { getCityData, getAllCitySlugs, cityList } from "@/lib/city-data"
import { getLocale } from "@/lib/locale"
import { getTranslation } from "@/lib/translations"
import Link from "next/link"

export async function generateStaticParams() {
  return getAllCitySlugs().map((slug) => ({
    city: slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params
  const cityData = getCityData(city)

  if (!cityData) {
    return {
      title: "City not found | Ville non trouvée",
    }
  }

  return {
    title: `${cityData.metaTitle} | Water Heater ${cityData.displayName}`,
    description: `${cityData.metaDescription} | Compare 3 free quotes for water heater installation in ${cityData.displayName}.`,
    alternates: {
      canonical: `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
      languages: {
        "fr-CA": `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
        "en-CA": `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
      },
    },
    openGraph: {
      title: cityData.metaTitle,
      description: cityData.metaDescription,
      url: `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
      type: "website",
      locale: "fr_CA",
      images: [
        {
          url: "/og-image.jpg",
          width: 1200,
          height: 630,
          alt: `Installation de chauffe-eau à ${cityData.displayName} - Comparez 3 soumissions gratuites`,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  const cityData = getCityData(city)
  const locale = await getLocale()
  const t = getTranslation(locale)

  if (!cityData) {
    notFound()
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: locale === "fr" ? "Installation et Remplacement de Chauffe-Eau" : "Water Heater Installation and Replacement",
    name: locale === "fr" ? `Remplacement Chauffe-Eau à ${cityData.displayName}` : `Water Heater Replacement in ${cityData.displayName}`,
    description: locale === "fr" 
      ? `Service de comparaison de 3 soumissions gratuites pour l'installation et le remplacement de chauffe-eau à ${cityData.displayName}, Québec. Plombiers certifiés RBQ.`
      : `Compare 3 free quotes for water heater installation and replacement in ${cityData.displayName}, Quebec. RBQ certified plumbers.`,
    url: `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
    provider: {
      "@type": "Organization",
      name: "RemplacementChauffeEau.ca",
      url: "https://www.remplacementchauffeeau.ca",
      logo: "https://www.remplacementchauffeeau.ca/logo.svg",
      description: locale === "fr" 
        ? "Service de soumissions gratuites pour installation de chauffe-eau au Québec"
        : "Free quote service for water heater installation in Quebec",
    },
    areaServed: {
      "@type": "City",
      name: cityData.name,
      addressRegion: "QC",
      addressCountry: "CA",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `https://www.remplacementchauffeeau.ca/${cityData.slug}`,
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CAD",
      description: locale === "fr" 
        ? "Service de comparaison gratuit - 3 soumissions sans engagement"
        : "Free comparison service - 3 quotes with no obligation",
    },
  }

  const otherCities = cityList.filter((c) => c.slug !== cityData.slug)

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50 relative">
        <div className="relative z-10 min-h-screen flex flex-col">
          <main className="flex-1 flex items-center py-4 sm:py-6 lg:py-8 px-4 sm:px-6">
            <div className="container mx-auto max-w-7xl">
              <div className="text-center mb-4 sm:mb-6 lg:mb-8">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-slate-800 mb-2 sm:mb-3 leading-tight px-2">
                  {t.hero.h1City} {cityData.displayName}
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-cyan-600 font-bold px-4">
                  {t.hero.subtitle}
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start lg:items-center max-w-6xl mx-auto">
                <div className="hidden lg:flex flex-col items-center justify-center">
                  <img
                    src="/images/hero-bg.jpg"
                    alt={locale === "fr" 
                      ? `Installation de chauffe-eau à ${cityData.name} - Giant Expert Plus, Bradford White et Rheem`
                      : `Water heater installation in ${cityData.name} - Giant Expert Plus, Bradford White and Rheem`}
                    className="w-full max-w-md h-auto drop-shadow-2xl rounded-lg"
                  />
                </div>

                <div className="w-full max-w-lg mx-auto lg:mx-0">
                  <LeadForm locale={locale} />
                </div>
              </div>

              <div className="mt-6 sm:mt-8 max-w-5xl mx-auto space-y-6">
                <div className="bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl shadow-xl p-6 sm:p-8">
                  <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="flex-shrink-0">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-4">
                        <svg
                          className="w-12 h-12 sm:w-16 sm:h-16"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex-1 text-center md:text-left">
                      <h2 className="text-2xl sm:text-3xl font-bold mb-2">{t.hero.compareTitle}</h2>
                      <p className="text-cyan-50 text-base sm:text-lg leading-relaxed">
                        {t.hero.compareDesc}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 border-2 border-slate-200">
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-4">
                    {t.hero.serviceTitle} {cityData.displayName}
                  </h2>
                  <div className="prose prose-slate max-w-none">
                    <p className="text-slate-700 leading-relaxed mb-4 text-base sm:text-lg">{cityData.localInfo}</p>
                    <p className="text-slate-600 leading-relaxed text-base">{cityData.localText}</p>
                  </div>

                  {cityData.additionalInfo && cityData.additionalInfo.length > 0 && (
                    <div className="mt-6 space-y-3">
                      {cityData.additionalInfo.map((info, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <svg
                            className="w-6 h-6 text-cyan-600 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <p className="text-slate-700 text-sm sm:text-base">{info}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>

        <ProductInsights locale={locale} />

        <section className="bg-slate-50 py-12 border-t-2 border-slate-200">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 text-center mb-8">
              {t.otherCities.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 max-w-6xl mx-auto">
              {otherCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/${city.slug}`}
                  className="bg-white hover:bg-cyan-50 border-2 border-slate-200 hover:border-cyan-400 rounded-lg p-4 text-center transition-all hover:shadow-lg group"
                >
                  <div className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-cyan-600">
                    {city.displayName}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{city.region}</div>
                </Link>
              ))}
            </div>
          </div>
        </section>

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
                  <li>Montréal {locale === "fr" ? "et" : "and"} Rive-Sud</li>
                  <li>Laval {locale === "fr" ? "et" : "and"} Rive-Nord</li>
                  <li>Longueuil {locale === "fr" ? "et" : "and"} Brossard</li>
                  <li>Terrebonne {locale === "fr" ? "et" : "and"} Repentigny</li>
                  <li>{locale === "fr" ? "Laurentides" : "Laurentians"}</li>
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
                <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors">
                  {t.nav.home}
                </Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
