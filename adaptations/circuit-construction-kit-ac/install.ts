// Circuit Construction Kit WebWriter adapter for release 1.0.21, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import installCircuitState from './circuitState.js';

export default function installWebWriter( sim: Sim ): void {
  installCircuitState( sim, 'circuit-construction-kit-ac', '1.0.21', [ 'ac-voltage', 'rlc', 'lab' ], [ 'circuit-construction-kit-ac@1.1.0-dev.4-webwriter.1' ] );
}
