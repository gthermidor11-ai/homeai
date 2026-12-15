import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Navigation from "@/components/navigation"
import { getLocale } from "@/lib/locale"
import { LocaleProvider } from "@/lib/locale-context"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Remplacement Chauffe-Eau Québec | 3 Soumissions Gratuites",
    template: "%s | Remplacement Chauffe-Eau",
  },
  description:
    "Comparez 3 soumissions gratuites de plombiers certifiés pour le remplacement ou l'installation de votre chauffe-eau au Québec. Giant, Bradford White, Rheem. Réponse en moins de 24h. Service 100% gratuit.",
  keywords: [
    "remplacement chauffe-eau",
    "installation chauffe-eau",
    "chauffe-eau Québec",
    "soumission chauffe-eau gratuite",
    "chauffe-eau Montréal",
    "chauffe-eau Laval",
    "plombier chauffe-eau",
    "prix chauffe-eau",
    "Giant chauffe-eau",
    "Bradford White Québec",
    "Rheem chauffe-eau",
    "chauffe-eau 40 gallons",
    "chauffe-eau 60 gallons",
    "réservoir eau chaude",
    "urgence chauffe-eau",
    "entrepreneur chauffe-eau",
    "installation réservoir eau chaude",
    "remplacement réservoir",
    "chauffe-eau électrique",
    "soumission plomberie",
    "comparer prix chauffe-eau",
  ],
  authors: [{ name: "Remplacement Chauffe-Eau Québec" }],
  creator: "Remplacement Chauffe-Eau Québec",
  publisher: "Remplacement Chauffe-Eau Québec",
  metadataBase: new URL("https://www.remplacementchauffeeau.ca"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    url: "https://www.remplacementchauffeeau.ca",
    siteName: "Remplacement Chauffe-Eau Grand Montréal",
    title: "Remplacement Chauffe-Eau Grand Montréal | Jusqu'à 3 Soumissions Gratuites",
    description:
      "Obtenez jusqu'à 3 soumissions gratuites de plombiers certifiés pour votre chauffe-eau. Giant, Bradford White, Rheem. Service rapide dans le Grand Montréal. 100% gratuit et sans engagement.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Remplacement Chauffe-Eau Québec - Comparez 3 Soumissions Gratuites",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Remplacement Chauffe-Eau | 3 Soumissions Gratuites",
    description: "Comparez 3 soumissions gratuites pour votre chauffe-eau au Québec. Entrepreneurs certifiés!",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when you have them
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
  category: "Home Services",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "mask-icon",
        url: "/icon.svg",
        color: "#0891b2",
      },
    ],
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0891b2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e7490" },
  ],
  width: "device-width",
  initialScale: 0.9,
  maximumScale: 5,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const locale = await getLocale()
  const htmlLang = locale === "fr" ? "fr-CA" : "en-CA"

  return (
    <html lang={htmlLang}>
      <head>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=AW-17876672727" strategy="afterInteractive" />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17876672727');
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Remplacement Chauffe-Eau Québec",
              description:
                "Service de soumissions gratuites pour le remplacement et l'installation de chauffe-eau au Québec. Comparez 3 entrepreneurs certifiés.",
              url: "https://www.remplacementchauffeeau.ca",
              telephone: "+1-514-123-4567",
              areaServed: [
                {
                  "@type": "State",
                  name: "Québec",
                  containsPlace: [
                    { "@type": "City", name: "Montréal" },
                    { "@type": "City", name: "Laval" },
                    { "@type": "City", name: "Longueuil" },
                    { "@type": "City", name: "Brossard" },
                    { "@type": "City", name: "Terrebonne" },
                    { "@type": "City", name: "Repentigny" },
                  ],
                },
              ],
              serviceType: ["Remplacement de chauffe-eau", "Installation de chauffe-eau", "Réparation de chauffe-eau"],
              priceRange: "$$",
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: "00:00",
                closes: "23:59",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                reviewCount: "150",
              },
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        <LocaleProvider initialLocale={locale}>
          <Navigation locale={locale} />
          {children}
          <Analytics />
        </LocaleProvider>
      </body>
    </html>
  )
}
