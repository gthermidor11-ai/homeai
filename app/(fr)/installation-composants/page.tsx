import InstallationComposantsClient from "@/app/installation-composants/client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/installation-composants",
  "fr",
  "Chauffe-eau électrique : bac, robinet et tuyau d’évacuation",
  "Repérez le bac de rétention, le robinet d’arrêt et le tuyau d’évacuation sur le schéma d’un chauffe-eau électrique résidentiel. Voyez quoi demander à l’installateur.",
)

export default function Page() {
  return <InstallationComposantsClient />
}
