"use client"

import { createContext, useContext, type ReactNode } from "react"
import type { Locale } from "./translations"

const LocaleContext = createContext<Locale>("fr")

export function LocaleProvider({ children, locale }: { children: ReactNode; locale: Locale }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  return { locale: useContext(LocaleContext) }
}
