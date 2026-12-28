export type LeakAnswer = "yes" | "no" | "unsure"
export type HeatAnswer = "none" | "lukewarm" | "ok"
export type AgeAnswer = "under6" | "6to8" | "over8" | "unknown"
export type RepairReplaceResult = "emergency" | "replace" | "repair"

export interface RepairReplaceAnswers {
  deformed: boolean
  leak: LeakAnswer
  heat: HeatAnswer
  age: AgeAnswer
}

export function decideRepairReplace(answers: RepairReplaceAnswers): RepairReplaceResult {
  if (answers.deformed) return "emergency"
  if (answers.leak === "yes") return "replace"
  if (
    answers.age === "over8" &&
    (answers.heat === "none" || answers.heat === "lukewarm" || answers.leak === "unsure")
  ) {
    return "replace"
  }
  return "repair"
}

export function formTravaux(result: RepairReplaceResult) {
  if (result === "replace") return "remplacement"
  if (result === "repair") return "reparation"
  return ""
}

export type RepairReplaceLocale = "fr" | "en"

export interface RepairReplaceFaqEntry {
  question: string
  answer: string
}

// Shared by the visible FAQ and the FAQPage JSON-LD so both always match.
const faq: Record<RepairReplaceLocale, RepairReplaceFaqEntry[]> = {
  fr: [
    {
      question: "Combien d’années dure un chauffe-eau électrique à réservoir?",
      answer:
        "Souvent entre 8 et 12 ans. L’âge se lit sur la plaque signalétique, sur le côté du réservoir : c’est cette année qui compte, pas l’année où vous avez emménagé. En pratique, on répare surtout un appareil de moins de 6 ans. Entre 6 et 8 ans, cela dépend de la situation : l’état du réservoir, le type de panne et le coût de la réparation. Au-delà d’environ 8 ans, un remplacement est souvent à prévoir.",
    },
    {
      question: "Quand faut-il remplacer le chauffe-eau plutôt que le réparer?",
      answer:
        "Quand le réservoir fuit, quand il est déformé ou gonflé, ou quand un appareil de plus de 8 ans ne chauffe plus bien. Entre 6 et 8 ans, la décision dépend de la situation et un plombier confirme sur place. Un réservoir déformé ou gonflé demande un service de plomberie d’urgence : cessez d’utiliser l’appareil et gardez vos distances.",
    },
    {
      question: "La garantie du chauffe-eau couvre-t-elle la main-d’œuvre?",
      answer:
        "Pas toujours. La garantie du fabricant porte surtout sur le réservoir — souvent 6 ans sur un Giant Standard, 8 ans sur un Cascade et 10 ans sur un Super Cascade — et la main-d’œuvre dure souvent un an seulement. Une garantie prolongée de main-d’œuvre, si elle a été achetée, peut couvrir le déplacement et la pose pendant quelques années de plus.",
    },
    {
      question: "Pourquoi l’eau chaude est-elle tiède ou complètement absente?",
      answer:
        "Si l’eau devient froide de plus en plus vite ou reste tiède, une partie du réservoir ne chauffe souvent plus : c’est souvent un élément ou un thermostat. S’il n’y a plus d’eau chaude du tout, à tous les robinets, la cause peut être le courant, un disjoncteur ou le circuit de chauffage. Si le disjoncteur déclenche et redéclenche, laissez-le ouvert et n’ouvrez pas les panneaux : un plombier ou un électricien licencié confirme sur place.",
    },
    {
      question: "Puis-je réparer mon chauffe-eau moi-même?",
      answer:
        "N’ouvrez pas le panneau électrique et ne démontez pas les éléments vous-même. Le diagnostic et la réparation demandent un plombier ou un électricien licencié.",
    },
  ],
  en: [
    {
      question: "How long does a tank-style electric water heater last?",
      answer:
        "Usually 8 to 12 years. The age is on the rating plate on the side of the tank: that is the year that counts, not the year you moved in. In practice, repair is mainly worth it on a unit under 6 years. Between 6 and 8 years, it depends on the situation: the condition of the tank, the type of fault and the cost of the repair. Past about 8 years, a replacement is often due.",
    },
    {
      question: "When should the water heater be replaced instead of repaired?",
      answer:
        "When the tank leaks, when it is deformed or swollen, or when a unit over 8 years old no longer heats well. Between 6 and 8 years, the decision depends on the situation and a plumber confirms on site. A deformed or swollen tank needs emergency plumbing: stop using the unit and keep your distance.",
    },
    {
      question: "Does the water heater warranty cover labour?",
      answer:
        "Not always. The manufacturer’s warranty is mainly about the tank — often 6 years on a Giant Standard, 8 years on a Cascade and 10 years on a Super Cascade — and labour often lasts only one year. An extended labour warranty, if one was bought, can cover the visit and installation for a few more years.",
    },
    {
      question: "Why is the hot water lukewarm or completely gone?",
      answer:
        "If the water turns cold faster than it used to or stays lukewarm, part of the tank is often no longer heating: that is often an element or a thermostat. If there is no hot water at all, at every tap, the cause can be the power supply, a breaker or the heating circuit. If the breaker trips and trips again, leave it off and do not open the covers: a licensed plumber or electrician confirms on site.",
    },
    {
      question: "Can I repair the water heater myself?",
      answer:
        "Do not open the electrical cover or remove the heating elements yourself. Diagnosis and repair require a licensed plumber or electrician.",
    },
  ],
}

export function repairReplaceFaq(locale: RepairReplaceLocale): RepairReplaceFaqEntry[] {
  return faq[locale]
}
