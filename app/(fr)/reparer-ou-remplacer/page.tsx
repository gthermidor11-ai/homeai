import RepairReplacePage from "@/components/repair-replace-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "fr",
  "Réparer ou remplacer un chauffe-eau électrique | Grand Montréal",
  "Fuite, plus d’eau chaude ou réservoir âgé : triez réparation ou remplacement, puis comparez jusqu’à 3 soumissions gratuites dans le Grand Montréal.",
)

export default function Page() {
  return <RepairReplacePage locale="fr" />
}