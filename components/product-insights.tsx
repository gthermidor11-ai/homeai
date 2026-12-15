import { ChevronDown, Ruler, Shield, ArrowLeftRight } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import type { Locale } from "@/lib/translations"

const examples = [
  {
    name: "Giant Expert Plus",
    image: "/images/giant.webp",
    height: 224,
    Icon: ArrowLeftRight,
    fr: {
      label: "Capacité",
      detail: "La fiche du 152STE‑E8 indique 184 litres, soit 41 gallons impériaux. Si vous cherchez un « 40 gallons », comparez les litres sur les deux fiches.",
      source: "Fiche Giant (PDF)",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
    en: {
      label: "Capacity",
      detail: "Giant lists the 152STE‑E8 at 184 litres, or 41 imperial gallons. Compare litres on both sheets — US and imperial gallons differ.",
      source: "Giant PDF",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
  },
  {
    name: "Rheem",
    image: "/images/rheem.webp",
    height: 296,
    Icon: Ruler,
    fr: {
      label: "Dimensions",
      detail: "Dans un placard? Demandez hauteur et diamètre du modèle électrique, et l’espace pour l’entretien une fois les portes remises.",
      source: "Rheem Canada",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
    en: {
      label: "Fit",
      detail: "Closet install? Ask for height and diameter of the electric model, and service clearance with the doors back on.",
      source: "Rheem Canada",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
  },
  {
    name: "Bradford White",
    image: "/images/bradford-white.webp",
    height: 224,
    Icon: Shield,
    fr: {
      label: "Garantie",
      detail: "Faites inscrire le numéro de modèle complet. Qui paie la main-d’œuvre si une pièce doit être changée?",
      source: "Fiche Bradford White",
      url: "https://docs.bradfordwhite.com/Spec_Sheets/FC1201_Current.pdf",
    },
    en: {
      label: "Warranty",
      detail: "Get the full model number in writing. Who pays labour if a part needs replacing?",
      source: "Bradford White PDF",
      url: "https://docs.bradfordwhite.com/Spec_Sheets/FC1201_Current.pdf",
    },
  },
]

export default function ProductInsights({ locale }: { locale: Locale }) {
  const fr = locale === "fr"
  return (
    <section id="modeles" className="scroll-mt-16 bg-gradient-to-b from-slate-50 to-white px-4 py-8 sm:px-5 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-xl font-bold text-slate-800 sm:text-2xl">
          {fr ? "Comparer les modèles" : "Compare models"}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-center text-sm text-slate-600">
          {fr
            ? "Demandez le numéro de modèle exact. Touchez une marque pour l’essentiel."
            : "Ask for the exact model number. Tap a brand for the essentials."}
        </p>

        <div className="my-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {examples.map(({ name, image, height, Icon, ...copy }) => {
            const { label, detail, source, url } = copy[locale]
            return (
              <details key={name} className="group rounded-2xl border border-slate-200 bg-white open:border-cyan-600 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-3 focus-visible:outline-cyan-700 sm:flex-col sm:p-4">
                  <img src={image} alt="" width={224} height={height} loading="lazy" className="size-14 object-contain sm:size-28" />
                  <span className="min-w-0 flex-1 sm:text-center">
                    <strong className="block truncate text-base text-slate-800">{name}</strong>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-cyan-800">
                      <Icon className="size-3.5 shrink-0" aria-hidden />
                      {label}
                      <ChevronDown aria-hidden className="size-4 shrink-0 group-open:rotate-180" />
                    </span>
                  </span>
                </summary>
                <div className="border-t border-slate-100 px-4 py-3 text-sm leading-snug text-slate-700">
                  <p>{detail}</p>
                  <a className="mt-2 inline-block font-semibold text-cyan-800 underline underline-offset-4" href={url}>
                    {source}
                  </a>
                </div>
              </details>
            )
          })}
        </div>

        <p className="text-center">
          <a className="text-sm font-semibold text-cyan-800 underline underline-offset-4" href={localizedPath("/installation-composants", locale)}>
            {fr ? "Schéma : bac, robinet, tuyau" : "Diagram: pan, valve, pipe"}
          </a>
        </p>
      </div>
    </section>
  )
}
