import assert from "node:assert/strict"
import {spawn} from "node:child_process"
import {existsSync} from "node:fs"
import {mkdtemp, readdir, readFile, rm} from "node:fs/promises"
import {createServer} from "node:http"
import {tmpdir} from "node:os"
import {join} from "node:path"
import {once} from "node:events"
import {pathToFileURL} from "node:url"
import test from "node:test"
import {drawerText, matchSimulationLocale} from "../localization/drawer.js"

test("drawer localization checks exact locale IDs before Intl fallbacks", () => {
  assert.match(drawerText("Preferences", "tl"), /Kagustuhan/)
  assert.match(drawerText("Simulation", "cnr"), /Симулација/)
  assert.equal(matchSimulationLocale("no", ["en", "nb"]), "nb")
})

const browser = process.env.CHROME_BIN ?? [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/chromium",
  "/usr/bin/google-chrome",
].find(existsSync)
const packageURL = new URL("../", import.meta.url)
const artifactsURL = process.env.PHET_TEST_ARTIFACT_DIR ?
  pathToFileURL(process.env.PHET_TEST_ARTIFACT_DIR + "/") : new URL("sims/", packageURL)
const lock = JSON.parse(await readFile(new URL("tools/simulations-build.lock.json", packageURL), "utf8"))
const html = script => `<!doctype html><html lang="en"><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-widget-test' 'strict-dynamic' 'unsafe-eval'; style-src-elem * data: blob: 'unsafe-inline'; style-src-attr 'unsafe-inline'; img-src * data: blob:; font-src * data:; connect-src 'self' data:; media-src * data: blob:; frame-src https: blob: data:">
<script type="module" nonce="widget-test" src="/widgets/webwriter-phet-simulation.js"></script>
<body style="max-width: 680px"><script type="module" nonce="widget-test" src="${script}"></script></body></html>`

async function browserInput(profile, pageURL) {
  const debugPort = (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n")[0]
  const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()
  const socket = new WebSocket(targets.find(target => target.url === pageURL).webSocketDebuggerUrl)
  await once(socket, "open")
  let nextId = 0
  const mouse = (type, x, y) => new Promise((resolve, reject) => {
    const id = ++nextId
    const onMessage = event => {
      const response = JSON.parse(event.data)
      if (response.id !== id) return
      socket.removeEventListener("message", onMessage)
      if (response.error) reject(new Error(response.error.message))
      else resolve()
    }
    socket.addEventListener("message", onMessage)
    socket.send(JSON.stringify({id, method: "Input.dispatchMouseEvent",
      params: {type, x, y, button: "left", clickCount: 1}}))
  })
  return {
    async click(x, y) {
      await mouse("mousePressed", x, y)
      await mouse("mouseReleased", x, y)
    },
    close: () => socket.close(),
  }
}

async function runBrowser(script, {ids = [], timeout = 65000} = {}) {
  assert.ok(browser && existsSync(browser), "Set CHROME_BIN to a Chrome or Chromium executable.")
  const profile = await mkdtemp(join(tmpdir(), "webwriter-phet-test-"))
  const paths = new Set([
    "/tests/widget.browser.js", "/tests/catalog.browser.js", "/tests/legacy-checkpoints.json", "/widgets/webwriter-phet-simulation.js",
    "/sims/adapters.js", "/sims/catalog.js", "/widgets/simulation-assets.js",
    "/simulations.json", "/editing-config.json", "/localization/drawer.js", "/localization/drawer.json",
  ])
  let resolve, reject
  const result = new Promise((onResult, onError) => { resolve = onResult; reject = onError })
  let input
  const server = createServer(async (request, response) => {
    if (request.method === "POST" && ["/test-result", "/test-click"].includes(request.url)) {
      let body = ""
      for await (const part of request) body += part
      if (request.url === "/test-result") {
        response.writeHead(204).end()
        resolve(JSON.parse(body))
      }
      else {
        try {
          input ??= await browserInput(profile, pageURL)
          await input.click(...JSON.parse(body))
          response.writeHead(204).end()
        }
        catch (error) {
          response.writeHead(500).end(error.message)
        }
      }
    }
    else if (request.url === "/") {
      response.writeHead(200, {"Content-Type": "text/html"}).end(html(script))
    }
    else if (request.url === "/test-simulations") {
      const versions = Object.fromEntries(ids.map(id => [id, lock.sources[id]?.version]))
      response.writeHead(200, {"Content-Type": "application/json"}).end(JSON.stringify({ids, versions}))
    }
    else if (paths.has(request.url) || /^\/sims\/[a-z0-9-]+\.js$/.test(request.url)) {
      try {
        const resource = paths.has(request.url) ? new URL(request.url.slice(1), packageURL) :
          new URL(request.url.slice("/sims/".length), artifactsURL)
        const source = await readFile(resource)
        const contentType = request.url.endsWith(".json") ? "application/json" : "text/javascript"
        response.writeHead(200, {"Content-Type": contentType}).end(source)
      }
      catch (error) {
        response.writeHead(404).end()
        reject(error)
      }
    }
    else response.writeHead(404).end()
  })
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve))
  const pageURL = `http://127.0.0.1:${server.address().port}/`
  const chrome = spawn(browser, [
    "--headless", "--no-first-run", "--no-default-browser-check", "--enable-logging=stderr",
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, pageURL,
  ], {stdio: ["ignore", "ignore", "pipe"]})
  let diagnostics = ""
  let exceptions = ""
  chrome.stderr.on("data", data => {
    const lines = String(data).split("\n")
    diagnostics = (diagnostics + lines.filter(line => !line.includes("Executing inline event handler")).join("\n")).slice(-3000)
    exceptions = (exceptions + lines.filter(line => /CONSOLE.*(?:Uncaught|TypeError|ReferenceError|SyntaxError)/.test(line))
      .map(line => line + "\n").join("")).slice(-10000)
  })
  chrome.once("error", reject)
  chrome.once("exit", code => reject(new Error(`Chrome exited early (${code}).\n${diagnostics}`)))
  const timer = setTimeout(() => reject(new Error(`Browser test did not report a result.\n${diagnostics}`)), timeout)
  try {
    const {error} = await result
    if (error) assert.fail(`${error}\n${exceptions || diagnostics}`)
  }
  finally {
    clearTimeout(timer)
    input?.close()
    if (chrome.pid && chrome.exitCode === null && chrome.signalCode === null) {
      const exited = once(chrome, "exit")
      chrome.kill()
      await exited
    }
    server.closeAllConnections()
    await new Promise(resolve => server.close(resolve))
    await rm(profile, {recursive: true, force: true, maxRetries: 3})
  }
}

if (!process.env.PHET_TEST_SIMULATIONS) {
  test("PhET adapters save and restore state in sandboxed browser frames", {timeout: 70000}, () =>
    runBrowser("/tests/widget.browser.js"))
}

const {default: bundled} = await import(new URL("bundled.js", artifactsURL))

// PhET released these builds under CC BY 4.0. The package must not ship PhET's analytics or update check.
const tracking = [/googletagmanager/i, /google-analytics/i, /gtag\(/, /immediate\.gif/, /phet\.colorado\.edu\/yotta/,
  /\/yotta\//, /check-html-updates/, /html-sim-update/]
test("Every bundled simulation is PhET's CC BY 4.0 release without analytics", async () => {
  for (const [id, load] of Object.entries(bundled)) {
    const {default: simulation} = await load()
    const html = simulation()
    const header = html.match(/<!--([\s\S]*?)-->/g)?.find(comment => comment.includes("licensed under")) ?? ""
    assert.match(header, /This file is licensed under Creative Commons Attribution 4\.0\n/, `${id}: missing the CC BY 4.0 notice`)
    assert.doesNotMatch(html, /NonCommercial|CC BY-NC|CC-BY-NC/i, `${id}: mentions a non-commercial licence`)
    assert.match(header, new RegExp(`\\b${lock.sources[id].version.replaceAll(".", "\\.")}\\b`), `${id}: not release ${lock.sources[id].version}`)
    for (const pattern of tracking) assert.doesNotMatch(html, pattern, `${id}: contains ${pattern}`)
  }
})
if (!process.env.PHET_TEST_ARTIFACT_DIR) {
  test("The package bundles and exports every PhET simulation", async () => {
    const json = async file => JSON.parse(await readFile(new URL(file, packageURL), "utf8"))
    const [catalog, lock, manifest] = await Promise.all([
      json("simulations.json"), json("tools/simulations-build.lock.json"), json("package.json"),
    ])
    const names = Object.keys(catalog).sort()
    assert.deepEqual(Object.keys(bundled).sort(), names)
    assert.deepEqual(Object.keys(lock.sources).sort(), names)
    assert.deepEqual(Object.keys(await json("tests/legacy-checkpoints.json")).sort(), names)
    assert.deepEqual((await readdir(new URL("snippets/", packageURL))).filter(file => file.endsWith(".html")).sort(),
      names.map(id => id + ".html").sort())
    for (const config of [manifest.editingConfig, await json("editing-config.json")]) {
      assert.deepEqual(Object.keys(config).filter(key => key.startsWith("./snippets/")).sort(),
        names.map(id => "./snippets/" + id))
    }
    assert.deepEqual(Object.keys(manifest.exports).filter(key => key.startsWith("./snippets/")).sort(),
      names.map(id => "./snippets/" + id + ".html").sort())
    assert.equal(await readFile(new URL("simulation-ids.txt", packageURL), "utf8"), names.join("\n") + "\n")
    assert.equal(manifest.exports["./simulation-ids.txt"], "./simulation-ids.txt")
    const {default: titles} = await import(new URL("sims/catalog.js", packageURL))
    assert.deepEqual(titles, Object.fromEntries(Object.entries(catalog).map(([id, entry]) => [id, entry.title])))
    const {default: groups} = await import(new URL("sims/groups.js", packageURL))
    assert.deepEqual(Object.keys(groups).sort(), names)
    for (const file of ["runtime", "bundled", "groups", ...names]) {
      const path = `./sims/${file}.js`
      assert.equal(manifest.exports[path], path)
      assert.ok(existsSync(new URL(path, packageURL)), `Missing package asset: ${path}`)
    }
    for (const name of names) {
      const module = await readFile(new URL(`sims/${name}.js`, packageURL), "utf8")
      const dependencies = [...module.matchAll(/^import shared\d+ from "\.\/(shared-[a-f0-9]+\.js)";/gm)].map(match => match[1])
      assert.deepEqual(groups[name], dependencies, `${name}: assets differ from the module imports`)
      assert.ok(module.startsWith("// Generated by") && module.includes(
        "// Simulation by PhET Interactive Simulations, University of Colorado Boulder, licensed under CC BY 4.0 " +
        `(https://creativecommons.org/licenses/by/4.0/).\n// Built from release ${lock.sources[name].version} and modified:`),
      `${name}: missing PhET's attribution`)
    }
    const subjects = new Set(["Biology", "Chemistry", "Earth & Space", "Math & Statistics", "Physics"])
    for (const name of names) {
      const snippet = `./snippets/${name}`
      assert.equal(manifest.exports[`${snippet}.html`], `${snippet}.html`)
      assert.ok(subjects.has(manifest.editingConfig[snippet]?.category), `Missing or invalid insertion category: ${snippet}`)
    }
  })
}
const ids = process.env.PHET_TEST_SIMULATIONS?.split(",") ??
  Object.keys(bundled).filter(id => id !== "keplers-laws")
for (const id of ids) assert.ok(Object.hasOwn(bundled, id), `Unknown bundled simulation: ${id}`)
for (let i = 0; i < ids.length; i += 10) {
  const batch = ids.slice(i, i + 10)
  test(`PhET catalog round trip: ${batch[0]} to ${batch.at(-1)}`, {timeout: 305000}, () =>
    runBrowser("/tests/catalog.browser.js", {ids: batch, timeout: 300000}))
}
