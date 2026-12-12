// Steps for simulations that are ported from their CC BY 4.0 release to newer PhET common code. build-release.mjs
// runs them for lock entries with a `port`; see "Ported simulations" in the README.
import { execFile } from 'node:child_process';
import { appendFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const packageRoot = resolve( dirname( fileURLToPath( import.meta.url ) ), '..' );
const execFileAsync = promisify( execFile );

/**
 * Checks a ported simulation's pin: the release record pins the simulation's commit, the target common code matches
 * the record of the release it comes from, and every other repository is the target's or an extra repository that
 * another pinned release uses.
 */
export function checkPort( name, pin, record, lock, targetRecord ) {
  const target = lock.commonCode[ pin.port.commonCode ];
  if ( !targetRecord.comment?.includes( `${pin.port.commonCode} ${target.version} ` ) ) {
    throw new Error( `${target.dependenciesCommit} does not record ${pin.port.commonCode} ${target.version}.` );
  }
  for ( const [ repo, sha ] of Object.entries( target.dependencies ) ) {
    if ( targetRecord[ repo ]?.sha !== sha ) {
      throw new Error( `The common code ${pin.port.commonCode} pins ${repo} ${sha}, its release ${targetRecord[ repo ]?.sha}.` );
    }
  }
  if ( record[ name ]?.sha !== pin.dependencies[ name ] ) {
    throw new Error( `The lock pins ${name} ${pin.dependencies[ name ]}, the release ${record[ name ]?.sha}.` );
  }
  for ( const [ repo, sha ] of Object.entries( pin.dependencies ) ) {
    const extra = pin.port.extra?.[ repo ];
    const expected = repo === name ? sha : extra ? lock.sources[ extra ]?.dependencies[ repo ] : target.dependencies[ repo ];
    if ( expected !== sha ) {
      throw new Error( `The port of ${name} pins ${repo} ${sha}, ${extra ?? pin.port.commonCode} ${expected}.` );
    }
  }
  for ( const repo of Object.keys( target.dependencies ) ) {
    if ( !( repo in pin.dependencies ) ) {
      throw new Error( `The port of ${name} leaves out ${repo} of ${pin.port.commonCode}.` );
    }
  }
}

/**
 * Points the media modules that older releases generated (images, sounds, mipmaps) at phet-core's asyncLoader, which
 * took over simLauncher's locks. The patches leave these modules out because they consist of long data URIs.
 */
export function rewriteMediaLocks( sourceDir ) {
  let count = 0;
  for ( const directory of [ 'images', 'sounds', 'mipmaps' ] ) {
    if ( !existsSync( join( sourceDir, directory ) ) ) {
      continue;
    }
    for ( const entry of readdirSync( join( sourceDir, directory ), { recursive: true, withFileTypes: true } ) ) {
      if ( !entry.isFile() || !entry.name.endsWith( '.js' ) ) {
        continue;
      }
      const path = join( entry.parentPath ?? entry.path, entry.name );
      const source = readFileSync( path, 'utf8' );
      if ( !source.includes( 'simLauncher.createLock(' ) ) {
        continue;
      }
      const prefix = '../'.repeat( relative( sourceDir, path ).split( sep ).length );
      const simLauncherImport = `import simLauncher from '${prefix}joist/js/simLauncher.js';`;
      if ( !source.includes( simLauncherImport ) ) {
        throw new Error( `Unexpected media module ${path}.` );
      }
      writeFileSync( path, source
        .replace( simLauncherImport, `import asyncLoader from '${prefix}phet-core/js/asyncLoader.js';` )
        .replaceAll( 'simLauncher.createLock(', 'asyncLoader.createLock(' ) );
      count++;
    }
  }
  return count;
}

/** Applies the port's patch, ports/<name>.patch, to the release's sources in `sourceDir`, then the media step. */
export async function applyPort( name, sourceDir, log ) {
  const patch = join( packageRoot, 'ports', `${name}.patch` );
  appendFileSync( log, `\n$ git apply ${patch}  (in ${sourceDir})\n` );
  await execFileAsync( 'git', [ 'apply', '--whitespace=nowarn', patch ], { cwd: sourceDir, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } } );
  appendFileSync( log, `Pointed ${rewriteMediaLocks( sourceDir )} media modules at asyncLoader.\n` );
}
