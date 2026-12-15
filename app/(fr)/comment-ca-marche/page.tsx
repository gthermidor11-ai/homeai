import HowItWorks from "@/components/how-it-works"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/comment-ca-marche",
  "fr",
  "Comment ça marche | Chauffe-eau électrique Grand Montréal",
  "Formulaire, envoi aux installateurs de votre secteur, contact par téléphone ou courriel avec jusqu’à 3 soumissions gratuites selon les disponibilités.",
)

export default function Page() {
  return <HowItWorks locale="fr" />
}
