import RepairReplacePage from "@/components/repair-replace-page"
import { pageMetadata } from "@/lib/seo"

export const metadata = pageMetadata(
  "/reparer-ou-remplacer",
  "en",
  "Repair or replace an electric water heater | Greater Montreal",
  "Tank age, a 6-, 8- or 10-year warranty, and the hot-water fault: sort repair or replacement, then compare up to 3 free quotes.",
)

export default function Page() {
  return <RepairReplacePage locale="en" />
}