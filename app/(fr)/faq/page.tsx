import FAQClient from "@/app/faq/faq-client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/faq",
  "fr",
  "Chauffe-eau électrique | Questions fréquentes Grand Montréal",
  "Âge du réservoir, fuites, condo, assureur et jusqu’à 3 soumissions gratuites pour un chauffe-eau électrique dans le Grand Montréal.",
)

export default function Page() {
  return <FAQClient />
}
