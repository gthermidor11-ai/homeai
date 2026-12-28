"use client"

import { useMemo, useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import PageTrail from "@/components/page-trail"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import {
  decideRepairReplace,
  formTravaux,
  type AgeAnswer,
  type HeatAnswer,
  type LeakAnswer,
} from "@/lib/repair-replace"
import { getTranslation, type Locale } from "@/lib/translations"

type Step = 1 | 2 | 3 | 4 | 5

const copy = {
  fr: {
    title: "Réparer ou remplacer le chauffe-eau?",
    lead: "Quatre questions pour trier la demande. Ce n’est pas un diagnostic : un plombier licencié confirme sur place. Ensuite, vous pouvez comparer jusqu’à 3 soumissions gratuites selon les disponibilités dans votre secteur.",
    disclaimer: "RemplacementChauffeEau.ca met en relation. Nous n’intervenons pas sur l’appareil et nous n’ouvrons pas de dossier d’urgence.",
    safety: "N’ouvrez pas le panneau électrique et ne démontez pas les éléments vous-même.",
    progress: "Question",
    of: "sur",
    back: "Retour",
    restart: "Recommencer",
    questions: [
      {
        title: "Le réservoir est-il déformé ou gonflé?",
        hint: "Un réservoir bombé est un signal d’arrêt, pas une réparation à tenter.",
        options: [
          { id: "yes", label: "Oui" },
          { id: "no", label: "Non" },
        ],
      },
      {
        title: "De l’eau sort-elle du réservoir?",
        hint: "De l’eau au sol ou dans le bac, venant du réservoir. N’approchez pas une soupape qui crache de l’eau très chaude.",
        options: [
          { id: "yes", label: "Oui, le réservoir fuit" },
          { id: "no", label: "Non, pas de fuite visible" },
          { id: "unsure", label: "Je ne suis pas sûr" },
        ],
      },
      {
        title: "Comment est l’eau chaude?",
        hint: "Notez si le problème touche tous les robinets.",
        options: [
          { id: "none", label: "Plus d’eau chaude" },
          { id: "lukewarm", label: "Tiède seulement" },
          { id: "ok", label: "Encore chaude" },
        ],
      },
      {
        title: "Quel âge a le réservoir, à peu près?",
        hint: "L’étiquette indique souvent la date de fabrication. Ce n’est pas une règle d’assureur.",
        options: [
          { id: "under10", label: "Moins d’environ 10 ans" },
          { id: "10plus", label: "Environ 10 ans ou plus" },
          { id: "unknown", label: "Je ne sais pas" },
        ],
      },
    ],
    results: {
      emergency: {
        title: "Arrêtez-vous : plomberie d’urgence",
        body: "Un réservoir déformé ou gonflé peut être dangereux. Cessez d’utiliser l’appareil, gardez vos distances et appelez sans délai un service de plomberie d’urgence. Le formulaire sert aux demandes planifiées, pas à un dépannage immédiat.",
        cta: "Voir comment fonctionne la plateforme",
      },
      replace: {
        title: "Planifiez plutôt un remplacement",
        body: "Une fuite du réservoir, ou un appareil d’environ 10 ans et plus qui ne chauffe plus bien, mène souvent à un remplacement. Un plombier confirme sur place. Dans le formulaire, l’option Installation / Remplacement sera déjà cochée.",
        cta: "Comparer jusqu’à 3 soumissions gratuites",
      },
      repair: {
        title: "Commencez par une demande de réparation",
        body: "Sans fuite du réservoir, une panne de chauffage ou un doute mérite d’abord une vérification. Vous n’avez pas besoin de nommer la pièce. L’option Réparation sera déjà cochée. Une réparation ne déclenche pas la soumission de remplacement envoyée plus tard par courriel.",
        cta: "Demander une réparation",
      },
    },
    formNote: "Premier contact garanti sous 24 h par téléphone ou courriel. Ce délai ne fixe pas la date des travaux.",
    faq: "Questions fréquentes",
    how: "Comment ça marche",
    notesTitle: "Ce qui compte vraiment avant de décider",
    notes: [
      {
        title: "L’année du réservoir",
        body: "L’âge pèse plus que le reste. Un chauffe-eau électrique à réservoir dure souvent entre 8 et 12 ans. À partir d’environ 8 ans, l’appareil entre dans une période où une panne coûte souvent plus cher à réparer qu’à remplacer. L’année à retenir est celle de la plaque signalétique, sur le côté du réservoir. L’année où vous avez emménagé ne dit rien.",
      },
      {
        title: "La garantie n’est pas de 10 ans pour tous",
        body: "La garantie indiquée en années porte surtout sur le réservoir : s’il fuit pendant cette période, le fabricant fournit en général un appareil de remplacement. Ce n’est pas 10 ans sur chaque modèle. Au Québec, un Giant Standard est souvent garanti 6 ans contre la fuite du réservoir et 1 an sur les pièces. Un Cascade est souvent à 8 ans pour le réservoir et 5 ans pour les pièces. Un Super Cascade est souvent à 10 ans et 5 ans. John Wood et Rheem vendent aussi des modèles résidentiels à 6 ans. La durée part en général de la date d’installation. Même quand le fabricant fournit le réservoir, le retrait, la pose et la reprise de l’ancien appareil restent souvent à part.",
      },
      {
        title: "La garantie de main-d’œuvre",
        body: "La main-d’œuvre du fabricant dure souvent un an seulement. Une garantie prolongée de main-d’œuvre, si elle a été achetée, peut couvrir le déplacement et la pose pendant quelques années de plus. Elle est distincte de la garantie du réservoir. Elle ne répare pas un réservoir qui fuit par la paroi. Si vous ne savez pas si vous en avez une, la facture d’installation le dit en général.",
      },
      {
        title: "Ce que fait l’eau chaude",
        body: "Deux plaintes se ressemblent et ne se traitent pas de la même façon. Si l’eau devient froide de plus en plus vite, ou reste tiède, une partie du réservoir ne chauffe souvent plus. Sur un chauffe-eau électrique, c’est souvent un élément ou un thermostat. Sur un appareil de moins d’environ 8 ans, sans fuite du réservoir, une réparation est le premier geste raisonnable. S’il n’y a plus d’eau chaude du tout, à tous les robinets, la cause peut être le courant, un disjoncteur, ou le circuit de chauffage. Si le disjoncteur déclenche et redéclenche, laissez-le ouvert. Dans les deux cas, n’ouvrez pas les panneaux et ne démontez pas les éléments. Un plombier ou un électricien licencié confirme sur place.",
      },
    ],
  },
  en: {
    title: "Repair or replace the water heater?",
    lead: "Four questions to sort the request. This is not a diagnosis: a licensed plumber confirms on site. Then you can compare up to 3 free quotes depending on availability in your area.",
    disclaimer: "RemplacementChauffeEau.ca is a matching platform. We do not work on the tank and we do not open emergency tickets.",
    safety: "Do not open the electrical cover or remove heating elements yourself.",
    progress: "Question",
    of: "of",
    back: "Back",
    restart: "Start over",
    questions: [
      {
        title: "Is the tank deformed or swollen?",
        hint: "A bulging tank is a stop signal, not a repair to try yourself.",
        options: [
          { id: "yes", label: "Yes" },
          { id: "no", label: "No" },
        ],
      },
      {
        title: "Is water coming from the tank?",
        hint: "Water on the floor or in the pan coming from the tank. Stay away from a valve spraying very hot water.",
        options: [
          { id: "yes", label: "Yes, the tank is leaking" },
          { id: "no", label: "No visible leak" },
          { id: "unsure", label: "I’m not sure" },
        ],
      },
      {
        title: "How is the hot water?",
        hint: "Note whether every tap is affected.",
        options: [
          { id: "none", label: "No hot water" },
          { id: "lukewarm", label: "Lukewarm only" },
          { id: "ok", label: "Still hot" },
        ],
      },
      {
        title: "About how old is the tank?",
        hint: "The label often shows the manufacture date. This is not an insurer rule.",
        options: [
          { id: "under10", label: "Under about 10 years" },
          { id: "10plus", label: "About 10 years or more" },
          { id: "unknown", label: "I don’t know" },
        ],
      },
    ],
    results: {
      emergency: {
        title: "Stop: call emergency plumbing",
        body: "A deformed or swollen tank can be dangerous. Stop using the unit, keep your distance and call emergency plumbing right away. The form is for planned requests, not immediate dispatch.",
        cta: "See how the platform works",
      },
      replace: {
        title: "Plan a replacement",
        body: "A leaking tank, or a unit about 10 years or older that no longer heats well, often leads to replacement. A plumber confirms on site. The Installation / Replacement option will already be selected on the form.",
        cta: "Compare up to 3 free quotes",
      },
      repair: {
        title: "Start with a repair request",
        body: "If the tank is not leaking, a heating fault or a doubt is worth a check first. You do not need to name the part. Repair will already be selected. A repair request does not trigger the later replacement quote email.",
        cta: "Request a repair",
      },
    },
    formNote: "First contact is guaranteed within 24 hours by phone or email. That delay does not set the work date.",
    faq: "FAQ",
    how: "How it works",
    notesTitle: "What actually matters before you decide",
    notes: [
      {
        title: "The year of the tank",
        body: "Age weighs more than the rest. A tank-style electric water heater often lasts 8 to 12 years. From about 8 years on, the unit is in the range where a fault often costs more to repair than the repair is worth. The year that counts is on the rating plate, on the side of the tank. The year you moved in does not tell you the age.",
      },
      {
        title: "The warranty is not 10 years on every heater",
        body: "The warranty stated in years is mainly about the tank: if it leaks during that period, the maker usually supplies a replacement heater. It is not 10 years on every model. In Quebec, a Giant Standard is often warranted for 6 years against a tank leak and 1 year on parts. A Cascade is often 8 years on the tank and 5 years on parts. A Super Cascade is often 10 years and 5 years. John Wood and Rheem also sell 6-year residential models. The term usually starts on the installation date. Even when the maker supplies the tank, removal, installation and haul-away are often separate.",
      },
      {
        title: "The labour warranty",
        body: "The manufacturer’s labour coverage often lasts only one year. An extended labour warranty, if one was bought, can cover the visit and the installation for a few more years. It is separate from the tank warranty. It does not repair a tank that leaks through the shell. If you do not know whether you have one, the installation invoice usually says so.",
      },
      {
        title: "What the hot water is doing",
        body: "Two complaints look alike and are not handled the same way. If the water turns cold faster than it used to, or stays lukewarm, part of the tank is often no longer heating. On an electric heater, that is often an element or a thermostat. On a unit under about 8 years, with no tank leak, a repair is the reasonable first step. If there is no hot water at all, at every tap, the cause can be the power supply, a breaker, or the heating circuit. If the breaker trips and trips again, leave it off. In both cases, do not open the covers or remove the elements. A licensed plumber or electrician confirms on site.",
      },
    ],
  },
} as const

export default function RepairReplacePage({ locale }: { locale: Locale }) {
  const t = getTranslation(locale)
  const text = copy[locale]
  const path = (url: string) => localizedPath(url, locale)
  const [step, setStep] = useState<Step>(1)
  const [deformed, setDeformed] = useState<boolean | null>(null)
  const [leak, setLeak] = useState<LeakAnswer | null>(null)
  const [heat, setHeat] = useState<HeatAnswer | null>(null)
  const [age, setAge] = useState<AgeAnswer | null>(null)

  const result = useMemo(() => {
    if (deformed === null || leak === null || heat === null || age === null) return null
    return decideRepairReplace({ deformed, leak, heat, age })
  }, [age, deformed, heat, leak])

  function reset() {
    setStep(1)
    setDeformed(null)
    setLeak(null)
    setHeat(null)
    setAge(null)
  }

  function choose(id: string) {
    if (step === 1) {
      const next = id === "yes"
      setDeformed(next)
      if (next) {
        setLeak("no")
        setHeat("ok")
        setAge("unknown")
        setStep(5)
        return
      }
      setStep(2)
      return
    }
    if (step === 2) {
      const next = id as LeakAnswer
      setLeak(next)
      if (next === "yes") {
        setHeat("ok")
        setAge("unknown")
        setStep(5)
        return
      }
      setStep(3)
      return
    }
    if (step === 3) {
      setHeat(id as HeatAnswer)
      setStep(4)
      return
    }
    setAge(id as AgeAnswer)
    setStep(5)
  }

  const question = step <= 4 ? text.questions[step - 1] : null
  const outcome = result ? text.results[result] : null
  const travaux = result ? formTravaux(result) : ""
  const formHref = travaux
    ? `${path("/")}?travaux=${travaux}#soumission`
    : path("/comment-ca-marche")

  return (
    <main className="bg-slate-50 text-slate-800">
      <article className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        <PageTrail locale={locale} current={{ path: "/reparer-ou-remplacer", name: t.nav.repairReplace }} />

        <h1 className="mt-6 text-balance text-3xl font-black tracking-tight sm:text-4xl">{text.title}</h1>
        <p className="mt-2 text-base text-slate-600 sm:text-lg">{text.lead}</p>
        <p className="mt-3 text-sm text-slate-600">{text.disclaimer}</p>
        <p className="mt-2 text-sm font-semibold text-slate-800">{text.safety}</p>

        <section className="mt-6 rounded-2xl border border-cyan-200 bg-white p-4 sm:p-6">
          {question ? (
            <>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {text.progress} {step} {text.of} 4
              </p>
              <h2 className="mt-2 text-xl font-bold text-slate-900">{question.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{question.hint}</p>
              <div className="mt-4 grid gap-2">
                {question.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => choose(option.id)}
                    className="min-h-12 rounded-xl border-2 border-slate-300 px-4 py-3 text-left text-sm font-bold text-slate-800 transition-colors hover:border-cyan-500 hover:bg-cyan-50"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep((step - 1) as Step)}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cyan-800 underline underline-offset-4"
                >
                  <ArrowLeft className="size-4" aria-hidden />
                  {text.back}
                </button>
              ) : null}
            </>
          ) : null}

          {outcome && result ? (
            <>
              <h2 className="text-xl font-bold text-slate-900">{outcome.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{outcome.body}</p>
              {result !== "emergency" ? <p className="mt-3 text-sm text-slate-600">{text.formNote}</p> : null}
              <Button asChild className="mt-4 h-auto w-full bg-cyan-800 py-3 text-base font-bold text-white hover:bg-cyan-900">
                <a href={formHref}>
                  {outcome.cta}
                  <ArrowRight aria-hidden className="ml-1 size-4" />
                </a>
              </Button>
              <button
                type="button"
                onClick={reset}
                className="mt-3 text-sm font-semibold text-cyan-800 underline underline-offset-4"
              >
                {text.restart}
              </button>
            </>
          ) : null}
        </section>

        <section className="mt-8">
          <h2 className="text-2xl font-black tracking-tight text-slate-900">{text.notesTitle}</h2>
          <div className="mt-4 grid gap-4">
            {text.notes.map((note) => (
              <article key={note.title} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
                <h3 className="text-lg font-bold text-slate-900">{note.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{note.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-8 border-t border-slate-200 py-5">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-cyan-800">
            <a className="underline underline-offset-4" href={path("/faq")}>{text.faq}</a>
            <a className="underline underline-offset-4" href={path("/comment-ca-marche")}>{text.how}</a>
            {result === "emergency" ? null : (
              <a className="underline underline-offset-4" href={path("/#soumission")}>{t.hero.subtitle}</a>
            )}
          </div>
        </section>
      </article>
    </main>
  )
}