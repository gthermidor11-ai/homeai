import { ClipboardList, PhoneCall, BadgeCheck, Scale, Truck, ShieldCheck } from "lucide-react"
import { localizedPath } from "@/lib/locale"
import type { Locale } from "@/lib/translations"

export default function HomeHighlights({ locale }: { locale: Locale }) {
  const fr = locale === "fr"

  const steps = [
    {
      icon: ClipboardList,
      title: fr ? "1. Formulaire" : "1. Form",
      line: fr ? "2 minutes" : "2 minutes",
    },
    {
      icon: PhoneCall,
      title: fr ? "2. Contact" : "2. Contact",
      line: fr ? "Sous 24 h" : "Within 24 h",
    },
    {
      icon: BadgeCheck,
      title: fr ? "3. Soumissions" : "3. Quotes",
      line: fr ? "Jusqu’à 3" : "Up to 3",
    },
  ]

  const checks = [
    {
      icon: Scale,
      title: fr ? "Prix fixe" : "Fixed price",
      detail: fr
        ? "Le total couvre-t-il les travaux convenus même s’ils prennent plus de temps? Demandez-le par écrit."
        : "Does the total cover the agreed work even if it takes longer? Get that in writing.",
    },
    {
      icon: Truck,
      title: fr ? "Ancien réservoir" : "Old tank",
      detail: fr
        ? "Qui débranche, descend et repart avec l’ancien appareil? Si loué, confirmez le retour."
        : "Who disconnects, carries and hauls away the old unit? If rented, confirm the return.",
    },
    {
      icon: ShieldCheck,
      title: fr ? "Licence" : "Licence",
      detail: fr
        ? "Demandez le nom légal et le numéro de licence, puis vérifiez RBQ et CMMTQ."
        : "Ask for the legal name and licence number, then check RBQ and CMMTQ.",
    },
  ]

  return (
    <section id="verification" className="scroll-mt-20 border-y border-slate-200 bg-white px-4 py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <ol className="grid grid-cols-3 gap-2 sm:gap-4">
          {steps.map(({ icon: Icon, title, line }) => (
            <li key={title} className="flex flex-col items-center text-center">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 sm:size-14">
                <Icon className="size-6 sm:size-7" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-2 text-xs font-bold text-slate-800 sm:text-sm">{title}</span>
              <span className="text-[11px] text-slate-500 sm:text-xs">{line}</span>
            </li>
          ))}
        </ol>

        <h2 className="mt-8 text-center text-lg font-bold text-slate-800 sm:text-xl">
          {fr ? "Avant d’accepter une offre" : "Before you accept an offer"}
        </h2>

        <ul className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
          {checks.map(({ icon: Icon, title, detail }) => (
            <li
              key={title}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-white px-1.5 py-3 text-center sm:px-4 sm:py-5"
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-600 via-cyan-500 to-teal-400"
                aria-hidden
              />
              <span className="mx-auto flex size-9 items-center justify-center rounded-full bg-cyan-50 text-cyan-700 sm:size-12">
                <Icon className="size-4 sm:size-6" strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-2 text-[11px] font-bold leading-tight text-slate-800 sm:text-base">{title}</h3>
              <p className="mt-1 text-[10px] leading-snug text-slate-600 sm:mt-1.5 sm:text-xs">{detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-cyan-800">
          <a href={localizedPath("/comment-ca-marche", locale)} className="underline underline-offset-4">
            {fr ? "Questions à poser" : "Questions to ask"}
          </a>
          <a
            href="https://www.rbq.gouv.qc.ca/vous-etes/citoyen/verifier-la-licence-dun-entrepreneur/"
            className="underline underline-offset-4"
          >
            RBQ
          </a>
          <a href="https://www.cmmtq.org/boutique/repertoire_membres_cmmtq.php" className="underline underline-offset-4">
            CMMTQ
          </a>
        </div>
      </div>
    </section>
  )
}
