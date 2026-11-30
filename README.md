<!-- webwriter:metadata:start -->
# PhET Simulations (`@webwriter/phet-simulation@2.2.2`)
[License: MIT AND GPL-3.0-only AND CC-BY-NC-4.0](LICENSE) · Version 2.2.2 · `npm install @webwriter/phet-simulation`

Explore science and mathematics through interactive PhET simulations.
<!-- webwriter:metadata:end -->

<!-- webwriter:manual:start -->
Simulations by [PhET Interactive Simulations](https://phet.colorado.edu/), University of Colorado Boulder. [USAGE.md](USAGE.md) covers editing and licensing.
<!-- webwriter:manual:end -->

<!-- webwriter:reference:start -->
## Usage
Each widget is a custom element with a script. From a CDN:

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@webwriter/phet-simulation/widgets/webwriter-phet-simulation.js"></script>
<webwriter-phet-simulation></webwriter-phet-simulation>
```

With a bundler, run `npm install @webwriter/phet-simulation` and import `@webwriter/phet-simulation/widgets/webwriter-phet-simulation.js`.

## `WebWriterPhetSimulation` (`<webwriter-phet-simulation>`)

Embeds one PhET science or math simulation, chosen by `type`; the snippets show every ID.
Leave out its data block (or write `null` in it, as the keplers-laws snippet does): while the author uses the
simulation, the widget saves the experiment there itself.
`<type>-screens` (keplers-laws: `enabled-screens`) limits the screens learners can open to a JSON array of the IDs
its type lists, such as `pendulum-lab-screens='["intro","lab"]'`; missing or without a valid ID: all. A simulation
without such an attribute has a single screen.
An attribute described as "<type>: …" belongs to that simulation only; other simulations ignore it.
Preferences apply to every screen. A missing boolean preference is off; any other missing or invalid one keeps the
simulation's default.
The frame is 420px high and at least 460px wide; an inline style such as `style="height: 560px"` changes that.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `type` | `string` | Simulation ID, such as "pendulum-lab"; the snippets show all. Missing: keplers-laws. An unknown ID shows a message instead. | - |
| `locale` | `string` | Legacy alias of lang, read only when lang is missing. Write lang. | - |
| `lang` | `string` | Simulation language, a BCP 47 tag such as "de" or "pt-BR". Missing: the nearest lang of the document. The closest bundled translation applies, else English. | - |
| `audio` | `"enabled" \| "muted"` | "muted" turns the sound off. Missing: "enabled". | - |
| `color-profile` | `"default" \| "projector"` | "projector" uses light backgrounds, in atomic-interactions, blackbody-spectrum, charges-and-fields, coulombs-law, diffusion, faradays-electromagnetic-lab, gas-properties, gases-intro, generator, gravity-and-orbits, keplers-laws, magnet-and-compass, magnets-and-electromagnets, models-of-the-hydrogen-atom, molecule-shapes, molecule-shapes-basics, my-solar-system, rutherford-scattering, states-of-matter and states-of-matter-basics only; other simulations ignore it. Missing: "default". | - |
| `region-and-culture` | `"usa" \| "africa" \| "africaModest" \| "asia" \| "latinAmerica" \| "oceania" \| "random"` | Region and culture of the people shown, in area-model-algebra, area-model-multiplication, arithmetic*, balancing-act, center-and-variability, energy-skate-park, energy-skate-park-basics, forces-and-motion-basics, graphing-lines*, graphing-slope-intercept*, mean-share-and-balance, number-line-distance*, number-line-integers* (*: also "random"). | - |
| `enabled-screens` | `("first-law" \| "second-law" \| "third-law" \| "all-laws")[]` | keplers-laws: screens learners can open. | - |
| `acid-base-solutions-screens` | `("intro" \| "my-solution")[]` | acid-base-solutions: screens learners can open. | - |
| `alpha-decay-screens` | `("single-atom" \| "multiple-atoms" \| "decay-rate")[]` | alpha-decay: screens learners can open. | - |
| `area-builder-screens` | `("explore" \| "game")[]` | area-builder: screens learners can open. | - |
| `area-model-algebra-screens` | `("explore" \| "generic" \| "variables" \| "game")[]` | area-model-algebra: screens learners can open. | - |
| `area-model-introduction-screens` | `("multiply" \| "partition")[]` | area-model-introduction: screens learners can open. | - |
| `area-model-multiplication-screens` | `("explore" \| "generic" \| "game")[]` | area-model-multiplication: screens learners can open. | - |
| `arithmetic-screens` | `("multiply" \| "factor" \| "divide")[]` | arithmetic: screens learners can open. | - |
| `balancing-act-screens` | `("intro" \| "balance-lab" \| "game")[]` | balancing-act: screens learners can open. | - |
| `balancing-chemical-equations-screens` | `("intro" \| "equations" \| "game")[]` | balancing-chemical-equations: screens learners can open. | - |
| `beers-law-lab-screens` | `("concentration" \| "beers-law")[]` | beers-law-lab: screens learners can open. | - |
| `bending-light-screens` | `("intro" \| "prisms" \| "more-tools")[]` | bending-light: screens learners can open. | - |
| `beta-decay-screens` | `("single-atom" \| "multiple-atoms" \| "decay-rates")[]` | beta-decay: screens learners can open. | - |
| `build-a-fraction-screens` | `("build-a-fraction" \| "mixed-numbers" \| "lab")[]` | build-a-fraction: screens learners can open. | - |
| `build-a-molecule-screens` | `("single" \| "multiple" \| "playground")[]` | build-a-molecule: screens learners can open. | - |
| `build-a-nucleus-screens` | `("decay" \| "chart-intro")[]` | build-a-nucleus: screens learners can open. | - |
| `build-an-atom-screens` | `("atom" \| "symbol" \| "game")[]` | build-an-atom: screens learners can open. | - |
| `buoyancy-screens` | `("compare" \| "explore" \| "lab" \| "shapes" \| "applications")[]` | buoyancy: screens learners can open. | - |
| `buoyancy-basics-screens` | `("compare" \| "explore")[]` | buoyancy-basics: screens learners can open. | - |
| `calculus-grapher-screens` | `("derivative" \| "integral" \| "advanced" \| "lab")[]` | calculus-grapher: screens learners can open. | - |
| `capacitor-lab-basics-screens` | `("capacitance" \| "light-bulb")[]` | capacitor-lab-basics: screens learners can open. | - |
| `center-and-variability-screens` | `("median" \| "mean-and-median" \| "variability")[]` | center-and-variability: screens learners can open. | - |
| `circuit-construction-kit-ac-screens` | `("ac-voltage" \| "rlc" \| "lab")[]` | circuit-construction-kit-ac: screens learners can open. | - |
| `circuit-construction-kit-dc-screens` | `("intro" \| "lab")[]` | circuit-construction-kit-dc: screens learners can open. | - |
| `collision-lab-screens` | `("intro" \| "explore-1d" \| "explore-2d" \| "inelastic")[]` | collision-lab: screens learners can open. | - |
| `color-vision-screens` | `("single-bulb" \| "rgb-bulbs")[]` | color-vision: screens learners can open. | - |
| `coulombs-law-screens` | `("macro" \| "atomic")[]` | coulombs-law: screens learners can open. | - |
| `density-screens` | `("intro" \| "compare" \| "mystery")[]` | density: screens learners can open. | - |
| `energy-forms-and-changes-screens` | `("intro" \| "systems")[]` | energy-forms-and-changes: screens learners can open. | - |
| `energy-skate-park-screens` | `("intro" \| "measure" \| "graphs" \| "playground")[]` | energy-skate-park: screens learners can open. | - |
| `energy-skate-park-basics-screens` | `("intro" \| "friction" \| "playground")[]` | energy-skate-park-basics: screens learners can open. | - |
| `equality-explorer-screens` | `("basics" \| "numbers" \| "variables" \| "operations" \| "solve-it")[]` | equality-explorer: screens learners can open. | - |
| `equality-explorer-basics-screens` | `("basics" \| "lab")[]` | equality-explorer-basics: screens learners can open. | - |
| `expression-exchange-screens` | `("basics" \| "explore" \| "negatives" \| "game")[]` | expression-exchange: screens learners can open. | - |
| `faradays-electromagnetic-lab-screens` | `("bar-magnet" \| "pickup-coil" \| "electromagnet" \| "transformer" \| "generator")[]` | faradays-electromagnetic-lab: screens learners can open. | - |
| `forces-and-motion-basics-screens` | `("net-force" \| "motion" \| "friction" \| "acceleration")[]` | forces-and-motion-basics: screens learners can open. | - |
| `fourier-making-waves-screens` | `("discrete" \| "wave-game" \| "wave-packet")[]` | fourier-making-waves: screens learners can open. | - |
| `fraction-matcher-screens` | `("fractions" \| "mixed-numbers")[]` | fraction-matcher: screens learners can open. | - |
| `fractions-equality-screens` | `("equality-lab" \| "game")[]` | fractions-equality: screens learners can open. | - |
| `fractions-intro-screens` | `("intro" \| "game" \| "lab")[]` | fractions-intro: screens learners can open. | - |
| `fractions-mixed-numbers-screens` | `("intro" \| "game" \| "lab")[]` | fractions-mixed-numbers: screens learners can open. | - |
| `function-builder-screens` | `("patterns" \| "numbers" \| "equations" \| "mystery")[]` | function-builder: screens learners can open. | - |
| `function-builder-basics-screens` | `("patterns" \| "mystery")[]` | function-builder-basics: screens learners can open. | - |
| `gas-properties-screens` | `("ideal" \| "explore" \| "energy" \| "diffusion")[]` | gas-properties: screens learners can open. | - |
| `gases-intro-screens` | `("intro" \| "laws")[]` | gases-intro: screens learners can open. | - |
| `gene-expression-essentials-screens` | `("gene-expression" \| "mrna-production" \| "multiple-cells")[]` | gene-expression-essentials: screens learners can open. | - |
| `geometric-optics-screens` | `("lens" \| "mirror")[]` | geometric-optics: screens learners can open. | - |
| `geometric-optics-basics-screens` | `("lens" \| "mirror")[]` | geometric-optics-basics: screens learners can open. | - |
| `graphing-lines-screens` | `("slope" \| "slope-intercept" \| "point-slope" \| "line-game")[]` | graphing-lines: screens learners can open. | - |
| `graphing-quadratics-screens` | `("explore" \| "standard-form" \| "vertex-form" \| "focus-and-directrix")[]` | graphing-quadratics: screens learners can open. | - |
| `graphing-slope-intercept-screens` | `("slope-intercept" \| "line-game")[]` | graphing-slope-intercept: screens learners can open. | - |
| `gravity-and-orbits-screens` | `("model" \| "to-scale")[]` | gravity-and-orbits: screens learners can open. | - |
| `greenhouse-effect-screens` | `("waves" \| "photons" \| "layer-model")[]` | greenhouse-effect: screens learners can open. | - |
| `hookes-law-screens` | `("intro" \| "systems" \| "energy")[]` | hookes-law: screens learners can open. | - |
| `isotopes-and-atomic-mass-screens` | `("isotopes" \| "mixtures")[]` | isotopes-and-atomic-mass: screens learners can open. | - |
| `magnets-and-electromagnets-screens` | `("bar-magnet" \| "electromagnet")[]` | magnets-and-electromagnets: screens learners can open. | - |
| `make-a-ten-screens` | `("explore" \| "adding" \| "game")[]` | make-a-ten: screens learners can open. | - |
| `masses-and-springs-screens` | `("intro" \| "vectors" \| "energy" \| "lab")[]` | masses-and-springs: screens learners can open. | - |
| `masses-and-springs-basics-screens` | `("stretch" \| "bounce" \| "lab")[]` | masses-and-springs-basics: screens learners can open. | - |
| `mean-share-and-balance-screens` | `("level-out" \| "distribute" \| "fair-share" \| "balance-point")[]` | mean-share-and-balance: screens learners can open. | - |
| `membrane-transport-screens` | `("simple-diffusion" \| "facilitated-diffusion" \| "active-transport" \| "playground")[]` | membrane-transport: screens learners can open. | - |
| `models-of-the-hydrogen-atom-screens` | `("spectra" \| "energy-levels")[]` | models-of-the-hydrogen-atom: screens learners can open. | - |
| `molecule-polarity-screens` | `("two-atoms" \| "three-atoms" \| "real-molecules")[]` | molecule-polarity: screens learners can open. | - |
| `molecule-shapes-screens` | `("model" \| "real-molecules")[]` | molecule-shapes: screens learners can open. | - |
| `molecule-shapes-basics-screens` | `("model" \| "real-molecules")[]` | molecule-shapes-basics: screens learners can open. | - |
| `my-solar-system-screens` | `("intro" \| "lab")[]` | my-solar-system: screens learners can open. | - |
| `natural-selection-screens` | `("intro" \| "lab")[]` | natural-selection: screens learners can open. | - |
| `normal-modes-screens` | `("one-dimension" \| "two-dimensions")[]` | normal-modes: screens learners can open. | - |
| `number-compare-screens` | `("compare" \| "lab")[]` | number-compare: screens learners can open. | - |
| `number-line-distance-screens` | `("explore" \| "generic")[]` | number-line-distance: screens learners can open. | - |
| `number-line-integers-screens` | `("explore" \| "generic")[]` | number-line-integers: screens learners can open. | - |
| `number-line-operations-screens` | `("chips" \| "net-worth" \| "operations" \| "generic")[]` | number-line-operations: screens learners can open. | - |
| `number-pairs-screens` | `("intro" \| "ten" \| "twenty" \| "sum" \| "game")[]` | number-pairs: screens learners can open. | - |
| `number-play-screens` | `("ten" \| "twenty" \| "game" \| "lab")[]` | number-play: screens learners can open. | - |
| `pendulum-lab-screens` | `("intro" \| "energy" \| "lab")[]` | pendulum-lab: screens learners can open. | - |
| `ph-scale-screens` | `("macro" \| "micro" \| "my-solution")[]` | ph-scale: screens learners can open. | - |
| `plinko-probability-screens` | `("intro" \| "lab")[]` | plinko-probability: screens learners can open. | - |
| `projectile-data-lab-screens` | `("variability" \| "sources" \| "measures" \| "sampling")[]` | projectile-data-lab: screens learners can open. | - |
| `projectile-motion-screens` | `("intro" \| "vectors" \| "drag" \| "lab")[]` | projectile-motion: screens learners can open. | - |
| `proportion-playground-screens` | `("explore" \| "predict")[]` | proportion-playground: screens learners can open. | - |
| `quantum-bound-states-screens` | `("one-well" \| "two-wells" \| "many-wells" \| "superposition")[]` | quantum-bound-states: screens learners can open. | - |
| `quantum-measurement-screens` | `("coins" \| "photons" \| "spin" \| "bloch-sphere")[]` | quantum-measurement: screens learners can open. | - |
| `ratio-and-proportion-screens` | `("discover" \| "create")[]` | ratio-and-proportion: screens learners can open. | - |
| `reactants-products-and-leftovers-screens` | `("sandwiches" \| "molecules" \| "game")[]` | reactants-products-and-leftovers: screens learners can open. | - |
| `rutherford-scattering-screens` | `("rutherford-atom" \| "plum-pudding-atom")[]` | rutherford-scattering: screens learners can open. | - |
| `sound-waves-screens` | `("single-source" \| "measure" \| "two-sources" \| "reflection" \| "air-pressure")[]` | sound-waves: screens learners can open. | - |
| `states-of-matter-screens` | `("states" \| "phase-changes" \| "atomic-interactions")[]` | states-of-matter: screens learners can open. | - |
| `states-of-matter-basics-screens` | `("states" \| "phase-changes")[]` | states-of-matter-basics: screens learners can open. | - |
| `unit-rates-screens` | `("shopping" \| "shopping-lab" \| "racing-lab")[]` | unit-rates: screens learners can open. | - |
| `vector-addition-screens` | `("explore-1d" \| "explore-2d" \| "lab" \| "equations")[]` | vector-addition: screens learners can open. | - |
| `wave-interference-screens` | `("waves" \| "interference" \| "slits" \| "diffraction")[]` | wave-interference: screens learners can open. | - |
| `waves-intro-screens` | `("water" \| "sound" \| "light")[]` | waves-intro: screens learners can open. | - |
| `abs-show-solvent` | `boolean` | acid-base-solutions: shows the solvent molecules. | - |
| `arithmetic-game-timer` | `boolean` | arithmetic: turns on the game timer. | - |
| `bce-initial-coefficient` | `"0" \| "1"` | balancing-chemical-equations: starting coefficient of each molecule. | - |
| `atom-charge-notation` | `"signFirst" \| "signLast"` | build-an-atom: charge notation, "signFirst" (+2) or "signLast" (2+). | - |
| `buoyancy-volume-units` | `"liters" \| "decimetersCubed"` | buoyancy: volume unit. | - |
| `buoyancy-percent-submerged` | `"true" \| "false"` | buoyancy: "true" shows the percent submerged. | - |
| `buoyancy-basics-volume-units` | `"liters" \| "decimetersCubed"` | buoyancy-basics: volume unit. | - |
| `buoyancy-basics-percent-submerged` | `"true" \| "false"` | buoyancy-basics: "true" shows the percent submerged. | - |
| `calculus-function-variable` | `"x" \| "t"` | calculus-grapher: variable of the graphed functions. | - |
| `calculus-derivative-notation` | `"lagrange" \| "leibniz"` | calculus-grapher: derivative notation, "lagrange" (f′) or "leibniz" (df/dx, or df/dt with calculus-function-variable="t"); the function is always named f. | - |
| `calculus-connect-discontinuities` | `"noLine" \| "dashedLine"` | calculus-grapher: how discontinuities are drawn. | - |
| `calculus-show-values` | `boolean` | calculus-grapher: shows values. | - |
| `calculus-prediction-tool` | `boolean` | calculus-grapher: adds the prediction tool. | - |
| `calculus-original-function-checkbox` | `"true" \| "false"` | calculus-grapher: "true" shows the checkbox for the original function. | - |
| `variability-plot-type` | `"LINE_PLOT" \| "DOT_PLOT"` | center-and-variability: plot type. | - |
| `variability-max-kicks` | `"5" \| "10" \| "15" \| "20" \| "25" \| "30"` | center-and-variability: maximum number of kicks. | - |
| `variability-show-outliers` | `boolean` | center-and-variability: shows outliers. | - |
| `circuit-construction-kit-ac-schematic-standard` | `"IEEE" \| "IEC" \| "BRITISH"` | circuit-construction-kit-ac: schematic symbols. | - |
| `circuit-construction-kit-ac-ammeter-readout` | `"MAGNITUDE" \| "SIGNED"` | circuit-construction-kit-ac: ammeter readout. | - |
| `circuit-construction-kit-ac-virtual-lab-schematic-standard` | `"IEEE" \| "IEC" \| "BRITISH"` | circuit-construction-kit-ac-virtual-lab: schematic symbols. | - |
| `circuit-construction-kit-ac-virtual-lab-ammeter-readout` | `"MAGNITUDE" \| "SIGNED"` | circuit-construction-kit-ac-virtual-lab: ammeter readout. | - |
| `circuit-construction-kit-dc-schematic-standard` | `"IEEE" \| "IEC" \| "BRITISH"` | circuit-construction-kit-dc: schematic symbols. | - |
| `circuit-construction-kit-dc-ammeter-readout` | `"MAGNITUDE" \| "SIGNED"` | circuit-construction-kit-dc: ammeter readout. | - |
| `circuit-construction-kit-dc-virtual-lab-schematic-standard` | `"IEEE" \| "IEC" \| "BRITISH"` | circuit-construction-kit-dc-virtual-lab: schematic symbols. | - |
| `circuit-construction-kit-dc-virtual-lab-ammeter-readout` | `"MAGNITUDE" \| "SIGNED"` | circuit-construction-kit-dc-virtual-lab: ammeter readout. | - |
| `density-volume-units` | `"liters" \| "decimetersCubed"` | density: volume unit. | - |
| `energy-skate-park-acceleration-units` | `"METERS_PER_SECOND_SQUARED" \| "NEWTONS_PER_KILOGRAM"` | energy-skate-park: acceleration unit, m/s² or N/kg. | - |
| `energy-skate-park-show-patterns` | `boolean` | energy-skate-park: shows patterns. | - |
| `energy-skate-park-basics-acceleration-units` | `"METERS_PER_SECOND_SQUARED" \| "NEWTONS_PER_KILOGRAM"` | energy-skate-park-basics: acceleration unit, m/s² or N/kg. | - |
| `energy-skate-park-basics-show-patterns` | `boolean` | energy-skate-park-basics: shows patterns. | - |
| `faradays-electromagnetic-lab-magnetic-units` | `"G" \| "T"` | faradays-electromagnetic-lab: magnetic field unit, gauss or tesla. | - |
| `faradays-electromagnetic-lab-current-flow` | `"electron" \| "conventional"` | faradays-electromagnetic-lab: current direction shown. | - |
| `faradays-electromagnetic-lab-earth-checkbox` | `"true" \| "false"` | faradays-electromagnetic-lab: "true" offers the Earth checkbox. | - |
| `faradays-electromagnetic-lab-earth-hemisphere` | `"western" \| "eastern"` | faradays-electromagnetic-lab: Earth hemisphere. | - |
| `forces-puller-colors` | `"blueRed" \| "purpleOrange"` | forces-and-motion-basics: puller colors. | - |
| `gas-properties-pressure-noise` | `"true" \| "false"` | gas-properties: "true" turns on pressure noise. | - |
| `gases-intro-pressure-noise` | `"true" \| "false"` | gases-intro: "true" turns on pressure noise. | - |
| `generator-magnetic-units` | `"G" \| "T"` | generator: magnetic field unit, gauss or tesla. | - |
| `generator-current-flow` | `"electron" \| "conventional"` | generator: current direction shown. | - |
| `geometric-optics-focal-length-control` | `"direct" \| "indirect"` | geometric-optics: focal length control. | - |
| `geometric-optics-2f-points-checkbox` | `"true" \| "false"` | geometric-optics: "true" offers the 2F points checkbox. | - |
| `geometric-optics-cueing-arrows` | `"true" \| "false"` | geometric-optics: "true" shows cueing arrows. | - |
| `geometric-optics-basics-focal-length-control` | `"direct" \| "indirect"` | geometric-optics-basics: focal length control. | - |
| `geometric-optics-basics-2f-points-checkbox` | `"true" \| "false"` | geometric-optics-basics: "true" offers the 2F points checkbox. | - |
| `geometric-optics-basics-cueing-arrows` | `"true" \| "false"` | geometric-optics-basics: "true" shows cueing arrows. | - |
| `greenhouse-temperature-units` | `"KELVIN" \| "CELSIUS" \| "FAHRENHEIT"` | greenhouse-effect: temperature unit. | - |
| `greenhouse-cueing-arrows` | `"true" \| "false"` | greenhouse-effect: "true" shows cueing arrows. | - |
| `more-orbital-data` | `boolean` | keplers-laws: shows more orbital data. | - |
| `magnet-and-compass-magnetic-units` | `"G" \| "T"` | magnet-and-compass: magnetic field unit, gauss or tesla. | - |
| `magnet-and-compass-earth-checkbox` | `"true" \| "false"` | magnet-and-compass: "true" offers the Earth checkbox. | - |
| `magnet-and-compass-earth-hemisphere` | `"western" \| "eastern"` | magnet-and-compass: Earth hemisphere. | - |
| `magnets-and-electromagnets-magnetic-units` | `"G" \| "T"` | magnets-and-electromagnets: magnetic field unit, gauss or tesla. | - |
| `magnets-and-electromagnets-current-flow` | `"electron" \| "conventional"` | magnets-and-electromagnets: current direction shown. | - |
| `magnets-and-electromagnets-earth-checkbox` | `"true" \| "false"` | magnets-and-electromagnets: "true" offers the Earth checkbox. | - |
| `magnets-and-electromagnets-earth-hemisphere` | `"western" \| "eastern"` | magnets-and-electromagnets: Earth hemisphere. | - |
| `membrane-animate-lipids` | `"true" \| "false"` | membrane-transport: "true" animates the lipids. | - |
| `membrane-glucose-metabolism` | `"true" \| "false"` | membrane-transport: "true" turns on glucose metabolism. | - |
| `membrane-stereo-crossing-sounds` | `"true" \| "false"` | membrane-transport: "true" turns on stereo crossing sounds. | - |
| `polarity-dipole-direction` | `"positiveToNegative" \| "negativeToPositive"` | molecule-polarity: dipole direction. | - |
| `polarity-surface-color` | `"blueWhiteRed" \| "rainbow"` | molecule-polarity: surface colors. | - |
| `molecule-shapes-outer-lone-pairs` | `boolean` | molecule-shapes: shows outer lone pairs. | - |
| `number-compare-lab-ones` | `"shown" \| "hidden"` | number-compare: ones on the Lab screen. | - |
| `number-compare-auto-hear` | `boolean` | number-compare: reads numbers aloud automatically. | - |
| `number-compare-second-language-enabled` | `boolean` | number-compare: offers a second spoken language. | - |
| `number-compare-second-language` | `string` | number-compare: second spoken language, a locale the simulation bundles, such as "es". Needs number-compare-second-language-enabled. | - |
| `number-line-distance-terminology` | `"directedDistance" \| "displacement"` | number-line-distance: terminology. | - |
| `number-pairs-auto-hear` | `boolean` | number-pairs: reads numbers aloud automatically. | - |
| `number-pairs-second-language-enabled` | `boolean` | number-pairs: offers a second spoken language. | - |
| `number-pairs-second-language` | `string` | number-pairs: second spoken language, a locale the simulation bundles, such as "es". Needs number-pairs-second-language-enabled. | - |
| `number-pairs-primary-language` | `"true" \| "false"` | number-pairs: "true" uses the primary spoken language. | - |
| `number-pairs-model` | `"numberBond" \| "barModel"` | number-pairs: number model. | - |
| `number-pairs-sum-on-top` | `boolean` | number-pairs: puts the sum on top. | - |
| `number-play-auto-hear` | `boolean` | number-play: reads numbers aloud automatically. | - |
| `number-play-second-language-enabled` | `boolean` | number-play: offers a second spoken language. | - |
| `number-play-second-language` | `string` | number-play: second spoken language, a locale the simulation bundles, such as "es". Needs number-play-second-language-enabled. | - |
| `number-play-primary-language` | `"true" \| "false"` | number-play: "true" uses the primary spoken language. | - |
| `number-play-lab-ones` | `"true" \| "false"` | number-play: "true" shows the ones on the Lab screen. | - |
| `number-play-quantity-time` | `number` | number-play: seconds each quantity is shown, 0.1 to 2. | - |
| `ph-scale-auto-fill` | `"true" \| "false"` | ph-scale: "true" fills solutions automatically. | - |
| `ph-scale-basics-auto-fill` | `"true" \| "false"` | ph-scale-basics: "true" fills solutions automatically. | - |
| `projectile-data-lab-generate-data` | `boolean` | projectile-data-lab: generates data automatically. | - |
| `projectile-data-lab-launch-sound` | `"speed" \| "angle" \| "none"` | projectile-data-lab: what the launch sound follows, or none. | - |
| `projectile-data-lab-landing-sound` | `"true" \| "false"` | projectile-data-lab: "true" plays a landing sound. | - |
| `projectile-data-lab-type-affects-speed` | `"true" \| "false"` | projectile-data-lab: "true" lets the projectile type affect its speed. | - |
| `projectile-data-lab-histogram-bins` | `"binWidth" \| "totalBins"` | projectile-data-lab: histogram bins set by bin width or by number of bins. | - |
| `projectile-data-lab-show-standard-error` | `boolean` | projectile-data-lab: shows the standard error. | - |
| `projectile-sampling-distributions-generate-data` | `boolean` | projectile-sampling-distributions: generates data automatically. | - |
| `projectile-sampling-distributions-launch-sound` | `"speed" \| "angle" \| "none"` | projectile-sampling-distributions: what the launch sound follows, or none. | - |
| `projectile-sampling-distributions-landing-sound` | `"true" \| "false"` | projectile-sampling-distributions: "true" plays a landing sound. | - |
| `quadrilateral-sound-design` | `"shapeLayer" \| "shapeUnique"` | quadrilateral: sound design, layered or unique per shape. | - |
| `quadrilateral-loop-sound-tracks` | `boolean` | quadrilateral: keeps the sound tracks playing. | - |
| `quantum-phase-checkbox` | `"shown" \| "hidden"` | quantum-bound-states: phase checkbox. | - |
| `quantum-coin-toss-hide-classical-coins` | `boolean` | quantum-coin-toss: hides the classical coins at the start. | - |
| `quantum-measurement-hide-classical-coins` | `boolean` | quantum-measurement: hides the classical coins at the start. | - |
| `quantum-measurement-show-global-phase` | `boolean` | quantum-measurement: shows the global phase. | - |
| `vector-addition-angle-convention` | `"signed" \| "unsigned"` | vector-addition: angle convention. | - |
| `vector-addition-equations-angle-convention` | `"signed" \| "unsigned"` | vector-addition-equations: angle convention. | - |

**Data block:** Checkpoints the widget saves, one per simulation type the author has used, marked `data-simulation="<type>"` (unmarked for keplers-laws). Never write or edit one.

<details>
<summary>JSON Schema</summary>

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://cdn.jsdelivr.net/npm/@webwriter/phet-simulation@2/schemas/checkpoint.schema.json",
  "title": "PhET simulation checkpoint",
  "description": "The experiment of one simulation, saved by the widget while the author uses it; learners start from it. Only the widget writes it: screen states depend on the simulation build, and a checkpoint of another build is rejected. null or an empty block means none, so the simulation starts in its initial state.",
  "type": [
    "object",
    "null"
  ],
  "required": [
    "schemaVersion",
    "build",
    "activeScreen",
    "screens"
  ],
  "properties": {
    "schemaVersion": {
      "const": 1,
      "description": "Version of the checkpoint format; the simulation rejects any other value."
    },
    "build": {
      "type": "string",
      "pattern": "^[a-z0-9-]+@.+$",
      "description": "The simulation build that saved it, as \"<type>@<version>\". A simulation accepts only its own build and older builds it declares compatible.",
      "examples": [
        "pendulum-lab@1.1.0-dev.5-webwriter.1"
      ]
    },
    "activeScreen": {
      "type": "string",
      "description": "The screen that was open: one of the keys of screens, or \"home\" for the home screen of a simulation with several screens.",
      "examples": [
        "intro",
        "home"
      ]
    },
    "screens": {
      "type": "object",
      "description": "The state of every screen, keyed by screen ID (the IDs <type>-screens takes), including screens learners cannot open.",
      "additionalProperties": {
        "type": "object",
        "description": "The model state of one screen, such as its inputs, tools and motion, in fields specific to the simulation build."
      }
    }
  }
}
```

</details>

**Properties:**
- `type`: The simulation ID from the `type` attribute, or "keplers-laws" when it is missing. Setting it writes the attribute.
- `enabledScreens`: Screen IDs that learners can open: the valid IDs of the screen attribute, or all screens when it is missing, empty or invalid. Empty until the simulation has loaded.
- `optionGroups`: Groups of WebWriter's settings for the widget (simulation, screens, preferences), labeled in the document language.
- `colorProfile`: "projector" when the `color-profile` attribute says so, otherwise "default".
- `audio`: "muted" when the `audio` attribute says so, otherwise "enabled".
- `regionAndCulture`: The region and culture in effect: the `region-and-culture` attribute when the loaded simulation supports that value, otherwise the simulation's default. Undefined until the simulation has loaded.
- `options`: The settings WebWriter shows for the widget, keyed by name, each naming the attribute it writes: simulation, color profile and audio, plus region and culture, enabled screens and the simulation's own preferences when the loaded simulation offers them. Disabled while the widget is not editable.

**Events:**
- `optionschange`: Bubbles when the settings WebWriter offers change, such as after the simulation loads or the language changes; WebWriter then reads `options` again.

**Methods:**
- `getSimulationState()`: Reads the live model and preferences without editing the document. Resolves to `{snapshot, preferences, playing}`, where `snapshot` has the checkpoint format. Rejects while the simulation is loading, when it does not respond, or when the type has no bundled simulation.

**Editing config:** `label: PhET Simulation` · `uninsertable: true`

## Examples
Markup from the package's snippets: the most complete example of each widget variant, and one from each snippet. `…` marks a data URL shortened to its media type. Copy the structure and attribute encoding, then replace the content.

<details>
<summary>Center and Variability: <code>&lt;webwriter-phet-simulation type="center-and-variability"&gt;</code></summary>

```html
<webwriter-phet-simulation type="center-and-variability"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Build a Nucleus: <code>&lt;webwriter-phet-simulation type="build-a-nucleus"&gt;</code></summary>

```html
<webwriter-phet-simulation type="build-a-nucleus"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Kepler's Laws: <code>&lt;webwriter-phet-simulation type="keplers-laws"&gt;</code></summary>

```html
<webwriter-phet-simulation type="keplers-laws"><script type="application/json" slot="data">null</script></webwriter-phet-simulation>
```

</details>

<details>
<summary>Sound Waves: <code>&lt;webwriter-phet-simulation type="sound-waves"&gt;</code></summary>

```html
<webwriter-phet-simulation type="sound-waves"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Quadrilateral: <code>&lt;webwriter-phet-simulation type="quadrilateral"&gt;</code></summary>

```html
<webwriter-phet-simulation type="quadrilateral"></webwriter-phet-simulation>
```

</details>

<details>
<summary>My Solar System: <code>&lt;webwriter-phet-simulation type="my-solar-system"&gt;</code></summary>

```html
<webwriter-phet-simulation type="my-solar-system"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Calculus Grapher: <code>&lt;webwriter-phet-simulation type="calculus-grapher"&gt;</code></summary>

```html
<webwriter-phet-simulation type="calculus-grapher"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Compare: <code>&lt;webwriter-phet-simulation type="number-compare"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-compare"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Play: <code>&lt;webwriter-phet-simulation type="number-play"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-play"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Greenhouse Effect: <code>&lt;webwriter-phet-simulation type="greenhouse-effect"&gt;</code></summary>

```html
<webwriter-phet-simulation type="greenhouse-effect"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Geometric Optics: Basics: <code>&lt;webwriter-phet-simulation type="geometric-optics-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="geometric-optics-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Mean: Share and Balance: <code>&lt;webwriter-phet-simulation type="mean-share-and-balance"&gt;</code></summary>

```html
<webwriter-phet-simulation type="mean-share-and-balance"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Geometric Optics: <code>&lt;webwriter-phet-simulation type="geometric-optics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="geometric-optics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Density: <code>&lt;webwriter-phet-simulation type="density"&gt;</code></summary>

```html
<webwriter-phet-simulation type="density"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Circuit Construction Kit: AC: <code>&lt;webwriter-phet-simulation type="circuit-construction-kit-ac"&gt;</code></summary>

```html
<webwriter-phet-simulation type="circuit-construction-kit-ac"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Circuit Construction Kit: AC - Virtual Lab: <code>&lt;webwriter-phet-simulation type="circuit-construction-kit-ac-virtual-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="circuit-construction-kit-ac-virtual-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Normal Modes: <code>&lt;webwriter-phet-simulation type="normal-modes"&gt;</code></summary>

```html
<webwriter-phet-simulation type="normal-modes"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Fourier: Making Waves: <code>&lt;webwriter-phet-simulation type="fourier-making-waves"&gt;</code></summary>

```html
<webwriter-phet-simulation type="fourier-making-waves"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Line: Distance: <code>&lt;webwriter-phet-simulation type="number-line-distance"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-line-distance"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Ratio and Proportion: <code>&lt;webwriter-phet-simulation type="ratio-and-proportion"&gt;</code></summary>

```html
<webwriter-phet-simulation type="ratio-and-proportion"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Collision Lab: <code>&lt;webwriter-phet-simulation type="collision-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="collision-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Line: Operations: <code>&lt;webwriter-phet-simulation type="number-line-operations"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-line-operations"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Energy Skate Park: <code>&lt;webwriter-phet-simulation type="energy-skate-park"&gt;</code></summary>

```html
<webwriter-phet-simulation type="energy-skate-park"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Build a Molecule: <code>&lt;webwriter-phet-simulation type="build-a-molecule"&gt;</code></summary>

```html
<webwriter-phet-simulation type="build-a-molecule"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Natural Selection: <code>&lt;webwriter-phet-simulation type="natural-selection"&gt;</code></summary>

```html
<webwriter-phet-simulation type="natural-selection"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Line: Integers: <code>&lt;webwriter-phet-simulation type="number-line-integers"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-line-integers"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Vector Addition: Equations: <code>&lt;webwriter-phet-simulation type="vector-addition-equations"&gt;</code></summary>

```html
<webwriter-phet-simulation type="vector-addition-equations"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Vector Addition: <code>&lt;webwriter-phet-simulation type="vector-addition"&gt;</code></summary>

```html
<webwriter-phet-simulation type="vector-addition"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Curve Fitting: <code>&lt;webwriter-phet-simulation type="curve-fitting"&gt;</code></summary>

```html
<webwriter-phet-simulation type="curve-fitting"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gravity Force Lab: Basics: <code>&lt;webwriter-phet-simulation type="gravity-force-lab-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gravity-force-lab-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Waves Intro: <code>&lt;webwriter-phet-simulation type="waves-intro"&gt;</code></summary>

```html
<webwriter-phet-simulation type="waves-intro"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Diffusion: <code>&lt;webwriter-phet-simulation type="diffusion"&gt;</code></summary>

```html
<webwriter-phet-simulation type="diffusion"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gases Intro: <code>&lt;webwriter-phet-simulation type="gases-intro"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gases-intro"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gas Properties: <code>&lt;webwriter-phet-simulation type="gas-properties"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gas-properties"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Blackbody Spectrum: <code>&lt;webwriter-phet-simulation type="blackbody-spectrum"&gt;</code></summary>

```html
<webwriter-phet-simulation type="blackbody-spectrum"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Masses and Springs: Basics: <code>&lt;webwriter-phet-simulation type="masses-and-springs-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="masses-and-springs-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Energy Forms and Changes: <code>&lt;webwriter-phet-simulation type="energy-forms-and-changes"&gt;</code></summary>

```html
<webwriter-phet-simulation type="energy-forms-and-changes"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Wave Interference: <code>&lt;webwriter-phet-simulation type="wave-interference"&gt;</code></summary>

```html
<webwriter-phet-simulation type="wave-interference"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Fractions: Mixed Numbers: <code>&lt;webwriter-phet-simulation type="fractions-mixed-numbers"&gt;</code></summary>

```html
<webwriter-phet-simulation type="fractions-mixed-numbers"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Fractions: Intro: <code>&lt;webwriter-phet-simulation type="fractions-intro"&gt;</code></summary>

```html
<webwriter-phet-simulation type="fractions-intro"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Build a Fraction: <code>&lt;webwriter-phet-simulation type="build-a-fraction"&gt;</code></summary>

```html
<webwriter-phet-simulation type="build-a-fraction"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Fractions: Equality: <code>&lt;webwriter-phet-simulation type="fractions-equality"&gt;</code></summary>

```html
<webwriter-phet-simulation type="fractions-equality"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Coulomb's Law: <code>&lt;webwriter-phet-simulation type="coulombs-law"&gt;</code></summary>

```html
<webwriter-phet-simulation type="coulombs-law"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Graphing Quadratics: <code>&lt;webwriter-phet-simulation type="graphing-quadratics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="graphing-quadratics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Masses and Springs: <code>&lt;webwriter-phet-simulation type="masses-and-springs"&gt;</code></summary>

```html
<webwriter-phet-simulation type="masses-and-springs"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Equality Explorer: Two Variables: <code>&lt;webwriter-phet-simulation type="equality-explorer-two-variables"&gt;</code></summary>

```html
<webwriter-phet-simulation type="equality-explorer-two-variables"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Equality Explorer: Basics: <code>&lt;webwriter-phet-simulation type="equality-explorer-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="equality-explorer-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Equality Explorer: <code>&lt;webwriter-phet-simulation type="equality-explorer"&gt;</code></summary>

```html
<webwriter-phet-simulation type="equality-explorer"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Area Model Algebra: <code>&lt;webwriter-phet-simulation type="area-model-algebra"&gt;</code></summary>

```html
<webwriter-phet-simulation type="area-model-algebra"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Area Model Decimals: <code>&lt;webwriter-phet-simulation type="area-model-decimals"&gt;</code></summary>

```html
<webwriter-phet-simulation type="area-model-decimals"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Area Model Multiplication: <code>&lt;webwriter-phet-simulation type="area-model-multiplication"&gt;</code></summary>

```html
<webwriter-phet-simulation type="area-model-multiplication"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Area Model Introduction: <code>&lt;webwriter-phet-simulation type="area-model-introduction"&gt;</code></summary>

```html
<webwriter-phet-simulation type="area-model-introduction"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gene Expression Essentials: <code>&lt;webwriter-phet-simulation type="gene-expression-essentials"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gene-expression-essentials"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Capacitor Lab: Basics: <code>&lt;webwriter-phet-simulation type="capacitor-lab-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="capacitor-lab-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Circuit Construction Kit: DC - Virtual Lab: <code>&lt;webwriter-phet-simulation type="circuit-construction-kit-dc-virtual-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="circuit-construction-kit-dc-virtual-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Circuit Construction Kit: DC: <code>&lt;webwriter-phet-simulation type="circuit-construction-kit-dc"&gt;</code></summary>

```html
<webwriter-phet-simulation type="circuit-construction-kit-dc"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Pendulum Lab: <code>&lt;webwriter-phet-simulation type="pendulum-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="pendulum-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Projectile Motion: <code>&lt;webwriter-phet-simulation type="projectile-motion"&gt;</code></summary>

```html
<webwriter-phet-simulation type="projectile-motion"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Molecule Polarity: <code>&lt;webwriter-phet-simulation type="molecule-polarity"&gt;</code></summary>

```html
<webwriter-phet-simulation type="molecule-polarity"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Expression Exchange: <code>&lt;webwriter-phet-simulation type="expression-exchange"&gt;</code></summary>

```html
<webwriter-phet-simulation type="expression-exchange"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Graphing Slope-Intercept: <code>&lt;webwriter-phet-simulation type="graphing-slope-intercept"&gt;</code></summary>

```html
<webwriter-phet-simulation type="graphing-slope-intercept"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Function Builder: Basics: <code>&lt;webwriter-phet-simulation type="function-builder-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="function-builder-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Proportion Playground: <code>&lt;webwriter-phet-simulation type="proportion-playground"&gt;</code></summary>

```html
<webwriter-phet-simulation type="proportion-playground"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Unit Rates: <code>&lt;webwriter-phet-simulation type="unit-rates"&gt;</code></summary>

```html
<webwriter-phet-simulation type="unit-rates"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Make a Ten: <code>&lt;webwriter-phet-simulation type="make-a-ten"&gt;</code></summary>

```html
<webwriter-phet-simulation type="make-a-ten"></webwriter-phet-simulation>
```

</details>

<details>
<summary>States of Matter: Basics: <code>&lt;webwriter-phet-simulation type="states-of-matter-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="states-of-matter-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>States of Matter: <code>&lt;webwriter-phet-simulation type="states-of-matter"&gt;</code></summary>

```html
<webwriter-phet-simulation type="states-of-matter"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gravity and Orbits: <code>&lt;webwriter-phet-simulation type="gravity-and-orbits"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gravity-and-orbits"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Plinko Probability: <code>&lt;webwriter-phet-simulation type="plinko-probability"&gt;</code></summary>

```html
<webwriter-phet-simulation type="plinko-probability"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Atomic Interactions: <code>&lt;webwriter-phet-simulation type="atomic-interactions"&gt;</code></summary>

```html
<webwriter-phet-simulation type="atomic-interactions"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Charges and Fields: <code>&lt;webwriter-phet-simulation type="charges-and-fields"&gt;</code></summary>

```html
<webwriter-phet-simulation type="charges-and-fields"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Rutherford Scattering: <code>&lt;webwriter-phet-simulation type="rutherford-scattering"&gt;</code></summary>

```html
<webwriter-phet-simulation type="rutherford-scattering"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Function Builder: <code>&lt;webwriter-phet-simulation type="function-builder"&gt;</code></summary>

```html
<webwriter-phet-simulation type="function-builder"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Isotopes and Atomic Mass: <code>&lt;webwriter-phet-simulation type="isotopes-and-atomic-mass"&gt;</code></summary>

```html
<webwriter-phet-simulation type="isotopes-and-atomic-mass"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Neuron: <code>&lt;webwriter-phet-simulation type="neuron"&gt;</code></summary>

```html
<webwriter-phet-simulation type="neuron"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Trig Tour: <code>&lt;webwriter-phet-simulation type="trig-tour"&gt;</code></summary>

```html
<webwriter-phet-simulation type="trig-tour"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Bending Light: <code>&lt;webwriter-phet-simulation type="bending-light"&gt;</code></summary>

```html
<webwriter-phet-simulation type="bending-light"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Arithmetic: <code>&lt;webwriter-phet-simulation type="arithmetic"&gt;</code></summary>

```html
<webwriter-phet-simulation type="arithmetic"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Hooke's Law: <code>&lt;webwriter-phet-simulation type="hookes-law"&gt;</code></summary>

```html
<webwriter-phet-simulation type="hookes-law"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Molecules and Light: <code>&lt;webwriter-phet-simulation type="molecules-and-light"&gt;</code></summary>

```html
<webwriter-phet-simulation type="molecules-and-light"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Least-Squares Regression: <code>&lt;webwriter-phet-simulation type="least-squares-regression"&gt;</code></summary>

```html
<webwriter-phet-simulation type="least-squares-regression"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Molecule Shapes: <code>&lt;webwriter-phet-simulation type="molecule-shapes"&gt;</code></summary>

```html
<webwriter-phet-simulation type="molecule-shapes"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Molecule Shapes: Basics: <code>&lt;webwriter-phet-simulation type="molecule-shapes-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="molecule-shapes-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Reactants, Products and Leftovers: <code>&lt;webwriter-phet-simulation type="reactants-products-and-leftovers"&gt;</code></summary>

```html
<webwriter-phet-simulation type="reactants-products-and-leftovers"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Energy Skate Park: Basics: <code>&lt;webwriter-phet-simulation type="energy-skate-park-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="energy-skate-park-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Faraday's Law: <code>&lt;webwriter-phet-simulation type="faradays-law"&gt;</code></summary>

```html
<webwriter-phet-simulation type="faradays-law"></webwriter-phet-simulation>
```

</details>

<details>
<summary>pH Scale: Basics: <code>&lt;webwriter-phet-simulation type="ph-scale-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="ph-scale-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Area Builder: <code>&lt;webwriter-phet-simulation type="area-builder"&gt;</code></summary>

```html
<webwriter-phet-simulation type="area-builder"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Wave on a String: <code>&lt;webwriter-phet-simulation type="wave-on-a-string"&gt;</code></summary>

```html
<webwriter-phet-simulation type="wave-on-a-string"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Color Vision: <code>&lt;webwriter-phet-simulation type="color-vision"&gt;</code></summary>

```html
<webwriter-phet-simulation type="color-vision"></webwriter-phet-simulation>
```

</details>

<details>
<summary>pH Scale: <code>&lt;webwriter-phet-simulation type="ph-scale"&gt;</code></summary>

```html
<webwriter-phet-simulation type="ph-scale"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Balancing Chemical Equations: <code>&lt;webwriter-phet-simulation type="balancing-chemical-equations"&gt;</code></summary>

```html
<webwriter-phet-simulation type="balancing-chemical-equations"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Graphing Lines: <code>&lt;webwriter-phet-simulation type="graphing-lines"&gt;</code></summary>

```html
<webwriter-phet-simulation type="graphing-lines"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Fraction Matcher: <code>&lt;webwriter-phet-simulation type="fraction-matcher"&gt;</code></summary>

```html
<webwriter-phet-simulation type="fraction-matcher"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Balancing Act: <code>&lt;webwriter-phet-simulation type="balancing-act"&gt;</code></summary>

```html
<webwriter-phet-simulation type="balancing-act"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Acid-Base Solutions: <code>&lt;webwriter-phet-simulation type="acid-base-solutions"&gt;</code></summary>

```html
<webwriter-phet-simulation type="acid-base-solutions"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Under Pressure: <code>&lt;webwriter-phet-simulation type="under-pressure"&gt;</code></summary>

```html
<webwriter-phet-simulation type="under-pressure"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Friction: <code>&lt;webwriter-phet-simulation type="friction"&gt;</code></summary>

```html
<webwriter-phet-simulation type="friction"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Forces and Motion: Basics: <code>&lt;webwriter-phet-simulation type="forces-and-motion-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="forces-and-motion-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>John Travoltage: <code>&lt;webwriter-phet-simulation type="john-travoltage"&gt;</code></summary>

```html
<webwriter-phet-simulation type="john-travoltage"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Concentration: <code>&lt;webwriter-phet-simulation type="concentration"&gt;</code></summary>

```html
<webwriter-phet-simulation type="concentration"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Gravity Force Lab: <code>&lt;webwriter-phet-simulation type="gravity-force-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="gravity-force-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Balloons and Static Electricity: <code>&lt;webwriter-phet-simulation type="balloons-and-static-electricity"&gt;</code></summary>

```html
<webwriter-phet-simulation type="balloons-and-static-electricity"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Beer's Law Lab: <code>&lt;webwriter-phet-simulation type="beers-law-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="beers-law-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Molarity: <code>&lt;webwriter-phet-simulation type="molarity"&gt;</code></summary>

```html
<webwriter-phet-simulation type="molarity"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Ohm's Law: <code>&lt;webwriter-phet-simulation type="ohms-law"&gt;</code></summary>

```html
<webwriter-phet-simulation type="ohms-law"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Resistance in a Wire: <code>&lt;webwriter-phet-simulation type="resistance-in-a-wire"&gt;</code></summary>

```html
<webwriter-phet-simulation type="resistance-in-a-wire"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Build an Atom: <code>&lt;webwriter-phet-simulation type="build-an-atom"&gt;</code></summary>

```html
<webwriter-phet-simulation type="build-an-atom"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Alpha Decay: <code>&lt;webwriter-phet-simulation type="alpha-decay"&gt;</code></summary>

```html
<webwriter-phet-simulation type="alpha-decay"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Beta Decay: <code>&lt;webwriter-phet-simulation type="beta-decay"&gt;</code></summary>

```html
<webwriter-phet-simulation type="beta-decay"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Buoyancy: <code>&lt;webwriter-phet-simulation type="buoyancy"&gt;</code></summary>

```html
<webwriter-phet-simulation type="buoyancy"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Buoyancy: Basics: <code>&lt;webwriter-phet-simulation type="buoyancy-basics"&gt;</code></summary>

```html
<webwriter-phet-simulation type="buoyancy-basics"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Faraday's Electromagnetic Lab: <code>&lt;webwriter-phet-simulation type="faradays-electromagnetic-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="faradays-electromagnetic-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Generator: <code>&lt;webwriter-phet-simulation type="generator"&gt;</code></summary>

```html
<webwriter-phet-simulation type="generator"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Magnet and Compass: <code>&lt;webwriter-phet-simulation type="magnet-and-compass"&gt;</code></summary>

```html
<webwriter-phet-simulation type="magnet-and-compass"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Magnets and Electromagnets: <code>&lt;webwriter-phet-simulation type="magnets-and-electromagnets"&gt;</code></summary>

```html
<webwriter-phet-simulation type="magnets-and-electromagnets"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Membrane Transport: <code>&lt;webwriter-phet-simulation type="membrane-transport"&gt;</code></summary>

```html
<webwriter-phet-simulation type="membrane-transport"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Models of the Hydrogen Atom: <code>&lt;webwriter-phet-simulation type="models-of-the-hydrogen-atom"&gt;</code></summary>

```html
<webwriter-phet-simulation type="models-of-the-hydrogen-atom"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Number Pairs: <code>&lt;webwriter-phet-simulation type="number-pairs"&gt;</code></summary>

```html
<webwriter-phet-simulation type="number-pairs"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Projectile Data Lab: <code>&lt;webwriter-phet-simulation type="projectile-data-lab"&gt;</code></summary>

```html
<webwriter-phet-simulation type="projectile-data-lab"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Projectile Sampling Distributions: <code>&lt;webwriter-phet-simulation type="projectile-sampling-distributions"&gt;</code></summary>

```html
<webwriter-phet-simulation type="projectile-sampling-distributions"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Quantum Bound States: <code>&lt;webwriter-phet-simulation type="quantum-bound-states"&gt;</code></summary>

```html
<webwriter-phet-simulation type="quantum-bound-states"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Quantum Coin Toss: <code>&lt;webwriter-phet-simulation type="quantum-coin-toss"&gt;</code></summary>

```html
<webwriter-phet-simulation type="quantum-coin-toss"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Quantum Measurement: <code>&lt;webwriter-phet-simulation type="quantum-measurement"&gt;</code></summary>

```html
<webwriter-phet-simulation type="quantum-measurement"></webwriter-phet-simulation>
```

</details>

<details>
<summary>Quantum Wave Interference: <code>&lt;webwriter-phet-simulation type="quantum-wave-interference"&gt;</code></summary>

```html
<webwriter-phet-simulation type="quantum-wave-interference"></webwriter-phet-simulation>
```

</details>

## Snippets
Examples and templates that WebWriter inserts as they are: Center and Variability (`@webwriter/phet-simulation/snippets/center-and-variability.html`), Build a Nucleus (`@webwriter/phet-simulation/snippets/build-a-nucleus.html`), Kepler's Laws (`@webwriter/phet-simulation/snippets/keplers-laws.html`), Sound Waves (`@webwriter/phet-simulation/snippets/sound-waves.html`), Quadrilateral (`@webwriter/phet-simulation/snippets/quadrilateral.html`), My Solar System (`@webwriter/phet-simulation/snippets/my-solar-system.html`), Calculus Grapher (`@webwriter/phet-simulation/snippets/calculus-grapher.html`), Number Compare (`@webwriter/phet-simulation/snippets/number-compare.html`), Number Play (`@webwriter/phet-simulation/snippets/number-play.html`), Greenhouse Effect (`@webwriter/phet-simulation/snippets/greenhouse-effect.html`), Geometric Optics: Basics (`@webwriter/phet-simulation/snippets/geometric-optics-basics.html`), Mean: Share and Balance (`@webwriter/phet-simulation/snippets/mean-share-and-balance.html`), Geometric Optics (`@webwriter/phet-simulation/snippets/geometric-optics.html`), Density (`@webwriter/phet-simulation/snippets/density.html`), Circuit Construction Kit: AC (`@webwriter/phet-simulation/snippets/circuit-construction-kit-ac.html`), Circuit Construction Kit: AC - Virtual Lab (`@webwriter/phet-simulation/snippets/circuit-construction-kit-ac-virtual-lab.html`), Normal Modes (`@webwriter/phet-simulation/snippets/normal-modes.html`), Fourier: Making Waves (`@webwriter/phet-simulation/snippets/fourier-making-waves.html`), Number Line: Distance (`@webwriter/phet-simulation/snippets/number-line-distance.html`), Ratio and Proportion (`@webwriter/phet-simulation/snippets/ratio-and-proportion.html`), Collision Lab (`@webwriter/phet-simulation/snippets/collision-lab.html`), Number Line: Operations (`@webwriter/phet-simulation/snippets/number-line-operations.html`), Energy Skate Park (`@webwriter/phet-simulation/snippets/energy-skate-park.html`), Build a Molecule (`@webwriter/phet-simulation/snippets/build-a-molecule.html`), Natural Selection (`@webwriter/phet-simulation/snippets/natural-selection.html`), Number Line: Integers (`@webwriter/phet-simulation/snippets/number-line-integers.html`), Vector Addition: Equations (`@webwriter/phet-simulation/snippets/vector-addition-equations.html`), Vector Addition (`@webwriter/phet-simulation/snippets/vector-addition.html`), Curve Fitting (`@webwriter/phet-simulation/snippets/curve-fitting.html`), Gravity Force Lab: Basics (`@webwriter/phet-simulation/snippets/gravity-force-lab-basics.html`), Waves Intro (`@webwriter/phet-simulation/snippets/waves-intro.html`), Diffusion (`@webwriter/phet-simulation/snippets/diffusion.html`), Gases Intro (`@webwriter/phet-simulation/snippets/gases-intro.html`), Gas Properties (`@webwriter/phet-simulation/snippets/gas-properties.html`), Blackbody Spectrum (`@webwriter/phet-simulation/snippets/blackbody-spectrum.html`), Masses and Springs: Basics (`@webwriter/phet-simulation/snippets/masses-and-springs-basics.html`), Energy Forms and Changes (`@webwriter/phet-simulation/snippets/energy-forms-and-changes.html`), Wave Interference (`@webwriter/phet-simulation/snippets/wave-interference.html`), Fractions: Mixed Numbers (`@webwriter/phet-simulation/snippets/fractions-mixed-numbers.html`), Fractions: Intro (`@webwriter/phet-simulation/snippets/fractions-intro.html`), Build a Fraction (`@webwriter/phet-simulation/snippets/build-a-fraction.html`), Fractions: Equality (`@webwriter/phet-simulation/snippets/fractions-equality.html`), Coulomb's Law (`@webwriter/phet-simulation/snippets/coulombs-law.html`), Graphing Quadratics (`@webwriter/phet-simulation/snippets/graphing-quadratics.html`), Masses and Springs (`@webwriter/phet-simulation/snippets/masses-and-springs.html`), Equality Explorer: Two Variables (`@webwriter/phet-simulation/snippets/equality-explorer-two-variables.html`), Equality Explorer: Basics (`@webwriter/phet-simulation/snippets/equality-explorer-basics.html`), Equality Explorer (`@webwriter/phet-simulation/snippets/equality-explorer.html`), Area Model Algebra (`@webwriter/phet-simulation/snippets/area-model-algebra.html`), Area Model Decimals (`@webwriter/phet-simulation/snippets/area-model-decimals.html`), Area Model Multiplication (`@webwriter/phet-simulation/snippets/area-model-multiplication.html`), Area Model Introduction (`@webwriter/phet-simulation/snippets/area-model-introduction.html`), Gene Expression Essentials (`@webwriter/phet-simulation/snippets/gene-expression-essentials.html`), Capacitor Lab: Basics (`@webwriter/phet-simulation/snippets/capacitor-lab-basics.html`), Circuit Construction Kit: DC - Virtual Lab (`@webwriter/phet-simulation/snippets/circuit-construction-kit-dc-virtual-lab.html`), Circuit Construction Kit: DC (`@webwriter/phet-simulation/snippets/circuit-construction-kit-dc.html`), Pendulum Lab (`@webwriter/phet-simulation/snippets/pendulum-lab.html`), Projectile Motion (`@webwriter/phet-simulation/snippets/projectile-motion.html`), Molecule Polarity (`@webwriter/phet-simulation/snippets/molecule-polarity.html`), Expression Exchange (`@webwriter/phet-simulation/snippets/expression-exchange.html`), Graphing Slope-Intercept (`@webwriter/phet-simulation/snippets/graphing-slope-intercept.html`), Function Builder: Basics (`@webwriter/phet-simulation/snippets/function-builder-basics.html`), Proportion Playground (`@webwriter/phet-simulation/snippets/proportion-playground.html`), Unit Rates (`@webwriter/phet-simulation/snippets/unit-rates.html`), Make a Ten (`@webwriter/phet-simulation/snippets/make-a-ten.html`), States of Matter: Basics (`@webwriter/phet-simulation/snippets/states-of-matter-basics.html`), States of Matter (`@webwriter/phet-simulation/snippets/states-of-matter.html`), Gravity and Orbits (`@webwriter/phet-simulation/snippets/gravity-and-orbits.html`), Plinko Probability (`@webwriter/phet-simulation/snippets/plinko-probability.html`), Atomic Interactions (`@webwriter/phet-simulation/snippets/atomic-interactions.html`), Charges and Fields (`@webwriter/phet-simulation/snippets/charges-and-fields.html`), Rutherford Scattering (`@webwriter/phet-simulation/snippets/rutherford-scattering.html`), Function Builder (`@webwriter/phet-simulation/snippets/function-builder.html`), Isotopes and Atomic Mass (`@webwriter/phet-simulation/snippets/isotopes-and-atomic-mass.html`), Neuron (`@webwriter/phet-simulation/snippets/neuron.html`), Trig Tour (`@webwriter/phet-simulation/snippets/trig-tour.html`), Bending Light (`@webwriter/phet-simulation/snippets/bending-light.html`), Arithmetic (`@webwriter/phet-simulation/snippets/arithmetic.html`), Hooke's Law (`@webwriter/phet-simulation/snippets/hookes-law.html`), Molecules and Light (`@webwriter/phet-simulation/snippets/molecules-and-light.html`), Least-Squares Regression (`@webwriter/phet-simulation/snippets/least-squares-regression.html`), Molecule Shapes (`@webwriter/phet-simulation/snippets/molecule-shapes.html`), Molecule Shapes: Basics (`@webwriter/phet-simulation/snippets/molecule-shapes-basics.html`), Reactants, Products and Leftovers (`@webwriter/phet-simulation/snippets/reactants-products-and-leftovers.html`), Energy Skate Park: Basics (`@webwriter/phet-simulation/snippets/energy-skate-park-basics.html`), Faraday's Law (`@webwriter/phet-simulation/snippets/faradays-law.html`), pH Scale: Basics (`@webwriter/phet-simulation/snippets/ph-scale-basics.html`), Area Builder (`@webwriter/phet-simulation/snippets/area-builder.html`), Wave on a String (`@webwriter/phet-simulation/snippets/wave-on-a-string.html`), Color Vision (`@webwriter/phet-simulation/snippets/color-vision.html`), pH Scale (`@webwriter/phet-simulation/snippets/ph-scale.html`), Balancing Chemical Equations (`@webwriter/phet-simulation/snippets/balancing-chemical-equations.html`), Graphing Lines (`@webwriter/phet-simulation/snippets/graphing-lines.html`), Fraction Matcher (`@webwriter/phet-simulation/snippets/fraction-matcher.html`), Balancing Act (`@webwriter/phet-simulation/snippets/balancing-act.html`), Acid-Base Solutions (`@webwriter/phet-simulation/snippets/acid-base-solutions.html`), Under Pressure (`@webwriter/phet-simulation/snippets/under-pressure.html`), Friction (`@webwriter/phet-simulation/snippets/friction.html`), Forces and Motion: Basics (`@webwriter/phet-simulation/snippets/forces-and-motion-basics.html`), John Travoltage (`@webwriter/phet-simulation/snippets/john-travoltage.html`), Concentration (`@webwriter/phet-simulation/snippets/concentration.html`), Gravity Force Lab (`@webwriter/phet-simulation/snippets/gravity-force-lab.html`), Balloons and Static Electricity (`@webwriter/phet-simulation/snippets/balloons-and-static-electricity.html`), Beer's Law Lab (`@webwriter/phet-simulation/snippets/beers-law-lab.html`), Molarity (`@webwriter/phet-simulation/snippets/molarity.html`), Ohm's Law (`@webwriter/phet-simulation/snippets/ohms-law.html`), Resistance in a Wire (`@webwriter/phet-simulation/snippets/resistance-in-a-wire.html`), Build an Atom (`@webwriter/phet-simulation/snippets/build-an-atom.html`), Alpha Decay (`@webwriter/phet-simulation/snippets/alpha-decay.html`), Beta Decay (`@webwriter/phet-simulation/snippets/beta-decay.html`), Buoyancy (`@webwriter/phet-simulation/snippets/buoyancy.html`), Buoyancy: Basics (`@webwriter/phet-simulation/snippets/buoyancy-basics.html`), Faraday's Electromagnetic Lab (`@webwriter/phet-simulation/snippets/faradays-electromagnetic-lab.html`), Generator (`@webwriter/phet-simulation/snippets/generator.html`), Magnet and Compass (`@webwriter/phet-simulation/snippets/magnet-and-compass.html`), Magnets and Electromagnets (`@webwriter/phet-simulation/snippets/magnets-and-electromagnets.html`), Membrane Transport (`@webwriter/phet-simulation/snippets/membrane-transport.html`), Models of the Hydrogen Atom (`@webwriter/phet-simulation/snippets/models-of-the-hydrogen-atom.html`), Number Pairs (`@webwriter/phet-simulation/snippets/number-pairs.html`), Projectile Data Lab (`@webwriter/phet-simulation/snippets/projectile-data-lab.html`), Projectile Sampling Distributions (`@webwriter/phet-simulation/snippets/projectile-sampling-distributions.html`), Quantum Bound States (`@webwriter/phet-simulation/snippets/quantum-bound-states.html`), Quantum Coin Toss (`@webwriter/phet-simulation/snippets/quantum-coin-toss.html`), Quantum Measurement (`@webwriter/phet-simulation/snippets/quantum-measurement.html`), Quantum Wave Interference (`@webwriter/phet-simulation/snippets/quantum-wave-interference.html`).

*Attributes configure a widget in HTML; properties, methods and events are its JavaScript API. Editing config describes how [WebWriter](https://webwriter.app) treats the widget.*
<!-- webwriter:reference:end -->

---
*Generated with @webwriter/build@1.16.0*
