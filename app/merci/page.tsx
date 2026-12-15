import type { Metadata } from "next"
import ThankYouClient from "./thank-you-client"

export const metadata: Metadata = {
  title: "Merci | Thank You | RemplacementChauffeEau.ca",
  description: "Votre demande a été envoyée avec succès. Your request was sent successfully.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function ThankYouPage() {
  return <ThankYouClient />
}
