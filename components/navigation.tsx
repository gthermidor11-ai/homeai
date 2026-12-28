"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { localizedPath } from "@/lib/locale"
import { getTranslation, type Locale } from "@/lib/translations"

export default function Navigation({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const t = getTranslation(locale)

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/comment-ca-marche", label: t.nav.how },
    { href: "/reparer-ou-remplacer", label: t.nav.repairReplace },
    { href: "/faq", label: t.nav.faq },
    { href: "/installation-composants", label: t.nav.installation },
    { href: "/partenaires", label: t.nav.partners },
  ].map(({ href, label }) => ({ href: localizedPath(href, locale), label }))

  const languageLinks = (mobile: boolean) => (["fr", "en"] as const).map((language) => (
    <a
      key={language}
      lang={language}
      hrefLang={`${language}-CA`}
      href={localizedPath(pathname, language)}
      aria-current={locale === language ? "page" : undefined}
      onClick={(event) => {
        // Retain campaign parameters and in-page destinations when switching languages.
        event.currentTarget.search = window.location.search
        event.currentTarget.hash = window.location.hash
      }}
      className={`px-3 rounded-md text-sm font-medium transition-all ${
        mobile ? "flex-1 text-center py-2" : "py-1.5"
      } ${locale === language ? "bg-cyan-500 text-white" : "text-slate-600 hover:bg-slate-100"}`}
    >
      {mobile ? (language === "fr" ? "Français" : "English") : language.toUpperCase()}
    </a>
  ))

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link
            href={localizedPath("/", locale)}
            className="flex min-w-0 items-center gap-2 group"
            aria-label="RemplacementChauffeEau.ca"
          >
            <img
              src="/brand-logo.png"
              alt="RemplacementChauffeEau.ca"
              width={72}
              height={72}
              className="h-11 w-11 shrink-0 object-contain sm:h-12 sm:w-12"
            />
            <span className="truncate font-black text-[clamp(0.8rem,3.8vw,1.05rem)] text-slate-800 sm:text-lg">
              Remplacement<span className="text-cyan-600">ChauffeEau</span>.ca
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2.5 xl:px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  pathname === link.href
                    ? "bg-cyan-500 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2 flex items-center gap-1 border-l border-slate-300 pl-2">
              {languageLinks(false)}
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label={locale === "fr" ? "Menu" : "Toggle menu"}
            aria-expanded={mobileMenuOpen}
          >
            <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {mobileMenuOpen && (
          <>
            <div className="lg:hidden border-t border-slate-200 py-2 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-lg font-medium text-sm transition-all ${
                    pathname === link.href
                      ? "bg-cyan-500 text-white shadow-md"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex items-center gap-2 px-4 pt-2">
                {languageLinks(true)}
              </div>
            </div>
            <div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
              onClick={() => setMobileMenuOpen(false)}
            />
          </>
        )}
      </div>
    </nav>
  )
}
