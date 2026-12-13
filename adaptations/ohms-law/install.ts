// Ohm's Law WebWriter adapter for release 1.4.28, ported to newer common code. Distributed under GPL-3.0.
import Sim from '../../../joist/js/Sim.js';
import installSimulationBridge from './installSimulationBridge.js';
import { field, number, prepareFields, readFields } from './stateFields.js';

// The release shows the current in milliamps only; version 2's builds could also switch it to amps.
const currentUnit = { value: 'milliamps' };

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => {
    const screen = sim.simScreens[ 0 ];
    const model = screen.model;
    const fields = {
      voltage: number( model.voltageProperty ),
      resistance: number( model.resistanceProperty ),
      currentUnit: field( currentUnit, unit => unit, value => value === 'milliamps' ? value : undefined )
    };
    return {
      bridge: 'webwriter-ohms-law/v1',
      build: 'ohms-law@1.4.28-webwriter.1',
      compatibleBuilds: [ 'ohms-law@1.5.0-dev.6-webwriter.1' ],
      screens: [ {
        id: 'circuit',
        screen,
        read: () => readFields( fields ),
        prepare: state => {
          const apply = prepareFields( fields, state );
          return () => {
            screen.view.interruptSubtreeInput();
            apply();
          };
        }
      } ]
    };
  } );
}
