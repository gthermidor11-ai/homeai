import {
  ArrowRight,
  ClipboardList,
  MapPin,
  Send,
  PhoneCall,
  ChevronDown,
} from "lucide-react"
import PageTrail from "@/components/page-trail"
import ProcessCycle from "@/components/process-cycle"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import { getTranslation, type Locale } from "@/lib/translations"

const guide = {
  fr: {
    title: "Comment ça marche",
    lead: "RemplacementChauffeEau.ca met en relation les propriétaires du Grand Montréal avec des installateurs de chauffe-eau électriques vérifiés.",
    flowTitle: "Le cycle en 4 étapes",
    centerLabel: "Jusqu’à 3 soumissions",
    steps: [
      {
        icon: ClipboardList,
        short: "Formulaire",
        title: "Vous remplissez le formulaire",
        detail:
          "Vous indiquez vos besoins : installation, remplacement ou réparation, capacité, secteur et comment vous joindre.",
      },
      {
        icon: Send,
        short: "Envoi",
        title: "On transmet aux installateurs disponibles",
        detail:
          "Nous envoyons votre demande aux partenaires vérifiés (RBQ et CMMTQ) qui desservent votre secteur et peuvent répondre.",
      },
      {
        icon: PhoneCall,
        short: "Contact",
        title: "On vous contacte avec une soumission",
        detail:
          "Vous êtes joint par téléphone ou par courriel — jusqu’à 3 soumissions gratuites.",
      },
      {
        icon: MapPin,
        short: "Choix",
        title: "Vous choisissez — ou non",
        detail:
          "Vous discutez directement avec l’installateur. Aucun engagement : vous pouvez refuser toutes les offres.",
      },
    ],
    followUp: "Premier contact garanti sous 24 h par téléphone ou courriel. Ce délai ne fixe pas la date des travaux.",
    compareTitle: "Ensuite : comment comparer les offres",
    compareLead: "Quand vous avez une soumission, confirmez ces points par écrit.",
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
    safety: "Fuite active? Appelez un plombier d’urgence maintenant.",
    sources: "Liens utiles",
    verification: "Vérifier RBQ / CMMTQ",
    consumer: "Conseils OPC (plombier)",
    faq: "Âge du réservoir (FAQ)",
    areas: "Secteurs desservis",
  },
  en: {
    title: "How it works",
    lead: "RemplacementChauffeEau.ca connects Greater Montreal homeowners with verified electric water heater installers.",
    flowTitle: "The cycle in 4 steps",
    centerLabel: "Up to 3 quotes",
    steps: [
      {
        icon: ClipboardList,
        short: "Form",
        title: "You fill out the form",
        detail:
          "Tell us what you need: installation, replacement or repair, tank size, your area and how to reach you.",
      },
      {
        icon: Send,
        short: "Send",
        title: "We send it to available installers",
        detail:
          "We share your request with verified partners (RBQ and CMMTQ) who serve your area and can respond.",
      },
      {
        icon: PhoneCall,
        short: "Contact",
        title: "You get contacted with a quote",
        detail:
          "You’ll hear by phone or email — up to 3 free quotes.",
      },
      {
        icon: MapPin,
        short: "Choose",
        title: "You choose — or decline",
        detail:
          "You talk directly with the installer. No obligation: you can decline every offer.",
      },
    ],
    followUp: "First contact within 24 hours by phone or email is guaranteed. That doesn’t set a job date.",
    compareTitle: "Then: how to compare offers",
    compareLead: "When you have a quote, confirm these points in writing.",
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
    safety: "Active leak? Call emergency plumbing now.",
    sources: "Useful links",
    verification: "Check RBQ / CMMTQ",
    consumer: "OPC hiring advice (FR)",
    faq: "Tank age (FAQ)",
    areas: "Service areas",
  },
} as const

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

        <section className="mt-6 rounded-2xl border border-cyan-200 bg-white p-4 sm:p-6">
          <h2 className="text-center text-lg font-bold sm:text-xl">{copy.flowTitle}</h2>
          <div className="mt-4">
            <ProcessCycle
              centerLabel={copy.centerLabel}
              steps={[copy.steps[0], copy.steps[1], copy.steps[2], copy.steps[3]]}
            />
          </div>
          <p className="mt-5 rounded-xl bg-slate-50 px-3 py-2.5 text-sm text-slate-700">{copy.followUp}</p>
          <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-center text-xs font-medium text-amber-900 sm:text-sm">
            {copy.safety}
          </p>
          <Button asChild className="mt-4 h-auto w-full bg-cyan-800 py-3 text-base font-bold text-white hover:bg-cyan-900">
            <a href={path("/#soumission")}>
              {t.hero.subtitle}
              <ArrowRight aria-hidden className="ml-1 size-4" />
            </a>
          </Button>
        </section>

        <section className="mt-10">
          <h2 className="text-lg font-bold text-slate-900 sm:text-xl">{copy.compareTitle}</h2>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">{copy.compareLead}</p>
          <ul className="mt-4 space-y-2">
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
