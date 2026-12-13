// Masses and Springs WebWriter adapter for release 1.0.27, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import springScreenState from './springState.js';
import installSimulationBridge from './installSimulationBridge.js';

const screenIds = [ 'intro', 'vectors', 'energy', 'lab' ];

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => ( {
    bridge: 'webwriter-masses-and-springs/v1',
    build: 'masses-and-springs@1.0.27-webwriter.1',
    compatibleBuilds: [ 'masses-and-springs@1.1.0-dev.2-webwriter.1' ],
    screens: sim.simScreens.map( ( screen, index ) => ( {
      id: screenIds[ index ], screen,
      // The release creates the Lab screen's two labeled masses in the opposite order of version 2.
      ...springScreenState( screen, index === 3 ? [ 0, 2, 1 ] : undefined )
    } ) )
  } ) );
}
