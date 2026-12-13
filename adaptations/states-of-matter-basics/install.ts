// States of Matter: Basics WebWriter adapter for release 1.2.21, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import installSimulationBridge from './installSimulationBridge.js';
import statesOfMatterState from './statesOfMatterState.js';

const screenIds = [ 'states', 'phase-changes' ];

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => ( {
    bridge: 'webwriter-states-of-matter-basics/v1',
    build: 'states-of-matter-basics@1.2.21-webwriter.1',
    // Version 2 of the package used a development build with the same model state.
    compatibleBuilds: [ 'states-of-matter-basics@1.3.0-dev.0-webwriter.1' ],
    screens: sim.simScreens.map( ( screen, index ) => ( {
      id: screenIds[ index ],
      screen,
      ...statesOfMatterState( screen, false )
    } ) )
  } ) );
}
