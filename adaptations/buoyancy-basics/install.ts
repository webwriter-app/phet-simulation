// Buoyancy: Basics WebWriter adapter. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import installBuoyancyState from './buoyancyState.js';

export default function installWebWriter( sim: Sim ): void {
  installBuoyancyState( sim, 'buoyancy-basics', '1.2.8', [ 'compare', 'explore' ], [ 'buoyancy-basics@1.3.0-dev.0-webwriter.1' ] );
}
