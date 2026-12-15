import FAQClient from "@/app/faq/faq-client"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/faq",
  "en",
  "Water Heater FAQ | Tank Size, Quotes and Troubleshooting",
  "Choosing between 40 and 60 gallons? Learn how to check tank age, compare installation quotes and warranties, and choose a plumber in Quebec.",
)

export default function Page() {
  return <FAQClient />
}
