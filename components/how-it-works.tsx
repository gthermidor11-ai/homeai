import { ArrowRight, ClipboardList, PhoneCall, BadgeCheck, ChevronDown } from "lucide-react"
import PageTrail from "@/components/page-trail"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import { getTranslation, type Locale } from "@/lib/translations"

const guide = {
  fr: {
    title: "Comparer jusqu’à 3 soumissions",
    lead: "Trois points à confirmer par écrit avant d’accepter.",
    questions: [
      [
        "Prix clé en main : est-il fixe?",
        "Le total couvre-t-il taxes et main-d’œuvre pour les travaux convenus, même s’ils durent plus longtemps? Tout imprévu doit être expliqué et approuvé avant.",
      ],
      [
        "Vous repartez avec mon ancien chauffe-eau?",
        "Vérifiez débranchement, descente et prise en charge du vieux réservoir. S’il est loué, confirmez le retour avec le fournisseur.",
      ],
      [
        "Quel modèle et quels raccordements?",
        "Notez le numéro de modèle et la capacité. Qui fait la plomberie et l’électrique? Qu’est-ce qui reste à votre charge?",
      ],
      [
        "Et si une réparation suffit?",
        "Âge du réservoir + fuite ou non. Que couvre le diagnostic? Que payez-vous si vous n’allez pas de l’avant?",
      ],
      [
        "Si le problème revient, qui appeler?",
        "Garantie fabricant (cuve/pièces) vs garantie installateur (main-d’œuvre/déplacements).",
      ],
    ],
    process: "Après votre demande",
    steps: [
      { title: "Formulaire", line: "Travaux, capacité, secteur, contact" },
      { title: "Vérification", line: "Partenaires RBQ + CMMTQ" },
      { title: "Contact 24 h", line: "Jusqu’à 3 soumissions, sans engagement" },
    ],
    safety: "Fuite active? Appelez un plombier d’urgence maintenant.",
    sources: "Liens utiles",
    verification: "Vérifier RBQ / CMMTQ",
    consumer: "Conseils OPC (plombier)",
    faq: "Âge du réservoir (FAQ)",
    areas: "Secteurs desservis",
  },
  en: {
    title: "Compare up to 3 quotes",
    lead: "Three things to confirm in writing before you accept.",
    questions: [
      [
        "All-in price: is it fixed?",
        "Does the total include taxes and labour for the agreed work, even if it takes longer? Extra work should be explained and approved first.",
      ],
      [
        "Will you take my old tank away?",
        "Check disconnect, carrying downstairs and haul-away. If rented, confirm return terms with the supplier.",
      ],
      [
        "Which model and who connects it?",
        "Write down model number and capacity. Who handles plumbing and electrical? What’s on you?",
      ],
      [
        "What if a repair is enough?",
        "Tank age + leak or not. What does the diagnostic cover? What do you owe if you stop there?",
      ],
      [
        "Who do I call if it comes back?",
        "Manufacturer warranty (tank/parts) vs installer warranty (labour/return visits).",
      ],
    ],
    process: "After you submit",
    steps: [
      { title: "Form", line: "Work, capacity, area, contact" },
      { title: "Checks", line: "RBQ + CMMTQ partners" },
      { title: "Contact 24 h", line: "Up to 3 quotes, no obligation" },
    ],
    safety: "Active leak? Call emergency plumbing now.",
    sources: "Useful links",
    verification: "Check RBQ / CMMTQ",
    consumer: "OPC hiring advice (FR)",
    faq: "Tank age (FAQ)",
    areas: "Service areas",
  },
}

const stepIcons = [ClipboardList, PhoneCall, BadgeCheck]

export default function HowItWorks({ locale }: { locale: Locale }) {
  const copy = guide[locale]
  const t = getTranslation(locale)
  const path = (url: string) => localizedPath(url, locale)

  return (
    <main className="bg-slate-50 text-slate-800">
      <article className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        <PageTrail locale={locale} current={{ path: "/comment-ca-marche", name: t.nav.how }} />

        <h1 className="mt-6 text-balance text-3xl font-black tracking-tight sm:text-4xl">{copy.title}</h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">{copy.lead}</p>

        <section className="mt-6">
          <ul className="space-y-2">
            {copy.questions.map(([question, detail]) => (
              <li key={question}>
                <details className="group rounded-2xl border border-slate-200 bg-white open:border-cyan-600">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5">
                    <span className="min-w-0 flex-1 text-left text-sm font-bold text-slate-800 sm:text-base">
                      {question}
                    </span>
                    <ChevronDown className="size-4 shrink-0 text-slate-400 group-open:rotate-180" aria-hidden />
                  </summary>
                  <p className="border-t border-slate-100 px-4 pb-3.5 pt-2 text-sm leading-snug text-slate-600">
                    {detail}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 rounded-2xl border border-cyan-200 bg-white p-5">
          <h2 className="text-center text-lg font-bold sm:text-xl">{copy.process}</h2>
          <ol className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {copy.steps.map(({ title, line }, i) => {
              const Icon = stepIcons[i]
              return (
                <li key={title} className="flex flex-col items-center text-center">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700 sm:size-12">
                    <Icon className="size-5 sm:size-6" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="mt-2 text-xs font-bold text-slate-800 sm:text-sm">{title}</span>
                  <span className="mt-0.5 text-[11px] leading-snug text-slate-500 sm:text-xs">{line}</span>
                </li>
              )
            })}
          </ol>
          <p className="mt-5 rounded-xl bg-amber-50 px-3 py-2 text-center text-xs font-medium text-amber-900 sm:text-sm">
            {copy.safety}
          </p>
          <Button asChild className="mt-4 h-auto w-full bg-cyan-800 py-3 text-base font-bold text-white hover:bg-cyan-900">
            <a href={path("/#soumission")}>
              {t.hero.subtitle}
              <ArrowRight aria-hidden className="ml-1 size-4" />
            </a>
          </Button>
        </section>

        <section className="mt-8 border-t border-slate-200 py-5">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide text-slate-500">{copy.sources}</h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-cyan-800">
            <a className="underline underline-offset-4" href={path("/#verification")}>{copy.verification}</a>
            <a className="underline underline-offset-4" href="https://www.opc.gouv.qc.ca/consommateur/bien-service/habitation-renovation/renovation/conseils/electricien-plombier">{copy.consumer}</a>
            <a className="underline underline-offset-4" href={path("/faq")}>{copy.faq}</a>
            <a className="underline underline-offset-4" href={path("/#secteurs")}>{copy.areas}</a>
          </div>
        </section>
      </article>
    </main>
  )
}
