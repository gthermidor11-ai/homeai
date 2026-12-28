export type LeakAnswer = "yes" | "no" | "unsure"
export type HeatAnswer = "none" | "lukewarm" | "ok"
export type AgeAnswer = "under10" | "10plus" | "unknown"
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
    answers.age === "10plus" &&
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