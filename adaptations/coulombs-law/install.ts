// Coulomb's Law WebWriter adapter for release 1.0.29, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import type { AnyScreen } from '../../../joist/js/Screen.js';
import type CoulombsLawCommonModel from '../common/model/CoulombsLawCommonModel.js';
import type ChargeControl from '../common/view/ChargeControl.js';
import type CoulombsLawCommonView from '../common/view/CoulombsLawCommonView.js';
import installSimulationBridge from './installSimulationBridge.js';
import { number, object, prepareFields, readFields, vector } from './stateFields.js';

// Version 2's force display. The release shows the force values and their scientific notation with two checkboxes.
const displayModes = [ 'decimal', 'scientific', 'hidden' ];

function forceDisplay( model: CoulombsLawCommonModel ) {
  return {
    read: () => !model.forceValuesProperty.value ? 'hidden' : model.scientificNotationProperty.value ? 'scientific' : 'decimal',
    prepare: ( value: unknown, name: string ) => {
      if ( typeof value !== 'string' || !displayModes.includes( value ) ) {
        throw new Error( `Invalid simulation state field: ${name}.` );
      }
      return () => {
        model.forceValuesProperty.value = value !== 'hidden';

        // Hidden force values keep the screen's initial notation.
        if ( value === 'hidden' ) {
          model.scientificNotationProperty.reset();
        }
        else {
          model.scientificNotationProperty.value = value === 'scientific';
        }
      };
    }
  };
}

// The release's charge controls set the charges but don't follow them. A restored charge goes through its control,
// so that the control shows it, and then to the model exactly.
function charge( property: { value: number; range: { contains: ( value: number ) => boolean } }, control: ChargeControl ) {
  const binding = number( property );
  return {
    read: binding.read,
    prepare: ( value: unknown, name: string ) => {
      const apply = binding.prepare( value, name );
      return () => {
        const controlProperty = control.chargeControlProperty;
        controlProperty.value = controlProperty.range.constrainValue( ( value as number ) * control.scaleFactor );
        apply();
      };
    }
  };
}

function screenState( screen: AnyScreen ) {
  const model = screen.model as CoulombsLawCommonModel;
  const view = screen.view as CoulombsLawCommonView;
  const fields = {
    leftCharge: charge( model.object1.valueProperty, view.chargeControls[ 0 ] ),
    rightCharge: charge( model.object2.valueProperty, view.chargeControls[ 1 ] ),
    ruler: vector( model.rulerPositionProperty ),
    forceDisplay: forceDisplay( model )
  };
  return {
    read: () => ( {
      ...readFields( fields ),
      leftPosition: model.object1.positionProperty.value,
      rightPosition: model.object2.positionProperty.value
    } ),
    prepare: ( input: unknown ) => {
      const state = object( input );
      const apply = prepareFields( fields, state );
      const { leftPosition, rightPosition } = state;
      if ( typeof leftPosition !== 'number' || !Number.isFinite( leftPosition ) ||
           typeof rightPosition !== 'number' || !Number.isFinite( rightPosition ) ||
           leftPosition < model.leftObjectBoundary || rightPosition > model.rightObjectBoundary ||
           rightPosition <= leftPosition ) {
        throw new Error( 'Invalid Coulomb charge positions.' );
      }
      return () => {
        screen.view.interruptSubtreeInput();
        apply();
        // Keep the two positions ordered even while individual Property listeners run.
        if ( leftPosition >= model.object2.positionProperty.value ) {
          model.object2.positionProperty.value = rightPosition;
          model.object1.positionProperty.value = leftPosition;
        }
        else {
          model.object1.positionProperty.value = leftPosition;
          model.object2.positionProperty.value = rightPosition;
        }
        model.step();
      };
    }
  };
}

export default function installWebWriter( sim: Sim ): void {
  const ids = [ 'macro', 'atomic' ];
  installSimulationBridge( sim, () => ( {
    bridge: 'webwriter-coulombs-law/v1',
    build: 'coulombs-law@1.0.29-webwriter.1',
    compatibleBuilds: [ 'coulombs-law@1.1.0-dev.0-webwriter.1' ],
    screens: sim.simScreens.map( ( screen, i ) => ( { id: ids[ i ], screen, ...screenState( screen ) } ) )
  } ) );
}
