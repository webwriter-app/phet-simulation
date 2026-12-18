import {assemble} from "../sims/runtime.js"

const entriesAttribute = "data-webwriter-original-package-entries"
const widgetEntry = /(?:^|\/)widgets\/webwriter-phet-simulation\.js(?:[?#]|$)/
const manifests = new WeakMap()

export class MissingSimulationAsset extends Error {}

// Offline HTML keeps the original module URLs on the bundle. During export
// the detached element can belong to a template with no scripts of its own.
function packageEntry(owner) {
  const bundle = owner.head?.querySelector(`script[${entriesAttribute}]`)
  if (bundle) {
    const entry = JSON.parse(bundle.getAttribute(entriesAttribute)).find(url => widgetEntry.test(url))
    if (entry) return new URL(entry)
  }
  for (const script of owner.querySelectorAll('script[type="module"][src]')) {
    const src = script.getAttribute("src")
    if (widgetEntry.test(src)) return new URL(src, document.baseURI)
  }
}

export function simulationAssets(adapter, owner) {
  const entry = packageEntry(owner) ?? (owner !== document ? packageEntry(document) : undefined)
  return adapter.files.map(file => {
    // When the entry is part of an application bundle, serve sims/ beside the page.
    const url = entry ? new URL("../sims/" + file, entry) : new URL("sims/" + file, document.baseURI)
    if (entry?.pathname.includes("/__webwriter/local-packages/")) url.search = entry.search
    return {url: url.href, mimeType: "text/plain"}
  })
}

function embeddedAssets(owner) {
  const manifest = owner.head?.querySelector('script#webwriter-offline-assets[type="application/json"]')
  if (!manifest) {
    if (owner.head?.querySelector(`script[${entriesAttribute}]`)) throw new MissingSimulationAsset()
    return null
  }
  if (!manifests.has(manifest)) {
    const assets = JSON.parse(manifest.textContent)
    if (!assets || typeof assets !== "object") throw new MissingSimulationAsset()
    manifests.set(manifest, assets)
  }
  return manifests.get(manifest)
}

// The splitter writes one JSON literal per line. Read that literal as data
// and leave the module wrapper untouched for ordinary JavaScript consumers.
function payload(source, marker) {
  const line = source.indexOf("\n" + marker)
  const start = line + 1 + marker.length
  const end = source.indexOf("\n", start)
  const literal = source.slice(start, end < 0 ? undefined : end).trimEnd()
  if (line < 0 || !literal.endsWith(";")) throw new Error("Invalid PhET resource")
  return JSON.parse(literal.slice(0, -1))
}

export async function loadSimulation(adapter, owner, signal) {
  const embedded = embeddedAssets(owner)
  const urls = simulationAssets(adapter, owner).map(({url}) => {
    if (!embedded) return url
    const data = embedded[url]
    if (typeof data !== "string" || !data.startsWith("data:")) throw new MissingSimulationAsset()
    return data
  })
  const [shell, ...groups] = await Promise.all(urls.map(async (url, index) => {
    const response = await fetch(url, {signal})
    if (!response.ok) throw new Error(`Could not load simulation asset (HTTP ${response.status})`)
    return payload(await response.text(), index ? "export default " : "const shell = ")
  }))
  return assemble(shell, ...groups)
}
