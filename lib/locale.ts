import type { Locale } from "./translations"

// French keeps its original URLs. City slugs and /faq are shared in both languages.
const englishPaths = new Map([
  ["/", "/en"],
  ["/comment-ca-marche", "/en/how-it-works"],
  ["/reparer-ou-remplacer", "/en/repair-or-replace"],
  ["/partenaires", "/en/partners"],
  ["/installation-composants", "/en/installation-components"],
  ["/confidentialite", "/en/privacy"],
  ["/merci", "/en/thank-you"],
])
const frenchPaths = new Map([...englishPaths].map(([fr, en]) => [en, fr]))

export function localizedPath(path: string, locale: Locale) {
  const [pathname, fragment] = path.split("#")
  const fr = frenchPaths.get(pathname) ?? pathname.replace(/^\/en\//, "/")
  const translated = locale === "fr" ? fr : englishPaths.get(fr) ?? `/en${fr}`
  return fragment ? `${translated}#${fragment}` : translated
}
