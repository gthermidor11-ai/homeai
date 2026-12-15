// Read-only smoke test against a running local production build. No forms are submitted.
import assert from "node:assert/strict"
import { test } from "node:test"

const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:4286"
const site = "https://www.remplacementchauffeeau.ca"

async function read(path, locale = "fr") {
  const response = await fetch(new URL(path, origin), { headers: { cookie: `locale=${locale}` } })
  assert.equal(response.status, 200, path)
  return response.text()
}

test("the sitemap lists canonical, discoverable landing pages without placeholder claims", async () => {
  const sitemap = await read("/sitemap.xml")
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
  assert.equal(new Set(urls).size, 19)
  assert.equal(urls.length, 19)
  const home = await read("/")
  const titles = new Set()
  const descriptions = new Set()
  for (const url of urls) {
    const { origin, pathname } = new URL(url)
    assert.equal(origin, site)
    assert.notEqual(pathname, "/merci")
    assert.ok(home.includes(`href="${pathname}"`), `No homepage link: ${pathname}`)
    const html = await read(pathname)
    assert.match(html, /<html lang="fr-CA"/)
    assert.equal(html.match(/<h1\b/g)?.length, 1, pathname)
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(new URL(canonical).href, url, pathname)
    assert.match(html, /<meta name="robots" content="index, follow/)
    assert.doesNotMatch(html, /hreflang="en-CA"|514-123-4567|AggregateRating|LocalBusiness|SearchAction/i)
    const title = html.match(/<title>(.*?)<\/title>/)?.[1]
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title && description, pathname)
    assert.doesNotMatch(title, /Water Heater|Become a Partner/)
    titles.add(title)
    descriptions.add(description)
    const text = html.replace(/<script\b[^>]*>.*?<\/script>/gs, "").replace(/<[^>]+>/g, "")
    assert.doesNotMatch(text, /\d\s*\$|\$\s*\d|500\+|Presque terminé/)
    const nodes = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map((match) => JSON.parse(match[1]))
      .flatMap((node) => node["@graph"] ?? node)
    const organization = nodes.find((node) => node["@type"] === "Organization")
    assert.ok(organization?.["@id"], pathname)
    if (["/faq", "/partenaires", "/installation-composants"].includes(pathname)) continue
    const services = nodes.filter((node) => node["@type"] === "Service")
    assert.equal(services.length, 1)
    assert.equal(services[0].url, url)
    assert.equal(services[0].provider["@id"], organization["@id"])
    assert.match(text, /Étape 1 sur 6/)
    if (pathname !== "/") {
      assert.ok(html.includes('href="/#modeles"') && html.includes('href="/#verification"'))
      assert.doesNotMatch(text, /Giant Expert Plus, fabriqués|Tableau Comparatif/)
    }
    const english = await read(pathname, "en")
    assert.match(english, /<html lang="en-CA"/)
    assert.match(english, /What service do you need/)
    assert.doesNotMatch(english, /<p[^>]*>À (Montréal|Laval)/)
  }
  assert.equal(titles.size, urls.length)
  assert.equal(descriptions.size, urls.length)
  for (const id of ["verification", "modeles", "soumission"]) assert.ok(home.includes(`id="${id}"`))
})

test("thank-you pages can be crawled for noindex and are not search destinations", async () => {
  const robots = await read("/robots.txt")
  assert.ok(robots.includes(`Sitemap: ${site}/sitemap.xml`))
  assert.doesNotMatch(robots, /Disallow: \/merci/)
  assert.match(await read("/merci"), /name="robots" content="noindex/)
})
