import FAQClient from "@/app/faq/faq-client"
import { faqPageSchema } from "@/lib/faq-schema"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/faq",
  "en",
  "Electric Water Heater FAQ | Greater Montreal Quotes",
  "Tank age, leaks, condo access, insurance notices and up to 3 free quotes for electric water heaters in Greater Montreal.",
)

export default function Page() {
  const schema = faqPageSchema("en")
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <FAQClient />
    </>
  )
}
