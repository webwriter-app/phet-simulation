// State adapter for PhET molecule-shapes. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import installMoleculeShapesState from './moleculeShapesState.js';

export default function install( sim: Sim ) {
  installMoleculeShapesState( sim, false, '1.6.17', [ 'molecule-shapes@1.7.0-dev.0-webwriter.1' ] );
}
