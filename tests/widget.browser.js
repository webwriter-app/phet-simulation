import "../widgets/webwriter-phet-simulation.js"
import groups from "../sims/groups.js"

function check(condition, message) {
  if (!condition) throw new Error(message)
}

function same(actual, expected, message) {
  check(JSON.stringify(actual) === JSON.stringify(expected), `${message}: ${JSON.stringify(actual)}`)
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms))
const dataBlock = widget => widget.querySelector(':scope > script[type="application/json"][slot="data"]')

async function waitFor(read) {
  for (let attempt = 0; attempt < 325; attempt++) {
    const value = await read()
    if (value) return value
    await delay(40)
  }
  throw new Error("The simulation did not reach the expected state.")
}

async function click(frame, x, y) {
  const bounds = frame.getBoundingClientRect()
  const response = await fetch("/test-click", {
    method: "POST", body: JSON.stringify([bounds.x + x * bounds.width, bounds.y + y * bounds.height]),
  })
  check(response.ok, await response.text())
}

const readSimulation = widget => waitFor(async () => {
  try {
    const state = await widget.getSimulationState()
    return state.snapshot.build.startsWith(widget.type + "@") && state
  }
  catch {
    return false
  }
})

async function run() {
  const widgetClass = customElements.get("webwriter-phet-simulation")
  const savedWidget = document.createElement("template")
  savedWidget.innerHTML = "<webwriter-phet-simulation></webwriter-phet-simulation>"
  const savedElement = savedWidget.content.firstElementChild
  const files = type => [`${type}.js`, ...groups[type]].map(file => ({
    url: new URL("/sims/" + file, location.href).href, mimeType: "text/plain",
  }))
  same(widgetClass.offlineAssets(savedElement), files("keplers-laws"), "Default offline simulation")
  savedElement.setAttribute("type", "hookes-law")
  same(widgetClass.offlineAssets(savedElement), files("hookes-law"), "Selected offline simulation")
  savedElement.setAttribute("type", "constructor")
  same(widgetClass.offlineAssets(savedElement), [], "Unknown simulation adds no files")

  const widget = document.createElement("webwriter-phet-simulation")
  widget.setAttribute("contenteditable", "")
  widget.innerHTML = '<script type="application/json" slot="data">null</script>'
  const container = document.createElement("section")
  container.append(widget)
  document.body.append(container)
  await waitFor(() => widget.options.screens.controls.enabledScreens?.disabled === false)
  const initial = await widget.getSimulationState()
  same(initial.preferences.enabledScreens, ["first-law", "second-law", "third-law", "all-laws"], "Default screens")
  check(!widget.options.preferences.controls.locale && !widget.options.state, "Unexpected state or language controls")
  container.lang = "de-Latn-AT"
  same((await widget.getSimulationState()).preferences.locale, "de", "Inherited language fallback")
  same(widget.options.preferences.label, "Einstellungen", "Inherited language in the drawer")
  same(widget.options.preferences.controls.moreOrbitalData.label, "Mehr Orbitaldaten", "Localized simulation preference")
  same(widget.options.simulation.controls.type.options.find(choice => choice.value === "keplers-laws").label, "Keplersche Gesetze", "Localized simulation title")
  const english = document.createElement("webwriter-phet-simulation")
  english.lang = "en"
  container.append(english)
  await readSimulation(english)
  same(english.options.preferences.label, "Preferences", "Independent English drawer")
  check(english.options.screens.controls.enabledScreens.options[2].label.includes("Third Law"), "Independent English screen name")
  english.remove()
  widget.lang = "fr"
  same((await widget.getSimulationState()).preferences.locale, "fr", "Widget language override")
  await waitFor(() => widget.options.screens.controls.enabledScreens.options[2].label.includes("Troisième loi"))
  same(widget.options.screens.controls.enabledScreens.label, "Écrans activés", "Localized screen selection")
  widget.lang = "zh-Hant"
  same((await widget.getSimulationState()).preferences.locale, "zh_TW", "Traditional Chinese locale alias")
  widget.lang = "he"
  same((await widget.getSimulationState()).preferences.locale, "iw", "Hebrew locale alias")
  widget.removeAttribute("lang")
  same((await widget.getSimulationState()).preferences.locale, "de", "Removing lang restored inheritance")
  container.removeAttribute("lang")
  document.documentElement.lang = "fr"
  same((await widget.getSimulationState()).preferences.locale, "fr", "Document language change")
  widget.lang = ""
  same((await widget.getSimulationState()).preferences.locale, initial.preferences.locale, "Empty lang did not use the default")
  document.documentElement.lang = "en"
  let frame = widget.shadowRoot.querySelector("iframe")
  const dimensions = element => [element.clientWidth, element.clientHeight]
  same(dimensions(frame), dimensions(widget), "Iframe fills the widget")
  const defaultHeight = widget.clientHeight
  container.style.width = "520px"
  same(dimensions(widget), [520, defaultHeight], "Narrowing the widget leaves its height unchanged")
  widget.style.height = "480px"
  same(dimensions(frame), [520, 480], "Iframe follows authored height independently of width")
  widget.style.height = "240px"
  same(dimensions(widget), [520, 300], "Widget minimum height")
  same(dimensions(frame), [520, 300], "Iframe fills the widget at its minimum height")
  widget.style.maxWidth = "440px"
  same(dimensions(widget), [460, 300], "Widget minimum width")
  same(dimensions(frame), [460, 300], "Iframe fills the widget at its minimum width")
  container.style.width = "300px"
  same(dimensions(widget), [300, 300], "Widget fits a column narrower than its preferred minimum")
  same(dimensions(frame), [300, 300], "Simulation stays within the column")
  widget.style.removeProperty("max-width")
  widget.style.removeProperty("height")
  container.style.removeProperty("width")
  const block = dataBlock(widget)
  const savedText = block.firstChild
  same(savedText.data, "null", "Initial load created an unnecessary checkpoint")

  const snapshot = structuredClone(initial.snapshot)
  snapshot.activeScreen = "second-law"
  snapshot.screens["second-law"].controls.divisions = 6
  snapshot.screens["second-law"].display.timeValues = true
  snapshot.screens["second-law"].timing.time = 1.25
  snapshot.screens["second-law"].orbit.position = [2.5, 0.25]
  snapshot.screens["second-law"].orbit.velocity = [-2, 14]
  snapshot.screens["third-law"].orbit.sunMass = 250
  savedText.data = JSON.stringify(snapshot)

  const applied = await widget.getSimulationState()
  same(applied.snapshot.activeScreen, "second-law", "Active screen")
  same(applied.snapshot.screens["second-law"].controls.divisions, 6, "Period divisions")
  same(applied.snapshot.screens["second-law"].display.timeValues, true, "View flags")
  same(applied.snapshot.screens["second-law"].timing.time, 1.25, "Model time")
  same(applied.snapshot.screens["second-law"].orbit.position, [2.5, 0.25], "Planet position")
  same(applied.snapshot.screens["second-law"].orbit.velocity, [-2, 14], "Planet velocity")
  same(applied.snapshot.screens["third-law"].orbit.sunMass, 250, "Inactive screen orbit")

  savedText.data = JSON.stringify({...snapshot, build: "keplers-laws@1.2.11-webwriter.1"})
  same((await widget.getSimulationState()).snapshot, snapshot, "The original Kepler build's checkpoint still restores")

  const running = structuredClone(snapshot)
  running.screens["second-law"].timing.playing = true
  savedText.data = JSON.stringify(running)
  const time = async () => (await widget.getSimulationState()).snapshot.screens["second-law"].timing.time
  await waitFor(async () => (await time()) > 1.3)
  savedText.data = JSON.stringify(snapshot)
  same(await time(), 1.25, "Replacing block data did not rewind the running orbit")

  widget.setAttribute("enabled-screens", '["third-law","first-law"]')
  widget.lang = "de"
  widget.setAttribute("color-profile", "projector")
  widget.setAttribute("audio", "muted")
  widget.setAttribute("more-orbital-data", "")
  const configured = await widget.getSimulationState()
  same(configured.preferences, {
    enabledScreens: ["third-law", "first-law"],
    locale: "de",
    colorProfile: "projector",
    audio: "muted",
    moreOrbitalData: true,
  }, "Runtime preferences")
  same(configured.snapshot.activeScreen, "third-law", "Disabled-screen fallback")
  same(configured.snapshot.screens["second-law"].controls.divisions, 6, "Hidden screen retained")
  check(frame === widget.shadowRoot.querySelector("iframe"), "Preference changes reloaded the simulation")
  document.getSelection().setPosition(container, 0)
  const previous = savedText.data
  await click(frame, 0.46, 0.86) // Play on the Third Law screen.
  await waitFor(() => widget.shadowRoot.activeElement === frame)
  check(document.getSelection().isCollapsed, "Simulation input created a document range selection")
  const started = await waitFor(() => {
    const value = savedText.data
    return value && value !== previous && JSON.parse(value).screens["third-law"].timing.playing && value
  })
  const periodic = await waitFor(() => {
    const value = savedText.data
    return value !== started && value
  })
  check(JSON.parse(periodic).screens["third-law"].timing.time > JSON.parse(started).screens["third-law"].timing.time,
    "Continuous playback did not advance the saved checkpoint")

  // WebWriter undo/redo restores the authored data. Applying a running
  // checkpoint must not start a new save loop or destroy the redo entry.
  savedText.data = started
  await delay(10500)
  same(savedText.data, started, "Playback overwrote a checkpoint applied by history")
  await click(frame, 0.46, 0.86) // Pause, which also re-arms automatic saving.
  const checkpoint = await waitFor(() => {
    const value = savedText.data
    return value && value !== started && !JSON.parse(value).screens["third-law"].timing.playing && value
  })
  same(JSON.parse(checkpoint).activeScreen, "third-law", "Captured active screen")

  await click(frame, 0.46, 0.86)
  const pending = await widget.getSimulationState()
  check(pending.snapshot.screens["third-law"].timing.playing, "The final interaction started playback")
  same(savedText.data, checkpoint, "The interaction is still waiting for autosave")
  widget.type = "trig-tour"
  await readSimulation(widget)
  check(JSON.parse(savedText.data).screens["third-law"].timing.playing, "Switching saved the outgoing simulation")
  widget.removeAttribute("type")
  await readSimulation(widget)
  check((await widget.getSimulationState()).snapshot.screens["third-law"].timing.playing, "Switching back restored the final interaction")
  savedText.data = checkpoint
  await widget.getSimulationState()

  widget.type = "diffusion"
  const diffusion = await readSimulation(widget)
  same(diffusion.preferences, {enabledScreens: ["diffusion"], locale: "de", colorProfile: "projector", audio: "muted"},
    "General settings followed the type change")
  check(!widget.options.screens.controls.enabledScreens && !widget.options.preferences.controls.moreOrbitalData, "Kepler settings leaked into another simulation")
  same(savedText.data, checkpoint, "Switching simulations overwrote the Kepler checkpoint")

  widget.type = "trig-tour"
  same((await readSimulation(widget)).preferences.colorProfile, "default",
    "Trig Tour uses its default when projector mode is unavailable")
  same(widget.colorProfile, "projector", "Switching to a sim without projector mode lost the general setting")

  widget.removeAttribute("type")
  await waitFor(() => widget.options.screens.controls.enabledScreens?.disabled === false)
  frame = widget.shadowRoot.querySelector("iframe")
  const switchedBack = await widget.getSimulationState()
  same(switchedBack.snapshot, JSON.parse(checkpoint), "Switching back restored the Kepler checkpoint")
  same(switchedBack.preferences, configured.preferences, "Switching back restored general and Kepler settings")

  const incompatible = {...JSON.parse(checkpoint), schemaVersion: 2}
  savedText.data = JSON.stringify(incompatible)
  widget.setAttribute("audio", "enabled")
  const unaffected = await widget.getSimulationState()
  same(unaffected.snapshot.screens["second-law"].controls.divisions, 6, "An incompatible snapshot changed the model")
  same(unaffected.preferences.audio, "enabled", "An incompatible snapshot blocked a preference update")
  const status = widget.shadowRoot.querySelector("output")
  await waitFor(() => !status.hidden)
  check(Math.abs(frame.clientHeight + status.clientHeight - widget.clientHeight) <= 1,
    "The status and iframe fit inside the widget")
  savedText.data = checkpoint
  widget.setAttribute("audio", "muted")

  // The normal document serialization contains only the authored checkpoint and preferences.
  const html = widget.outerHTML
  check(!html.includes("<iframe"), "The simulation frame leaked into authored HTML")
  check(!widget.hasAttribute("snapshot") && dataBlock(widget) === block, "Checkpoint did not stay in the authored block")
  widget.remove()
  document.body.insertAdjacentHTML("beforeend", html.replace(' contenteditable=""', ""))
  const reopened = document.querySelector("webwriter-phet-simulation")
  await waitFor(async () => {
    try { return (await reopened.getSimulationState()).preferences.locale === "de" }
    catch { return false }
  })
  same((await reopened.getSimulationState()).snapshot.screens["second-law"].controls.divisions, 6, "Reopened checkpoint")
  await click(reopened.shadowRoot.querySelector("iframe"), 0.46, 0.86)
  await waitFor(async () => (await reopened.getSimulationState()).snapshot.screens["third-law"].timing.playing)
  await delay(850)
  same(dataBlock(reopened).textContent, checkpoint, "Learner interaction edited the authored checkpoint")

  reopened.setAttribute("enabled-screens", '["first-law","second-law","third-law","all-laws"]')
  dataBlock(reopened).textContent = "null"
  const restored = await reopened.getSimulationState()
  same(restored.snapshot.activeScreen, initial.snapshot.activeScreen, "Initial active screen")
  same(restored.snapshot.screens["second-law"].controls.divisions, initial.snapshot.screens["second-law"].controls.divisions,
    "Undo of the first checkpoint restores the initial experiment")
  same(restored.preferences.locale, "de", "Snapshot restore leaves authored preferences in place")

  reopened.remove()
  const legacy = document.createElement("webwriter-phet-simulation")
  legacy.setAttribute("snapshot", checkpoint)
  legacy.setAttribute("locale", "de")
  legacy.setAttribute("contenteditable", "")
  document.body.append(legacy)
  await waitFor(() => legacy.options.screens.controls.enabledScreens?.disabled === false)
  const legacyState = await legacy.getSimulationState()
  same(legacyState.preferences.locale, "de", "Legacy authored language")
  same(legacyState.snapshot.activeScreen, initial.snapshot.activeScreen, "Obsolete snapshot attribute affected the simulation")
  legacy.lang = "fr"
  same((await legacy.getSimulationState()).preferences.locale, "fr", "Standard lang overrides the legacy setting")
  legacy.setAttribute("enabled-screens", '["third-law"]')
  await legacy.getSimulationState()
  await click(legacy.shadowRoot.querySelector("iframe"), 0.46, 0.86)
  await waitFor(() => dataBlock(legacy))
  same(legacy.getAttribute("snapshot"), checkpoint, "An automatic save modified the obsolete attribute")
  legacy.remove()
}

async function runPilots() {
  const widget = document.createElement("webwriter-phet-simulation")
  widget.contentEditable = "true"
  widget.type = "trig-tour"
  widget.lang = "de"
  widget.setAttribute("audio", "muted")
  widget.setAttribute("color-profile", "projector")
  document.body.append(widget)

  const checkpoint = type => widget.querySelector(`script[data-simulation="${type}"]`)

  const trig = await readSimulation(widget)
  const resourceLoads = file => performance.getEntriesByType("resource")
    .filter(entry => new URL(entry.name).pathname === "/sims/" + file).length
  same(resourceLoads("runtime.js"), 1, "Shared runtime is loaded once")
  same(resourceLoads("hookes-law.js"), 0, "Unselected simulation was not loaded")
  same(trig.preferences, {enabledScreens: ["trig-tour"], locale: "de", colorProfile: "default", audio: "muted"},
    "Trig Tour applied supported shared settings")
  check(!widget.options.screens.controls.enabledScreens && widget.options.preferences.controls.colorProfile.disabled, "Unsupported controls were available")
  const trigState = structuredClone(trig.snapshot)
  trigState.screens["trig-tour"] = {
    graph: "sin", units: "radians", labels: true, grid: true, specialAngles: false,
    graphExpanded: true, valuesExpanded: false, singularity: false, maxAngleExceeded: false, angle: 1,
  }
  widget.insertAdjacentHTML("beforeend", '<script type="application/json" slot="data" data-simulation="trig-tour"></script>')
  const trigBlock = checkpoint("trig-tour")
  trigBlock.textContent = JSON.stringify(trigState)
  same((await widget.getSimulationState()).snapshot, trigState, "Trig Tour restored all controls")
  trigBlock.textContent = "null"
  same((await widget.getSimulationState()).snapshot, trig.snapshot, "Removing the Trig Tour checkpoint restored defaults")
  trigBlock.textContent = JSON.stringify(trigState)

  widget.type = "hookes-law"
  const springs = await readSimulation(widget)
  same(resourceLoads("runtime.js"), 1, "Switching reuses the shared runtime")
  same(resourceLoads("hookes-law.js"), 1, "Selection loaded the Hooke's Law module")
  same(springs.preferences.enabledScreens, ["intro", "systems", "energy"], "Hooke's Law screens")
  same(springs.preferences.locale, "de", "Language survived switching to Hooke's Law")
  const springState = structuredClone(springs.snapshot)
  springState.activeScreen = "energy"
  const energy = springState.screens.energy
  Object.assign(energy, {
    energyGraph: "forcePlotRadioButton", energyVisible: true, valuesVisible: true, springConstant: 250, displacement: 0.5,
  })
  Object.assign(springState.screens.intro, {numberOfSystems: 2, appliedForceVisible: true, spring2Constant: 400, force2: 60})
  Object.assign(springState.screens.systems, {
    systemType: "SERIES", springForceRepresentation: "componentsRadioButton", seriesForce: -40,
  })
  widget.insertAdjacentHTML("beforeend", '<script type="application/json" slot="data" data-simulation="hookes-law"></script>')
  const springBlock = checkpoint("hookes-law")
  springBlock.textContent = JSON.stringify(springState)
  same((await widget.getSimulationState()).snapshot, springState, "Hooke's Law restored springs, forces, and display")

  widget.setAttribute("hookes-law-screens", '["intro"]')
  const hidden = await widget.getSimulationState()
  same(hidden.snapshot.activeScreen, "intro", "Hiding Energy selected a visible screen")
  same(hidden.snapshot.screens.energy, energy, "Hiding Energy preserved its experiment")
  widget.removeAttribute("hookes-law-screens")
  widget.type = "trig-tour"
  same((await readSimulation(widget)).snapshot, trigState, "Returning to Trig Tour restored its own checkpoint")
  same(checkpoint("hookes-law").textContent, JSON.stringify(springState), "Switching preserved the other checkpoint")

  const markup = widget.outerHTML.replace('contenteditable="true"', 'type-test=""')
  widget.remove()
  document.body.insertAdjacentHTML("beforeend", markup)
  const reopened = document.querySelector("[type-test]")
  same((await readSimulation(reopened)).snapshot, trigState, "Reader restored Trig Tour from document HTML")
  reopened.type = "hookes-law"
  same((await readSimulation(reopened)).snapshot, springState, "Reader restored Hooke's Law from document HTML")
  await checkOffline(reopened, springState)
}

async function checkOffline(reopened, springState) {
  const saved = reopened.cloneNode(true)
  reopened.remove()
  const assets = reopened.constructor.offlineAssets(saved)
  const module = document.head.querySelector('script[type="module"][src]')
  const entry = "https://offline.invalid/editor/__webwriter/local-packages/phet/widgets/webwriter-phet-simulation.js?revision=8"
  const attribute = "data-webwriter-original-package-entries"
  module.setAttribute(attribute, JSON.stringify(["https://offline.invalid/other.js", entry]))
  const declarations = reopened.constructor.offlineAssets(saved)
  check(declarations.every(({url}) => url.startsWith("https://offline.invalid/editor/__webwriter/local-packages/phet/sims/") &&
    url.endsWith("?revision=8")), "Offline keys must retain local package revisions")
  const manifest = document.createElement("script")
  manifest.type = "application/json"
  manifest.id = "webwriter-offline-assets"
  const embedded = {}
  for (const [index, {url, mimeType}] of assets.entries()) {
    const response = await fetch(url)
    check(response.ok, "Missing test asset")
    const bytes = await response.arrayBuffer()
    embedded[declarations[index].url] = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = reject
      reader.readAsDataURL(new Blob([bytes], {type: mimeType}))
    })
  }
  manifest.textContent = JSON.stringify(embedded)
  document.head.append(manifest)
  const onlineFetch = globalThis.fetch
  const requests = []
  globalThis.fetch = (url, options) => {
    requests.push(url)
    if (!url.startsWith("data:")) throw new Error("Unexpected network request")
    return onlineFetch(url, options)
  }
  try {
    document.body.append(saved)
    same((await readSimulation(saved)).snapshot, springState, "Offline HTML restored the saved simulation")
    same(requests.length, assets.length, "Offline load uses the declared assets only")
    saved.lang = "en"
    saved.type = "trig-tour"
    await waitFor(() => saved.shadowRoot.querySelector("output")?.textContent.includes("offline"))
    same(requests.length, assets.length, "Unavailable simulations never try the network")
  }
  finally {
    globalThis.fetch = onlineFetch
    saved.remove()
    manifest.remove()
    module.removeAttribute(attribute)
  }
}

try {
  await run()
  await runPilots()
  await fetch("/test-result", {method: "POST", body: "{}"})
}
catch (error) {
  await fetch("/test-result", {method: "POST", body: JSON.stringify({error: error.stack ?? String(error)})})
}
