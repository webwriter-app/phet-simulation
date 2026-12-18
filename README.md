<!-- webwriter:metadata:start -->
# PhET Simulations (`@webwriter/phet-simulation@3.1.0`)
[License: MIT AND GPL-3.0-only AND CC-BY-4.0](LICENSE) · Version 3.1.0 · `npm install @webwriter/phet-simulation`

Explore science and mathematics through interactive PhET simulations.
<!-- webwriter:metadata:end -->

<!-- webwriter:manual:start -->
Simulations by [PhET Interactive Simulations](https://phet.colorado.edu/), University of Colorado Boulder, adapted for WebWriter. [USAGE.md](USAGE.md) covers editing, checkpoints and app bundles.

WebWriter’s Offline HTML export embeds only the simulations selected in the document and their shared files. When bundling this widget into your own app, serve the unchanged `sims/` directory beside your page.

## Licences and provenance

The package has three parts under different licences:

- **The widget code** (`widgets/`, `localization/`, `schemas/`, `snippets/`, `tools/` and `tests/`): MIT, see [LICENSE](LICENSE).
- **The adapted simulation sources and the adapters** (`adaptations/` and `ports/`, compiled into `sims/`): GPLv3, see [LICENSES/GPL-3.0-only.txt](LICENSES/GPL-3.0-only.txt) and `sims/LICENSE-<id>`. The sources for Energy Skate Park, Fraction Matcher, Fractions: Equality and Graphing Quadratics carry the MIT licence. Energy Forms and Changes 1.4.22 and Wave Interference 2.0.20 each name GPL-3.0 in their `package.json` and ship an MIT licence file. The package preserves each release's licence file under `sims/LICENSE-<id>`. PhET's framework libraries in every build (Joist, Scenery, Sun and the other common code) are MIT as well.
- **PhET's simulations and media** (`sims/`): CC BY 4.0, see [LICENSES/CC-BY-4.0.txt](LICENSES/CC-BY-4.0.txt). Media and libraries by third parties keep the licences that each simulation's HTML lists.

Every simulation in the table below: Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 (https://phet.colorado.edu). The table gives the PhET release each build is made from; the version links to its release branch. Each simulation module (`sims/<id>.js`) repeats the attribution with its release. PhET released these versions under CC BY 4.0 and its later releases under CC BY-NC 4.0, so the package stays at these versions. The 47 simulations marked † are ported to newer PhET common code; see [Ported simulations](#ported-simulations).

The builds are modified. They carry the **Adapted from PhET** brand instead of PhET's, with no PhET logo. PhET's Google Analytics script and Joist's update check are removed, and the build rejects any output that still contains an analytics or usage-statistics URL, so the simulations report nothing to PhET or Google. A WebWriter adapter reads and restores each simulation's state, and a fullscreen button is added where the release supports it. PhET hasn't reviewed or endorsed these adaptations. [tools/README.md](tools/README.md) describes the build, and [tools/simulations-build.lock.json](tools/simulations-build.lock.json) pins the source of every release.

| Simulation | ID | PhET release | Released |
|---|---|---|---|
| Acid-Base Solutions | `acid-base-solutions` | [1.3.13](https://github.com/phetsims/acid-base-solutions/tree/1.3) | 2026-02-06 |
| Area Builder | `area-builder` | [1.1.36](https://github.com/phetsims/area-builder/tree/1.1) † | 2025-06-10 |
| Area Model Algebra | `area-model-algebra` | [1.3.7](https://github.com/phetsims/area-model-algebra/tree/1.3) | 2026-02-06 |
| Area Model Decimals | `area-model-decimals` | [1.3.6](https://github.com/phetsims/area-model-decimals/tree/1.3) | 2026-02-06 |
| Area Model Introduction | `area-model-introduction` | [1.3.6](https://github.com/phetsims/area-model-introduction/tree/1.3) | 2026-02-06 |
| Area Model Multiplication | `area-model-multiplication` | [1.3.7](https://github.com/phetsims/area-model-multiplication/tree/1.3) | 2026-02-06 |
| Arithmetic | `arithmetic` | [1.2.6](https://github.com/phetsims/arithmetic/tree/1.2) | 2026-02-06 |
| Atomic Interactions | `atomic-interactions` | [1.2.19](https://github.com/phetsims/atomic-interactions/tree/1.2) † | 2025-06-10 |
| Balancing Act | `balancing-act` | [1.3.5](https://github.com/phetsims/balancing-act/tree/1.3) | 2026-02-06 |
| Balancing Chemical Equations | `balancing-chemical-equations` | [2.0.2](https://github.com/phetsims/balancing-chemical-equations/tree/2.0) | 2026-02-06 |
| Balloons and Static Electricity | `balloons-and-static-electricity` | [1.5.21](https://github.com/phetsims/balloons-and-static-electricity/tree/1.5) † | 2026-02-06 |
| Beer's Law Lab | `beers-law-lab` | [1.8.4](https://github.com/phetsims/beers-law-lab/tree/1.8) | 2026-02-06 |
| Bending Light | `bending-light` | [1.2.3](https://github.com/phetsims/bending-light/tree/1.2) | 2026-02-06 |
| Blackbody Spectrum | `blackbody-spectrum` | [1.0.24](https://github.com/phetsims/blackbody-spectrum/tree/1.0) † | 2025-06-10 |
| Build a Fraction | `build-a-fraction` | [1.0.29](https://github.com/phetsims/build-a-fraction/tree/1.0) † | 2025-06-10 |
| Build a Molecule | `build-a-molecule` | [1.0.23](https://github.com/phetsims/build-a-molecule/tree/1.0) † | 2025-06-10 |
| Build a Nucleus | `build-a-nucleus` | [1.1.8](https://github.com/phetsims/build-a-nucleus/tree/1.1) | 2026-02-06 |
| Build an Atom | `build-an-atom` | [1.8.4](https://github.com/phetsims/build-an-atom/tree/1.8) | 2026-02-06 |
| Buoyancy | `buoyancy` | [1.2.9](https://github.com/phetsims/buoyancy/tree/1.2) | 2026-02-06 |
| Buoyancy: Basics | `buoyancy-basics` | [1.2.8](https://github.com/phetsims/buoyancy-basics/tree/1.2) | 2026-02-06 |
| Calculus Grapher | `calculus-grapher` | [1.0.16](https://github.com/phetsims/calculus-grapher/tree/1.0) | 2026-02-06 |
| Capacitor Lab: Basics | `capacitor-lab-basics` | [1.6.37](https://github.com/phetsims/capacitor-lab-basics/tree/1.6) † | 2025-06-10 |
| Center and Variability | `center-and-variability` | [1.2.3](https://github.com/phetsims/center-and-variability/tree/1.2) | 2026-02-06 |
| Charges and Fields | `charges-and-fields` | [1.0.65](https://github.com/phetsims/charges-and-fields/tree/1.0) † | 2025-06-10 |
| Circuit Construction Kit: AC | `circuit-construction-kit-ac` | [1.0.21](https://github.com/phetsims/circuit-construction-kit-ac/tree/1.0) † | 2026-02-06 |
| Circuit Construction Kit: AC - Virtual Lab | `circuit-construction-kit-ac-virtual-lab` | [1.0.20](https://github.com/phetsims/circuit-construction-kit-ac-virtual-lab/tree/1.0) † | 2026-02-06 |
| Circuit Construction Kit: DC | `circuit-construction-kit-dc` | [1.4.3](https://github.com/phetsims/circuit-construction-kit-dc/tree/1.4) | 2026-02-06 |
| Circuit Construction Kit: DC - Virtual Lab | `circuit-construction-kit-dc-virtual-lab` | [1.4.3](https://github.com/phetsims/circuit-construction-kit-dc-virtual-lab/tree/1.4) | 2026-02-06 |
| Collision Lab | `collision-lab` | [1.1.21](https://github.com/phetsims/collision-lab/tree/1.1) † | 2025-06-10 |
| Color Vision | `color-vision` | [1.3.4](https://github.com/phetsims/color-vision/tree/1.3) | 2026-02-06 |
| Concentration | `concentration` | [1.8.3](https://github.com/phetsims/concentration/tree/1.8) | 2026-02-06 |
| Coulomb's Law | `coulombs-law` | [1.0.29](https://github.com/phetsims/coulombs-law/tree/1.0) † | 2025-06-10 |
| Curve Fitting | `curve-fitting` | [1.0.18](https://github.com/phetsims/curve-fitting/tree/1.0) † | 2025-06-10 |
| Density | `density` | [1.2.8](https://github.com/phetsims/density/tree/1.2) | 2026-02-06 |
| Diffusion | `diffusion` | [1.1.5](https://github.com/phetsims/diffusion/tree/1.1) | 2026-02-06 |
| Energy Forms and Changes | `energy-forms-and-changes` | [1.4.22](https://github.com/phetsims/energy-forms-and-changes/tree/1.4) † | 2025-06-10 |
| Energy Skate Park | `energy-skate-park` | [1.3.8](https://github.com/phetsims/energy-skate-park/tree/1.3) | 2026-02-06 |
| Energy Skate Park: Basics | `energy-skate-park-basics` | [1.1.36](https://github.com/phetsims/energy-skate-park-basics/tree/1.1) † | 2025-06-10 |
| Equality Explorer | `equality-explorer` | [1.2.3](https://github.com/phetsims/equality-explorer/tree/1.2) | 2026-02-06 |
| Equality Explorer: Basics | `equality-explorer-basics` | [1.2.3](https://github.com/phetsims/equality-explorer-basics/tree/1.2) | 2026-02-06 |
| Equality Explorer: Two Variables | `equality-explorer-two-variables` | [1.2.3](https://github.com/phetsims/equality-explorer-two-variables/tree/1.2) | 2026-02-06 |
| Expression Exchange | `expression-exchange` | [1.1.31](https://github.com/phetsims/expression-exchange/tree/1.1) † | 2025-06-10 |
| Faraday's Electromagnetic Lab | `faradays-electromagnetic-lab` | [1.0.5](https://github.com/phetsims/faradays-electromagnetic-lab/tree/1.0) | 2026-02-06 |
| Faraday's Law | `faradays-law` | [1.4.22](https://github.com/phetsims/faradays-law/tree/1.4) † | 2025-06-10 |
| Forces and Motion: Basics | `forces-and-motion-basics` | [2.6.2](https://github.com/phetsims/forces-and-motion-basics/tree/2.6) | 2026-02-06 |
| Fourier: Making Waves | `fourier-making-waves` | [1.1.3](https://github.com/phetsims/fourier-making-waves/tree/1.1) | 2026-02-06 |
| Fraction Matcher | `fraction-matcher` | [1.2.19](https://github.com/phetsims/fraction-matcher/tree/1.2) † | 2025-06-10 |
| Fractions: Equality | `fractions-equality` | [1.1.20](https://github.com/phetsims/fractions-equality/tree/1.1) † | 2025-06-10 |
| Fractions: Intro | `fractions-intro` | [1.0.31](https://github.com/phetsims/fractions-intro/tree/1.0) † | 2025-06-10 |
| Fractions: Mixed Numbers | `fractions-mixed-numbers` | [1.0.31](https://github.com/phetsims/fractions-mixed-numbers/tree/1.0) † | 2025-06-10 |
| Friction | `friction` | [1.6.19](https://github.com/phetsims/friction/tree/1.6) | 2026-02-06 |
| Function Builder | `function-builder` | [1.2.16](https://github.com/phetsims/function-builder/tree/1.2) † | 2025-06-10 |
| Function Builder: Basics | `function-builder-basics` | [1.2.17](https://github.com/phetsims/function-builder-basics/tree/1.2) † | 2026-02-06 |
| Gas Properties | `gas-properties` | [1.1.6](https://github.com/phetsims/gas-properties/tree/1.1) | 2026-02-16 |
| Gases Intro | `gases-intro` | [1.1.5](https://github.com/phetsims/gases-intro/tree/1.1) | 2026-02-06 |
| Gene Expression Essentials | `gene-expression-essentials` | [1.0.34](https://github.com/phetsims/gene-expression-essentials/tree/1.0) † | 2025-06-10 |
| Generator | `generator` | [1.0.5](https://github.com/phetsims/generator/tree/1.0) | 2026-02-06 |
| Geometric Optics | `geometric-optics` | [1.3.14](https://github.com/phetsims/geometric-optics/tree/1.3) | 2026-02-06 |
| Geometric Optics: Basics | `geometric-optics-basics` | [1.3.14](https://github.com/phetsims/geometric-optics-basics/tree/1.3) | 2026-02-06 |
| Graphing Lines | `graphing-lines` | [1.4.6](https://github.com/phetsims/graphing-lines/tree/1.4) | 2026-02-06 |
| Graphing Quadratics | `graphing-quadratics` | [1.4.1](https://github.com/phetsims/graphing-quadratics/tree/1.4) | 2026-02-06 |
| Graphing Slope-Intercept | `graphing-slope-intercept` | [1.2.6](https://github.com/phetsims/graphing-slope-intercept/tree/1.2) | 2026-02-06 |
| Gravity and Orbits | `gravity-and-orbits` | [1.6.26](https://github.com/phetsims/gravity-and-orbits/tree/1.6) | 2026-02-06 |
| Gravity Force Lab | `gravity-force-lab` | [2.2.22](https://github.com/phetsims/gravity-force-lab/tree/2.2) † | 2025-06-11 |
| Gravity Force Lab: Basics | `gravity-force-lab-basics` | [1.1.23](https://github.com/phetsims/gravity-force-lab-basics/tree/1.1) † | 2026-02-06 |
| Greenhouse Effect | `greenhouse-effect` | [1.3.9](https://github.com/phetsims/greenhouse-effect/tree/1.3) | 2026-02-06 |
| Hooke's Law | `hookes-law` | [1.2.2](https://github.com/phetsims/hookes-law/tree/1.2) | 2026-02-06 |
| Isotopes and Atomic Mass | `isotopes-and-atomic-mass` | [1.1.26](https://github.com/phetsims/isotopes-and-atomic-mass/tree/1.1) † | 2025-06-11 |
| John Travoltage | `john-travoltage` | [1.6.22](https://github.com/phetsims/john-travoltage/tree/1.6) † | 2026-02-06 |
| Kepler's Laws | `keplers-laws` | [1.2.10](https://github.com/phetsims/keplers-laws/tree/1.2) | 2026-02-06 |
| Least-Squares Regression | `least-squares-regression` | [1.2.3](https://github.com/phetsims/least-squares-regression/tree/1.2) | 2026-02-06 |
| Magnet and Compass | `magnet-and-compass` | [1.0.5](https://github.com/phetsims/magnet-and-compass/tree/1.0) | 2026-02-06 |
| Magnets and Electromagnets | `magnets-and-electromagnets` | [1.0.5](https://github.com/phetsims/magnets-and-electromagnets/tree/1.0) | 2026-02-06 |
| Make a Ten | `make-a-ten` | [1.0.32](https://github.com/phetsims/make-a-ten/tree/1.0) † | 2025-06-11 |
| Masses and Springs | `masses-and-springs` | [1.0.27](https://github.com/phetsims/masses-and-springs/tree/1.0) † | 2025-06-11 |
| Masses and Springs: Basics | `masses-and-springs-basics` | [1.0.26](https://github.com/phetsims/masses-and-springs-basics/tree/1.0) † | 2025-06-11 |
| Mean: Share and Balance | `mean-share-and-balance` | [1.1.5](https://github.com/phetsims/mean-share-and-balance/tree/1.1) | 2026-02-06 |
| Membrane Transport | `membrane-transport` | [1.0.3](https://github.com/phetsims/membrane-transport/tree/1.0) | 2026-02-06 |
| Models of the Hydrogen Atom | `models-of-the-hydrogen-atom` | [1.0.6](https://github.com/phetsims/models-of-the-hydrogen-atom/tree/1.0) | 2026-02-06 |
| Molarity | `molarity` | [1.5.21](https://github.com/phetsims/molarity/tree/1.5) † | 2025-06-11 |
| Molecule Polarity | `molecule-polarity` | [1.3.14](https://github.com/phetsims/molecule-polarity/tree/1.3) | 2026-02-06 |
| Molecule Shapes | `molecule-shapes` | [1.6.17](https://github.com/phetsims/molecule-shapes/tree/1.6) | 2026-02-06 |
| Molecule Shapes: Basics | `molecule-shapes-basics` | [1.6.17](https://github.com/phetsims/molecule-shapes-basics/tree/1.6) | 2026-02-06 |
| Molecules and Light | `molecules-and-light` | [1.5.30](https://github.com/phetsims/molecules-and-light/tree/1.5) † | 2025-11-04 |
| My Solar System | `my-solar-system` | [1.3.12](https://github.com/phetsims/my-solar-system/tree/1.3) | 2026-02-06 |
| Natural Selection | `natural-selection` | [1.5.13](https://github.com/phetsims/natural-selection/tree/1.5) | 2026-02-06 |
| Neuron | `neuron` | [1.1.34](https://github.com/phetsims/neuron/tree/1.1) † | 2025-06-11 |
| Normal Modes | `normal-modes` | [1.0.15](https://github.com/phetsims/normal-modes/tree/1.0) † | 2025-06-11 |
| Number Compare | `number-compare` | [1.0.11](https://github.com/phetsims/number-compare/tree/1.0) | 2026-02-06 |
| Number Line: Distance | `number-line-distance` | [1.1.9](https://github.com/phetsims/number-line-distance/tree/1.1) | 2026-02-06 |
| Number Line: Integers | `number-line-integers` | [1.2.10](https://github.com/phetsims/number-line-integers/tree/1.2) | 2026-02-06 |
| Number Line: Operations | `number-line-operations` | [1.1.8](https://github.com/phetsims/number-line-operations/tree/1.1) | 2026-02-06 |
| Number Pairs | `number-pairs` | [2.0.1](https://github.com/phetsims/number-pairs/tree/2.0) | 2026-02-06 |
| Number Play | `number-play` | [1.1.11](https://github.com/phetsims/number-play/tree/1.1) | 2026-02-06 |
| Ohm's Law | `ohms-law` | [1.4.28](https://github.com/phetsims/ohms-law/tree/1.4) † | 2025-06-11 |
| Pendulum Lab | `pendulum-lab` | [1.0.33](https://github.com/phetsims/pendulum-lab/tree/1.0) † | 2025-06-11 |
| pH Scale | `ph-scale` | [1.7.3](https://github.com/phetsims/ph-scale/tree/1.7) | 2026-02-06 |
| pH Scale: Basics | `ph-scale-basics` | [1.7.2](https://github.com/phetsims/ph-scale-basics/tree/1.7) | 2026-02-06 |
| Plinko Probability | `plinko-probability` | [1.1.34](https://github.com/phetsims/plinko-probability/tree/1.1) † | 2025-06-11 |
| Projectile Data Lab | `projectile-data-lab` | [1.0.10](https://github.com/phetsims/projectile-data-lab/tree/1.0) | 2026-02-06 |
| Projectile Motion | `projectile-motion` | [1.0.32](https://github.com/phetsims/projectile-motion/tree/1.0) † | 2025-06-11 |
| Projectile Sampling Distributions | `projectile-sampling-distributions` | [1.0.11](https://github.com/phetsims/projectile-sampling-distributions/tree/1.0) | 2026-02-06 |
| Proportion Playground | `proportion-playground` | [1.0.31](https://github.com/phetsims/proportion-playground/tree/1.0) † | 2025-06-11 |
| Quadrilateral | `quadrilateral` | [1.1.12](https://github.com/phetsims/quadrilateral/tree/1.1) | 2026-02-06 |
| Quantum Coin Toss | `quantum-coin-toss` | [1.0.2](https://github.com/phetsims/quantum-coin-toss/tree/1.0) | 2026-02-06 |
| Quantum Measurement | `quantum-measurement` | [1.0.3](https://github.com/phetsims/quantum-measurement/tree/1.0) | 2026-02-06 |
| Ratio and Proportion | `ratio-and-proportion` | [1.2.18](https://github.com/phetsims/ratio-and-proportion/tree/1.2) | 2026-02-06 |
| Reactants, Products and Leftovers | `reactants-products-and-leftovers` | [1.3.3](https://github.com/phetsims/reactants-products-and-leftovers/tree/1.3) | 2026-02-06 |
| Resistance in a Wire | `resistance-in-a-wire` | [1.6.29](https://github.com/phetsims/resistance-in-a-wire/tree/1.6) † | 2025-06-11 |
| Rutherford Scattering | `rutherford-scattering` | [1.1.26](https://github.com/phetsims/rutherford-scattering/tree/1.1) † | 2025-06-11 |
| Sound Waves | `sound-waves` | [1.1.9](https://github.com/phetsims/sound-waves/tree/1.1) | 2026-02-06 |
| States of Matter | `states-of-matter` | [1.2.21](https://github.com/phetsims/states-of-matter/tree/1.2) † | 2025-06-11 |
| States of Matter: Basics | `states-of-matter-basics` | [1.2.21](https://github.com/phetsims/states-of-matter-basics/tree/1.2) † | 2025-06-11 |
| Trig Tour | `trig-tour` | [1.1.5](https://github.com/phetsims/trig-tour/tree/1.1) | 2026-02-06 |
| Under Pressure | `under-pressure` | [1.1.34](https://github.com/phetsims/under-pressure/tree/1.1) † | 2025-06-11 |
| Unit Rates | `unit-rates` | [1.1.3](https://github.com/phetsims/unit-rates/tree/1.1) | 2026-02-06 |
| Vector Addition | `vector-addition` | [1.2.1](https://github.com/phetsims/vector-addition/tree/1.2) | 2026-02-06 |
| Vector Addition: Equations | `vector-addition-equations` | [1.2.1](https://github.com/phetsims/vector-addition-equations/tree/1.2) | 2026-02-06 |
| Wave Interference | `wave-interference` | [2.0.20](https://github.com/phetsims/wave-interference/tree/2.0) † | 2025-06-11 |
| Wave on a String | `wave-on-a-string` | [1.2.1](https://github.com/phetsims/wave-on-a-string/tree/1.2) | 2026-02-06 |
| Waves Intro | `waves-intro` | [1.1.21](https://github.com/phetsims/waves-intro/tree/1.1) † | 2025-06-11 |

[simulation-ids.txt](simulation-ids.txt) lists the IDs, one per line.

### Ported simulations

The CC BY 4.0 releases of the simulations marked † run on PhET common code that is too old for the WebWriter bridge. Their builds combine the release's own sources with newer common code: the repositories PhET publishes under MIT (Joist, Scenery, Sun, Axon, Tambo and the others) at the commits of the Vector Addition 1.2.1 release of 6 February 2026, before the licence change. Molarity, Molecules and Light and the States of Matter simulations also use PhET's Nitroglycerin library (MIT) at the commit Beer's Law Lab 1.8.4 pins. Build a Molecule uses it too, together with PhET's Mobius and Vegas libraries (MIT) at the commits Density 1.2.8 and Number Pairs 2.0.1 pin, and Make a Ten uses Vegas at that commit as well; `ports/mobius.patch` points Mobius's imports of Scenery's former index module at the modules themselves. Collision Lab, Masses and Springs, Masses and Springs: Basics and Waves Intro use PhET's Griddle library (MIT) at the commit Circuit Construction Kit: DC - Virtual Lab 1.4.3 pins. Gravity Force Lab: Basics also uses the Gravity Force Lab and Inverse Square Law Common repositories, Gravity Force Lab and Coulomb's Law the Inverse Square Law Common repository, and Waves Intro the Wave Interference repository, at the commits their releases pin; `ports/gravity-force-lab-for-basics.patch`, `ports/inverse-square-law-common.patch`, `ports/inverse-square-law-common-for-gravity-force-lab.patch`, `ports/inverse-square-law-common-for-coulombs-law.patch` and `ports/wave-interference-for-waves-intro.patch` port the modules these simulations use. Isotopes and Atomic Mass and Rutherford Scattering use PhET's Shred library (MIT), each at the commit its release pins; `ports/shred.patch` and `ports/shred-for-rutherford-scattering.patch` port the modules they use. Blackbody Spectrum, Capacitor Lab: Basics, Charges and Fields, Coulomb's Law, Curve Fitting, Energy Skate Park: Basics, Gravity Force Lab, Isotopes and Atomic Mass, Make a Ten, Masses and Springs, Masses and Springs: Basics, Molarity, Ohm's Law, Pendulum Lab, Plinko Probability, Projectile Motion, Proportion Playground, Resistance in a Wire and Rutherford Scattering are older still: their releases consist of RequireJS modules, which their ports turn into ES modules, as PhET did for its later releases. The builds of Capacitor Lab: Basics, Charges and Fields, Coulomb's Law, Energy Skate Park: Basics, Gravity Force Lab, Isotopes and Atomic Mass, Make a Ten, Masses and Springs, Masses and Springs: Basics, Molarity, Ohm's Law, Pendulum Lab, Plinko Probability, Projectile Motion, Proportion Playground and Rutherford Scattering then generate the modules for their images and sounds with Chipper's `modulify` step, as PhET's own builds of newer releases do. The Circuit Construction Kit: AC simulations use the common code of the Circuit Construction Kit: DC 1.4.3 release of the same day instead, including its circuit model and views from the Circuit Construction Kit Common repository (CC BY 4.0 at that commit), in place of the older commit of that repository their releases pin. The lock records this common code under `commonCode`.

Wave Interference 2.0.20 uses the shared wave model, views and three sound samples from the CC BY release of Waves Intro 1.1.21. Its diffraction, interference and slits screens come from Wave Interference itself. Under Pressure 1.1.34 uses the Fluid Pressure and Flow sources pinned by that release. Wave Interference, Gene Expression Essentials and Neuron use Griddle from Circuit Construction Kit: DC - Virtual Lab 1.4.3.

Area Builder, Expression Exchange and the five fraction simulations use Vegas from Number Pairs 2.0.1. Build a Fraction, Fractions: Intro and Fractions: Mixed Numbers share the Fractions Common sources pinned by Fractions: Mixed Numbers 1.0.31. Fraction Matcher and Fractions: Equality use the matching game from the Fractions Common version pinned by Fractions: Equality 1.1.20.

Atomic Interactions and States of Matter: Basics consist mostly of code from the States of Matter repository. Both are built with that repository at the commit of the States of Matter 1.2.21 release and the same port, `ports/states-of-matter.patch`. States of Matter: Basics 1.2.21 pins a commit with the same code. Atomic Interactions 1.2.19 pins an older commit from 2021, whose code the States of Matter release updates in five files.

Function Builder: Basics is built the same way from the Function Builder repository at the commit of the Function Builder 1.2.16 release with `ports/function-builder.patch`; the commit Function Builder: Basics 1.2.17 pins has the same code. Masses and Springs: Basics 1.0.26 uses the Masses and Springs repository at the later commit it pins, with `ports/masses-and-springs-for-basics.patch`. Circuit Construction Kit: AC - Virtual Lab 1.0.20 uses the Circuit Construction Kit: AC repository at the commit of the AC 1.0.21 release with `ports/circuit-construction-kit-ac.patch`; the commit it pins differs only in the AC simulation's own entry point, documentation and configuration.

`ports/<id>.patch` holds the changes to each release's sources. They were written from that CC BY 4.0 release and the MIT common code only, never from PhET's later CC BY-NC sources. The changes rename modules and move to the newer framework APIs (strings, layout, radio buttons, carousels, checkboxes, keyboard help, keyboard dragging, grabbing with the keyboard, accessible sliders, voicing, observable arrays, buckets, stopwatches, sounds, colour profiles, preferences), turn the older class definitions of Molecules and Light and the RequireJS-era releases into JavaScript classes, and remove the releases' PhET-iO serialization, which the Adapted-from-PhET brand doesn't contain. Older releases remove items from observable arrays that may no longer hold them, which their arrays ignored; the newer arrays would remove another item, so the ports check first. Their arrays also looped over a copy, so the ports loop over a copy where a loop removes items, as Shred's atom does when Isotopes and Atomic Mass rebuilds it. John Travoltage and Gravity Force Lab: Basics leave out their prototype of vibration feedback, which ran only with a development query parameter and needs PhET's Tappi library. Gravity Force Lab: Basics hands its release's mapping of the force to the pitch of the force sound to the newer sound class. The States of Matter model keeps its own methods that save and restore the particles, without PhET-iO types; its adapter uses them. The projector colours of Charges and Fields, Coulomb's Law, Rutherford Scattering and the States of Matter simulations move from their Options dialog to Joist's Preferences, as in the other simulations with a projector mode. The schematic standard and ammeter readout of the Circuit Construction Kit: AC simulations move from their Options dialog to the Preferences, as in Circuit Construction Kit: DC. Where the newer common code lacks or changed a component a RequireJS-era release uses, its port copies the release's own MIT component into the simulation: Make a Ten keeps its release's drag listener that picks the closest number, Masses and Springs its timer, drag handler and thermal energy button, Masses and Springs: Basics the later timer and drag handler its release pins, Pendulum Lab the timer, drag handlers and thermal energy button of its release, Coulomb's Law the drag handler of its ruler, Gravity Force Lab Tambo's sound generator that maps the force to the pitch of its force sound, Capacitor Lab: Basics the drag handler of its voltmeter, Charges and Fields the property sets, events, drag handler and measuring tape of its release, Energy Skate Park: Basics the property sets and events of its release, and Isotopes and Atomic Mass the sphere bucket of its release, which lets go of a particle when the user grabs it, and, in its copy of Shred, the drag handler of its particles; these property sets leave out their PhET-iO instrumentation. Energy Skate Park: Basics also reads its debugging query parameters with a helper of its own, where its release used its older Chipper's, stores its track data in typed arrays, where its release used a fast-array helper that the newer common code no longer has, and draws the cut and delete icons of its control points with the Font Awesome glyphs of its release's icon component (SIL OFL 1.1). As in its release, its skater starts on the ground at (3.5 m, 0), to the right of the track. The two spring simulations, Pendulum Lab, Plinko Probability, Projectile Motion and Rutherford Scattering use the newer number control through a wrapper that takes the release's options and keeps its defaults; Masses and Springs: Basics uses the newer trash button with its release's defaults. Pendulum Lab shows its energy legend in Sun's newer dialog and draws its information icon with the Font Awesome glyph of its release's icon component (SIL OFL 1.1). Make a Ten slides its screens with Twixt's newer animation and shows its game sounds and information dialog with the newer Vegas and Sun components. Capacitor Lab: Basics fades its current arrows with Twixt's newer animation, where its release used Tween.js, which the newer common code no longer steps. The newer vectors no longer convert between two and three dimensions, so Capacitor Lab: Basics does that in a module of its own. Its release's model classes set their circuit and light bulb after calling the class they extend, which used them already; JavaScript classes can't do that, so the port passes them to that class. Charges and Fields returns its charges and sensors to their box with Twixt's newer animation, where its release used Tween.js. Its release reported its colours to a parent page and read every message the page sent as a colour change; the widget exchanges its own messages with the simulation, so the port leaves that out. Its view kept where the user dragged the voltage label of an equipotential line; the port keeps that position with the line, so that the adapter can restore it. Plinko Probability's release gave its probability slider a tick at the end of the rows range, which its older slider clamped to the end of the track; the port puts the tick there. Masses and Springs built a checkbox group it then replaced and gave its toolbox a margin that its layout box ignored; the newer layout boxes would share the group's nodes and apply the margin, so the port leaves out both. Its library in Masses and Springs: Basics replaces a checkbox group in the same way, and passes its combo box margins that the release's combo box no longer read; the port leaves out the first group and those margins. Pendulum Lab's energy box keeps the space of its hidden pendulum choice, as its release's layout box did. The newer combo box has no label, so Molarity's solute combo box places its label to the left of the button as its release's combo box did. Molarity plays its release's own sounds for its checkbox and combo box, so the port turns off the sounds the newer components add, and its view gives the adapter the property of its values checkbox, which the newer checkbox doesn't expose. Coulomb's Law's charge controls set the charges without following them, as in its release, so its view gives the adapter both controls, through which it restores the charges. The newer screen view takes its accessible order in a play area and a control area, so Coulomb's Law and Rutherford Scattering split their releases' order between them. The models, strings, images and sounds stay as released.

## Changes in version 3

Version 2 bundled development builds of PhET's newer source, which PhET now licenses under CC BY-NC 4.0. Version 3 builds every simulation from its last CC BY 4.0 release instead.

Some simulations offer less than in version 2, because their CC BY 4.0 release predates a feature:

- **Region and culture**: Area Model Algebra, Area Model Multiplication, Energy Skate Park, Number Line: Distance and Number Line: Integers no longer offer the choice of region and culture. Their releases keep that choice in an older form of PhET's Joist framework, which the bridge doesn't read yet.
- **Energy Skate Park** 1.3.8 has no Show patterns preference.
- **Energy Skate Park: Basics** 1.1.36 has no bar graph zoom, speed value, reference height line, measuring tape, stopwatch or skater path, and no preferences for acceleration units or patterns. Checkpoints keep version 2's values for these without using them. Its Playground screen holds at most 15 track control points; checkpoints with more are not restored.
- **Build an Atom** 1.8.4 has no charge notation preference.
- **Calculus Grapher** checkpoints store the curve manipulation mode and width, but no longer the positions of the curve manipulator handles.
- **Capacitor Lab: Basics** 1.6.37 runs at one speed and has no play and pause button. Checkpoints keep version 2's speed and play state, which the release doesn't use.
- **Charges and Fields** 1.0.65 can't snap the charges and sensors to the grid. Checkpoints keep version 2's setting, which the release doesn't use.
- **Coulomb's Law** 1.0.29 shows the force values and their scientific notation with two checkboxes, where version 2 chose between decimal, scientific and hidden force values. Checkpoints keep that choice; hidden force values restore the screen's initial notation.
- **Masses and Springs** 1.0.27 and **Masses and Springs: Basics** 1.0.26 have a single timer. Checkpoints keep version 2's separate timer flag, which the releases don't use; Masses and Springs also keeps whether the ruler was dragged without using it.
- **Molecule Polarity** 1.3.14 has no advanced mode on the Real Molecules screen, and its checkpoints don't store the 3D rotation of the real molecule.
- **Ohm's Law** 1.4.28 shows the current in milliamps only; version 2 could switch it to amps. Checkpoints with amps are not restored.
- **Projectile Motion** 1.0.32 has no launch speed and angle deviations and no rapid fire. Checkpoints that use them are not restored. The release keeps no record of whether a projectile hit the target; checkpoints read it from the landing point.

### Checkpoints from version 2

Version 2 saved checkpoints under development build IDs such as `friction@1.7.0-dev.0-webwriter.1`. Version 3 adapters accept such a checkpoint only where it restores correctly in the release build; the round-trip test applies one version 2 checkpoint per simulation from `tests/legacy-checkpoints.json`.

- **Restored** (90): Acid-Base Solutions, Area Builder, Area Model Algebra, Area Model Decimals, Area Model Introduction, Area Model Multiplication, Arithmetic, Atomic Interactions, Balancing Act, Balancing Chemical Equations, Beer's Law Lab, Blackbody Spectrum, Build a Fraction, Build a Molecule, Build a Nucleus, Buoyancy, Capacitor Lab: Basics, Center and Variability, Charges and Fields, Collision Lab, Color Vision, Concentration, Coulomb's Law, Curve Fitting, Diffusion, Energy Forms and Changes, Energy Skate Park: Basics, Equality Explorer, Equality Explorer: Basics, Equality Explorer: Two Variables, Expression Exchange, Faraday's Electromagnetic Lab, Faraday's Law, Fourier: Making Waves, Fraction Matcher, Fractions: Equality, Fractions: Intro, Fractions: Mixed Numbers, Friction, Function Builder, Function Builder: Basics, Gas Properties, Gases Intro, Generator, Graphing Lines, Graphing Quadratics, Graphing Slope-Intercept, Gravity and Orbits, Gravity Force Lab, Gravity Force Lab: Basics, Hooke's Law, Isotopes and Atomic Mass, John Travoltage, Kepler's Laws, Least-Squares Regression, Magnet and Compass, Magnets and Electromagnets, Make a Ten, Masses and Springs, Masses and Springs: Basics, Mean: Share and Balance, Membrane Transport, Molarity, Molecules and Light, My Solar System, Number Compare, Number Line: Distance, Number Line: Integers, Number Line: Operations, Number Pairs, Number Play, Ohm's Law, Pendulum Lab, pH Scale, pH Scale: Basics, Projectile Motion, Proportion Playground, Quadrilateral, Quantum Coin Toss, Quantum Measurement, Ratio and Proportion, Reactants, Products and Leftovers, Resistance in a Wire, Rutherford Scattering, States of Matter, Trig Tour, Under Pressure, Unit Rates, Vector Addition, Vector Addition: Equations.
- **Restored, then the simulation moves on** (27): Balloons and Static Electricity, Bending Light, Buoyancy: Basics, Circuit Construction Kit: AC, Circuit Construction Kit: AC - Virtual Lab, Circuit Construction Kit: DC, Circuit Construction Kit: DC - Virtual Lab, Density, Forces and Motion: Basics, Gene Expression Essentials, Geometric Optics, Geometric Optics: Basics, Greenhouse Effect, Models of the Hydrogen Atom, Molecule Shapes, Molecule Shapes: Basics, Natural Selection, Neuron, Normal Modes, Plinko Probability, Projectile Data Lab, Projectile Sampling Distributions, Sound Waves, States of Matter: Basics, Wave Interference, Wave on a String, Waves Intro. The model keeps running, so values such as time differ a moment after the restore.
- **Not restored** (4): Build an Atom, Calculus Grapher, Energy Skate Park, Molecule Polarity. These releases model the saved state differently. The widget shows the simulation in its initial state with the note "The saved state comes from another version of …" and doesn't report an error.

Kepler's Laws also accepts checkpoints saved with its 1.2.11 release build, as version 2 did.

If a document uses an unavailable simulation ID, the widget asks the author to choose a simulation.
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
its type lists, such as `hookes-law-screens='["intro","energy"]'`; missing or without a valid ID: all. A simulation
without such an attribute has a single screen.
An attribute described as "<type>: …" belongs to that simulation only; other simulations ignore it.
Preferences apply to every screen. A missing boolean preference is off; any other missing or invalid one keeps the
simulation's default.
The frame is 420px high and at least 460px wide; an inline style such as `style="height: 560px"` changes that.

| Name (Attribute Name) | Type | Description | Default |
| :-- | :-- | :-- | :-- |
| `type` | `string` | Simulation ID, such as "hookes-law"; the snippets show all. Missing: keplers-laws. An unknown ID shows a message instead. | - |
| `locale` | `string` | Legacy alias of lang, read only when lang is missing. Write lang. | - |
| `lang` | `string` | Simulation language, a BCP 47 tag such as "de" or "pt-BR". Missing: the nearest lang of the document. The closest bundled translation applies, else English. | - |
| `audio` | `"enabled" \| "muted"` | "muted" turns the sound off. Missing: "enabled". | - |
| `color-profile` | `"default" \| "projector"` | "projector" uses light backgrounds, in atomic-interactions, charges-and-fields, coulombs-law, diffusion, faradays-electromagnetic-lab, gas-properties, gases-intro, generator, gravity-and-orbits, keplers-laws, magnet-and-compass, magnets-and-electromagnets, models-of-the-hydrogen-atom, molecule-shapes, molecule-shapes-basics, my-solar-system, rutherford-scattering, states-of-matter and states-of-matter-basics only; other simulations ignore it. Missing: "default". | - |
| `region-and-culture` | `"usa" \| "africa" \| "africaModest" \| "asia" \| "latinAmerica" \| "oceania" \| "random"` | Region and culture of the people shown, in arithmetic*, balancing-act, center-and-variability, forces-and-motion-basics, graphing-lines*, graphing-slope-intercept*, mean-share-and-balance (*: also "random"). | - |
| `enabled-screens` | `("first-law" \| "second-law" \| "third-law" \| "all-laws")[]` | keplers-laws: screens learners can open. | - |
| `acid-base-solutions-screens` | `("intro" \| "my-solution")[]` | acid-base-solutions: screens learners can open. | - |
| `area-builder-screens` | `("explore" \| "game")[]` | area-builder: screens learners can open. | - |
| `area-model-algebra-screens` | `("explore" \| "generic" \| "variables" \| "game")[]` | area-model-algebra: screens learners can open. | - |
| `area-model-introduction-screens` | `("multiply" \| "partition")[]` | area-model-introduction: screens learners can open. | - |
| `area-model-multiplication-screens` | `("explore" \| "generic" \| "game")[]` | area-model-multiplication: screens learners can open. | - |
| `arithmetic-screens` | `("multiply" \| "factor" \| "divide")[]` | arithmetic: screens learners can open. | - |
| `balancing-act-screens` | `("intro" \| "balance-lab" \| "game")[]` | balancing-act: screens learners can open. | - |
| `balancing-chemical-equations-screens` | `("intro" \| "equations" \| "game")[]` | balancing-chemical-equations: screens learners can open. | - |
| `beers-law-lab-screens` | `("concentration" \| "beers-law")[]` | beers-law-lab: screens learners can open. | - |
| `bending-light-screens` | `("intro" \| "prisms" \| "more-tools")[]` | bending-light: screens learners can open. | - |
| `build-a-fraction-screens` | `("build-a-fraction" \| "mixed-numbers" \| "lab")[]` | build-a-fraction: screens learners can open. | - |
| `build-a-molecule-screens` | `("single" \| "multiple" \| "playground")[]` | build-a-molecule: screens learners can open. | - |
| `build-a-nucleus-screens` | `("decay" \| "chart-intro")[]` | build-a-nucleus: screens learners can open. | - |
| `build-an-atom-screens` | `("atom" \| "symbol" \| "game")[]` | build-an-atom: screens learners can open. | - |
| `buoyancy-screens` | `("compare" \| "explore" \| "lab" \| "shapes" \| "applications")[]` | buoyancy: screens learners can open. | - |
| `buoyancy-basics-screens` | `("compare" \| "explore")[]` | buoyancy-basics: screens learners can open. | - |
| `calculus-grapher-screens` | `("derivative" \| "integral" \| "advanced" \| "lab")[]` | calculus-grapher: screens learners can open. | - |
| `center-and-variability-screens` | `("median" \| "mean-and-median" \| "variability")[]` | center-and-variability: screens learners can open. | - |
| `circuit-construction-kit-ac-screens` | `("ac-voltage" \| "rlc" \| "lab")[]` | circuit-construction-kit-ac: screens learners can open. | - |
| `circuit-construction-kit-dc-screens` | `("intro" \| "lab")[]` | circuit-construction-kit-dc: screens learners can open. | - |
| `collision-lab-screens` | `("intro" \| "explore-1d" \| "explore-2d" \| "inelastic")[]` | collision-lab: screens learners can open. | - |
| `color-vision-screens` | `("single-bulb" \| "rgb-bulbs")[]` | color-vision: screens learners can open. | - |
| `density-screens` | `("intro" \| "compare" \| "mystery")[]` | density: screens learners can open. | - |
| `energy-forms-and-changes-screens` | `("intro" \| "systems")[]` | energy-forms-and-changes: screens learners can open. | - |
| `energy-skate-park-screens` | `("intro" \| "measure" \| "graphs" \| "playground")[]` | energy-skate-park: screens learners can open. | - |
| `equality-explorer-screens` | `("basics" \| "numbers" \| "variables" \| "operations" \| "solve-it")[]` | equality-explorer: screens learners can open. | - |
| `equality-explorer-basics-screens` | `("basics" \| "lab")[]` | equality-explorer-basics: screens learners can open. | - |
| `expression-exchange-screens` | `("basics" \| "explore" \| "negatives" \| "game")[]` | expression-exchange: screens learners can open. | - |
| `faradays-electromagnetic-lab-screens` | `("bar-magnet" \| "pickup-coil" \| "electromagnet" \| "transformer" \| "generator")[]` | faradays-electromagnetic-lab: screens learners can open. | - |
| `forces-and-motion-basics-screens` | `("net-force" \| "motion" \| "friction" \| "acceleration")[]` | forces-and-motion-basics: screens learners can open. | - |
| `fourier-making-waves-screens` | `("discrete" \| "wave-game" \| "wave-packet")[]` | fourier-making-waves: screens learners can open. | - |
| `gas-properties-screens` | `("ideal" \| "explore" \| "energy" \| "diffusion")[]` | gas-properties: screens learners can open. | - |
| `fraction-matcher-screens` | `("fractions" \| "mixed-numbers")[]` | fraction-matcher: screens learners can open. | - |
| `fractions-equality-screens` | `("equality-lab" \| "game")[]` | fractions-equality: screens learners can open. | - |
| `fractions-intro-screens` | `("intro" \| "game" \| "lab")[]` | fractions-intro: screens learners can open. | - |
| `fractions-mixed-numbers-screens` | `("intro" \| "game" \| "lab")[]` | fractions-mixed-numbers: screens learners can open. | - |
| `function-builder-screens` | `("patterns" \| "numbers" \| "equations" \| "mystery")[]` | function-builder: screens learners can open. | - |
| `function-builder-basics-screens` | `("patterns" \| "mystery")[]` | function-builder-basics: screens learners can open. | - |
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
| `magnets-and-electromagnets-screens` | `("bar-magnet" \| "electromagnet")[]` | magnets-and-electromagnets: screens learners can open. | - |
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
| `ph-scale-screens` | `("macro" \| "micro" \| "my-solution")[]` | ph-scale: screens learners can open. | - |
| `projectile-data-lab-screens` | `("variability" \| "sources" \| "measures" \| "sampling")[]` | projectile-data-lab: screens learners can open. | - |
| `quantum-measurement-screens` | `("coins" \| "photons" \| "spin" \| "bloch-sphere")[]` | quantum-measurement: screens learners can open. | - |
| `ratio-and-proportion-screens` | `("discover" \| "create")[]` | ratio-and-proportion: screens learners can open. | - |
| `reactants-products-and-leftovers-screens` | `("sandwiches" \| "molecules" \| "game")[]` | reactants-products-and-leftovers: screens learners can open. | - |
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
  "$id": "https://cdn.jsdelivr.net/npm/@webwriter/phet-simulation@3/schemas/checkpoint.schema.json",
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
      "description": "The simulation build that saved it, as \"<type>@<version>\". A simulation accepts only its own build and older builds it declares compatible; the widget shows any other checkpoint's simulation in its initial state with a note.",
      "examples": [
        "hookes-law@1.2.2-webwriter.1"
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
- `colorProfile`: "projector" when the `color-profile` attribute says so, otherwise "default".
- `audio`: "muted" when the `audio` attribute says so, otherwise "enabled".
- `regionAndCulture`: The region and culture in effect: the `region-and-culture` attribute when the loaded simulation supports that value, otherwise the simulation's default. Undefined until the simulation has loaded.
- `options`: WebWriter groups the settings by simulation, screens and preferences. Each control names the attribute it writes. The available controls depend on the loaded simulation and are disabled outside editing mode.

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

## Snippets
Examples and templates that WebWriter inserts as they are: Center and Variability (`@webwriter/phet-simulation/snippets/center-and-variability.html`), Build a Nucleus (`@webwriter/phet-simulation/snippets/build-a-nucleus.html`), Kepler's Laws (`@webwriter/phet-simulation/snippets/keplers-laws.html`), Sound Waves (`@webwriter/phet-simulation/snippets/sound-waves.html`), Quadrilateral (`@webwriter/phet-simulation/snippets/quadrilateral.html`), My Solar System (`@webwriter/phet-simulation/snippets/my-solar-system.html`), Calculus Grapher (`@webwriter/phet-simulation/snippets/calculus-grapher.html`), Number Compare (`@webwriter/phet-simulation/snippets/number-compare.html`), Number Play (`@webwriter/phet-simulation/snippets/number-play.html`), Greenhouse Effect (`@webwriter/phet-simulation/snippets/greenhouse-effect.html`), Geometric Optics: Basics (`@webwriter/phet-simulation/snippets/geometric-optics-basics.html`), Mean: Share and Balance (`@webwriter/phet-simulation/snippets/mean-share-and-balance.html`), Geometric Optics (`@webwriter/phet-simulation/snippets/geometric-optics.html`), Density (`@webwriter/phet-simulation/snippets/density.html`), Circuit Construction Kit: AC (`@webwriter/phet-simulation/snippets/circuit-construction-kit-ac.html`), Circuit Construction Kit: AC - Virtual Lab (`@webwriter/phet-simulation/snippets/circuit-construction-kit-ac-virtual-lab.html`), Normal Modes (`@webwriter/phet-simulation/snippets/normal-modes.html`), Fourier: Making Waves (`@webwriter/phet-simulation/snippets/fourier-making-waves.html`), Number Line: Distance (`@webwriter/phet-simulation/snippets/number-line-distance.html`), Ratio and Proportion (`@webwriter/phet-simulation/snippets/ratio-and-proportion.html`), Collision Lab (`@webwriter/phet-simulation/snippets/collision-lab.html`), Number Line: Operations (`@webwriter/phet-simulation/snippets/number-line-operations.html`), Energy Skate Park (`@webwriter/phet-simulation/snippets/energy-skate-park.html`), Build a Molecule (`@webwriter/phet-simulation/snippets/build-a-molecule.html`), Natural Selection (`@webwriter/phet-simulation/snippets/natural-selection.html`), Number Line: Integers (`@webwriter/phet-simulation/snippets/number-line-integers.html`), Vector Addition: Equations (`@webwriter/phet-simulation/snippets/vector-addition-equations.html`), Vector Addition (`@webwriter/phet-simulation/snippets/vector-addition.html`), Curve Fitting (`@webwriter/phet-simulation/snippets/curve-fitting.html`), Gravity Force Lab: Basics (`@webwriter/phet-simulation/snippets/gravity-force-lab-basics.html`), Waves Intro (`@webwriter/phet-simulation/snippets/waves-intro.html`), Diffusion (`@webwriter/phet-simulation/snippets/diffusion.html`), Gases Intro (`@webwriter/phet-simulation/snippets/gases-intro.html`), Gas Properties (`@webwriter/phet-simulation/snippets/gas-properties.html`), Blackbody Spectrum (`@webwriter/phet-simulation/snippets/blackbody-spectrum.html`), Masses and Springs: Basics (`@webwriter/phet-simulation/snippets/masses-and-springs-basics.html`), Energy Forms and Changes (`@webwriter/phet-simulation/snippets/energy-forms-and-changes.html`), Wave Interference (`@webwriter/phet-simulation/snippets/wave-interference.html`), Fractions: Mixed Numbers (`@webwriter/phet-simulation/snippets/fractions-mixed-numbers.html`), Fractions: Intro (`@webwriter/phet-simulation/snippets/fractions-intro.html`), Build a Fraction (`@webwriter/phet-simulation/snippets/build-a-fraction.html`), Fractions: Equality (`@webwriter/phet-simulation/snippets/fractions-equality.html`), Coulomb's Law (`@webwriter/phet-simulation/snippets/coulombs-law.html`), Graphing Quadratics (`@webwriter/phet-simulation/snippets/graphing-quadratics.html`), Masses and Springs (`@webwriter/phet-simulation/snippets/masses-and-springs.html`), Equality Explorer: Two Variables (`@webwriter/phet-simulation/snippets/equality-explorer-two-variables.html`), Equality Explorer: Basics (`@webwriter/phet-simulation/snippets/equality-explorer-basics.html`), Equality Explorer (`@webwriter/phet-simulation/snippets/equality-explorer.html`), Area Model Algebra (`@webwriter/phet-simulation/snippets/area-model-algebra.html`), Area Model Decimals (`@webwriter/phet-simulation/snippets/area-model-decimals.html`), Area Model Multiplication (`@webwriter/phet-simulation/snippets/area-model-multiplication.html`), Area Model Introduction (`@webwriter/phet-simulation/snippets/area-model-introduction.html`), Gene Expression Essentials (`@webwriter/phet-simulation/snippets/gene-expression-essentials.html`), Capacitor Lab: Basics (`@webwriter/phet-simulation/snippets/capacitor-lab-basics.html`), Circuit Construction Kit: DC - Virtual Lab (`@webwriter/phet-simulation/snippets/circuit-construction-kit-dc-virtual-lab.html`), Circuit Construction Kit: DC (`@webwriter/phet-simulation/snippets/circuit-construction-kit-dc.html`), Pendulum Lab (`@webwriter/phet-simulation/snippets/pendulum-lab.html`), Projectile Motion (`@webwriter/phet-simulation/snippets/projectile-motion.html`), Molecule Polarity (`@webwriter/phet-simulation/snippets/molecule-polarity.html`), Expression Exchange (`@webwriter/phet-simulation/snippets/expression-exchange.html`), Graphing Slope-Intercept (`@webwriter/phet-simulation/snippets/graphing-slope-intercept.html`), Function Builder: Basics (`@webwriter/phet-simulation/snippets/function-builder-basics.html`), Proportion Playground (`@webwriter/phet-simulation/snippets/proportion-playground.html`), Unit Rates (`@webwriter/phet-simulation/snippets/unit-rates.html`), Make a Ten (`@webwriter/phet-simulation/snippets/make-a-ten.html`), States of Matter: Basics (`@webwriter/phet-simulation/snippets/states-of-matter-basics.html`), States of Matter (`@webwriter/phet-simulation/snippets/states-of-matter.html`), Gravity and Orbits (`@webwriter/phet-simulation/snippets/gravity-and-orbits.html`), Plinko Probability (`@webwriter/phet-simulation/snippets/plinko-probability.html`), Atomic Interactions (`@webwriter/phet-simulation/snippets/atomic-interactions.html`), Charges and Fields (`@webwriter/phet-simulation/snippets/charges-and-fields.html`), Rutherford Scattering (`@webwriter/phet-simulation/snippets/rutherford-scattering.html`), Function Builder (`@webwriter/phet-simulation/snippets/function-builder.html`), Isotopes and Atomic Mass (`@webwriter/phet-simulation/snippets/isotopes-and-atomic-mass.html`), Neuron (`@webwriter/phet-simulation/snippets/neuron.html`), Trig Tour (`@webwriter/phet-simulation/snippets/trig-tour.html`), Bending Light (`@webwriter/phet-simulation/snippets/bending-light.html`), Arithmetic (`@webwriter/phet-simulation/snippets/arithmetic.html`), Hooke's Law (`@webwriter/phet-simulation/snippets/hookes-law.html`), Molecules and Light (`@webwriter/phet-simulation/snippets/molecules-and-light.html`), Least-Squares Regression (`@webwriter/phet-simulation/snippets/least-squares-regression.html`), Molecule Shapes (`@webwriter/phet-simulation/snippets/molecule-shapes.html`), Molecule Shapes: Basics (`@webwriter/phet-simulation/snippets/molecule-shapes-basics.html`), Reactants, Products and Leftovers (`@webwriter/phet-simulation/snippets/reactants-products-and-leftovers.html`), Energy Skate Park: Basics (`@webwriter/phet-simulation/snippets/energy-skate-park-basics.html`), Faraday's Law (`@webwriter/phet-simulation/snippets/faradays-law.html`), pH Scale: Basics (`@webwriter/phet-simulation/snippets/ph-scale-basics.html`), Area Builder (`@webwriter/phet-simulation/snippets/area-builder.html`), Wave on a String (`@webwriter/phet-simulation/snippets/wave-on-a-string.html`), Color Vision (`@webwriter/phet-simulation/snippets/color-vision.html`), pH Scale (`@webwriter/phet-simulation/snippets/ph-scale.html`), Balancing Chemical Equations (`@webwriter/phet-simulation/snippets/balancing-chemical-equations.html`), Graphing Lines (`@webwriter/phet-simulation/snippets/graphing-lines.html`), Fraction Matcher (`@webwriter/phet-simulation/snippets/fraction-matcher.html`), Balancing Act (`@webwriter/phet-simulation/snippets/balancing-act.html`), Acid-Base Solutions (`@webwriter/phet-simulation/snippets/acid-base-solutions.html`), Under Pressure (`@webwriter/phet-simulation/snippets/under-pressure.html`), Friction (`@webwriter/phet-simulation/snippets/friction.html`), Forces and Motion: Basics (`@webwriter/phet-simulation/snippets/forces-and-motion-basics.html`), John Travoltage (`@webwriter/phet-simulation/snippets/john-travoltage.html`), Concentration (`@webwriter/phet-simulation/snippets/concentration.html`), Gravity Force Lab (`@webwriter/phet-simulation/snippets/gravity-force-lab.html`), Balloons and Static Electricity (`@webwriter/phet-simulation/snippets/balloons-and-static-electricity.html`), Beer's Law Lab (`@webwriter/phet-simulation/snippets/beers-law-lab.html`), Molarity (`@webwriter/phet-simulation/snippets/molarity.html`), Ohm's Law (`@webwriter/phet-simulation/snippets/ohms-law.html`), Resistance in a Wire (`@webwriter/phet-simulation/snippets/resistance-in-a-wire.html`), Build an Atom (`@webwriter/phet-simulation/snippets/build-an-atom.html`), Buoyancy (`@webwriter/phet-simulation/snippets/buoyancy.html`), Buoyancy: Basics (`@webwriter/phet-simulation/snippets/buoyancy-basics.html`), Faraday's Electromagnetic Lab (`@webwriter/phet-simulation/snippets/faradays-electromagnetic-lab.html`), Generator (`@webwriter/phet-simulation/snippets/generator.html`), Magnet and Compass (`@webwriter/phet-simulation/snippets/magnet-and-compass.html`), Magnets and Electromagnets (`@webwriter/phet-simulation/snippets/magnets-and-electromagnets.html`), Membrane Transport (`@webwriter/phet-simulation/snippets/membrane-transport.html`), Models of the Hydrogen Atom (`@webwriter/phet-simulation/snippets/models-of-the-hydrogen-atom.html`), Number Pairs (`@webwriter/phet-simulation/snippets/number-pairs.html`), Projectile Data Lab (`@webwriter/phet-simulation/snippets/projectile-data-lab.html`), Projectile Sampling Distributions (`@webwriter/phet-simulation/snippets/projectile-sampling-distributions.html`), Quantum Coin Toss (`@webwriter/phet-simulation/snippets/quantum-coin-toss.html`), Quantum Measurement (`@webwriter/phet-simulation/snippets/quantum-measurement.html`).

*Attributes configure a widget in HTML; properties, methods and events are its JavaScript API. Editing config describes how [WebWriter](https://webwriter.app) treats the widget.*
<!-- webwriter:reference:end -->

---
*Generated with @webwriter/build@2.0.0*
