import HomePage from "@/components/home-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/",
  "fr",
  "Chauffe-eau électrique Grand Montréal | Jusqu’à 3 soumissions",
  "Comparez jusqu’à 3 soumissions gratuites pour l’installation, le remplacement ou la réparation d’un chauffe-eau électrique dans le Grand Montréal, sans engagement.",
)

export default function Page() {
  return <HomePage locale="fr" />
}
