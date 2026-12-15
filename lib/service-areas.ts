import { cityData } from "./city-data"
import type { Locale } from "./translations"

// Organize the existing landing pages without changing their URLs or the city
// values sent with a request. Only display labels are translated.
const regions = [
  { fr: "Île de Montréal", en: "Island of Montreal", hub: "montreal", cities: [] },
  { fr: "Laval", en: "Laval", hub: "laval", cities: [] },
  { fr: "Rive-Nord", en: "North Shore", hub: "rivenord", cities: ["repentigny", "terrebonne", "blainville", "steustache", "mirabel"] },
  { fr: "Laurentides", en: "Laurentians", cities: ["stjerome", "stsauveur"] },
  { fr: "Rive-Sud", en: "South Shore", hub: "rivesud", cities: ["longueuil", "brossard", "chateauguay", "stjean"] },
]

const areaNames: Record<string, { fr: string; en: string }> = {
  montreal: { fr: "Montréal (Île de Montréal)", en: "Montreal (Island of Montreal)" },
  rivenord: { fr: "Rive-Nord", en: "North Shore" },
  rivesud: { fr: "Rive-Sud de Montréal", en: "South Shore" },
}

export function serviceAreas(locale: Locale) {
  return regions.map((region) => ({
    name: region[locale],
    hub: region.hub,
    areas: (region.hub ? [region.hub, ...region.cities] : region.cities).map((slug) => {
      const city = cityData[slug]
      return {
        slug,
        value: areaNames[slug]?.fr ?? city.name,
        label: areaNames[slug]?.[locale] ?? city.name,
      }
    }),
  }))
}

export type ServiceAreas = ReturnType<typeof serviceAreas>
