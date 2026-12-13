# Building the adapted simulations

Use Node.js 22 or 24 and run `npm run build:simulations`. Each simulation is built from its last PhET release under CC BY 4.0, as pinned in [simulations-build.lock.json](simulations-build.lock.json). PhET licensed its releases from 29 March 2026 on under CC BY-NC 4.0, so the package doesn't follow newer releases.

## The lock

Each entry in `sources` records one release:

- `version` and `branch`: the release and its release branch in the simulation's repository.
- `dependenciesCommit`: the commit on that branch where PhET recorded the release's `dependencies.json`, and `date`, its time.
- `dependencies`: the commit of every public repository in that `dependencies.json`. PhET-iO, Studio and the other private repositories are left out.
- `launcherArgs`: extra arguments the adapter's `installWebWriter()` takes from the simulation's launcher.
- `port`: present for a simulation that is ported to newer common code; see below.

`babel` pins the translations. Its commit (7 March 2026) predates the licence change. A release was chosen as the newest one whose `dependencies.json` commit predates the change and whose published HTML carries PhET's CC BY 4.0 notice.

## Ported simulations

Some CC BY 4.0 releases run on common code too old for the shared bridge. Such a simulation can be ported: its own repository stays at the release, and it is built with the common code of a newer release instead. The lock's `commonCode` section records that common code by the release it comes from, with the same fields as an entry in `sources`. `commonCode["vector-addition"]` is the common code of Vector Addition 1.2.1 (6 February 2026): Joist, Scenery, Sun, Axon and the other repositories PhET publishes under MIT, all from before the licence change. `commonCode["circuit-construction-kit-dc"]` is the common code of Circuit Construction Kit: DC 1.4.3 from the same day; it also contains the circuit model and views of Circuit Construction Kit Common at that release's CC BY 4.0 commit, which the Circuit Construction Kit: AC simulations use.

The entry of a ported simulation pins its release as usual. Its `port.commonCode` names the common code, and its `dependencies` are those of the common code plus the simulation's own commit. `port.extra` names a repository the common code lacks and the pinned release whose commit of it the port uses; Molecules and Light takes Nitroglycerin from Beer's Law Lab 1.8.4, Collision Lab takes Griddle from Circuit Construction Kit: DC - Virtual Lab 1.4.3, and Build a Molecule takes Vegas from Number Pairs 2.0.1. The release named may be a ported simulation itself, which then gives the commit it pins for its own repository: States of Matter: Basics and Atomic Interactions take `states-of-matter` from States of Matter 1.2.21. `port.libraries` maps such a repository to the patch the build applies to it after checking it out; both use `ports/states-of-matter.patch`, the patch of States of Matter itself. Function Builder: Basics takes `function-builder` from Function Builder 1.2.16 and Circuit Construction Kit: AC - Virtual Lab takes `circuit-construction-kit-ac` from Circuit Construction Kit: AC 1.0.21 in the same way. A library patch may also belong to a repository that is no simulation: Build a Molecule takes Mobius from Density 1.2.8 and applies `ports/mobius.patch`, which replaces Mobius's imports of Scenery's former index module with imports of the modules themselves. The release named may also be the simulation's own, for another repository it pins: Gravity Force Lab: Basics takes Gravity Force Lab and Inverse Square Law Common from its release 1.1.23 and applies `ports/gravity-force-lab.patch` and `ports/inverse-square-law-common.patch`, and Waves Intro takes Wave Interference from its release 1.1.21 and applies `ports/wave-interference.patch`; these patches port only the modules the simulation uses. Every simulation that applies a library patch must pin the same commit of that repository, and the patch is part of each one's build key.

`ports/<id>.patch` holds the changes to the release's own sources: renamed modules, the newer APIs of the common code, and the removal of PhET-iO serialization, which the Adapted-from-PhET brand doesn't include. The patch was written from the CC BY 4.0 release's sources and the MIT common code only, never from PhET's later CC BY-NC sources. It leaves out the generated image and sound modules; [build-port.mjs](build-port.mjs) points these at the newer asynchronous loader after applying the patch.

## What the build does

For each simulation, [build-release.mjs](build-release.mjs):

1. Checks that the release's `dependencies.json` matches the lock, then checks out every pinned repository. It fetches each pinned commit once from GitHub, shallowly, into a cache of bare repositories. For a port, it checks the simulation's commit against its release, the common code against the `dependencies.json` of the release it comes from, and every other pin against the common code or the `port.extra` release; then it applies the port's patch.
2. Installs Chipper's and Perennial's npm packages. These releases have no lockfiles, so npm resolves them with `--before` set to the release date, for a port the date of its common code.
3. Adds the **Adapted from PhET** brand to the simulation's supported brands. Removes PhET's Google Analytics script from Chipper's preloads and turns off Joist's update check, so a built simulation contacts no PhET server.
4. Stages the shared bridge from `adaptations/shared` in Joist. A generated `joistCompat.ts` gives it the Joist interfaces of that release. Releases without region and culture support get an empty list of regions. Adds the fullscreen button to the navigation bar where the release has the toolbar hook. Copies the adapter from `adaptations/<id>` and calls it from the simulation's launcher.
5. Runs Chipper's build for the Adapted-from-PhET brand and checks the output: PhET's CC BY 4.0 notice is present, no non-commercial notice and none of the analytics or update-check URLs.

A build is reused while its lock entry, its adapter, the files in `adaptations/shared` that the adapter imports and `build-release.mjs` are unchanged, and for a port also its common code, its patch and `build-port.mjs`. `PHET_BUILD_JOBS` sets the number of simulations built at once (1 to 4, default 2); each build needs about 3 GB of memory. The work happens in `PHET_BUILD_DIR` (default: a directory in the system temporary directory). It keeps the source cache (`sources`, or `PHET_SOURCE_CACHE`), the npm cache, the logs and the built HTML (`out`). Set `PHET_KEEP_WORKSPACES` to keep each simulation's checkout for debugging.

[split-simulations.mjs](split-simulations.mjs) then writes `sims/`. Each simulation is a module whose default export returns its complete HTML for the widget's sandboxed frame; its first lines give PhET's CC BY 4.0 attribution and the release. Scripts that several releases share byte for byte, such as PhET's third-party libraries, move to `sims/runtime.js` (all simulations) or `sims/shared-*.js` (some), so the browser fetches them once. The full build also writes `simulation-ids.txt` and the package's `./sims/*` exports.

Pass simulation IDs to build a subset for testing: `node tools/build-simulations.mjs keplers-laws`. The subset goes to `$PHET_BUILD_DIR/artifacts`; the package's `sims/` stays as it is.

## Adapters and checkpoints

Each adapter identifies every screen, reads its model state, and validates incoming values before applying them. Its build ID is `<id>@<release>-webwriter.<n>`. A checkpoint saved by another build is refused unless the adapter lists that build in `compatibleBuilds`; the widget then keeps the simulation as it is and shows a note. The adapters accept checkpoints of the package's earlier development builds where these restore, as `tests/legacy-checkpoints.json` records. Kepler's Laws also accepts checkpoints authored with PhET's 1.2.11 release build, which version 2.0.0 of the package used.

`tests/legacy-checkpoints.json` holds one checkpoint per simulation, saved by version 2 of the package after selecting the last screen and changing one control, and the outcome the current build must reach: `exact` (the checkpoint restores field for field), `moving` (it restores, but the model keeps running, so values such as time can change before they are read back; only screens, fields and discrete choices are compared) or `false` (the adapter doesn't accept that build, and the widget shows the note). The catalog test checks each outcome. A checkpoint counts as `moving` when the restored model changes within 1.5 seconds, even if the first read usually matches, because a frame can run before the read under load. When an adapter changes, capture the checkpoints again with version 2 and apply them to the new build to update the outcomes.

## Tests

Run `npm test` with Chrome or Chromium to check the catalog, licence notices and absence of analytics, and to exercise checkpoints and preferences in sandboxed frames. To test a subset build, set `PHET_TEST_ARTIFACT_DIR` to its `artifacts` directory and `PHET_TEST_SIMULATIONS` to a comma-separated list of IDs. Set `CHROME_BIN` to use another browser binary. In a container without a GPU, point it at a wrapper script that adds Chromium's `--use-angle=swiftshader --enable-unsafe-swiftshader` options; without WebGL, Buoyancy's 3D screens take longer to open than the widget waits for an answer.
