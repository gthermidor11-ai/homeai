import { ChevronDown } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import type { Locale } from "@/lib/translations"

const examples = [
  {
    name: "Giant Expert Plus",
    image: "/images/giant.webp",
    height: 224,
    fr: {
      label: "Comparer les capacités",
      detail: "La fiche du 152STE‑E8 indique 184 litres, soit 41 gallons impériaux. Si vous cherchez un « 40 gallons », comparez les litres sur les deux fiches. Les gallons américains et impériaux n’ont pas le même volume.",
      source: "Fiche Giant (PDF en anglais)",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
    en: {
      label: "Compare tank capacities",
      detail: "Giant lists the 152STE‑E8 at 184 litres, or 41 imperial gallons. Shopping for a “40-gallon” tank? Compare the litres on both spec sheets. US and imperial gallons are different sizes.",
      source: "Giant specifications (PDF)",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
  },
  {
    name: "Rheem",
    image: "/images/rheem.webp",
    height: 296,
    fr: {
      label: "Vérifier les dimensions",
      detail: "Votre chauffe-eau est dans un placard? Demandez la hauteur et le diamètre du modèle électrique proposé. Faites confirmer que l’installateur aura accès aux pièces pour un éventuel entretien, même une fois les portes remises.",
      source: "Réservoirs Rheem Canada (en anglais)",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
    en: {
      label: "Check the fit",
      detail: "Is your water heater in a closet? Ask for the height and diameter of the proposed electric model. Check that the installer will have enough space to service it once the doors are back on.",
      source: "Rheem Canada tank range",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
  },
  {
    name: "Bradford White",
    image: "/images/bradford-white.webp",
    height: 224,
    fr: {
      label: "Lire la garantie",
      detail: "La fiche canadienne présente plusieurs durées de garantie. Faites inscrire le numéro de modèle complet et demandez ce qui est couvert pour la cuve et les pièces. Qui paie la main-d’œuvre si une pièce doit être changée?",
      source: "Fiche canadienne Bradford White (PDF)",
      url: "https://docs.bradfordwhite.com/Spec_Sheets/FC1201_Current.pdf",
    },
    en: {
      label: "Read the warranty",
      detail: "The Canadian spec sheet lists more than one warranty term. Get the full model number in writing and check coverage for the tank and parts. Who pays for labour if a part needs replacing?",
      source: "Bradford White Canada specifications (PDF)",
      url: "https://docs.bradfordwhite.com/Spec_Sheets/C1201_Current.pdf",
    },
  },
]

export default function ProductInsights({ locale }: { locale: Locale }) {
  const fr = locale === "fr"
  return (
    <section id="modeles" className="scroll-mt-16 bg-gradient-to-b from-slate-50 to-white px-5 py-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-2xl font-bold text-slate-800">
          {fr ? "Comment comparer les modèles de chauffe-eau électriques?" : "How do I compare electric water heater models?"}
        </h2>
        <p className="mt-3 leading-relaxed text-slate-700">
          {fr
            ? "Demandez le numéro de modèle exact. Même à capacité égale, deux réservoirs peuvent avoir des dimensions et des garanties différentes. Voici trois exemples à vérifier, quelle que soit la marque proposée."
            : "Ask for the exact model number. Two tanks that hold the same amount of water can differ in size and warranty coverage. Here are three checks you can use with any brand."}
        </p>
        <div className="my-6 grid items-start gap-5 md:grid-cols-3">
          {examples.map(({ name, image, height, ...copy }) => {
            const { label, detail, source, url } = copy[locale]
            return (
              <details key={name} className="group rounded-xl border border-slate-200 bg-white shadow-sm open:border-cyan-600">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl p-4 focus-visible:outline-cyan-700 md:flex-col md:p-5">
                  <img src={image} alt="" width={224} height={height} loading="lazy" className="size-20 object-contain md:size-32" />
                  <span className="flex-1 md:text-center">
                    <strong className="block text-lg text-slate-800">{name}</strong>
                    <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-cyan-800">
                      {label}<ChevronDown aria-hidden className="size-4 shrink-0 group-open:rotate-180" />
                    </span>
                  </span>
                </summary>
                <div className="border-t border-slate-100 p-5 text-sm leading-relaxed text-slate-700">
                  <p>{detail}</p>
                  <a className="mt-3 inline-block font-semibold text-cyan-800 underline underline-offset-4" href={url}>{source}</a>
                </div>
              </details>
            )
          })}
        </div>
        <a className="font-semibold text-cyan-800 underline underline-offset-4" href={localizedPath("/installation-composants", locale)}>
          {fr ? "Repérer le bac, le robinet et le tuyau d’évacuation sur le schéma" : "Find the pan, valve and discharge pipe in the diagram"}
        </a>
      </div>
    </section>
  )
}
