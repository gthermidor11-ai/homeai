import RepairReplacePage from "@/components/repair-replace-page"
import { localizedPath } from "@/lib/locale"
import { repairReplaceFaq } from "@/lib/repair-replace"
import { pageMetadata, siteUrl } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "fr",
  "Réparer ou remplacer son chauffe-eau électrique | Grand Montréal",
  "Fuite, réservoir bombé, eau tiède, âge de l’appareil : 4 questions pour choisir entre réparer ou remplacer votre chauffe-eau électrique. Jusqu’à 3 soumissions gratuites.",
)

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: repairReplaceFaq("fr").map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
    url: siteUrl + localizedPath("/reparer-ou-remplacer", "fr"),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <RepairReplacePage locale="fr" />
    </>
  )
}
