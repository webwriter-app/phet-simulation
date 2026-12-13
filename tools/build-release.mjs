// Builds one PhET simulation from its pinned release with the WebWriter adapter, the Adapted-from-PhET brand and no
// analytics. tools/build-simulations.mjs runs it for each simulation in tools/simulations-build.lock.json.
import { execFile, spawn } from 'node:child_process';
import { closeSync, copyFileSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { applyPort, checkPort, modulifyPort } from './build-port.mjs';

const packageRoot = resolve( dirname( fileURLToPath( import.meta.url ) ), '..' );
const execFileAsync = promisify( execFile );
const gitEnv = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
const readJSON = path => JSON.parse( readFileSync( path, 'utf8' ) );

// What a built simulation must not contain: Google Analytics, PhET's tracking pixel and its update check.
export const trackingPatterns = [ /googletagmanager/i, /google-analytics/i, /gtag\(/, /immediate\.gif/, /\/yotta\//,
  /check-html-updates/, /html-sim-update/ ];
export const ccByNotice = 'This file is licensed under Creative Commons Attribution 4.0';

const git = async args => ( await execFileAsync( 'git', args, { env: gitEnv, maxBuffer: 1 << 26 } ) ).stdout;
const remoteName = repo => repo === 'perennial-alias' ? 'perennial' : repo;

/** Fetches pinned commits into bare repositories, one shallow commit at a time, and checks them out. */
export function createSources( cacheDir, fetchJobs = 4 ) {
  mkdirSync( cacheDir, { recursive: true } );
  const chains = new Map();
  const waiting = [];
  let active = 0;
  const acquire = () => new Promise( resolve => {
    if ( active < fetchJobs ) {
      active++;
      resolve();
    }
    else {
      waiting.push( resolve );
    }
  } );
  const release = () => {
    const next = waiting.shift();
    if ( next ) {
      next();
    }
    else {
      active--;
    }
  };
  const has = ( gitDir, sha ) => git( [ '-C', gitDir, 'cat-file', '-e', `${sha}^{commit}` ] ).then( () => true, () => false );

  function ensure( repo, sha ) {
    const name = remoteName( repo );
    const gitDir = join( cacheDir, `${name}.git` );
    // Fetches into one repository run in order; git locks its shallow file.
    const current = ( chains.get( name ) ?? Promise.resolve() ).catch( () => undefined ).then( async () => {
      if ( !existsSync( join( gitDir, 'HEAD' ) ) ) {
        rmSync( gitDir, { recursive: true, force: true } );
        await git( [ 'init', '--quiet', '--bare', gitDir ] );
        await git( [ '-C', gitDir, 'remote', 'add', 'origin', `https://github.com/phetsims/${name}.git` ] );
      }
      if ( !await has( gitDir, sha ) ) {
        await acquire();
        try {
          await git( [ '-C', gitDir, 'fetch', '--quiet', '--depth=1', '--no-tags', 'origin', sha ] );
        }
        finally {
          release();
        }
        if ( !await has( gitDir, sha ) ) {
          throw new Error( `Could not fetch ${name} ${sha}.` );
        }
        await git( [ '-C', gitDir, 'update-ref', `refs/pins/${sha}`, sha ] );
      }
      return gitDir;
    } );
    chains.set( name, current );
    return current;
  }

  async function checkout( repo, sha, directory ) {
    const gitDir = await ensure( repo, sha );
    await git( [ 'init', '--quiet', directory ] );
    writeFileSync( join( directory, '.git/objects/info/alternates' ), `${join( gitDir, 'objects' )}\n` );
    if ( existsSync( join( gitDir, 'shallow' ) ) ) {
      copyFileSync( join( gitDir, 'shallow' ), join( directory, '.git/shallow' ) );
    }
    await git( [ '-C', directory, 'checkout', '--quiet', '--detach', sha ] );
  }

  async function show( repo, sha, path ) {
    const gitDir = await ensure( repo, sha );
    return git( [ '-C', gitDir, 'show', `${sha}:${path}` ] );
  }

  return { ensure, checkout, show };
}

function run( command, args, cwd, log, env = process.env ) {
  return new Promise( ( resolve, reject ) => {
    const fd = openSync( log, 'a' );
    try {
      writeFileSync( fd, `\n$ ${command} ${args.join( ' ' )}  (in ${cwd})\n` );
      const child = spawn( command, args, { cwd, env, stdio: [ 'ignore', fd, fd ] } );
      child.on( 'error', reject );
      child.on( 'exit', ( code, signal ) => code === 0 ? resolve() : reject( new Error( `${command} ${args[ 0 ]} failed (${signal || code})` ) ) );
    }
    finally {
      closeSync( fd );
    }
  } );
}

function patchFile( path, patch ) {
  const source = readFileSync( path, 'utf8' );
  const patched = patch( source );
  if ( patched !== source ) {
    writeFileSync( path, patched );
  }
  return patched !== source;
}

function patchManifest( sourceDir, pin ) {
  const path = join( sourceDir, 'package.json' );
  const manifest = readJSON( path );
  if ( manifest.version !== pin.version || !Array.isArray( manifest.phet?.supportedBrands ) ) {
    throw new Error( `Unexpected version or supported brands in ${path}.` );
  }
  if ( !manifest.phet.supportedBrands.includes( 'adapted-from-phet' ) ) {
    manifest.phet.supportedBrands.push( 'adapted-from-phet' );
    writeFileSync( path, `${JSON.stringify( manifest, null, 2 )}\n` );
  }
}

// Chipper preloads PhET's Google Analytics script for every brand; the script itself decides at runtime whether to
// report. Drop it from the build, and turn off Joist's update check, which asks phet.colorado.edu for newer versions.
function removeTracking( workspace ) {
  const buildPath = join( workspace, 'chipper/build.json' );
  const build = readJSON( buildPath );
  let removed = 0;
  for ( const entry of Object.values( build ) ) {
    if ( Array.isArray( entry?.preload ) ) {
      const kept = entry.preload.filter( file => !/google-analytics/.test( file ) );
      removed += entry.preload.length - kept.length;
      entry.preload = kept;
    }
  }
  if ( !removed ) {
    throw new Error( 'Expected the Google Analytics preload in chipper/build.json.' );
  }
  writeFileSync( buildPath, `${JSON.stringify( build, null, 2 )}\n` );

  const updateCheck = [ 'updateCheck.ts', 'updateCheck.js', 'UpdateCheck.ts', 'UpdateCheck.js' ]
    .map( file => join( workspace, 'joist/js', file ) ).find( existsSync );
  if ( !updateCheck ) {
    throw new Error( 'Expected Joist\'s update check.' );
  }
  patchFile( updateCheck, source => {
    const checked = /(this\.areUpdatesChecked\s*=\s*)[^;]+;/g;
    if ( [ ...source.matchAll( checked ) ].length !== 1 ) {
      throw new Error( `Unexpected update check in ${updateCheck}.` );
    }
    const patched = source.replace( checked, '$1false;' )
      .replace( /https?:\/\/phet\.colorado\.edu\/html-sim-update/g, '' )
      .replace( /\/\/phet\.colorado\.edu\/services\/check-html-updates/g, '' );
    if ( trackingPatterns.some( pattern => pattern.test( patched ) ) ) {
      throw new Error( `Unexpected update check URL in ${updateCheck}.` );
    }
    return patched;
  } );
}

// The shared bridge uses a few Joist APIs that changed between releases. joistCompat.ts gives it one interface.
function stageSharedBridge( workspace, notes ) {
  const joist = join( workspace, 'joist/js' );
  const simPath = [ 'Sim.ts', 'Sim.js' ].map( file => join( joist, file ) ).find( existsSync );
  const simSource = readFileSync( simPath, 'utf8' );
  if ( /#availableScreensProperty\b/.test( simSource ) || !/\bavailableScreensProperty\b/.test( simSource ) ) {
    throw new Error( 'Joist has no accessible availableScreensProperty.' );
  }
  patchFile( simPath, source => source.replace( /^(\s+)(?:declare\s+)?private(\s+(?:readonly\s+)?availableScreensProperty\b)/m, '$1public$2' ) );

  const toolbarPath = join( joist, 'A11yButtonsHBox.ts' );
  const preferencesButton = '    if ( sim.preferencesModel.shouldShowDialog() ) {';
  const toolbar = existsSync( toolbarPath ) ? readFileSync( toolbarPath, 'utf8' ) : '';
  if ( toolbar.includes( preferencesButton ) && /backgroundColorProperty/.test( toolbar ) ) {
    writeFileSync( toolbarPath, 'import createFullscreenButton from \'./webwriter/createFullscreenButton.js\';\n' +
      toolbar.replace( preferencesButton, `    const fullscreenButton = createFullscreenButton( sim, backgroundColorProperty );
    if ( fullscreenButton ) {
      a11yButtons.push( fullscreenButton );
    }

${preferencesButton}` ) );
  }
  else {
    notes.push( 'no fullscreen button' );
  }

  const strings = existsSync( join( joist, 'JoistFluent.ts' ) ) ? 'JoistFluent' : 'JoistStrings';
  const regionPath = join( joist, 'i18n/regionAndCultureProperty.ts' );
  let region;
  if ( !existsSync( regionPath ) ) {
    notes.push( 'no region and culture' );
    region = 'export const regionAndCultureProperty = { value: \'\' };\nexport const supportedRegionAndCultureValues: readonly string[] = [];';
  }
  else if ( /export const supportedRegionAndCultureValues\b/.test( readFileSync( regionPath, 'utf8' ) ) ) {
    region = 'export { default as regionAndCultureProperty, supportedRegionAndCultureValues } from \'../i18n/regionAndCultureProperty.js\';';
  }
  else {
    region = 'import regionAndCultureProperty from \'../i18n/regionAndCultureProperty.js\';\n' +
             'export { regionAndCultureProperty };\n' +
             'export const supportedRegionAndCultureValues: readonly string[] = regionAndCultureProperty.validValues ?? [];';
  }
  const target = join( joist, 'webwriter' );
  mkdirSync( target, { recursive: true } );
  writeFileSync( join( target, 'joistCompat.ts' ), [
    '// Generated by tools/build-release.mjs: the Joist APIs of this release that the WebWriter bridge uses.',
    `export { default as joistStrings } from '../${strings}.js';`,
    region,
    ''
  ].join( '\n' ) );
  const from = join( packageRoot, 'adaptations/shared' );
  const files = readdirSync( from ).filter( file => file.endsWith( '.ts' ) );
  for ( const file of files ) {
    copyFileSync( join( from, file ), join( target, file ) );
  }
  return new Set( [ ...files, 'joistCompat.ts' ].map( file => file.replace( /\.ts$/, '.js' ) ) );
}

function stageAdapter( name, pin, sourceDir, sharedFiles, ts ) {
  const adapterSourceDir = join( packageRoot, 'adaptations', name );
  const adapterFiles = readdirSync( adapterSourceDir ).filter( file => file.endsWith( '.ts' ) );
  if ( !adapterFiles.includes( 'install.ts' ) ) {
    throw new Error( `No install.ts in ${adapterSourceDir}.` );
  }
  const target = join( sourceDir, 'js/webwriter' );
  mkdirSync( target, { recursive: true } );
  for ( const file of adapterFiles ) {
    const source = readFileSync( join( adapterSourceDir, file ), 'utf8' );
    writeFileSync( join( target, file ), source.replace( /(['"])\.\/([\w-]+\.js)\1/g,
      ( match, quote, specifier ) => sharedFiles.has( specifier ) ? `${quote}../../../joist/js/webwriter/${specifier}${quote}` : match ) );
  }

  const mainDir = join( sourceDir, 'js' );
  const mainFile = readdirSync( mainDir ).find( file => file === `${name}-main.ts` || file === `${name}-main.js` );
  if ( !mainFile ) {
    throw new Error( `No launcher found for ${name}.` );
  }
  const mainPath = join( mainDir, mainFile );
  const source = readFileSync( mainPath, 'utf8' );
  const file = ts.createSourceFile( mainFile, source, ts.ScriptTarget.Latest, true );
  const startCalls = [];
  function visit( node ) {
    if ( ts.isExpressionStatement( node ) && ts.isCallExpression( node.expression ) ) {
      const { expression, arguments: args } = node.expression;
      if ( !args.length && ts.isPropertyAccessExpression( expression ) && expression.name.text === 'start' &&
           ( ts.isIdentifier( expression.expression ) || ts.isNewExpression( expression.expression ) ) ) {
        startCalls.push( { node, receiver: expression.expression } );
      }
    }
    ts.forEachChild( node, visit );
  }
  visit( file );
  if ( startCalls.length !== 1 ) {
    throw new Error( `Expected one recognizable Sim start call in ${mainPath}.` );
  }
  const { node, receiver } = startCalls[ 0 ];
  const position = node.getStart( file );
  const indent = source.slice( source.lastIndexOf( '\n', position - 1 ) + 1, position ).match( /^[ \t]*/ )[ 0 ];
  const before = ts.isNewExpression( receiver ) ? `const webwriterSim = ${receiver.getText( file )};\n${indent}webwriterSim.start();` :
                 node.getText( file );
  const nameOfSim = ts.isNewExpression( receiver ) ? 'webwriterSim' : receiver.getText( file );
  const args = pin.launcherArgs ?? [];
  if ( !args.every( arg => /^[a-zA-Z_$][\w$]*$/.test( arg ) ) ) {
    throw new Error( `Invalid adapter launcher arguments for ${name}.` );
  }
  const call = `installWebWriter( ${[ nameOfSim, ...args ].join( ', ' )} );`;
  const patched = `${source.slice( 0, position )}${before}\n${indent}${call}${source.slice( node.end )}`;
  // Let PhET initialize its own modules before the adapter imports any model
  // classes. Some upstream cycles rely on this entry point's import order.
  const afterImports = file.statements.filter( ts.isImportDeclaration ).at( -1 )?.end ?? 0;
  const adapterImport = '\nimport installWebWriter from \'./webwriter/install.js\';\n';
  writeFileSync( mainPath, patched.slice( 0, afterImports ) + adapterImport + patched.slice( afterImports ) );
}

async function installPackages( directory, date, log, env ) {
  const manifest = readJSON( join( directory, 'package.json' ) );
  const flags = [ '--ignore-scripts', '--no-audit', '--no-fund' ];
  if ( existsSync( join( directory, 'package-lock.json' ) ) ) {
    await run( 'npm', [ 'ci', ...flags ], directory, log, env );
  }
  else {
    // PhET did not commit lockfiles for these releases. Resolve as npm would have on the day of the release.
    await run( 'npm', [ 'install', ...flags, `--before=${date}` ], directory, log, env );
  }
  return manifest;
}

/**
 * Builds `name` in `workspace` and writes `<name>.html` and `<name>.LICENSE` to `outputDir`. Returns build notes.
 */
export async function buildRelease( { name, pin, lock, sources, babelDir, workspace, outputDir, npmCache, log } ) {
  rmSync( workspace, { recursive: true, force: true } );
  mkdirSync( workspace, { recursive: true } );
  writeFileSync( log, `Building ${name} ${pin.version}\n` );
  const notes = [];

  // The release's own record of its dependencies must match the lock.
  const record = JSON.parse( await sources.show( name, pin.dependenciesCommit, 'dependencies.json' ) );
  if ( !record.comment?.includes( `${name} ${pin.version} ` ) ) {
    throw new Error( `${pin.dependenciesCommit} does not record ${name} ${pin.version}.` );
  }
  if ( pin.port ) {
    const target = lock.commonCode?.[ pin.port.commonCode ];
    if ( !target ) {
      throw new Error( `No common code ${pin.port.commonCode} for the port of ${name}.` );
    }
    checkPort( name, pin, record, lock, JSON.parse( await sources.show( pin.port.commonCode, target.dependenciesCommit, 'dependencies.json' ) ) );
  }
  else {
    for ( const [ repo, sha ] of Object.entries( pin.dependencies ) ) {
      if ( record[ repo ]?.sha !== sha ) {
        throw new Error( `The lock pins ${repo} ${sha}, the release ${record[ repo ]?.sha}.` );
      }
    }
  }
  await Promise.all( Object.entries( pin.dependencies ).map( ( [ repo, sha ] ) => sources.checkout( repo, sha, join( workspace, repo ) ) ) );
  symlinkSync( babelDir, join( workspace, 'babel' ), 'dir' );
  // PhET-iO is private. Joist imports this module only to test whether PhET-iO is present.
  mkdirSync( join( workspace, 'phet-io/js' ), { recursive: true } );
  writeFileSync( join( workspace, 'phet-io/js/phetioEngine.js' ), '// Stub: PhET-iO is not part of this build.\nexport default null;\n' );

  const sourceDir = join( workspace, name );
  if ( pin.port ) {
    await applyPort( name, sourceDir, log );
  }
  patchManifest( sourceDir, pin );
  removeTracking( workspace );
  const sharedFiles = stageSharedBridge( workspace, notes );

  const env = { ...process.env, npm_config_cache: npmCache, npm_config_update_notifier: 'false' };
  // Chipper and Perennial come from the common code that a port targets.
  const toolsDate = pin.port ? lock.commonCode[ pin.port.commonCode ].date : pin.date;
  await installPackages( join( workspace, 'chipper' ), toolsDate, log, env );
  await installPackages( join( workspace, 'perennial-alias' ), toolsDate, log, env );
  const simManifest = readJSON( join( sourceDir, 'package.json' ) );
  const simDependencies = Object.keys( { ...simManifest.dependencies, ...simManifest.devDependencies } );
  if ( existsSync( join( sourceDir, 'package-lock.json' ) ) || simDependencies.some( dependency => dependency !== 'grunt' ) ) {
    await installPackages( sourceDir, toolsDate, log, env );
  }
  else {
    // Most releases declare only Grunt. Use Chipper's.
    mkdirSync( join( sourceDir, 'node_modules' ), { recursive: true } );
    symlinkSync( join( workspace, 'chipper/node_modules/grunt' ), join( sourceDir, 'node_modules/grunt' ), 'dir' );
  }
  if ( pin.port ) {
    await modulifyPort( pin, sourceDir, join( workspace, 'chipper/node_modules/.bin/grunt' ), log, env );
  }

  const requireChipper = createRequire( join( workspace, 'chipper/package.json' ) );
  let ts;
  try {
    ts = requireChipper( 'typescript' );
  }
  catch {
    ts = createRequire( join( workspace, 'perennial-alias/package.json' ) )( 'typescript' );
  }
  stageAdapter( name, pin, sourceDir, sharedFiles, ts );

  await run( join( workspace, 'chipper/node_modules/.bin/grunt' ), [
    '--brands=adapted-from-phet', '--locales=en', '--lint=false', '--noTSC', '--allHTML'
  ], sourceDir, log, env );

  const htmlPath = join( sourceDir, `build/adapted-from-phet/${name}_all_adapted-from-phet.html` );
  const html = readFileSync( htmlPath, 'utf8' );
  if ( !html.includes( ccByNotice ) || /NonCommercial|CC BY-NC/i.test( html ) ) {
    throw new Error( `${name} ${pin.version} does not carry PhET's CC BY 4.0 notice.` );
  }
  const tracking = trackingPatterns.filter( pattern => pattern.test( html ) );
  if ( tracking.length ) {
    throw new Error( `${name} still contains ${tracking.join( ', ' )}.` );
  }
  if ( !html.includes( 'window.phet.chipper.locale = \'en\';' ) ) {
    notes.push( 'no initial locale hook' );
  }
  mkdirSync( outputDir, { recursive: true } );
  writeFileSync( join( outputDir, `${name}.html.tmp` ), html );
  renameSync( join( outputDir, `${name}.html.tmp` ), join( outputDir, `${name}.html` ) );
  copyFileSync( join( sourceDir, 'LICENSE' ), join( outputDir, `${name}.LICENSE` ) );
  return { size: Buffer.byteLength( html ), notes };
}
