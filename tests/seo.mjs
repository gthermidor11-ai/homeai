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
  const homes = { fr: await read("/"), en: await read("/en") }
  const fixedPairs = {
    "/": "/en",
    "/comment-ca-marche": "/en/how-it-works",
    "/reparer-ou-remplacer": "/en/repair-or-replace",
    "/faq": "/en/faq",
    "/partenaires": "/en/partners",
    "/installation-composants": "/en/installation-components",
    "/confidentialite": "/en/privacy",
  }
  const pairs = [
    ...Object.entries(fixedPairs).map(([fr, en]) => ({ fr, en })),
    ...regions.flat().map(slug => ({ fr: `/${slug}`, en: `/en/${slug}` })),
  ]
  assert.deepEqual(paths, new Set(pairs.flatMap(({ fr, en }) => [fr, en])))
  assert.equal(urls.length, paths.size)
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
    assert.match(html, /hreflang="x-default"/i)
    assert.doesNotMatch(html, /name="generator" content="v0\.app"/)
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
    assert.match(html, new RegExp(`property="og:image" content="${site}/share-${lang}\\.jpg"`))
    if (pair.fr === "/faq") {
      assert.match(text, lang === "fr" ? /Puis-je refuser toutes les offres/ : /Can I decline all offers/)
      assert.match(text, lang === "fr" ? /Quel âge a votre chauffe-eau\? Est-ce qu’il coule/ : /How old is your water heater\? Is it leaking/)
      assert.match(text, lang === "fr" ? /Quand va-t-on me contacter/ : /How soon will I hear back/)
      assert.match(text, /RBQ.*CMMTQ/s)
      assert.ok(html.includes(`href="${lang === "en" ? "/en" : "/"}#soumission"`))
      assert.match(title, lang === "fr" ? /électrique/i : /electric water heater/i)
      assert.match(html, /"@type":"FAQPage"/)
      assert.match(html, lang === "fr" ? /Quand va-t-on me contacter après l’envoi du formulaire\?/ : /How soon will I hear back after submitting the form\?/)
    }
    if (pair.fr === "/confidentialite") {
      assert.match(text, lang === "fr" ? /Loi 25/ : /Law 25/)
      assert.match(text, /RBQ.*CMMTQ/s)
      assert.match(html, /inforemplacementchauffeeau@gmail\.com/)
      continue
    }
    if (pair.fr === "/partenaires") continue
    const comparison = lang === "fr" ? /jusqu’à 3 soumissions gratuites/i : /up to 3 free quotes/i
    assert.match(text, comparison, pathname)
    assert.doesNotMatch(text, /demandez une soumission|request a (free )?quote\b/i)
    if (pair.fr === "/installation-composants") {
      assert.match(title, lang === "fr" ? /électrique/i : /electric water heater/i)
      continue
    }
    if (pair.fr === "/faq") continue
    if (pair.fr !== "/") {
      const trail = nodes.find(node => node["@type"] === "BreadcrumbList")?.itemListElement
      const home = lang === "en" ? "/en" : "/"
      const region = regions.find(group => group.includes(pair.fr.slice(1)))
      const expected = [site + home]
      if (region && ["rivenord", "rivesud"].includes(region[0]) && pair.fr !== `/${region[0]}`) {
        expected.push(`${site}${lang === "en" ? "/en" : ""}/${region[0]}`)
      }
      expected.push(url)
      assert.deepEqual(trail?.map(entry => entry.item), expected, pathname)
      const visible = html.match(/<nav [^>]*data-slot="breadcrumb".*?<\/nav>/s)?.[0]
      assert.ok(visible, pathname)
      trail.forEach(({ position, name }, index) => {
        assert.equal(position, index + 1)
        assert.ok(visible.includes(name.replaceAll("'", "&#x27;")), `${pathname}: ${name}`)
      })
    }
    if (pair.fr === "/comment-ca-marche") {
      assert.match(text, lang === "fr" ? /Comment ça marche/ : /How it works/)
      assert.match(text, lang === "fr" ? /remplissez le formulaire/i : /fill out the form/i)
      assert.match(text, lang === "fr" ? /transmet aux installateurs disponibles/i : /send it to available installers/i)
      assert.match(text, lang === "fr" ? /téléphone ou par courriel/i : /phone or email/i)
      assert.match(text, lang === "fr" ? /Prix clé en main : est-il fixe\?.*repartez avec mon ancien chauffe-eau/s : /All-in price: is it fixed\?.*take my old tank away/s)
      assert.match(html, /href="https:\/\/www\.opc\.gouv\.qc\.ca\//)
      assert.ok(html.includes(`href="${lang === "en" ? "/en" : "/"}#soumission"`))
      continue
    }
    if (pair.fr === "/reparer-ou-remplacer") {
      assert.match(title, lang === "fr" ? /Réparer ou remplacer/ : /Repair or replace/)
      assert.match(text, lang === "fr" ? /Ce n’est pas un diagnostic/ : /This is not a diagnosis/)
      assert.match(text, lang === "fr" ? /N’ouvrez pas le panneau électrique/ : /Do not open the electrical cover/)
      assert.match(text, lang === "fr" ? /Le réservoir est-il déformé ou gonflé/ : /Is the tank deformed or swollen/)
      assert.match(text, lang === "fr" ? /Sous 6 ans, on répare souvent/ : /Under 6 years, repair is usually worth it/)
      assert.match(text, lang === "fr" ? /Entre 6 et 8 ans, cela dépend/ : /Between 6 and 8 years, it depends/)
      assert.match(text, lang === "fr" ? /n’est pas de 10 ans pour tous/ : /not 10 years on every heater/)
      assert.match(text, lang === "fr" ? /garantie prolongée de main-d’œuvre/ : /extended labour warranty/)
      assert.match(text, lang === "fr" ? /plus d’eau chaude du tout/ : /no hot water at all/)
      assert.ok(html.includes(`href="${lang === "en" ? "/en" : "/"}#soumission"`))
      assert.equal(nodes.filter((node) => node["@type"] === "FAQPage").length, 1, pathname)
      const faqNode = nodes.find((node) => node["@type"] === "FAQPage")
      assert.ok(faqNode.mainEntity.length >= 4, pathname)
      assert.ok(html.includes(`href="${lang === "en" ? "/en/how-it-works" : "/comment-ca-marche"}"`), pathname)
      continue
    }
    if (pair.fr === "/") {
      assert.match(text, lang === "fr" ? /Prix fixe.*Ancien réservoir/s : /Fixed price.*Old tank/s)
    } else {
      assert.match(text, lang === "fr" ? /prix est-il fixe.*ancien chauffe-eau/s : /price fixed.*old tank away/s)
    }
    assert.ok(html.includes(`href="${lang === "en" ? "/en/how-it-works" : "/comment-ca-marche"}"`))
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
    if (pair.fr !== "/") {
      assert.match(text, lang === "fr" ? /disponibilités/ : /availability/)
    }
    const services = nodes.filter((node) => node["@type"] === "Service")
    assert.equal(services.length, 1)
    assert.equal(services[0].url, url)
    assert.equal(services[0].provider["@id"], organization["@id"])
    assert.match(text, lang === "fr" ? /Étape 1 sur 6/ : /Step 1 of 6/)
    assert.match(text, lang === "fr" ? /Sans engagement/ : /No obligation/)
    assert.match(text, /RBQ.*CMMTQ/s)
    if (pair.fr !== "/") {
      assert.match(title, lang === "fr" ? /chauffe-eau électrique .*\| Jusqu’à 3 soumissions/i : /electric water heater .*\| Up to 3 Quotes/i)
      const base = lang === "en" ? "/en" : "/"
      assert.ok(html.includes(`href="${base}#modeles"`) && html.includes(`href="${base}#verification"`))
      assert.doesNotMatch(text, /Giant Expert Plus, fabriqués|Tableau Comparatif/)
      assert.match(text, /Giant Expert Plus/)
    }
    if (pair.fr === "/") {
      assert.match(text, lang === "fr" ? /Vous serez contacté par téléphone ou par courriel dans les 24 heures/ : /You’ll get contacted by phone or email within 24 hours/)
      assert.match(html, /docs\.bradfordwhite\.com|giantinc\.com|rheem\.ca/)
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
