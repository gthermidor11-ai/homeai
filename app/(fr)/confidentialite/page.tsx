import PrivacyPage from "@/components/privacy-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/confidentialite",
  "fr",
  "Confidentialité | RemplacementChauffeEau.ca",
  "Loi 25 : comment RemplacementChauffeEau.ca recueille et partage vos coordonnées pour jusqu’à 3 soumissions de chauffe-eau électrique dans le Grand Montréal.",
)

export default function Page() {
  return <PrivacyPage locale="fr" />
}
