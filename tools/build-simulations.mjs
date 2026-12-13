#!/usr/bin/env node
// Builds the bundled PhET simulations from the releases pinned in tools/simulations-build.lock.json. See tools/README.md.
//
//   node tools/build-simulations.mjs            build every simulation whose inputs changed and update sims/
//   node tools/build-simulations.mjs <ids...>   build these into $PHET_BUILD_DIR/artifacts for testing
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildRelease, createSources } from './build-release.mjs';
import { writeSimulations } from './split-simulations.mjs';

const packageRoot = resolve( dirname( fileURLToPath( import.meta.url ) ), '..' );
const readJSON = path => JSON.parse( readFileSync( path, 'utf8' ) );
const lock = readJSON( join( packageRoot, 'tools/simulations-build.lock.json' ) );
const all = Object.keys( lock.sources ).sort();
const releases = Object.fromEntries( all.map( name => {
  const { version, port } = lock.sources[ name ];
  const target = port && lock.commonCode[ port.commonCode ];
  return [ name, { version, port: target ? `${port.commonCode} ${target.version}` : null } ];
} ) );
const requested = process.argv.slice( 2 );
const names = requested.length ? [ ...new Set( requested ) ].sort() : all;
for ( const name of names ) {
  if ( !Object.hasOwn( lock.sources, name ) ) {
    throw new Error( `No pinned release for ${name}.` );
  }
}
const jobs = Number( process.env.PHET_BUILD_JOBS ?? 2 );
if ( !Number.isSafeInteger( jobs ) || jobs < 1 || jobs > 4 ) {
  throw new Error( 'PHET_BUILD_JOBS must be 1 to 4. Each build needs about 3 GB of memory.' );
}
if ( ![ '22', '24' ].includes( process.versions.node.split( '.' )[ 0 ] ) ) {
  console.warn( `The builds were tested with Node.js 22 and 24; current version is ${process.versions.node}.` );
}

const buildDir = resolve( process.env.PHET_BUILD_DIR || join( tmpdir(), 'webwriter-phet-builds' ) );
const outputDir = join( buildDir, 'out' );
const npmCache = join( buildDir, 'npm-cache' );
const sources = createSources( resolve( process.env.PHET_SOURCE_CACHE || join( buildDir, 'sources' ) ) );
mkdirSync( join( buildDir, 'logs' ), { recursive: true } );

// A build is reused while its release pin, its port patches, its adapter, the shared adapter files that the adapter
// imports and the per-release build steps are unchanged.
const sharedDir = join( packageRoot, 'adaptations/shared' );
const buildSteps = readFileSync( join( packageRoot, 'tools/build-release.mjs' ), 'utf8' );
const buildStepsKey = createHash( 'sha256' ).update( buildSteps ).update( lock.babel.commit ).digest( 'hex' );
const portSteps = readFileSync( join( packageRoot, 'tools/build-port.mjs' ), 'utf8' );
const localImports = source => [ ...source.matchAll( /(['"])\.\/([\w-]+)\.js\1/g ) ].map( match => `${match[ 2 ]}.ts` );
// build-release.mjs wires these shared files into Joist itself.
const wiredShared = [ ...buildSteps.matchAll( /\.\/webwriter\/([\w-]+)\.js/g ) ].map( match => `${match[ 1 ]}.ts` );
function inputKey( name ) {
  const pin = lock.sources[ name ];
  const hash = createHash( 'sha256' ).update( buildStepsKey ).update( JSON.stringify( pin ) );
  if ( pin.port ) {
    hash.update( portSteps ).update( JSON.stringify( lock.commonCode[ pin.port.commonCode ] ) )
      .update( readFileSync( join( packageRoot, 'ports', `${name}.patch` ) ) );
    for ( const patch of Object.values( pin.port.libraries ?? {} ) ) {
      hash.update( readFileSync( join( packageRoot, 'ports', `${patch}.patch` ) ) );
    }
  }
  const adapterDir = join( packageRoot, 'adaptations', name );
  const pending = [ ...wiredShared ];
  for ( const file of readdirSync( adapterDir ).filter( file => file.endsWith( '.ts' ) ).sort() ) {
    const source = readFileSync( join( adapterDir, file ), 'utf8' );
    hash.update( `${file}\0${source}\0` );
    pending.push( ...localImports( source ) );
  }
  // As in the build, './x.js' names the shared file when adaptations/shared has one.
  const shared = new Set();
  while ( pending.length ) {
    const file = pending.pop();
    if ( !shared.has( file ) && existsSync( join( sharedDir, file ) ) ) {
      shared.add( file );
      pending.push( ...localImports( readFileSync( join( sharedDir, file ), 'utf8' ) ) );
    }
  }
  for ( const file of [ ...shared ].sort() ) {
    hash.update( `shared/${file}\0${readFileSync( join( sharedDir, file ) )}\0` );
  }
  return hash.digest( 'hex' );
}
const metadataPath = name => join( outputDir, `${name}.json` );
const isCurrent = name => existsSync( join( outputDir, `${name}.html` ) ) && existsSync( metadataPath( name ) ) &&
                          readJSON( metadataPath( name ) ).key === inputKey( name );

const babelDir = join( buildDir, `babel-${lock.babel.commit}` );
if ( !existsSync( join( babelDir, '.git' ) ) ) {
  rmSync( babelDir, { recursive: true, force: true } );
  await sources.checkout( 'babel', lock.babel.commit, babelDir );
}

const pending = names.filter( name => !isCurrent( name ) );
console.log( `${names.length - pending.length} of ${names.length} builds are current. Building ${pending.join( ', ' ) || 'nothing'}.` );
const failures = [];
let next = 0;
async function worker() {
  while ( next < pending.length ) {
    const name = pending[ next++ ];
    // Another run with the same build directory may have built it meanwhile.
    if ( isCurrent( name ) ) {
      console.log( `${name} is current.` );
      continue;
    }
    const pin = lock.sources[ name ];
    const log = join( buildDir, 'logs', `${name}.log` );
    const workspace = join( buildDir, 'work', name );
    const started = Date.now();
    // The key describes the inputs as they were when the build started.
    const key = inputKey( name );
    try {
      const { size, notes } = await buildRelease( { name, pin, lock, sources, babelDir, workspace, outputDir, npmCache, log } );
      writeFileSync( metadataPath( name ), `${JSON.stringify( { key, version: pin.version, size, notes }, null, 2 )}\n` );
      console.log( `Built ${name} ${pin.version} in ${Math.round( ( Date.now() - started ) / 1000 )} s${notes.length ? ` (${notes.join( '; ' )})` : ''}.` );
      if ( !process.env.PHET_KEEP_WORKSPACES ) {
        rmSync( workspace, { recursive: true, force: true } );
      }
    }
    catch ( error ) {
      failures.push( name );
      const tail = existsSync( log ) ? readFileSync( log, 'utf8' ).slice( -4000 ) : '';
      console.error( `Could not build ${name} ${pin.version}: ${error.message}. See ${log}\n${tail}` );
    }
  }
}
await Promise.all( Array.from( { length: Math.min( jobs, pending.length ) }, worker ) );
if ( failures.length ) {
  throw new Error( `PhET build failed: ${failures.join( ', ' )}.` );
}

if ( requested.length ) {
  const artifacts = join( buildDir, 'artifacts' );
  rmSync( artifacts, { recursive: true, force: true } );
  await writeSimulations( names, outputDir, artifacts, releases );
  console.log( `Wrote ${names.length} simulations to ${artifacts}. Test them with PHET_TEST_ARTIFACT_DIR=${artifacts}.` );
}
else {
  const staging = join( buildDir, 'package-sims' );
  rmSync( staging, { recursive: true, force: true } );
  const artifacts = await writeSimulations( all, outputDir, staging, releases );
  const simsDir = join( packageRoot, 'sims' );
  // Everything in sims/ except the hand-written adapters and the generated catalog comes from this build.
  const generated = file => file.startsWith( 'LICENSE-' ) || file.endsWith( '.js' ) && ![ 'adapters.js', 'catalog.js' ].includes( file );
  for ( const file of readdirSync( simsDir ) ) {
    if ( generated( file ) && !artifacts.has( file ) ) {
      rmSync( join( simsDir, file ) );
    }
  }
  for ( const file of artifacts ) {
    // Copy, then rename inside sims/, so PHET_BUILD_DIR may be on another drive.
    copyFileSync( join( staging, file ), join( simsDir, `${file}.tmp` ) );
    renameSync( join( simsDir, `${file}.tmp` ), join( simsDir, file ) );
  }
  writeFileSync( join( packageRoot, 'simulation-ids.txt' ), `${all.join( '\n' )}\n` );
  const manifestPath = join( packageRoot, 'package.json' );
  const manifest = readJSON( manifestPath );
  const exports = Object.entries( manifest.exports ).filter( ( [ key ] ) => !/^\.\/sims\/[^/]+\.js$/.test( key ) );
  const simulationExports = [ ...artifacts ].filter( file => file.endsWith( '.js' ) ).sort().map( file => [ `./sims/${file}`, `./sims/${file}` ] );
  manifest.exports = Object.fromEntries( [ ...exports.slice( 0, 1 ), ...simulationExports, ...exports.slice( 1 ) ] );
  writeFileSync( manifestPath, `${JSON.stringify( manifest, null, 4 )}\n` );
  console.log( `Wrote ${all.length} simulations to ${simsDir}.` );
}
