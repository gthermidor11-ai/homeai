import Image from "next/image"
import type { Metadata } from "next"
import { AcceptQuoteButton } from "@/components/accept-quote-button"
import { QuoteActivity } from "@/components/quote-activity"
import { verifyAcceptToken } from "@/lib/quote-accept"
import { recordQuoteEvent } from "@/lib/quote-track"

export const metadata: Metadata = {
  title: "Accepter la soumission | RemplacementChauffeEau.ca",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
}

const CONTACT = "inforemplacementchauffeeau@gmail.com"

export default async function Page({ searchParams }: { searchParams: Promise<{ t?: string | string[] }> }) {
  const { t } = await searchParams
  const token = Array.isArray(t) ? t[0] : t
  const result = verifyAcceptToken(token)
  if (result.ok) {
    await recordQuoteEvent({
      action: "accept_page",
      quoteNumber: result.quote.quoteNumber,
      issuer: result.quote.issuer === "site" ? "site" : "bluemoon",
      name: result.quote.name,
      email: result.quote.email,
      phone: result.quote.phone,
      city: result.quote.city,
      pageUrl: "https://www.remplacementchauffeeau.ca/soumission/accepter",
      total: result.quote.total,
    })
  }

  return (
    <main className="flex min-h-[70vh] items-start justify-center bg-secondary px-4 py-8 sm:py-14">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border">
        <div className="bg-primary px-6 py-3 text-xs font-bold tracking-widest text-primary-foreground">
          SOUMISSION OFFICIELLE
        </div>
        <div className="flex flex-col gap-6 px-6 pb-8 pt-6">
          {result.ok && result.quote.issuer === "site" ? (
            <div className="flex items-center justify-center gap-3">
              <Image
                src="/brand-logo.png"
                alt=""
                width={48}
                height={48}
                className="size-12 rounded-lg"
                priority
              />
              <span className="text-xl font-bold text-foreground">
                Remplacement<span className="text-accent">ChauffeEau</span>.ca
              </span>
            </div>
          ) : (
            <Image
              src="/bluemoon-plumbing.png"
              alt="Bluemoon Plumbing"
              width={564}
              height={171}
              className="mx-auto h-auto w-52"
              priority
            />
          )}
          {result.ok ? (
            <>
            <QuoteActivity token={token as string} />
            <AcceptQuoteButton
              token={token as string}
              quoteNumber={result.quote.quoteNumber}
              name={result.quote.name}
              service={result.quote.service}
              description={result.quote.description}
              total={result.quote.total}
              city={result.quote.city}
              contact={CONTACT}
            />
            </>
          ) : (
            <div className="flex flex-col gap-3 text-center">
              <h1 className="text-xl font-bold text-primary text-balance">
                {result.reason === "expired" ? "Cette soumission a expiré" : "Lien de soumission invalide"}
              </h1>
              <p className="text-sm text-muted-foreground text-pretty">
                Écrivez-nous à{" "}
                <a className="font-semibold text-accent underline" href={`mailto:${CONTACT}`}>
                  {CONTACT}
                </a>{" "}
                et nous vous enverrons une nouvelle soumission.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
