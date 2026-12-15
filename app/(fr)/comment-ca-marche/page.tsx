import HowItWorks from "@/components/how-it-works"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/comment-ca-marche",
  "fr",
  "Chauffe-eau électrique : comparer jusqu’à 3 soumissions",
  "Dans le Grand Montréal, comparez jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique. Quoi vérifier sur le prix clé en main et le retrait du réservoir?",
)

export default function Page() {
  return <HowItWorks locale="fr" />
}
