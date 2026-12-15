import PrivacyPage from "@/components/privacy-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/confidentialite",
  "en",
  "Privacy | Electric Water Heater Quotes Greater Montreal",
  "Quebec Law 25: how RemplacementChauffeEau.ca collects and shares your details for up to 3 electric water heater quotes in Greater Montreal.",
)

export default function Page() {
  return <PrivacyPage locale="en" />
}
