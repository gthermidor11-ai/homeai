import RepairReplacePage from "@/components/repair-replace-page"
import { localizedPath } from "@/lib/locale"
import { repairReplaceFaq } from "@/lib/repair-replace"
import { pageMetadata, siteUrl } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "en",
  "Repair or replace your electric water heater | Greater Montreal",
  "Leak, bulging tank, lukewarm water, tank age: 4 questions to decide whether to repair or replace your electric water heater. Up to 3 free quotes.",
)

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: repairReplaceFaq("en").map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
    url: siteUrl + localizedPath("/reparer-ou-remplacer", "en"),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <RepairReplacePage locale="en" />
    </>
  )
}
