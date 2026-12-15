import HomePage from "@/components/home-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/",
  "fr",
  "Remplacement de chauffe-eau | Soumissions dans le Grand Montréal",
  "Demandez une soumission gratuite pour remplacer votre chauffe-eau dans le Grand Montréal. Comparez les prix installés, les garanties et les délais.",
)

export default function Page() {
  return <HomePage locale="fr" />
}
