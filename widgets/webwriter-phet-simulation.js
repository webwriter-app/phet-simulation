import {adapters, defaultType} from "../sims/adapters.js"
import catalog from "../sims/catalog.js"
import {canonicalLocale, drawerText, matchSimulationLocale, simulationTitle} from "../localization/drawer.js"
const interactionSaveDelay = 650
const playbackSaveInterval = 10000
const playbackCheckpointBudget = 64 * 1024 // characters per second

const snapshotSelector = ':scope > script[type="application/json"][slot="data"]:not([src])'
const simulationType = element => element.getAttribute("type") ?? defaultType
const preferenceAttributes = ["lang", "color-profile", "audio", "region-and-culture", ...[...adapters.values()].flatMap(adapter => [
  adapter.screenAttribute, ...Object.values(adapter.preferences ?? {}).map(option => option.attribute),
].filter(Boolean))]
const choices = (values) => values.map(([value, label]) => ({value, label}))
const regionNames = {
  usa: "United States", africa: "Africa", africaModest: "Africa (modest dress)", asia: "Asia",
  latinAmerica: "Latin America", oceania: "Oceania", random: "Random",
}

function readJSON(value) {
  return value === null ? null : JSON.parse(value)
}

function languageChoices(locales, language) {
  const labels = new Intl.DisplayNames([language], {type: "language"})
  return locales.map(value => {
    let label = value
    try { label = labels.of(canonicalLocale(value)) ?? value }
    catch { /* Keep the original label for a nonstandard locale code. */ }
    return {value, label}
  })
}

function frameLocales(html) {
  // Use the locales actually bundled with this build, including any PhET
  // fallback translations. The catalog can list different release locales.
  const metadata = html.match(/^window\.phet\.chipper\.localeData = (\{[^\r\n]*\});/m)
  return metadata ? Object.keys(JSON.parse(metadata[1])) : ["en"]
}

function frameSource(document, simulation, locale) {
  // Some upstream controls read their strings only during construction.
  const initialLocale = JSON.stringify(locale).replaceAll("<", "\\u003c")
  const source = simulation.replace("window.phet.chipper.locale = 'en';",
    () => `window.phet.chipper.locale = ${initialLocale};`)
  const nonce = document.querySelector("script[nonce]")?.nonce
  if (!nonce) return source

  // The sandboxed document inherits WebWriter's CSP. Its bundled scripts use
  // the same nonce as the widget modules authorized by the document.
  const parsed = new DOMParser().parseFromString(source, "text/html")
  for (const script of parsed.scripts) script.setAttribute("nonce", nonce)
  return "<!doctype html>" + parsed.documentElement.outerHTML
}

/**
 * Embeds one PhET science or math simulation, chosen by `type`; the snippets show every ID.
 * Leave out its data block (or write `null` in it, as the keplers-laws snippet does): while the author uses the
 * simulation, the widget saves the experiment there itself.
 * `<type>-screens` (keplers-laws: `enabled-screens`) limits the screens learners can open to a JSON array of the IDs
 * its type lists, such as `pendulum-lab-screens='["intro","lab"]'`; missing or without a valid ID: all. A simulation
 * without such an attribute has a single screen.
 * An attribute described as "<type>: …" belongs to that simulation only; other simulations ignore it.
 * Preferences apply to every screen. A missing boolean preference is off; any other missing or invalid one keeps the
 * simulation's default.
 * The frame is 420px high and at least 460px wide; an inline style such as `style="height: 560px"` changes that.
 *
 * @data {schemas/checkpoint.schema.json} - Checkpoints the widget saves, one per simulation type the author has used, marked `data-simulation="<type>"` (unmarked for keplers-laws). Never write or edit one.
 *
 * @attr {string} type - Simulation ID, such as "pendulum-lab"; the snippets show all. Missing: keplers-laws. An unknown ID shows a message instead.
 * @attr {string} lang - Simulation language, a BCP 47 tag such as "de" or "pt-BR". Missing: the nearest lang of the document. The closest bundled translation applies, else English.
 * @attr {string} locale - Legacy alias of lang, read only when lang is missing. Write lang.
 * @attr {"enabled" | "muted"} audio - "muted" turns the sound off. Missing: "enabled".
 * @attr {"default" | "projector"} color-profile - "projector" uses light backgrounds, in atomic-interactions, blackbody-spectrum, charges-and-fields, coulombs-law, diffusion, faradays-electromagnetic-lab, gas-properties, gases-intro, generator, gravity-and-orbits, keplers-laws, magnet-and-compass, magnets-and-electromagnets, models-of-the-hydrogen-atom, molecule-shapes, molecule-shapes-basics, my-solar-system, rutherford-scattering, states-of-matter and states-of-matter-basics only; other simulations ignore it. Missing: "default".
 * @attr {"usa" | "africa" | "africaModest" | "asia" | "latinAmerica" | "oceania" | "random"} region-and-culture - Region and culture of the people shown, in area-model-algebra, area-model-multiplication, arithmetic*, balancing-act, center-and-variability, energy-skate-park, energy-skate-park-basics, forces-and-motion-basics, graphing-lines*, graphing-slope-intercept*, mean-share-and-balance, number-line-distance*, number-line-integers* (*: also "random").
 * @attr {("first-law" | "second-law" | "third-law" | "all-laws")[]} enabled-screens - keplers-laws: screens learners can open.
 * @attr {("intro" | "my-solution")[]} acid-base-solutions-screens - acid-base-solutions: screens learners can open.
 * @attr {("single-atom" | "multiple-atoms" | "decay-rate")[]} alpha-decay-screens - alpha-decay: screens learners can open.
 * @attr {("explore" | "game")[]} area-builder-screens - area-builder: screens learners can open.
 * @attr {("explore" | "generic" | "variables" | "game")[]} area-model-algebra-screens - area-model-algebra: screens learners can open.
 * @attr {("multiply" | "partition")[]} area-model-introduction-screens - area-model-introduction: screens learners can open.
 * @attr {("explore" | "generic" | "game")[]} area-model-multiplication-screens - area-model-multiplication: screens learners can open.
 * @attr {("multiply" | "factor" | "divide")[]} arithmetic-screens - arithmetic: screens learners can open.
 * @attr {("intro" | "balance-lab" | "game")[]} balancing-act-screens - balancing-act: screens learners can open.
 * @attr {("intro" | "equations" | "game")[]} balancing-chemical-equations-screens - balancing-chemical-equations: screens learners can open.
 * @attr {("concentration" | "beers-law")[]} beers-law-lab-screens - beers-law-lab: screens learners can open.
 * @attr {("intro" | "prisms" | "more-tools")[]} bending-light-screens - bending-light: screens learners can open.
 * @attr {("single-atom" | "multiple-atoms" | "decay-rates")[]} beta-decay-screens - beta-decay: screens learners can open.
 * @attr {("build-a-fraction" | "mixed-numbers" | "lab")[]} build-a-fraction-screens - build-a-fraction: screens learners can open.
 * @attr {("single" | "multiple" | "playground")[]} build-a-molecule-screens - build-a-molecule: screens learners can open.
 * @attr {("decay" | "chart-intro")[]} build-a-nucleus-screens - build-a-nucleus: screens learners can open.
 * @attr {("atom" | "symbol" | "game")[]} build-an-atom-screens - build-an-atom: screens learners can open.
 * @attr {("compare" | "explore" | "lab" | "shapes" | "applications")[]} buoyancy-screens - buoyancy: screens learners can open.
 * @attr {("compare" | "explore")[]} buoyancy-basics-screens - buoyancy-basics: screens learners can open.
 * @attr {("derivative" | "integral" | "advanced" | "lab")[]} calculus-grapher-screens - calculus-grapher: screens learners can open.
 * @attr {("capacitance" | "light-bulb")[]} capacitor-lab-basics-screens - capacitor-lab-basics: screens learners can open.
 * @attr {("median" | "mean-and-median" | "variability")[]} center-and-variability-screens - center-and-variability: screens learners can open.
 * @attr {("ac-voltage" | "rlc" | "lab")[]} circuit-construction-kit-ac-screens - circuit-construction-kit-ac: screens learners can open.
 * @attr {("intro" | "lab")[]} circuit-construction-kit-dc-screens - circuit-construction-kit-dc: screens learners can open.
 * @attr {("intro" | "explore-1d" | "explore-2d" | "inelastic")[]} collision-lab-screens - collision-lab: screens learners can open.
 * @attr {("single-bulb" | "rgb-bulbs")[]} color-vision-screens - color-vision: screens learners can open.
 * @attr {("macro" | "atomic")[]} coulombs-law-screens - coulombs-law: screens learners can open.
 * @attr {("intro" | "compare" | "mystery")[]} density-screens - density: screens learners can open.
 * @attr {("intro" | "systems")[]} energy-forms-and-changes-screens - energy-forms-and-changes: screens learners can open.
 * @attr {("intro" | "measure" | "graphs" | "playground")[]} energy-skate-park-screens - energy-skate-park: screens learners can open.
 * @attr {("intro" | "friction" | "playground")[]} energy-skate-park-basics-screens - energy-skate-park-basics: screens learners can open.
 * @attr {("basics" | "numbers" | "variables" | "operations" | "solve-it")[]} equality-explorer-screens - equality-explorer: screens learners can open.
 * @attr {("basics" | "lab")[]} equality-explorer-basics-screens - equality-explorer-basics: screens learners can open.
 * @attr {("basics" | "explore" | "negatives" | "game")[]} expression-exchange-screens - expression-exchange: screens learners can open.
 * @attr {("bar-magnet" | "pickup-coil" | "electromagnet" | "transformer" | "generator")[]} faradays-electromagnetic-lab-screens - faradays-electromagnetic-lab: screens learners can open.
 * @attr {("net-force" | "motion" | "friction" | "acceleration")[]} forces-and-motion-basics-screens - forces-and-motion-basics: screens learners can open.
 * @attr {("discrete" | "wave-game" | "wave-packet")[]} fourier-making-waves-screens - fourier-making-waves: screens learners can open.
 * @attr {("fractions" | "mixed-numbers")[]} fraction-matcher-screens - fraction-matcher: screens learners can open.
 * @attr {("equality-lab" | "game")[]} fractions-equality-screens - fractions-equality: screens learners can open.
 * @attr {("intro" | "game" | "lab")[]} fractions-intro-screens - fractions-intro: screens learners can open.
 * @attr {("intro" | "game" | "lab")[]} fractions-mixed-numbers-screens - fractions-mixed-numbers: screens learners can open.
 * @attr {("patterns" | "numbers" | "equations" | "mystery")[]} function-builder-screens - function-builder: screens learners can open.
 * @attr {("patterns" | "mystery")[]} function-builder-basics-screens - function-builder-basics: screens learners can open.
 * @attr {("ideal" | "explore" | "energy" | "diffusion")[]} gas-properties-screens - gas-properties: screens learners can open.
 * @attr {("intro" | "laws")[]} gases-intro-screens - gases-intro: screens learners can open.
 * @attr {("gene-expression" | "mrna-production" | "multiple-cells")[]} gene-expression-essentials-screens - gene-expression-essentials: screens learners can open.
 * @attr {("lens" | "mirror")[]} geometric-optics-screens - geometric-optics: screens learners can open.
 * @attr {("lens" | "mirror")[]} geometric-optics-basics-screens - geometric-optics-basics: screens learners can open.
 * @attr {("slope" | "slope-intercept" | "point-slope" | "line-game")[]} graphing-lines-screens - graphing-lines: screens learners can open.
 * @attr {("explore" | "standard-form" | "vertex-form" | "focus-and-directrix")[]} graphing-quadratics-screens - graphing-quadratics: screens learners can open.
 * @attr {("slope-intercept" | "line-game")[]} graphing-slope-intercept-screens - graphing-slope-intercept: screens learners can open.
 * @attr {("model" | "to-scale")[]} gravity-and-orbits-screens - gravity-and-orbits: screens learners can open.
 * @attr {("waves" | "photons" | "layer-model")[]} greenhouse-effect-screens - greenhouse-effect: screens learners can open.
 * @attr {("intro" | "systems" | "energy")[]} hookes-law-screens - hookes-law: screens learners can open.
 * @attr {("isotopes" | "mixtures")[]} isotopes-and-atomic-mass-screens - isotopes-and-atomic-mass: screens learners can open.
 * @attr {("bar-magnet" | "electromagnet")[]} magnets-and-electromagnets-screens - magnets-and-electromagnets: screens learners can open.
 * @attr {("explore" | "adding" | "game")[]} make-a-ten-screens - make-a-ten: screens learners can open.
 * @attr {("intro" | "vectors" | "energy" | "lab")[]} masses-and-springs-screens - masses-and-springs: screens learners can open.
 * @attr {("stretch" | "bounce" | "lab")[]} masses-and-springs-basics-screens - masses-and-springs-basics: screens learners can open.
 * @attr {("level-out" | "distribute" | "fair-share" | "balance-point")[]} mean-share-and-balance-screens - mean-share-and-balance: screens learners can open.
 * @attr {("simple-diffusion" | "facilitated-diffusion" | "active-transport" | "playground")[]} membrane-transport-screens - membrane-transport: screens learners can open.
 * @attr {("spectra" | "energy-levels")[]} models-of-the-hydrogen-atom-screens - models-of-the-hydrogen-atom: screens learners can open.
 * @attr {("two-atoms" | "three-atoms" | "real-molecules")[]} molecule-polarity-screens - molecule-polarity: screens learners can open.
 * @attr {("model" | "real-molecules")[]} molecule-shapes-screens - molecule-shapes: screens learners can open.
 * @attr {("model" | "real-molecules")[]} molecule-shapes-basics-screens - molecule-shapes-basics: screens learners can open.
 * @attr {("intro" | "lab")[]} my-solar-system-screens - my-solar-system: screens learners can open.
 * @attr {("intro" | "lab")[]} natural-selection-screens - natural-selection: screens learners can open.
 * @attr {("one-dimension" | "two-dimensions")[]} normal-modes-screens - normal-modes: screens learners can open.
 * @attr {("compare" | "lab")[]} number-compare-screens - number-compare: screens learners can open.
 * @attr {("explore" | "generic")[]} number-line-distance-screens - number-line-distance: screens learners can open.
 * @attr {("explore" | "generic")[]} number-line-integers-screens - number-line-integers: screens learners can open.
 * @attr {("chips" | "net-worth" | "operations" | "generic")[]} number-line-operations-screens - number-line-operations: screens learners can open.
 * @attr {("intro" | "ten" | "twenty" | "sum" | "game")[]} number-pairs-screens - number-pairs: screens learners can open.
 * @attr {("ten" | "twenty" | "game" | "lab")[]} number-play-screens - number-play: screens learners can open.
 * @attr {("intro" | "energy" | "lab")[]} pendulum-lab-screens - pendulum-lab: screens learners can open.
 * @attr {("macro" | "micro" | "my-solution")[]} ph-scale-screens - ph-scale: screens learners can open.
 * @attr {("intro" | "lab")[]} plinko-probability-screens - plinko-probability: screens learners can open.
 * @attr {("variability" | "sources" | "measures" | "sampling")[]} projectile-data-lab-screens - projectile-data-lab: screens learners can open.
 * @attr {("intro" | "vectors" | "drag" | "lab")[]} projectile-motion-screens - projectile-motion: screens learners can open.
 * @attr {("explore" | "predict")[]} proportion-playground-screens - proportion-playground: screens learners can open.
 * @attr {("one-well" | "two-wells" | "many-wells" | "superposition")[]} quantum-bound-states-screens - quantum-bound-states: screens learners can open.
 * @attr {("coins" | "photons" | "spin" | "bloch-sphere")[]} quantum-measurement-screens - quantum-measurement: screens learners can open.
 * @attr {("discover" | "create")[]} ratio-and-proportion-screens - ratio-and-proportion: screens learners can open.
 * @attr {("sandwiches" | "molecules" | "game")[]} reactants-products-and-leftovers-screens - reactants-products-and-leftovers: screens learners can open.
 * @attr {("rutherford-atom" | "plum-pudding-atom")[]} rutherford-scattering-screens - rutherford-scattering: screens learners can open.
 * @attr {("single-source" | "measure" | "two-sources" | "reflection" | "air-pressure")[]} sound-waves-screens - sound-waves: screens learners can open.
 * @attr {("states" | "phase-changes" | "atomic-interactions")[]} states-of-matter-screens - states-of-matter: screens learners can open.
 * @attr {("states" | "phase-changes")[]} states-of-matter-basics-screens - states-of-matter-basics: screens learners can open.
 * @attr {("shopping" | "shopping-lab" | "racing-lab")[]} unit-rates-screens - unit-rates: screens learners can open.
 * @attr {("explore-1d" | "explore-2d" | "lab" | "equations")[]} vector-addition-screens - vector-addition: screens learners can open.
 * @attr {("waves" | "interference" | "slits" | "diffraction")[]} wave-interference-screens - wave-interference: screens learners can open.
 * @attr {("water" | "sound" | "light")[]} waves-intro-screens - waves-intro: screens learners can open.
 * @attr {boolean} abs-show-solvent - acid-base-solutions: shows the solvent molecules.
 * @attr {boolean} arithmetic-game-timer - arithmetic: turns on the game timer.
 * @attr {"0" | "1"} bce-initial-coefficient - balancing-chemical-equations: starting coefficient of each molecule.
 * @attr {"signFirst" | "signLast"} atom-charge-notation - build-an-atom: charge notation, "signFirst" (+2) or "signLast" (2+).
 * @attr {"liters" | "decimetersCubed"} buoyancy-volume-units - buoyancy: volume unit.
 * @attr {"true" | "false"} buoyancy-percent-submerged - buoyancy: "true" shows the percent submerged.
 * @attr {"liters" | "decimetersCubed"} buoyancy-basics-volume-units - buoyancy-basics: volume unit.
 * @attr {"true" | "false"} buoyancy-basics-percent-submerged - buoyancy-basics: "true" shows the percent submerged.
 * @attr {"x" | "t"} calculus-function-variable - calculus-grapher: variable of the graphed functions.
 * @attr {"lagrange" | "leibniz"} calculus-derivative-notation - calculus-grapher: derivative notation, "lagrange" (f′) or "leibniz" (df/dx, or df/dt with calculus-function-variable="t"); the function is always named f.
 * @attr {"noLine" | "dashedLine"} calculus-connect-discontinuities - calculus-grapher: how discontinuities are drawn.
 * @attr {boolean} calculus-show-values - calculus-grapher: shows values.
 * @attr {boolean} calculus-prediction-tool - calculus-grapher: adds the prediction tool.
 * @attr {"true" | "false"} calculus-original-function-checkbox - calculus-grapher: "true" shows the checkbox for the original function.
 * @attr {"LINE_PLOT" | "DOT_PLOT"} variability-plot-type - center-and-variability: plot type.
 * @attr {"5" | "10" | "15" | "20" | "25" | "30"} variability-max-kicks - center-and-variability: maximum number of kicks.
 * @attr {boolean} variability-show-outliers - center-and-variability: shows outliers.
 * @attr {"IEEE" | "IEC" | "BRITISH"} circuit-construction-kit-ac-schematic-standard - circuit-construction-kit-ac: schematic symbols.
 * @attr {"MAGNITUDE" | "SIGNED"} circuit-construction-kit-ac-ammeter-readout - circuit-construction-kit-ac: ammeter readout.
 * @attr {"IEEE" | "IEC" | "BRITISH"} circuit-construction-kit-ac-virtual-lab-schematic-standard - circuit-construction-kit-ac-virtual-lab: schematic symbols.
 * @attr {"MAGNITUDE" | "SIGNED"} circuit-construction-kit-ac-virtual-lab-ammeter-readout - circuit-construction-kit-ac-virtual-lab: ammeter readout.
 * @attr {"IEEE" | "IEC" | "BRITISH"} circuit-construction-kit-dc-schematic-standard - circuit-construction-kit-dc: schematic symbols.
 * @attr {"MAGNITUDE" | "SIGNED"} circuit-construction-kit-dc-ammeter-readout - circuit-construction-kit-dc: ammeter readout.
 * @attr {"IEEE" | "IEC" | "BRITISH"} circuit-construction-kit-dc-virtual-lab-schematic-standard - circuit-construction-kit-dc-virtual-lab: schematic symbols.
 * @attr {"MAGNITUDE" | "SIGNED"} circuit-construction-kit-dc-virtual-lab-ammeter-readout - circuit-construction-kit-dc-virtual-lab: ammeter readout.
 * @attr {"liters" | "decimetersCubed"} density-volume-units - density: volume unit.
 * @attr {"METERS_PER_SECOND_SQUARED" | "NEWTONS_PER_KILOGRAM"} energy-skate-park-acceleration-units - energy-skate-park: acceleration unit, m/s² or N/kg.
 * @attr {boolean} energy-skate-park-show-patterns - energy-skate-park: shows patterns.
 * @attr {"METERS_PER_SECOND_SQUARED" | "NEWTONS_PER_KILOGRAM"} energy-skate-park-basics-acceleration-units - energy-skate-park-basics: acceleration unit, m/s² or N/kg.
 * @attr {boolean} energy-skate-park-basics-show-patterns - energy-skate-park-basics: shows patterns.
 * @attr {"G" | "T"} faradays-electromagnetic-lab-magnetic-units - faradays-electromagnetic-lab: magnetic field unit, gauss or tesla.
 * @attr {"electron" | "conventional"} faradays-electromagnetic-lab-current-flow - faradays-electromagnetic-lab: current direction shown.
 * @attr {"true" | "false"} faradays-electromagnetic-lab-earth-checkbox - faradays-electromagnetic-lab: "true" offers the Earth checkbox.
 * @attr {"western" | "eastern"} faradays-electromagnetic-lab-earth-hemisphere - faradays-electromagnetic-lab: Earth hemisphere.
 * @attr {"blueRed" | "purpleOrange"} forces-puller-colors - forces-and-motion-basics: puller colors.
 * @attr {"true" | "false"} gas-properties-pressure-noise - gas-properties: "true" turns on pressure noise.
 * @attr {"true" | "false"} gases-intro-pressure-noise - gases-intro: "true" turns on pressure noise.
 * @attr {"G" | "T"} generator-magnetic-units - generator: magnetic field unit, gauss or tesla.
 * @attr {"electron" | "conventional"} generator-current-flow - generator: current direction shown.
 * @attr {"direct" | "indirect"} geometric-optics-focal-length-control - geometric-optics: focal length control.
 * @attr {"true" | "false"} geometric-optics-2f-points-checkbox - geometric-optics: "true" offers the 2F points checkbox.
 * @attr {"true" | "false"} geometric-optics-cueing-arrows - geometric-optics: "true" shows cueing arrows.
 * @attr {"direct" | "indirect"} geometric-optics-basics-focal-length-control - geometric-optics-basics: focal length control.
 * @attr {"true" | "false"} geometric-optics-basics-2f-points-checkbox - geometric-optics-basics: "true" offers the 2F points checkbox.
 * @attr {"true" | "false"} geometric-optics-basics-cueing-arrows - geometric-optics-basics: "true" shows cueing arrows.
 * @attr {"KELVIN" | "CELSIUS" | "FAHRENHEIT"} greenhouse-temperature-units - greenhouse-effect: temperature unit.
 * @attr {"true" | "false"} greenhouse-cueing-arrows - greenhouse-effect: "true" shows cueing arrows.
 * @attr {boolean} more-orbital-data - keplers-laws: shows more orbital data.
 * @attr {"G" | "T"} magnet-and-compass-magnetic-units - magnet-and-compass: magnetic field unit, gauss or tesla.
 * @attr {"true" | "false"} magnet-and-compass-earth-checkbox - magnet-and-compass: "true" offers the Earth checkbox.
 * @attr {"western" | "eastern"} magnet-and-compass-earth-hemisphere - magnet-and-compass: Earth hemisphere.
 * @attr {"G" | "T"} magnets-and-electromagnets-magnetic-units - magnets-and-electromagnets: magnetic field unit, gauss or tesla.
 * @attr {"electron" | "conventional"} magnets-and-electromagnets-current-flow - magnets-and-electromagnets: current direction shown.
 * @attr {"true" | "false"} magnets-and-electromagnets-earth-checkbox - magnets-and-electromagnets: "true" offers the Earth checkbox.
 * @attr {"western" | "eastern"} magnets-and-electromagnets-earth-hemisphere - magnets-and-electromagnets: Earth hemisphere.
 * @attr {"true" | "false"} membrane-animate-lipids - membrane-transport: "true" animates the lipids.
 * @attr {"true" | "false"} membrane-glucose-metabolism - membrane-transport: "true" turns on glucose metabolism.
 * @attr {"true" | "false"} membrane-stereo-crossing-sounds - membrane-transport: "true" turns on stereo crossing sounds.
 * @attr {"positiveToNegative" | "negativeToPositive"} polarity-dipole-direction - molecule-polarity: dipole direction.
 * @attr {"blueWhiteRed" | "rainbow"} polarity-surface-color - molecule-polarity: surface colors.
 * @attr {boolean} molecule-shapes-outer-lone-pairs - molecule-shapes: shows outer lone pairs.
 * @attr {"shown" | "hidden"} number-compare-lab-ones - number-compare: ones on the Lab screen.
 * @attr {boolean} number-compare-auto-hear - number-compare: reads numbers aloud automatically.
 * @attr {boolean} number-compare-second-language-enabled - number-compare: offers a second spoken language.
 * @attr {string} number-compare-second-language - number-compare: second spoken language, a locale the simulation bundles, such as "es". Needs number-compare-second-language-enabled.
 * @attr {"directedDistance" | "displacement"} number-line-distance-terminology - number-line-distance: terminology.
 * @attr {boolean} number-pairs-auto-hear - number-pairs: reads numbers aloud automatically.
 * @attr {boolean} number-pairs-second-language-enabled - number-pairs: offers a second spoken language.
 * @attr {string} number-pairs-second-language - number-pairs: second spoken language, a locale the simulation bundles, such as "es". Needs number-pairs-second-language-enabled.
 * @attr {"true" | "false"} number-pairs-primary-language - number-pairs: "true" uses the primary spoken language.
 * @attr {"numberBond" | "barModel"} number-pairs-model - number-pairs: number model.
 * @attr {boolean} number-pairs-sum-on-top - number-pairs: puts the sum on top.
 * @attr {boolean} number-play-auto-hear - number-play: reads numbers aloud automatically.
 * @attr {boolean} number-play-second-language-enabled - number-play: offers a second spoken language.
 * @attr {string} number-play-second-language - number-play: second spoken language, a locale the simulation bundles, such as "es". Needs number-play-second-language-enabled.
 * @attr {"true" | "false"} number-play-primary-language - number-play: "true" uses the primary spoken language.
 * @attr {"true" | "false"} number-play-lab-ones - number-play: "true" shows the ones on the Lab screen.
 * @attr {number} number-play-quantity-time - number-play: seconds each quantity is shown, 0.1 to 2.
 * @attr {"true" | "false"} ph-scale-auto-fill - ph-scale: "true" fills solutions automatically.
 * @attr {"true" | "false"} ph-scale-basics-auto-fill - ph-scale-basics: "true" fills solutions automatically.
 * @attr {boolean} projectile-data-lab-generate-data - projectile-data-lab: generates data automatically.
 * @attr {"speed" | "angle" | "none"} projectile-data-lab-launch-sound - projectile-data-lab: what the launch sound follows, or none.
 * @attr {"true" | "false"} projectile-data-lab-landing-sound - projectile-data-lab: "true" plays a landing sound.
 * @attr {"true" | "false"} projectile-data-lab-type-affects-speed - projectile-data-lab: "true" lets the projectile type affect its speed.
 * @attr {"binWidth" | "totalBins"} projectile-data-lab-histogram-bins - projectile-data-lab: histogram bins set by bin width or by number of bins.
 * @attr {boolean} projectile-data-lab-show-standard-error - projectile-data-lab: shows the standard error.
 * @attr {boolean} projectile-sampling-distributions-generate-data - projectile-sampling-distributions: generates data automatically.
 * @attr {"speed" | "angle" | "none"} projectile-sampling-distributions-launch-sound - projectile-sampling-distributions: what the launch sound follows, or none.
 * @attr {"true" | "false"} projectile-sampling-distributions-landing-sound - projectile-sampling-distributions: "true" plays a landing sound.
 * @attr {"shapeLayer" | "shapeUnique"} quadrilateral-sound-design - quadrilateral: sound design, layered or unique per shape.
 * @attr {boolean} quadrilateral-loop-sound-tracks - quadrilateral: keeps the sound tracks playing.
 * @attr {"shown" | "hidden"} quantum-phase-checkbox - quantum-bound-states: phase checkbox.
 * @attr {boolean} quantum-coin-toss-hide-classical-coins - quantum-coin-toss: hides the classical coins at the start.
 * @attr {boolean} quantum-measurement-hide-classical-coins - quantum-measurement: hides the classical coins at the start.
 * @attr {boolean} quantum-measurement-show-global-phase - quantum-measurement: shows the global phase.
 * @attr {"signed" | "unsigned"} vector-addition-angle-convention - vector-addition: angle convention.
 * @attr {"signed" | "unsigned"} vector-addition-equations-angle-convention - vector-addition-equations: angle convention.
 *
 * @fires optionschange - Bubbles when the settings WebWriter offers change, such as after the simulation loads or the language changes; WebWriter then reads `options` again.
 */
export class WebWriterPhetSimulation extends HTMLElement {
  static observedAttributes = ["type", "locale", "contenteditable", ...preferenceAttributes]

  static optionGroups = {
    simulation: {label: "Simulation"},
    screens: {label: "Screens"},
    preferences: {label: "Preferences"},
  }

  static {
    const names = new Set([...adapters.values()].flatMap(adapter => Object.keys(adapter.preferences ?? {})))
    for (const name of names) {
      Object.defineProperty(this.prototype, name, {get() { return this.#preferenceOptionValue(name) }})
    }
  }

  #frame
  #frameType
  #status
  #window
  #port
  #readyTimer
  #capabilities
  #requests = new Map()
  #nextRequest = 0
  #scheduled = false
  #applyRevision = 0
  #lastSnapshot = null
  #lastPreferences
  #authoredObserver = new MutationObserver(() => this.#scheduleApply())
  #visibilityObserver
  #visible = false
  #saveDelay
  #saveTimer
  #saveRevision = 0
  #switchingPort
  #drawerLocale
  #simulationChoices

  constructor() {
    super()
    const shadow = this.attachShadow({mode: "open"})
    shadow.innerHTML = `
      <style>
        :host { display: block; min-width: 460px; height: 420px; min-height: 300px; }
        div { display: flex; flex-direction: column; height: 100%; }
        iframe { flex: 1 1 0; min-height: 0; border: 0; width: 100%; }
        output { display: block; padding: .4em .65em; font: inherit; }
        output[hidden] { display: none; }
      </style>
      <div><output role="status" hidden></output></div>
    `
    this.#status = shadow.querySelector("output")
  }

  connectedCallback() {
    this.#window = this.ownerDocument.defaultView
    this.#window.addEventListener("message", this.#onFrameReady)
    this.#authoredObserver.observe(this, {
      subtree: true, childList: true, characterData: true, attributes: true,
      attributeFilter: ["slot", "type", "src", "data-simulation"],
    })
    for (let ancestor = this.parentElement; ancestor; ancestor = ancestor.parentElement) {
      this.#authoredObserver.observe(ancestor, {attributes: true, attributeFilter: ["lang"]})
    }
    this.#visibilityObserver = new IntersectionObserver(([entry]) => {
      if (!this.isConnected || this.#visible === entry.isIntersecting) return
      this.#visible = entry.isIntersecting
      this.#onVisibilityChange()
    })
    this.#visibilityObserver.observe(this)
    this.ownerDocument.addEventListener("visibilitychange", this.#onVisibilityChange)
    this.#scheduleApply()
  }

  disconnectedCallback() {
    this.#authoredObserver.disconnect()
    this.#visibilityObserver.disconnect()
    this.#visible = false
    this.ownerDocument.removeEventListener("visibilitychange", this.#onVisibilityChange)
    this.#window.removeEventListener("message", this.#onFrameReady)
    this.#unmountSimulation()
    this.#window = undefined
  }

  attributeChangedCallback(name, oldValue, value) {
    if (oldValue === value || !this.isConnected) return
    if (name === "contenteditable") {
      this.#scheduleSave()
      this.#refreshOptions()
    }
    else this.#scheduleApply()
  }

  /** For an offline export: of the simulations that `sims/bundled.js` loads, keep only the selected one. */
  static offlineImports(element) {
    const type = simulationType(element)
    return [{
      importer: "../sims/bundled.js",
      keep: adapters.has(type) ? [`./${type}.js`] : [],
    }]
  }

  /**
   * The simulation ID from the `type` attribute, or "keplers-laws" when it is missing. Setting it writes the attribute.
   * @type {string}
   */
  get type() {
    return simulationType(this)
  }

  set type(value) {
    this.setAttribute("type", value)
  }

  get #adapter() {
    return adapters.get(this.type)
  }

  /**
   * Screen IDs that learners can open: the valid IDs of the screen attribute, or all screens when it is missing,
   * empty or invalid. Empty until the simulation has loaded.
   * @type {string[]}
   */
  get enabledScreens() {
    const screenIds = this.#capabilities?.screens.map(screen => screen.value) ?? []
    const attribute = this.#adapter?.screenAttribute
    if (screenIds.length < 2 || !attribute) return screenIds
    let values
    try {
      values = readJSON(this.getAttribute(attribute))
    }
    catch {
      // Treat an unreadable screen list as the default.
    }
    const valid = Array.isArray(values) ? [...new Set(values.filter(value => screenIds.includes(value)))] : []
    return valid.length ? valid : [...screenIds]
  }

  get #language() {
    return this.getAttribute("lang") ?? this.getAttribute("locale") ??
      this.parentElement?.closest("[lang]")?.getAttribute("lang") ?? "en"
  }

  /** Groups of WebWriter's settings for the widget (simulation, screens, preferences), labeled in the document language. */
  get optionGroups() {
    return Object.fromEntries(Object.entries(WebWriterPhetSimulation.optionGroups).map(([key, {label}]) =>
      [key, {label: drawerText(label, this.#language)}]))
  }

  /**
   * "projector" when the `color-profile` attribute says so, otherwise "default".
   * @type {"default" | "projector"}
   */
  get colorProfile() {
    return this.getAttribute("color-profile") === "projector" ? "projector" : "default"
  }

  /**
   * "muted" when the `audio` attribute says so, otherwise "enabled".
   * @type {"enabled" | "muted"}
   */
  get audio() {
    return this.getAttribute("audio") === "muted" ? "muted" : "enabled"
  }

  /**
   * The region and culture in effect: the `region-and-culture` attribute when the loaded simulation supports
   * that value, otherwise the simulation's default. Undefined until the simulation has loaded.
   * @type {string | undefined}
   */
  get regionAndCulture() {
    const region = this.getAttribute("region-and-culture")
    return this.#capabilities?.regions?.includes(region) ? region : this.#capabilities?.defaults.regionAndCulture
  }

  /**
   * The settings WebWriter shows for the widget, keyed by name, each naming the attribute it writes: simulation,
   * color profile and audio, plus region and culture, enabled screens and the simulation's own preferences
   * when the loaded simulation offers them. Disabled while the widget is not editable.
   */
  get options() {
    const language = this.#language
    const locale = canonicalLocale(language)
    const translate = text => drawerText(text, language, this.type)
    if (this.#simulationChoices?.locale !== language) {
      const titles = Object.entries(catalog).map(([type, title]) => [type, simulationTitle(type, language, title)])
      const collator = new Intl.Collator(locale)
      this.#simulationChoices = {locale: language, options: choices(titles.sort((a, b) => collator.compare(a[1], b[1])))}
    }
    const disabled = !this.isContentEditable
    const adapter = this.#adapter
    const projector = this.#capabilities?.colorProfiles.includes("projector")
    const options = {
      type: {
        label: translate("Simulation"), attribute: "type", group: "simulation",
        type: "select", options: this.#simulationChoices.options, disabled,
      },
      colorProfile: {
        label: translate("Color profile"), attribute: "color-profile", group: "preferences",
        type: "select", disabled: disabled || !projector,
        options: choices([["default", translate("Default")], ["projector", translate("Projector")]]),
      },
      audio: {
        label: translate("Audio"), attribute: "audio", group: "preferences", type: "select", disabled,
        options: choices([["enabled", translate("Enabled")], ["muted", translate("Muted")]]),
      },
    }
    const loading = disabled || !this.#capabilities
    const regions = this.#capabilities?.regions ?? []
    if (regions.length > 1) {
      options.regionAndCulture = {
        label: translate("Region and culture"), attribute: "region-and-culture", group: "preferences", type: "select", disabled,
        options: choices(regions.map(region => [region, translate(regionNames[region] ?? region)])),
      }
    }
    const screens = this.#capabilities?.screens ?? []
    if (adapter?.screenAttribute && screens.length > 1) {
      options.enabledScreens = {
        label: translate("Enabled screens"), attribute: adapter.screenAttribute, group: "screens",
        type: "select", control: "tree", multiple: true, options: screens, disabled: loading,
        description: translate("Choose the screens learners can open. Clearing the selection enables all screens."),
      }
    }
    for (const [name, option] of Object.entries(adapter?.preferences ?? {})) {
      const optionChoices = option.runtimeLocales ? languageChoices(this.#capabilities?.locales ?? [], locale) :
        option.options?.map(choice => ({...choice, label: translate(choice.label)}))
      options[name] = {
        ...option, label: translate(option.label), ...(optionChoices ? {options: optionChoices} : {}),
        group: "preferences", disabled: loading,
      }
    }
    return options
  }

  /**
   * Reads the live model and preferences without editing the document. Resolves to
   * `{snapshot, preferences, playing}`, where `snapshot` has the checkpoint format. Rejects while the simulation
   * is loading, when it does not respond, or when the type has no bundled simulation.
   */
  async getSimulationState() {
    // Queue authored changes even if their mutation observer has not run yet.
    this.#scheduleApply()
    await Promise.resolve()
    if (!this.#adapter) throw new Error("This simulation does not provide checkpoints.")
    if (this.#frameType !== this.type) throw new Error("The simulation is still loading.")
    return this.#request("read")
  }

  #mountSimulation() {
    this.#unmountSimulation()
    const type = this.#frameType = this.type
    this.#setStatus("")
    this.#refreshOptions()
    if (!Object.hasOwn(catalog, type)) {
      this.#setStatus(this.#statusText("Choose a PhET simulation from the Simulation setting."))
      return
    }
    const adapter = this.#adapter
    if (!adapter) {
      this.#setStatus(this.#statusText("{0} is not included in this build.", simulationTitle(type, this.#language, catalog[type])))
      return
    }

    const iframe = this.ownerDocument.createElement("iframe")
    iframe.title = simulationTitle(type, this.#drawerLocale, catalog[type])
    iframe.allowFullscreen = true
    iframe.sandbox.add("allow-scripts", "allow-popups", "allow-popups-to-escape-sandbox")
    this.#frame = iframe
    this.#status.after(iframe)

    this.#readyTimer = this.#window.setTimeout(() => {
      this.#setStatus(this.#statusText("{0} did not start. Reload the document to try again.", iframe.title))
    }, 20000)
    adapter.load().then(({default: simulation}) => {
      if (iframe === this.#frame && type === this.type) {
        const html = typeof simulation === "function" ? simulation() : simulation
        iframe.srcdoc = frameSource(this.ownerDocument, html, matchSimulationLocale(this.#language, frameLocales(html)))
      }
    }).catch(error => {
      if (iframe !== this.#frame) return
      this.#window.clearTimeout(this.#readyTimer)
      this.#setStatus(error?.name === "OfflineImportError"
        ? this.#statusText("{0} is not included in this offline document.", iframe.title)
        : this.#statusText("{0} could not be loaded.", iframe.title))
    })
  }

  #unmountSimulation() {
    this.#scheduleSave()
    this.#window.clearTimeout(this.#readyTimer)
    this.#closePort()
    this.#frame?.remove()
    this.#frame = undefined
    this.#frameType = undefined
  }

  #onFrameReady = event => {
    const bridge = this.#adapter?.bridge
    if (!bridge || this.#frameType !== this.type) return
    if (this.#port || event.source !== this.#frame?.contentWindow || event.origin !== "null" ||
        event.data?.bridge !== bridge || event.data.type !== "ready") return

    const channel = new MessageChannel()
    this.#port = channel.port1
    channel.port1.onmessage = ({data}) => {
      if (this.#port !== channel.port1) return
      if (this.#switchingPort && !this.#requests.has(data?.id)) return
      if (data?.type === "connected") {
        this.#window.clearTimeout(this.#readyTimer)
        this.#capabilities = data.capabilities
        this.#setStatus("")
        this.#refreshOptions()
        this.#scheduleApply()
      }
      else if (data?.type === "input-start") {
        this.#scheduleSave()
      }
      else if (data?.type === "input-end" && this.isContentEditable) {
        // Focusing the frame lets WebWriter capture the widget through shadow
        // focus. Wait until the gesture ends since capture can scroll it into view.
        if (this.shadowRoot.activeElement !== this.#frame) this.#frame.focus({preventScroll: true})
        this.#scheduleSave(interactionSaveDelay)
      }
      else if (data?.type === "screens") {
        this.#capabilities.screens = data.screens
        this.#refreshOptions()
      }
      else {
        const pending = this.#requests.get(data?.id)
        if (!pending) return
        this.#requests.delete(data.id)
        this.#window.clearTimeout(pending.timer)
        if (data.error) pending.reject(new Error(data.error))
        else pending.resolve(data.value)
      }
    }
    // An opaque-origin frame requires a wildcard target. The source and the
    // one-time handshake above bind the private port to this iframe.
    event.source.postMessage({bridge, type: "connect"}, "*", [channel.port2])
  }

  #closePort() {
    this.#port?.close()
    this.#port = undefined
    this.#switchingPort = undefined
    this.#capabilities = undefined
    this.#lastPreferences = undefined
    this.#lastSnapshot = null
    for (const pending of this.#requests.values()) {
      this.#window.clearTimeout(pending.timer)
      pending.reject(new Error("The simulation disconnected."))
    }
    this.#requests.clear()
  }

  #request(type, value) {
    if (!this.#capabilities) return Promise.reject(new Error("The simulation is still loading."))
    const id = ++this.#nextRequest
    return new Promise((resolve, reject) => {
      const timer = this.#window.setTimeout(() => {
        this.#requests.delete(id)
        reject(new Error("The simulation did not respond."))
      }, 5000)
      this.#requests.set(id, {resolve, reject, timer})
      this.#port.postMessage({id, type, value})
    })
  }

  #onVisibilityChange = () => {
    if (!this.#switchingPort) this.#scheduleSave(this.#saveDelay)
  }

  #canSave() {
    return this.isConnected && this.isContentEditable && this.#capabilities &&
      this.#visible && !this.ownerDocument.hidden
  }

  #scheduleSave(delay) {
    const revision = ++this.#saveRevision
    this.#window?.clearTimeout(this.#saveTimer)
    this.#saveDelay = delay
    if (delay !== undefined && this.#canSave()) {
      this.#saveTimer = this.#window.setTimeout(() => void this.#saveSnapshot(revision), delay)
    }
  }

  async #saveSnapshot(revision, switching = false) {
    const type = this.#frameType
    const canSave = () => revision === this.#saveRevision && this.#frameType === type &&
      (switching ? this.isConnected && this.isContentEditable && this.#capabilities : this.#canSave())
    if (!canSave()) return
    const authored = this.#readSnapshot(type)
    if (switching && authored !== this.#lastSnapshot) return
    try {
      const {snapshot, playing} = await (switching ? this.#request("read") : this.getSimulationState())
      // Undo, redo, remote edits and newer input invalidate a pending read.
      if (!canSave() || authored !== this.#readSnapshot(type)) return
      const serialized = JSON.stringify(snapshot).replaceAll("<", "\\u003c")
      if (serialized !== (authored ?? this.#capabilities.initialSnapshot)) {
        this.#lastSnapshot = serialized
        this.#writeSnapshot(serialized, type)
      }
      // Large experiments (for example, accumulated detector hits) should not
      // fill undo history with several megabytes every ten seconds.
      const interval = Math.max(playbackSaveInterval, 1000 * serialized.length / playbackCheckpointBudget)
      if (type === this.type) this.#scheduleSave(playing ? interval : undefined)
    }
    catch {
      if (revision === this.#saveRevision && type === this.type) this.#scheduleSave()
    }
  }

  #flushBeforeSwitch() {
    if (this.#saveDelay !== interactionSaveDelay || !this.isContentEditable || !this.#capabilities) return false
    const port = this.#switchingPort = this.#port
    this.#scheduleSave()
    void this.#saveSnapshot(this.#saveRevision, true).finally(() => {
      if (this.#switchingPort !== port) return
      this.#switchingPort = undefined
      this.#scheduleApply()
    })
    return true
  }

  #readSnapshot(type) {
    const value = this.#snapshotBlock(type)?.textContent.trim()
    return !value || value === "null" ? null : value
  }

  #snapshotBlock(type = this.type) {
    return [...this.querySelectorAll(snapshotSelector)]
      .find(block => (block.getAttribute("data-simulation") ?? defaultType) === type)
  }

  #writeSnapshot(snapshot, type) {
    const existing = this.#snapshotBlock(type)
    const block = existing ?? this.ownerDocument.createElement("script")
    if (block.childNodes.length === 1 && block.firstChild.nodeType === Node.TEXT_NODE) {
      block.firstChild.data = snapshot
    }
    else block.textContent = snapshot
    if (!existing) {
      block.type = "application/json"
      block.slot = "data"
      if (type !== defaultType) block.setAttribute("data-simulation", type)
      this.append(block)
    }
  }

  #preferenceOptionValue(name) {
    const option = this.#adapter?.preferences?.[name]
    if (!option) return undefined
    if (option.type === Boolean) return this.hasAttribute(option.attribute)
    const attribute = this.getAttribute(option.attribute)
    const fallback = this.#capabilities?.defaults[name]
    if (option.type === "number") {
      const value = attribute?.trim() ? Number(attribute) : NaN
      return Number.isFinite(value) && value >= option.min && value <= option.max ? value : fallback ?? null
    }
    if (option.runtimeLocales ? this.#capabilities?.locales.includes(attribute) :
      option.options.some(choice => choice.value === attribute)) return attribute
    return fallback == null ? null : String(fallback)
  }

  #readPreferences() {
    const defaults = this.#capabilities.defaults
    return JSON.stringify({
      ...defaults,
      enabledScreens: this.enabledScreens,
      locale: matchSimulationLocale(this.#language, this.#capabilities.locales),
      colorProfile: this.#capabilities.colorProfiles.includes(this.colorProfile) ?
        this.colorProfile : defaults.colorProfile,
      audio: this.audio,
      ...(this.#capabilities.regions?.length > 1 ? {regionAndCulture: this.regionAndCulture} : {}),
      ...Object.fromEntries(Object.keys(this.#adapter.preferences ?? {}).map(name => {
        const value = this.#preferenceOptionValue(name)
        return [name, typeof defaults[name] === "number" ? Number(value) :
          typeof defaults[name] === "boolean" ? value === true || value === "true" : value]
      })),
    })
  }

  #scheduleApply() {
    if (this.#scheduled || !this.isConnected) return
    this.#scheduled = true
    queueMicrotask(() => {
      this.#scheduled = false
      if (!this.isConnected || this.#switchingPort) return
      const language = this.#language
      if (language !== this.#drawerLocale) {
        this.#drawerLocale = language
        if (this.#frame && this.#frameType === this.type) {
          this.#frame.title = simulationTitle(this.type, language, catalog[this.type])
        }
        this.#refreshOptions()
      }
      if (this.#frameType !== this.type) {
        if (this.#flushBeforeSwitch()) return
        this.#mountSimulation()
      }
      if (!this.#capabilities) return
      const snapshot = this.#readSnapshot()
      const preferences = this.#readPreferences()
      if (snapshot === this.#lastSnapshot && preferences === this.#lastPreferences) return
      this.#scheduleSave()
      const port = this.#port
      const changes = []
      if (preferences !== this.#lastPreferences) {
        this.#lastPreferences = preferences
        changes.push(this.#request("apply", {preferences: JSON.parse(preferences)}))
      }
      if (snapshot !== this.#lastSnapshot) {
        this.#lastSnapshot = snapshot
        try {
          changes.push(this.#request("apply", {snapshot: readJSON(snapshot)}))
        }
        catch {
          changes.push(Promise.reject(new Error(this.#statusText("The saved simulation snapshot is invalid."))))
        }
      }
      const revision = ++this.#applyRevision
      Promise.allSettled(changes).then(results => {
        if (port !== this.#port || revision !== this.#applyRevision) return
        const failure = results.find(result => result.status === "rejected")
        this.#setStatus(failure?.reason.message ?? "")
      })
    })
  }

  #setStatus(message) {
    this.#status.textContent = message
    this.#status.hidden = !message
  }

  #statusText(message, title) {
    const text = drawerText(message, this.#language)
    return title === undefined ? text : text.replace("{0}", () => title)
  }

  #refreshOptions() {
    this.dispatchEvent(new Event("optionschange", {bubbles: true}))
  }
}

customElements.define("webwriter-phet-simulation", WebWriterPhetSimulation)
