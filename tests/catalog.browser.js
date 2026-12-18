import "../widgets/webwriter-phet-simulation.js"
import catalog from "../sims/catalog.js"
import {drawerText, simulationTitle} from "../localization/drawer.js"

const {ids, versions} = await (await fetch("/test-simulations")).json()
// A checkpoint of each simulation saved by version 2 of the package, and whether the current build restores it
// exactly, restores it while the model keeps moving, or refuses it. tools/README.md describes how they were captured.
const legacyCheckpoints = await (await fetch("/tests/legacy-checkpoints.json")).json()
const delay = ms => new Promise(resolve => setTimeout(resolve, ms))

function check(condition, message) {
  if (!condition) throw new Error(message)
}

function same(actual, expected, message) {
  check(JSON.stringify(actual) === JSON.stringify(expected),
    `${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`)
}

// Exercise authored model changes in addition to the common screen and
// preferences contract. Fields here are inputs the original sim lets users edit.
const controls = {
  "acid-base-solutions": ["my-solution", "weak"],
  "area-builder": ["explore", "grid"],
  "atomic-interactions": ["atomic-interactions", "forcesExpanded"],
  "balloons-and-static-electricity": ["balloons", "wallVisible"],
  "blackbody-spectrum": ["spectrum", "graphValuesVisible"],
  "build-a-fraction": ["build-a-fraction", "leftLevels"],
  "build-an-atom": ["atom", "elementName"],
  "calculus-grapher": ["derivative", "controls", "grid"],
  "capacitor-lab-basics": ["light-bulb", "controls", "electricField"],
  "center-and-variability": ["median", "controls", "playAreaMedian"],
  "charges-and-fields": ["charges-and-fields", "controls", "grid"],
  "circuit-construction-kit-ac": ["lab", "controls", "showLabels"],
  "circuit-construction-kit-ac-virtual-lab": ["lab", "controls", "showLabels"],
  "collision-lab": ["intro", "controls", "paths"],
  "color-vision": ["single-bulb", "bulbs", "filterVisible"],
  "curve-fitting": ["curve-fitting", "controls", "values"],
  "diffusion": ["diffusion", "controls", "centerOfMass"],
  "energy-forms-and-changes": ["systems", "controls", "energySymbols"],
  "energy-skate-park-basics": ["playground", "controls", "grid"],
  "expression-exchange": ["basics", "accordion1"],
  "faradays-law": ["induction", "fieldLines"],
  "fraction-matcher": ["mixed-numbers", "timer"],
  "fractions-equality": ["equality-lab", "numberLine"],
  "fractions-intro": ["game", "leftLevels"],
  "fractions-mixed-numbers": ["intro", "showMixed"],
  "gene-expression-essentials": ["mrna-production", "negativeEnabled"],
  "graphing-quadratics": ["explore", "controls", "graphVisible"],
  "gravity-force-lab": ["gravity-force", "constantSize"],
  "gravity-force-lab-basics": ["gravity-force", "distance"],
  "hookes-law": ["intro", "valuesVisible"],
  "isotopes-and-atomic-mass": ["isotopes", "symbolExpanded"],
  "make-a-ten": ["explore", "hideSum"],
  "masses-and-springs": ["lab", "naturalLength"],
  "masses-and-springs-basics": ["stretch", "rulerVisible"],
  "molarity": ["solution", "values"],
  "molecules-and-light": ["molecules", "emitter"],
  "neuron": ["neuron", "charges"],
  "normal-modes": ["two-dimensions", "springs"],
  "pendulum-lab": ["lab", "controls", "velocityVisible"],
  "plinko-probability": ["lab", "showTheoretical"],
  "projectile-motion": ["intro", "airResistance"],
  "proportion-playground": ["explore", "scenes", "necklace", "both"],
  "rutherford-scattering": ["rutherford-atom", "traces"],
  "states-of-matter": ["atomic-interactions", "forcesExpanded"],
  "states-of-matter-basics": ["phase-changes", "diagram"],
  "under-pressure": ["under-pressure", "grid"],
  "wave-interference": ["diffraction", "laser"],
  "waves-intro": ["water", "controls", "showGraph"],
}

async function waitFor(read) {
  for (let attempt = 0; attempt < 125; attempt++) {
    if (read()) return
    await delay(40)
  }
  throw new Error("The widget did not reach the expected state.")
}

async function initialState(widget) {
  const status = widget.shadowRoot.querySelector("output")
  // Up to 30 seconds: simulations that render with WebGL start slowly in a software renderer.
  for (let attempt = 0; attempt < 750; attempt++) {
    if (!status.hidden) throw new Error(status.textContent)
    try {
      return await widget.getSimulationState()
    }
    catch {
      await delay(40)
    }
  }
  throw new Error("The state bridge did not connect.")
}

async function verify(type) {
  const widget = document.createElement("webwriter-phet-simulation")
  widget.type = type
  widget.setAttribute("audio", "muted")
  // Trig Tour checks the fallback for a language without a translation.
  const language = type === "trig-tour" ? "qaa" : "de"
  widget.lang = language
  const block = document.createElement("script")
  block.type = "application/json"
  block.slot = "data"
  block.dataset.simulation = type
  block.textContent = "null"
  widget.append(block)
  document.body.append(widget)
  try {
    const {snapshot, preferences} = await initialState(widget)
    const screens = Object.keys(snapshot.screens)
    check(snapshot.build.startsWith(`${type}@${versions[type]}-webwriter.`), `Unexpected build ID ${snapshot.build}`)
    check(snapshot.schemaVersion === 1 && screens.length > 0, "Invalid checkpoint")
    same(preferences.enabledScreens, screens, "All screens are enabled by default")
    same(preferences.audio, "muted", "Audio preference")
    if (language === "qaa") same(preferences.locale, "en", "Unsupported language uses English")
    const state = structuredClone(snapshot)
    const target = screens.at(-1)
    state.activeScreen = target
    const control = controls[type]
    const container = data => control?.slice(0, -1).reduce((object, key) => object?.[key], data.screens)
    const key = control?.at(-1)
    const readControl = data => container(data)?.[key]
    const oldValue = readControl(snapshot)
    if (control) {
      check(typeof oldValue === "boolean", "Missing editable control in checkpoint")
      container(state)[key] = !oldValue
    }
    const targetState = state.screens[target]
    const circuit = type.startsWith("circuit-construction-kit-")
    if (circuit) {
      targetState.playback.playing = false
      targetState.vertices = [[330, 180], [510, 180], [510, 320], [330, 320]]
        .map(position => ({position, voltage: 0}))
      targetState.elements = [["battery", 9], ["wire", null], ["resistor", 10], ["wire", null]]
        .map(([kind, parameters], start) => ({kind, start, end: (start + 1) % 4, parameters, current: 0, history: null}))
    }

    block.textContent = JSON.stringify(state)
    const applied = await widget.getSimulationState()
    check(widget.shadowRoot.querySelector("output").hidden, widget.shadowRoot.querySelector("output").textContent)
    same(applied.snapshot.activeScreen, target, "Restore selected screen")
    same(readControl(applied.snapshot), readControl(state), "Restore model control")
    if (circuit) {
      const topology = ({kind, start, end, parameters}) => ({kind, start, end, parameters})
      same(applied.snapshot.screens[target].elements.map(topology), targetState.elements.map(topology), "Restore a closed circuit")
    }
    same(applied.preferences, preferences, "Restoring state preserves preferences")

    for (const [key, option] of Object.entries(widget.options.preferences.controls)) {
      if (key === "audio" || key === "colorProfile") continue
      if (option.type === "checkbox") widget.toggleAttribute(option.attribute, !preferences[key])
      else if (option.type === "number") widget.setAttribute(option.attribute, preferences[key] === option.min ? option.max : option.min)
      else {
        const choice = option.options.find(choice => choice.value !== String(preferences[key]))
        if (!choice) continue
        widget.setAttribute(option.attribute, choice.value)
      }
      const changed = await widget.getSimulationState()
      same(String(changed.preferences[key]), String(widget[key]), `Apply ${key} preference`)
      check(changed.preferences[key] !== preferences[key], `The ${key} preference did not change`)
      widget.removeAttribute(option.attribute)
    }

    if (screens.length > 1) {
      const screenOption = widget.options.screens.controls.enabledScreens
      same(screenOption.options.map(screen => screen.value), screens, "Published screen options")
      widget.setAttribute(screenOption.attribute, JSON.stringify([screens[0]]))
      const hidden = await widget.getSimulationState()
      same(hidden.preferences.enabledScreens, [screens[0]], "Screen selection")
      same(hidden.snapshot.activeScreen, screens[0], "A hidden screen cannot remain active")
      same(Object.keys(hidden.snapshot.screens), screens, "Hidden screens retain state")
      widget.removeAttribute(screenOption.attribute)
    }

    block.textContent = "null"
    const reset = await widget.getSimulationState()
    check(widget.shadowRoot.querySelector("output").hidden, widget.shadowRoot.querySelector("output").textContent)
    same(readControl(reset.snapshot), oldValue, "Removing checkpoint restores initial model control")
    same(reset.preferences.enabledScreens, screens, "Restored available screens")
    same(block.textContent, "null", "Reader must not overwrite authored state")

    const legacy = legacyCheckpoints[type]
    if (legacy) {
      const status = widget.shadowRoot.querySelector("output")
      block.textContent = JSON.stringify(legacy.snapshot)
      const loaded = await widget.getSimulationState()
      if (legacy.restores === "exact") {
        check(status.hidden, status.textContent)
        same({...loaded.snapshot, build: legacy.snapshot.build}, legacy.snapshot, `Restore a checkpoint of ${legacy.snapshot.build}`)
      }
      else if (type === "plinko-probability" && legacy.restores === "moving") {
        // Lab advances the ball creation timer on every frame, even when no balls are dropping.
        check(status.hidden, status.textContent)
        const lab = loaded.snapshot.screens.lab
        check(lab.elapsed >= legacy.snapshot.screens.lab.elapsed && lab.elapsed <= 0.2, "Plinko ball timer")
        const screens = {...loaded.snapshot.screens, lab: {...lab, elapsed: legacy.snapshot.screens.lab.elapsed}}
        same({...loaded.snapshot, build: legacy.snapshot.build, screens}, legacy.snapshot, "Restore Plinko except for its running timer")
      }
      else if (legacy.restores === "moving") {
        // The model moves on after the restore, so only its screens, fields and discrete choices can match exactly.
        const fields = data => Object.entries(data.screens).map(([id, screen]) => [id, Object.keys(screen)])
        check(status.hidden, status.textContent)
        same([loaded.snapshot.activeScreen, readControl(loaded.snapshot), fields(loaded.snapshot)],
          [legacy.snapshot.activeScreen, readControl(legacy.snapshot), fields(legacy.snapshot)],
          `Restore a checkpoint of ${legacy.snapshot.build}`)
      }
      else {
        // The widget keeps showing the simulation as it was and says why it ignored the checkpoint.
        const title = simulationTitle(type, language, catalog[type])
        await waitFor(() => !status.hidden)
        same(status.textContent, drawerText("The saved state comes from another version of {0} and was not restored.", language)
          .replace("{0}", title), `Note for a checkpoint of ${legacy.snapshot.build}`)
        same([loaded.snapshot.activeScreen, readControl(loaded.snapshot)], [reset.snapshot.activeScreen, oldValue],
          `A checkpoint of ${legacy.snapshot.build} changed the simulation`)
        check(widget.shadowRoot.querySelector("iframe")?.isConnected, "The simulation frame disappeared")
      }
      block.textContent = "null"
      await widget.getSimulationState()
    }
  }
  finally {
    widget.remove()
  }
}

const errors = []
for (const id of ids) {
  try { await verify(id) }
  catch (error) { errors.push(`${id}: ${error.message}`) }
}
await fetch("/test-result", {
  method: "POST",
  body: JSON.stringify({error: errors.length ? errors.join("\n") : undefined}),
})
