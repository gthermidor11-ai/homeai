"use client"

import Link from "next/link"
import { useEffect, useMemo, useRef, useState } from "react"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Droplets,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Thermometer,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { localizedPath } from "@/lib/locale"
import {
  decideRepairReplace,
  formTravaux,
  type AgeAnswer,
  type HeatAnswer,
  type LeakAnswer,
  type RepairReplaceResult,
} from "@/lib/repair-replace"
import type { Locale } from "@/lib/translations"

type Step = 1 | 2 | 3 | 4 | 5

const questionIcons: LucideIcon[] = [AlertTriangle, Droplets, Thermometer, CalendarClock]

const resultIcons: Record<RepairReplaceResult, LucideIcon> = {
  emergency: ShieldAlert,
  replace: RefreshCw,
  repair: Wrench,
}

const resultStyles: Record<RepairReplaceResult, { panel: string; tile: string; badge: string }> = {
  emergency: { panel: "border-red-200 bg-red-50", tile: "bg-red-100 text-red-700", badge: "text-red-800" },
  replace: { panel: "border-amber-200 bg-amber-50", tile: "bg-amber-100 text-amber-800", badge: "text-amber-800" },
  repair: { panel: "border-cyan-200 bg-cyan-50", tile: "bg-cyan-100 text-cyan-800", badge: "text-cyan-800" },
}

const copy = {
  fr: {
    progress: "Question",
    of: "sur",
    progressLabel: "Progression du test",
    resultBadge: "Résultat",
    back: "Retour",
    restart: "Recommencer",
    formNote: "Premier contact garanti sous 24 h par téléphone ou courriel. Ce délai ne fixe pas la date des travaux.",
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
          { id: "under6", label: "Moins de 6 ans" },
          { id: "6to8", label: "Entre 6 et 8 ans" },
          { id: "over8", label: "Plus de 8 ans" },
          { id: "unknown", label: "Je ne sais pas" },
        ],
      },
    ],
    results: {
      emergency: {
        label: "Urgence",
        title: "Arrêtez-vous : plomberie d’urgence",
        body: "Un réservoir déformé ou gonflé peut être dangereux. Cessez d’utiliser l’appareil, gardez vos distances et appelez sans délai un service de plomberie d’urgence. Le formulaire sert aux demandes planifiées, pas à un dépannage immédiat.",
        cta: "Voir comment fonctionne la plateforme",
      },
      replace: {
        label: "Remplacement",
        title: "Planifiez plutôt un remplacement",
        body: "Une fuite du réservoir, un doute sur une fuite, ou un appareil de plus de 8 ans qui ne chauffe plus bien mène souvent à un remplacement. Entre 6 et 8 ans, cela dépend de l’état du réservoir et de la panne : un plombier confirme sur place. Dans le formulaire, l’option Installation / Remplacement sera déjà cochée.",
        cta: "Préparer une demande de remplacement",
      },
      repair: {
        label: "Réparation",
        title: "Commencez par une demande de réparation",
        body: "Sans fuite du réservoir, une panne de chauffage ou un doute mérite d’abord une vérification. Vous n’avez pas besoin de nommer la pièce. Entre 6 et 8 ans, la décision dépend de l’état du réservoir et du type de panne : le plombier confirme sur place. L’option Réparation sera déjà cochée. Une réparation ne déclenche pas la soumission de remplacement envoyée plus tard par courriel.",
        cta: "Demander une réparation",
      },
    },
  },
  en: {
    progress: "Question",
    of: "of",
    progressLabel: "Quiz progress",
    resultBadge: "Result",
    back: "Back",
    restart: "Start over",
    formNote: "First contact is guaranteed within 24 hours by phone or email. That delay does not set the work date.",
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
          { id: "under6", label: "Under 6 years" },
          { id: "6to8", label: "Between 6 and 8 years" },
          { id: "over8", label: "Over 8 years" },
          { id: "unknown", label: "I don’t know" },
        ],
      },
    ],
    results: {
      emergency: {
        label: "Emergency",
        title: "Stop: call emergency plumbing",
        body: "A deformed or swollen tank can be dangerous. Stop using the unit, keep your distance and call emergency plumbing right away. The form is for planned requests, not immediate dispatch.",
        cta: "See how the platform works",
      },
      replace: {
        label: "Replacement",
        title: "Plan a replacement",
        body: "A leaking tank, a doubt about a leak, or a unit over 8 years old that no longer heats well often leads to replacement. Between 6 and 8 years, it depends on the tank’s condition and the fault: a plumber confirms on site. The Installation / Replacement option will already be selected on the form.",
        cta: "Prepare a replacement request",
      },
      repair: {
        label: "Repair",
        title: "Start with a repair request",
        body: "If the tank is not leaking, a heating fault or a doubt is worth a check first. You do not need to name the part. Between 6 and 8 years, the decision depends on the tank’s condition and the type of fault: the plumber confirms on site. Repair will already be selected. A repair request does not trigger the later replacement quote email.",
        cta: "Request a repair",
      },
    },
  },
} as const

export default function RepairReplaceQuiz({ locale }: { locale: Locale }) {
  const text = copy[locale]
  const path = (url: string) => localizedPath(url, locale)
  const [step, setStep] = useState<Step>(1)
  const [deformed, setDeformed] = useState<boolean | null>(null)
  const [leak, setLeak] = useState<LeakAnswer | null>(null)
  const [heat, setHeat] = useState<HeatAnswer | null>(null)
  const [age, setAge] = useState<AgeAnswer | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const hasMounted = useRef(false)

  const result = useMemo(() => {
    if (deformed === null || leak === null || heat === null || age === null) return null
    return decideRepairReplace({ deformed, leak, heat, age })
  }, [age, deformed, heat, leak])

  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true
      return
    }
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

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
  const formHref = travaux ? `${path("/")}?travaux=${travaux}#soumission` : path("/comment-ca-marche")
  const QuestionIcon = step <= 4 ? questionIcons[step - 1] : null
  const ResultIcon = result ? resultIcons[result] : null
  const tone = result ? resultStyles[result] : null

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-6">
      {question ? (
        <>
          <div className="flex items-center gap-3">
            <span className="shrink-0 rounded-full bg-cyan-50 px-3 py-1 text-xs font-bold text-cyan-900">
              {text.progress} {step} {text.of} 4
            </span>
            <div
              role="progressbar"
              aria-label={text.progressLabel}
              aria-valuemin={1}
              aria-valuemax={4}
              aria-valuenow={step}
              className="flex flex-1 gap-1.5"
            >
              {[1, 2, 3, 4].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${n <= step ? "bg-cyan-600" : "bg-slate-200"}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 flex items-start gap-4">
            {QuestionIcon ? (
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-800">
                <QuestionIcon className="size-6" aria-hidden />
              </span>
            ) : null}
            <div className="min-w-0">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="text-balance text-xl font-bold text-slate-900 outline-none sm:text-2xl"
              >
                {question.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">{question.hint}</p>
            </div>
          </div>

          <div className="mt-5 grid gap-2">
            {question.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => choose(option.id)}
                className="group flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border-2 border-slate-200 bg-white px-4 py-3 text-left text-sm font-bold text-slate-800 transition-colors hover:border-cyan-500 hover:bg-cyan-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 sm:text-base"
              >
                {option.label}
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-cyan-700"
                />
              </button>
            ))}
          </div>

          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((step - 1) as Step)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
            >
              <ArrowLeft className="size-4" aria-hidden />
              {text.back}
            </button>
          ) : null}
        </>
      ) : null}

      {outcome && result && ResultIcon && tone ? (
        <>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
            <CheckCircle2 className="size-3.5" aria-hidden />
            {text.resultBadge}
          </span>
          <div className={`mt-4 rounded-2xl border p-4 sm:p-5 ${tone.panel}`}>
            <span className={`flex size-12 items-center justify-center rounded-2xl ${tone.tile}`}>
              <ResultIcon className="size-6" aria-hidden />
            </span>
            <p className={`mt-3 text-xs font-bold uppercase tracking-wide ${tone.badge}`}>{outcome.label}</p>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="mt-1 text-balance text-xl font-bold text-slate-900 outline-none sm:text-2xl"
            >
              {outcome.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">{outcome.body}</p>
            {result !== "emergency" ? <p className="mt-3 text-sm text-slate-600">{text.formNote}</p> : null}
            <Button
              asChild
              className={`mt-4 h-auto w-full whitespace-normal px-4 py-3 text-center text-base font-bold leading-snug ${
                result === "emergency"
                  ? "bg-slate-900 text-white hover:bg-slate-800"
                  : "bg-cyan-800 text-white hover:bg-cyan-900"
              }`}
            >
              <Link href={formHref}>
                {outcome.cta}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </Button>
            <button
              type="button"
              onClick={reset}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-800 underline underline-offset-4 hover:text-cyan-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700"
            >
              <RotateCcw className="size-4" aria-hidden />
              {text.restart}
            </button>
          </div>
        </>
      ) : null}
    </div>
  )
}
