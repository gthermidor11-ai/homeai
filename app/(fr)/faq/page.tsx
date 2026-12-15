import FAQClient from "@/app/faq/faq-client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/faq",
  "fr",
  "Chauffe-eau : capacité, âge et dépannage | Questions fréquentes",
  "Comment choisir entre 40 et 60 gallons, vérifier l’âge du réservoir et reconnaître les signes qui justifient de consulter un plombier.",
)

export default function Page() {
  return <FAQClient />
}
