"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState, useTransition } from "react"
import { setLocale } from "@/app/actions/setLocale"
import { getTranslation, type Locale } from "@/lib/translations"

export default function Navigation({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isPending, startTransition] = useTransition()
  const t = getTranslation(locale)

  const navLinks = [
    { href: "/", label: t.nav.home },
    { href: "/faq", label: t.nav.faq },
    { href: "/installation-composants", label: t.nav.installation },
    { href: "/partenaires", label: t.nav.partners },
  ]

  const handleLocaleChange = (newLocale: Locale) => {
    startTransition(async () => {
      await setLocale(newLocale)
      window.location.reload()
    })
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex items-center gap-2">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0" viewBox="0 0 100 100" fill="none">
                <rect x="30" y="15" width="40" height="70" rx="4" fill="#0891b2" />
                <rect x="32" y="17" width="36" height="66" rx="2" fill="#e2e8f0" />
                <circle cx="50" cy="30" r="4" fill="#0891b2" />
                <rect x="44" y="40" width="12" height="20" rx="2" fill="#0891b2" />
                <path d="M25 20 L28 20" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
                <path d="M72 20 L75 20" stroke="#0891b2" strokeWidth="3" strokeLinecap="round" />
                <rect x="35" y="75" width="30" height="3" rx="1.5" fill="#64748b" />
              </svg>
              <div className="font-black text-lg sm:text-xl text-slate-800">
                Remplacement<span className="text-cyan-600">ChauffeEau</span>.ca
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                  pathname === link.href
                    ? "bg-cyan-500 text-white shadow-md"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="ml-2 flex items-center gap-1 border-l border-slate-300 pl-2">
              <button
                onClick={() => handleLocaleChange("fr")}
                disabled={isPending}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  locale === "fr"
                    ? "bg-cyan-500 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => handleLocaleChange("en")}
                disabled={isPending}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  locale === "en"
                    ? "bg-cyan-500 text-white"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle menu"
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
            <div className="md:hidden border-t border-slate-200 py-2 space-y-1">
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
                <button
                  onClick={() => handleLocaleChange("fr")}
                  disabled={isPending}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    locale === "fr"
                      ? "bg-cyan-500 text-white"
                      : "text-slate-600 bg-slate-100"
                  }`}
                >
                  Français
                </button>
                <button
                  onClick={() => handleLocaleChange("en")}
                  disabled={isPending}
                  className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                    locale === "en"
                      ? "bg-cyan-500 text-white"
                      : "text-slate-600 bg-slate-100"
                  }`}
                >
                  English
                </button>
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
