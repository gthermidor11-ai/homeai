import { ChevronDown, Shield, Wrench, Maximize2 } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import type { Locale } from "@/lib/translations"

const examples = [
  {
    name: "Giant Expert Plus",
    image: "/images/giant.webp",
    height: 224,
    Icon: Shield,
    fr: {
      label: "Meilleure garantie",
      badge: "Choix du consommateur québécois",
      bullets: [
        "Fabriqué à Montréal — choix du consommateur québécois.",
        "Souvent la meilleure garantie sur le marché local.",
        "Éléments chauffants de meilleure qualité — moins de bris courants.",
        "Pièces et service bien implantés ici : plus simple en réparation.",
      ],
      source: "Fiche Giant (PDF)",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
    en: {
      label: "Best warranty",
      badge: "Quebec consumers’ choice",
      bullets: [
        "Made in Montreal — Quebec consumers’ choice.",
        "Often the strongest local warranty.",
        "Better heating elements — fewer common failures.",
        "Parts and service are well established here, so repairs are easier.",
      ],
      source: "Giant PDF",
      url: "https://giantinc.com/wp-content/uploads/docs/GI-FT-152STE-E8-En.pdf",
    },
  },
  {
    name: "Rheem",
    image: "/images/rheem.webp",
    height: 296,
    Icon: Wrench,
    fr: {
      label: "Bon appareil, pièces plus lentes",
      bullets: [
        "Bon chauffe-eau qui peut durer longtemps.",
        "Moins courant au Québec : pièces et garantie peuvent prendre plus de temps.",
        "Correct si le prix et le modèle vous conviennent — planifiez les délais de réparation.",
      ],
      source: "Rheem Canada",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
    en: {
      label: "Solid tank, slower parts",
      bullets: [
        "A good water heater that can last a long time.",
        "Less common in Quebec — parts and warranty work can take longer.",
        "Fine if the price and model fit — just plan for possible repair delays.",
      ],
      source: "Rheem Canada",
      url: "https://www.rheem.ca/products/residential/water-heating/tank/",
    },
  },
  {
    name: "Bradford White",
    image: "/images/bradford-white.webp",
    height: 224,
    Icon: Maximize2,
    fr: {
      label: "Plus mince, garantie moindre",
      bullets: [
        "Profil plus mince : utile quand l’espace est serré (placard, coin étroit).",
        "Garantie souvent moins généreuse que Giant Expert Plus.",
        "Demandez le diamètre et la hauteur exacts avant de comparer.",
      ],
      source: "Fiche Bradford White",
      url: "https://docs.bradfordwhite.com/Spec_Sheets/FC1201_Current.pdf",
    },
    en: {
      label: "Slimmer, shorter warranty",
      bullets: [
        "Slimmer profile — helpful in tight closets or narrow corners.",
        "Warranty is often less generous than Giant Expert Plus.",
        "Ask for exact diameter and height before you compare.",
      ],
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
            ? "Touchez une marque pour voir ce qui change vraiment : garantie, pièces et espace."
            : "Tap a brand to see what really differs: warranty, parts and space."}
        </p>

        <div className="my-5 grid gap-3 sm:grid-cols-3 sm:gap-4">
          {examples.map(({ name, image, height, Icon, ...copy }) => {
            const { label, bullets, source, url, badge } = copy[locale] as {
              label: string
              bullets: string[]
              source: string
              url: string
              badge?: string
            }
            return (
              <details key={name} className="group rounded-2xl border border-slate-200 bg-white open:border-cyan-600 open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center gap-3 p-3 focus-visible:outline-cyan-700 sm:flex-col sm:p-4">
                  <img src={image} alt="" width={224} height={height} loading="lazy" className="size-14 object-contain sm:size-28" />
                  <span className="min-w-0 flex-1 sm:text-center">
                    <strong className="block text-base text-slate-800">{name}</strong>
                    <span className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-cyan-800">
                      <Icon className="size-3.5 shrink-0" aria-hidden />
                      {label}
                      <ChevronDown aria-hidden className="size-4 shrink-0 group-open:rotate-180" />
                    </span>
                    {badge ? (
                      <span className="mt-1.5 inline-block rounded-md bg-cyan-50 px-2 py-0.5 text-[11px] font-semibold text-cyan-900 sm:text-xs">
                        {badge}
                      </span>
                    ) : null}
                  </span>
                </summary>
                <div className="border-t border-slate-100 px-4 py-3 text-sm leading-snug text-slate-700">
                  <ul className="list-disc space-y-1.5 pl-4">
                    {bullets.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <a className="mt-3 inline-block font-semibold text-cyan-800 underline underline-offset-4" href={url}>
                    {source}
                  </a>
                </div>
              </details>
            )
          })}
        </div>

        <div className="mx-auto max-w-xl rounded-2xl border border-cyan-200 bg-cyan-50/80 px-4 py-4 text-center">
          <p className="text-sm font-semibold text-slate-800">
            {fr ? "À quoi ressemble une bonne installation?" : "What does a solid install look like?"}
          </p>
          <a
            className="mt-2 inline-flex items-center justify-center gap-1 text-sm font-bold text-cyan-800 underline underline-offset-4"
            href={localizedPath("/installation-composants", locale)}
          >
            {fr
              ? "Cliquez ici pour visualiser une installation type (bac, robinet, tuyau)"
              : "Click here to see a typical install (pan, valve, discharge pipe)"}
          </a>
        </div>
      </div>
    </section>
  )
}
