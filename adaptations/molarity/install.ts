// Molarity WebWriter adapter for release 1.5.21, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import MolarityConstants from '../molarity/MolarityConstants.js';
import type MolarityModel from '../molarity/model/MolarityModel.js';
import type MolarityScreenView from '../molarity/view/MolarityScreenView.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, field, number, prepareFields, readFields } from './stateFields.js';

const soluteIds = [
  'drink-mix', 'cobalt-ii-nitrate', 'cobalt-chloride', 'potassium-dichromate', 'gold-iii-chloride',
  'potassium-chromate', 'nickel-ii-chloride', 'copper-sulfate', 'potassium-permanganate'
];

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => {
    const screen = sim.simScreens[ 0 ];
    const model = screen.model as MolarityModel;
    const { solution } = model;

    // The release's checkbox doesn't expose its property; the port gives the view's to the adapter.
    const view = screen.view as MolarityScreenView;
    const fields = {
      solute: field( solution.soluteProperty, value => soluteIds[ model.solutes.indexOf( value ) ],
        value => typeof value === 'string' ? model.solutes[ soluteIds.indexOf( value ) ] : undefined ),
      amount: number( solution.soluteAmountProperty, false, value => MolarityConstants.SOLUTE_AMOUNT_RANGE.contains( value ) ),
      volume: number( solution.volumeProperty, false, value => MolarityConstants.SOLUTION_VOLUME_RANGE.contains( value ) ),
      values: boolean( view.valuesVisibleProperty )
    };
    return {
      bridge: 'webwriter-molarity/v1',
      build: 'molarity@1.5.21-webwriter.1',
      compatibleBuilds: [ 'molarity@1.6.0-dev.6-webwriter.1' ],
      screens: [ {
        id: 'solution',
        screen,
        read: () => readFields( fields ),
        prepare: input => {
          const apply = prepareFields( fields, input );
          return () => {
            screen.view.interruptSubtreeInput();
            apply();
          };
        }
      } ]
    };
  } );
}
