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