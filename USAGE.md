# PhET simulations for WebWriter

Insert a PhET snippet, then select the widget and use **Simulation** in the drawer to switch to another simulation. The selection is stored as a `type` attribute, such as `type="hookes-law"`. Widgets authored before this attribute was added still open Kepler’s Laws. Existing plain iframe embeds still open as authored.

The widget keeps its authored size, audio, color profile, and language when switching. The WebWriter controls and simulation titles follow the nearest HTML `lang` value and cover all 102 WebWriter target locales. The embedded simulation uses the closest locale in its own bundled PhET translations and falls back to English when it has no match. A package language keyword means at least one bundled simulation has a translation for that language. Availability varies by simulation.

Bundled simulations save a separate checkpoint for each simulation type. Switching saves any completed interaction that is still waiting for autosave.

- Use **Enabled screens** to choose which screens learners can open in simulations with more than one screen. An empty selection enables all screens.
- Use **Preferences** to edit general settings and the selected simulation’s own preferences, when available.
- Use **Full Screen** beside the simulation’s settings cog to expand the simulation. Press Escape or use the same button to return to the document.
- Interact with the simulation in edit mode and WebWriter saves the experiment shortly after the interaction ends. During visible playback it saves changes every ten seconds, with longer intervals for large experiments.

WebWriter’s Undo and Redo step through automatic checkpoints and authored settings. Applying an authored change such as undo, redo, or a collaborator’s edit suspends automatic saving until the next simulation interaction. Unchanged samples are skipped, and saving pauses offscreen or in a hidden tab.

Checkpoints capture each screen’s experiment, including hidden screens. The model adapter restores the saved inputs, tools, and motion where available. Simulations may reconstruct derived results and finish or reset gestures and short animations that were still in progress.

Each checkpoint names the simulation build that saved it. Version 3 builds every simulation from a different PhET release than version 2 did. Where a version 2 checkpoint restores correctly, the new build accepts it. Otherwise the widget shows the simulation in its initial state with a note that the saved state comes from another version. The authored checkpoint stays in the document until the next save replaces it. The [README](README.md#checkpoints-from-version-2) lists which simulations accept version 2 checkpoints.

The widget stores preferences in reflected attributes and the versioned checkpoint in a direct `<script type="application/json" slot="data">` block. Changes made during learner interaction remain local to the simulation. The selected simulation runs in a sandboxed frame.

## Offline HTML and app bundles

WebWriter embeds the shared runtime and the files required by each selected simulation. To include two different simulations offline, insert both widgets before exporting. A checkpoint saved for another simulation does not add that simulation to the export. Switching to an unavailable simulation in the offline document shows a message and leaves the checkpoint intact.

When using a direct module script ending in `widgets/webwriter-phet-simulation.js`, keep the package directory structure intact. If your application bundles the widget into another script, serve the package’s unchanged `sims/` directory next to the HTML page. The widget requests each selected simulation’s files on demand. Allow requests to that location and to `data:` URLs in the page’s `connect-src` policy.

The catalog lives in `simulations.json`. Model adapters in `adaptations/` supply screen identifiers and state readers and writers. The common bridge handles preferences and checkpoint exchange. A checkpoint’s `data-simulation` attribute identifies its simulation type; an unmarked block belongs to Kepler’s Laws for compatibility with older documents.

## Build and test

Use Node.js 22 or 24 and run `npm run build:simulations` to rebuild from the pinned public release sources. See the [build details](tools/README.md) for the source pins, subset builds, and test options. Run `npm test` with Chrome or Chromium to verify save and restore behavior.

The WebWriter widget is MIT-licensed. The adapted simulation sources and adapters are GPLv3; PhET’s framework code and two simulations’ sources are MIT. The bundled simulations are PhET releases licensed under CC BY 4.0. Their HTML retains PhET’s CC BY 4.0 notice and its third-party asset notices. The [README](README.md#licences-and-provenance) lists each release and describes the changes. The corresponding source consists of the pinned public source and dependencies, the build recipe, and the adapters in `adaptations/`. The bundled simulations use the **Adapted from PhET** brand.
