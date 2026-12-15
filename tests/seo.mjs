// Read-only smoke test against a running local production build. No forms are submitted.
import assert from "node:assert/strict"
import { test } from "node:test"

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:4286"
const site = "https://www.remplacementchauffeeau.ca"

// Intentionally independent of the service-area data: preserve every original URL.
const regions = [
  ["montreal"],
  ["laval"],
  ["rivenord", "repentigny", "terrebonne", "blainville", "steustache", "mirabel"],
  ["stjerome", "stsauveur"],
  ["rivesud", "longueuil", "brossard", "chateauguay", "stjean"],
]

function checkDirectory(html, pathname, lang) {
  const directory = html.match(/<nav id="secteurs".*?<\/nav>/s)?.[0]
  assert.ok(directory, pathname)
  const prefix = lang === "fr" ? "/" : "/en/"
  const groups = directory.split("<h3").slice(1)
  assert.equal(groups.length, regions.length, pathname)
  for (const [i, slugs] of regions.entries()) {
    const destinations = slugs.map(slug => prefix + slug)
    const links = [...groups[i].matchAll(/href="([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(links, destinations.filter(path => path !== pathname), pathname)
    assert.equal(groups[i].includes('aria-current="page"'), destinations.includes(pathname), pathname)
  }
  assert.match(directory, /Anjou/)
  assert.match(directory, lang === "fr" ? /Ouest-de-l’Île/ : /West Island/)
}

async function read(path) {
  // Old preference cookies must not override a language-specific URL.
  const cookie = path.startsWith("/en") ? "locale=fr" : "locale=en"
  const response = await fetch(new URL(path, origin), { headers: { cookie }, redirect: "manual" })
  assert.equal(response.status, 200, path)
  return response.text()
}

test("the sitemap lists canonical, discoverable landing pages without placeholder claims", async () => {
  const sitemap = await read("/sitemap.xml")
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  const paths = new Set(urls.map(url => new URL(url).pathname))
  assert.equal(paths.size, 38)
  assert.equal(urls.length, 38)
  const homes = { fr: await read("/"), en: await read("/en") }
  const fixedPairs = {
    "/": "/en",
    "/faq": "/en/faq",
    "/partenaires": "/en/partners",
    "/installation-composants": "/en/installation-components",
  }
  const pairs = [...paths].filter(path => !path.startsWith("/en"))
    .map(fr => ({ fr, en: fixedPairs[fr] ?? `/en${fr}` }))
  assert.equal(pairs.length, 19)
  for (const path of Object.keys(fixedPairs)) assert.ok(paths.has(path), path)
  for (const home of Object.values(homes)) {
    for (const id of ["verification", "modeles", "soumission", "secteurs"]) assert.ok(home.includes(`id="${id}"`))
  }
  const titles = new Set()
  const descriptions = new Set()
  for (const url of urls) {
    const { origin, pathname } = new URL(url)
    assert.equal(origin, site)
    assert.ok(!["/merci", "/en/thank-you"].includes(pathname))
    const lang = pathname.startsWith("/en") ? "en" : "fr"
    const pair = pairs.find(pair => pair[lang] === pathname)
    assert.ok(pair && paths.has(pair.en), `Missing language pair: ${pathname}`)
    assert.ok(homes[lang].includes(`href="${pathname}"`), `No homepage link: ${pathname}`)
    const html = await read(pathname)
    assert.ok(html.includes(`<html lang="${lang}-CA"`), pathname)
    assert.equal(html.match(/<h1\b/g)?.length, 1, pathname)
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(new URL(canonical).href, url, pathname)
    assert.match(html, /<meta name="robots" content="index, follow/)
    assert.doesNotMatch(html, /514-123-4567|AggregateRating|LocalBusiness|SearchAction/i)
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="(fr|en)-CA" href="([^"]+)"/gi)]
    assert.equal(alternates.length, 2, pathname)
    const links = [...html.matchAll(/<a\b([^>]*)>/g)].map(match => match[1])
    for (const code of ["fr", "en"]) {
      const href = alternates.find(match => match[1] === code)?.[2]
      assert.equal(new URL(href).href, site + pair[code], pathname)
      assert.ok(links.some(link => link.includes(`href="${pair[code]}"`) && link.toLowerCase().includes(`hreflang="${code}-ca"`)), `Missing switch: ${pathname}`)
    }
    for (const link of links) {
      const href = link.match(/href="(\/[^"]*)"/)?.[1]
      if (!href || /hreflang=/i.test(link)) continue
      const target = new URL(href, site)
      assert.ok(paths.has(target.pathname), `${pathname} → ${href}`)
      assert.equal(target.pathname.startsWith("/en"), lang === "en", `${pathname} → ${href}`)
      if (target.hash) assert.ok(homes[lang].includes(`id="${target.hash.slice(1)}"`), href)
    }
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title && description, pathname)
    if (lang === "fr") assert.doesNotMatch(title, /Water Heater|Become a Partner/)
    else assert.match(title, /water heater/i)
    titles.add(title)
    descriptions.add(description)
    const text = html.replace(/<script\b[^>]*>.*?<\/script>/gs, "").replace(/<[^>]+>/g, "")
    assert.doesNotMatch(text, /\d\s*\$|\$\s*\d|500\+|Presque terminé/)
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((match) => JSON.parse(match[1]))
      .flatMap((node) => node["@graph"] ?? node)
    const organization = nodes.find((node) => node["@type"] === "Organization")
    assert.equal(organization?.name, "RemplacementChauffeEau.ca", pathname)
    assert.ok(organization["@id"], pathname)
    if (pair.fr === "/faq") {
      assert.match(text, lang === "fr" ? /Puis-je refuser toutes les offres/ : /Can I decline all offers/)
      assert.match(text, /RBQ.*CMMTQ/s)
      assert.ok(html.includes(`href="${lang === "en" ? "/en" : "/"}#soumission"`))
    }
    if (pair.fr === "/partenaires") continue
    const comparison = lang === "fr" ? /jusqu’à 3 soumissions gratuites/i : /up to 3 free quotes/i
    assert.match(text, comparison, pathname)
    assert.doesNotMatch(text, /demandez une soumission|request a (free )?quote\b/i)
    if (["/faq", "/installation-composants"].includes(pair.fr)) continue
    checkDirectory(html, pathname, lang)
    assert.match(description, lang === "fr" ? /jusqu’à 3 soumissions/i : /up to 3 (free )?quotes/i)
    assert.match(text, lang === "fr" ? /Chauffe-eau électriques seulement/ : /Electric water heaters only/)
    const buttons = [...html.matchAll(/<button\b[^>]*value="([^"]+)"[^>]*>(.*?)<\/button>/gs)]
      .map(([, value, body]) => [value, body.replace(/<[^>]+>/g, "").trim()])
    assert.deepEqual(buttons, [
      ["Remplacement", lang === "fr" ? "Installation / Remplacement" : "Installation / Replacement"],
      ["Réparation", lang === "fr" ? "Réparation" : "Repair"],
      ["Nouvelle installation", lang === "fr" ? "Nouvelle installation" : "New installation"],
    ], pathname)
    assert.match(text, lang === "fr" ? /disponibilités locales/ : /local availability/)
    const services = nodes.filter((node) => node["@type"] === "Service")
    assert.equal(services.length, 1)
    assert.equal(services[0].url, url)
    assert.equal(services[0].provider["@id"], organization["@id"])
    assert.match(text, lang === "fr" ? /Étape 1 sur 6/ : /Step 1 of 6/)
    assert.match(text, lang === "fr" ? /Sans engagement/ : /No obligation/)
    assert.match(text, /RBQ.*CMMTQ/s)
    if (pair.fr !== "/") {
      assert.match(title, lang === "fr" ? /installation de chauffe-eau électrique/i : /electric water heater installation/i)
      const base = lang === "en" ? "/en" : "/"
      assert.ok(html.includes(`href="${base}#modeles"`) && html.includes(`href="${base}#verification"`))
      assert.doesNotMatch(text, /Giant Expert Plus, fabriqués|Tableau Comparatif/)
    }
    if (lang === "en") {
      assert.match(text, /What service do you need/)
      assert.doesNotMatch(html, /<p[^>]*>À (Montréal|Laval)/)
    }
  }
  assert.equal(titles.size, urls.length)
  assert.equal(descriptions.size, urls.length)
})

test("thank-you pages can be crawled for noindex and are not search destinations", async () => {
  const robots = await read("/robots.txt")
  assert.ok(robots.includes(`Sitemap: ${site}/sitemap.xml`))
  assert.doesNotMatch(robots, /Disallow: \/(merci|en)/)
  for (const path of ["/merci", "/en/thank-you"]) {
    const html = await read(path)
    assert.match(html, /name="robots" content="noindex/)
    assert.match(html, path === "/merci" ? /jusqu’à 3 soumissions gratuites/ : /up to 3 free quotes/)
  }
})

test("unsupported locations return 404 in both languages", async () => {
  for (const path of ["/unknown-city", "/en/unknown-city"]) {
    assert.equal((await fetch(new URL(path, origin))).status, 404)
  }
})
