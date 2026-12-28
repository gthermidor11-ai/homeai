import RepairReplacePage from "@/components/repair-replace-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "fr",
  "Réparer ou remplacer un chauffe-eau électrique | Grand Montréal",
  "Âge du réservoir, garantie de 6, 8 ou 10 ans, et type de panne : triez réparation ou remplacement, puis comparez jusqu’à 3 soumissions gratuites.",
)

export default function Page() {
  return <RepairReplacePage locale="fr" />
}