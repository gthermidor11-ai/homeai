import PartenairesPage from "@/components/partners-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/partenaires",
  "en",
  "Water Heater Installers | Become a Partner in Greater Montreal",
  "Learn how the Greater Montreal partner network works and apply to receive local water heater installation requests.",
)

export default function Page() {
  return <PartenairesPage locale="en" />
}
