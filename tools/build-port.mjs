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
 * the record of the release it comes from, and every other repository is the target's or an extra repository that a
 * pinned release uses (the simulation's own release included). A library patch applies to one commit of its
 * repository, so every port that uses it must pin that commit.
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
    const expected = repo === name ? sha :
                     extra === name ? record[ repo ]?.sha :
                     extra ? lock.sources[ extra ]?.dependencies[ repo ] :
                     target.dependencies[ repo ];
    if ( expected !== sha ) {
      throw new Error( `The port of ${name} pins ${repo} ${sha}, ${extra ?? pin.port.commonCode} ${expected}.` );
    }
  }
  for ( const repo of Object.keys( target.dependencies ) ) {
    if ( !( repo in pin.dependencies ) ) {
      throw new Error( `The port of ${name} leaves out ${repo} of ${pin.port.commonCode}.` );
    }
  }
  for ( const repo of pin.port.modulify ?? [] ) {
    if ( repo !== name && !pin.port.extra?.[ repo ] ) {
      throw new Error( `The port of ${name} generates the media modules of ${repo}, which is not one of its repositories.` );
    }
  }
  for ( const [ repo, patch ] of Object.entries( pin.port.libraries ?? {} ) ) {
    if ( !pin.port.extra?.[ repo ] ) {
      throw new Error( `The port of ${name} patches ${repo}, which is not one of its extra repositories.` );
    }
    const base = lock.sources[ patch ]?.port && patch === repo ? lock.sources[ patch ].dependencies[ repo ] : pin.dependencies[ repo ];
    for ( const [ other, otherPin ] of Object.entries( lock.sources ) ) {
      for ( const [ otherRepo, otherPatch ] of Object.entries( otherPin.port?.libraries ?? {} ) ) {
        if ( otherPatch === patch && ( otherRepo !== repo || otherPin.dependencies[ repo ] !== base ) ) {
          throw new Error( `ports/${patch}.patch applies to ${repo} ${base}, but ${other} pins ${otherRepo} ${otherPin.dependencies[ otherRepo ]}.` );
        }
      }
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

/**
 * Applies the port's patch, ports/<name>.patch, to the release's sources in `sourceDir`, and the patches that the
 * lock entry's `port.libraries` names to the simulation libraries next to it, each followed by the media step.
 */
export async function applyPort( name, sourceDir, log ) {
  const lock = JSON.parse( readFileSync( join( packageRoot, 'tools/simulations-build.lock.json' ), 'utf8' ) );
  const patches = [ [ sourceDir, name ], ...Object.entries( lock.sources[ name ].port.libraries ?? {} )
    .map( ( [ repo, patch ] ) => [ join( dirname( sourceDir ), repo ), patch ] ) ];
  for ( const [ directory, patchName ] of patches ) {
    const patch = join( packageRoot, 'ports', `${patchName}.patch` );
    appendFileSync( log, `\n$ git apply ${patch}  (in ${directory})\n` );
    await execFileAsync( 'git', [ 'apply', '--whitespace=nowarn', patch ], { cwd: directory, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } } );
    appendFileSync( log, `Pointed ${rewriteMediaLocks( directory )} media modules at asyncLoader.\n` );
  }
}

/**
 * Generates the image, mipmap and sound modules of the repositories that the lock entry's `port.modulify` names, with
 * the target Chipper's modulify. RequireJS-era releases loaded their media through RequireJS plugins; their ports
 * import the modules that modulify writes, as later releases do. Runs once Chipper's packages are installed.
 */
export async function modulifyPort( pin, sourceDir, grunt, log, env ) {
  for ( const repo of pin.port.modulify ?? [] ) {
    const args = [ 'modulify', '--targets=images,sounds', `--repo=${repo}` ];
    appendFileSync( log, `\n$ ${grunt} ${args.join( ' ' )}  (in ${sourceDir})\n` );
    const { stdout, stderr } = await execFileAsync( grunt, args, { cwd: sourceDir, env, maxBuffer: 64 * 1024 * 1024 } );
    appendFileSync( log, stdout + stderr );
  }
}
