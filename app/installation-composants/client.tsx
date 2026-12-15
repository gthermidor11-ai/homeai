"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { localizedPath } from "@/lib/locale"
import { useLocale } from "@/lib/locale-context"
import { getTranslation } from "@/lib/translations"

const content = {
  fr: {
    backHome: "Retour à l'accueil",
    title: "Installation d’un chauffe-eau électrique : trois pièces à repérer",
    subtitle: "Vous faites remplacer votre réservoir? Voici comment parler du bac, du robinet et du tuyau d’évacuation avec l’installateur avant de vous engager.",
    diagramCaption: "Sélectionnez une fiche pour repérer la pièce sur le schéma.",
    alt: "Chauffe-eau avec bac en dessous, robinet sur l’arrivée d’eau froide et tuyau d’évacuation à gauche",
    located: "En surbrillance sur le schéma",
    ctaTitle: "Installation d’un chauffe-eau électrique?",
    ctaDesc: "Le service est gratuit et sans engagement. Le nombre de réponses dépend des disponibilités dans votre secteur du Grand Montréal.",
    ctaButton: "Comparer jusqu’à 3 soumissions gratuites",
    components: [
      {
        id: "retention",
        title: "Bac de rétention",
        description: "Le bac sous le réservoir recueille l’eau qui s’écoule. Un bac ne suffit pas à lui seul pour prévenir un dégât d’eau.",
        details: "« Le prix comprend-il le bac et son raccordement? Où l’eau s’écoulera-t-elle dans mon sous-sol? »",
      },
      {
        id: "valve",
        title: "Robinet d’arrêt",
        description: "Sur la conduite d’eau froide, ce robinet permet d’isoler le chauffe-eau pour les travaux.",
        details: "« Est-ce que le robinet actuel peut rester en place? Si vous devez le remplacer, est-ce compris dans le prix? »",
      },
      {
        id: "discharge",
        title: "Tuyau d’évacuation",
        description: "Ce tuyau, à l’extérieur du réservoir, dirige l’eau que peut laisser sortir la soupape de décharge. Cette eau peut être très chaude.",
        details: "« Où se termine le tuyau de la soupape? Est-ce que son remplacement est prévu si le nouveau réservoir est plus haut? »",
      },
    ],
    usefulLinks: "Liens Utiles",
    regions: "Régions Desservies",
    contact: "Contact",
    contactDesc: "Plateforme gratuite de comparaison de soumissions (chauffe-eau électrique, Grand Montréal)",
  },
  en: {
    backHome: "Back to home",
    title: "Electric water heater installation: three parts to recognize",
    subtitle: "Replacing a tank? Here’s what to ask the installer about the drain pan, shut-off valve and discharge pipe before agreeing to the work.",
    diagramCaption: "Select a card to highlight the part in the diagram.",
    alt: "Water heater with a pan underneath, a shut-off valve on the cold water line and a discharge pipe on the left",
    located: "Highlighted in the diagram",
    ctaTitle: "Electric water heater installation?",
    ctaDesc: "The service is free, with no obligation. The number of responses depends on installer availability in your area of Greater Montreal.",
    ctaButton: "Compare up to 3 free quotes",
    components: [
      {
        id: "retention",
        title: "Drain pan",
        description: "The pan under the tank catches water from leaks. A pan alone can’t prevent water damage.",
        details: "“Does the price include the pan and its drain connection? Where will the water go in my basement?”",
      },
      {
        id: "valve",
        title: "Shut-off valve",
        description: "This valve on the cold water line lets the installer isolate the tank while working on it.",
        details: "“Can the existing valve stay? If you need to replace it, is that included in the price?”",
      },
      {
        id: "discharge",
        title: "Discharge pipe",
        description: "This pipe runs down the outside of the tank and carries water away from the relief valve. The water can be very hot.",
        details: "“Where does the discharge pipe end? If the new tank is taller, does the price include replacing the pipe if needed?”",
      },
    ],
    usefulLinks: "Useful Links",
    regions: "Regions Served",
    contact: "Contact",
    contactDesc: "Free quote comparison platform (electric water heaters, Greater Montreal)",
  },
}

export default function InstallationComposantsClient() {
  const { locale } = useLocale()
  const t = getTranslation(locale)
  const c = content[locale]
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null)

  const componentPositions = [
    { id: "retention", color: "cyan", highlight: { top: "79%", left: "27%", width: "45%", height: "13%" } },
    { id: "valve", color: "slate", highlight: { top: "7%", left: "60%", width: "15%", height: "9%" } },
    { id: "discharge", color: "emerald", highlight: { top: "17%", left: "28%", width: "7%", height: "56%" } },
  ]

  const icons = {
    retention: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    valve: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    discharge: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  }

  const getBorderColor = (color: string, selected: boolean) => {
    if (!selected) return "border-transparent"
    switch (color) {
      case "cyan": return "border-cyan-500"
      case "slate": return "border-slate-500"
      case "emerald": return "border-emerald-500"
      default: return "border-cyan-500"
    }
  }

  const getBgColor = (color: string, selected: boolean) => {
    if (!selected) return "bg-transparent"
    switch (color) {
      case "cyan": return "bg-cyan-500/30"
      case "slate": return "bg-slate-500/30"
      case "emerald": return "bg-emerald-500/30"
      default: return "bg-cyan-500/30"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-cyan-50">
      <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200">
        <div className="container mx-auto px-4 py-3">
          <Link href={localizedPath("/", locale)} className="inline-flex items-center gap-2 text-slate-600 hover:text-cyan-600 transition-colors text-sm">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-medium">{c.backHome}</span>
          </Link>
        </div>
      </header>

      <section className="py-6 md:py-10 px-4">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-800 mb-2 leading-tight">{c.title}</h1>
          <p className="text-sm sm:text-base text-slate-600 font-medium max-w-2xl mx-auto">{c.subtitle}</p>
        </div>
      </section>

      <section className="py-4 md:py-6 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            <figure className="bg-white rounded-lg shadow-md p-4 w-full max-w-xs lg:w-1/4 mx-auto lg:mx-0 relative">
              <div className="relative w-full max-w-[250px] mx-auto">
                <img src={locale === "fr" ? "/images/image0.jpeg" : "/images/tank-parts-en.webp"} width={500} height={620} alt={c.alt} className="w-full h-auto" />
                {componentPositions.map((comp) => (
                  <div
                    key={comp.id}
                    style={{
                      position: "absolute",
                      top: comp.highlight.top,
                      left: comp.highlight.left,
                      width: comp.highlight.width,
                      height: comp.highlight.height,
                    }}
                    className={`transition-all duration-300 pointer-events-none rounded-full border-4 ${getBorderColor(comp.color, selectedComponent === comp.id)} ${getBgColor(comp.color, selectedComponent === comp.id)} ${selectedComponent === comp.id ? "shadow-lg" : "opacity-0"}`}
                  />
                ))}
              </div>
              <figcaption className="text-center text-xs text-slate-500 mt-2 italic">{c.diagramCaption}</figcaption>
            </figure>

            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {c.components.map((comp, index) => {
                const position = componentPositions[index]
                const color = position.color
                const bgClass = color === "cyan" ? "bg-cyan-100" : color === "slate" ? "bg-slate-100" : "bg-emerald-100"
                const textClass = color === "cyan" ? "text-cyan-600" : color === "slate" ? "text-slate-600" : "text-emerald-600"
                const borderClass = color === "cyan" ? "border-cyan-500" : color === "slate" ? "border-slate-500" : "border-emerald-500"
                const ringClass = color === "cyan" ? "ring-cyan-400" : color === "slate" ? "ring-slate-400" : "ring-emerald-400"

                return (
                  <article
                    key={comp.id}
                    onClick={() => setSelectedComponent(selectedComponent === comp.id ? null : comp.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSelectedComponent(selectedComponent === comp.id ? null : comp.id)
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={selectedComponent === comp.id}
                    className={`bg-white rounded-lg shadow-md p-5 border-t-4 ${borderClass} cursor-pointer transition-all duration-200 hover:shadow-xl hover:scale-[1.02] ${selectedComponent === comp.id ? `ring-4 ${ringClass} shadow-2xl scale-[1.02]` : ""}`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-full ${bgClass} flex items-center justify-center flex-shrink-0 ${textClass}`}>
                        {icons[comp.id as keyof typeof icons]}
                      </div>
                      <h2 className="text-base xl:text-lg font-bold text-slate-800 leading-tight">{comp.title}</h2>
                    </div>
                    <div className="text-slate-600 text-sm md:text-base leading-relaxed space-y-3">
                      <p>{comp.description}</p>
                      <p className="text-slate-500">{comp.details}</p>
                    </div>
                    {selectedComponent === comp.id && (
                      <div className="mt-3 pt-3 border-t border-slate-200">
                        <p className="text-xs text-cyan-600 font-semibold flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {c.located}
                        </p>
                      </div>
                    )}
                  </article>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <p className="mb-6 text-slate-700">
            {locale === "fr"
              ? "Ce schéma est un aide-mémoire. Seul un professionnel sur place peut évaluer votre installation. "
              : "This diagram is a reference. Have a professional assess your installation on site. "}
            <a className="text-cyan-800 underline underline-offset-4" href="https://www.cmmtq.org/bibliotheque?doc=184">
              {locale === "fr" ? "Fiche PL-22 de la CMMTQ sur le tuyau d’évacuation" : "CMMTQ guidance on discharge pipes (French)"}
            </a>
          </p>
          <div className="bg-gradient-to-r from-cyan-800 to-cyan-900 rounded-2xl p-6 md:p-8 text-white shadow-2xl">
            <h2 className="text-xl md:text-2xl font-bold mb-3">{c.ctaTitle}</h2>
            <p className="text-cyan-50 mb-4 text-base">{c.ctaDesc}</p>
            <Link href={localizedPath("/#soumission", locale)} className="inline-block bg-white text-cyan-600 px-6 py-3 rounded-lg font-bold text-base hover:bg-cyan-50 transition-all shadow-lg hover:scale-105">
              {c.ctaButton}
            </Link>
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
              <h3 className="font-bold mb-3 text-white">{c.usefulLinks}</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li><Link href={localizedPath("/", locale)} className="hover:text-cyan-400 transition-colors">{t.nav.home}</Link></li>
                <li><Link href={localizedPath("/faq", locale)} className="hover:text-cyan-400 transition-colors">{t.nav.faq}</Link></li>
                <li><Link href={localizedPath("/partenaires", locale)} className="hover:text-cyan-400 transition-colors">{t.footer.becomePartner}</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-white">{c.regions}</h3>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>{locale === "fr" ? "Montréal et Rive-Sud" : "Montreal and the South Shore"}</li>
                <li>{locale === "fr" ? "Laval et Rive-Nord" : "Laval and the North Shore"}</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-3 text-white">{c.contact}</h3>
              <p className="text-sm text-slate-300">{c.contactDesc}</p>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-6 text-center">
            <p className="text-sm text-slate-400">© 2025 RemplacementChauffeEau.ca - {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
