import FAQClient from "@/app/faq/faq-client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/faq",
  "en",
  "Electric Water Heater FAQ | Greater Montreal Quotes",
  "Tank age, leaks, condo access, insurance notices and up to 3 free quotes for electric water heaters in Greater Montreal.",
)

export default function Page() {
  return <FAQClient />
}
