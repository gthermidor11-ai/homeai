import ThankYouClient from "@/app/merci/thank-you-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Demande reçue | RemplacementChauffeEau.ca",
  robots: { index: false, follow: false },
}

export default function Page() {
  return <ThankYouClient />
}
