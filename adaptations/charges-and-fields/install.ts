// Charges and Fields WebWriter adapter for release 1.0.65, ported to newer common code. Distributed under GPL-3.0.
import Vector2 from '../../../dot/js/Vector2.js';
import type Sim from '../../../joist/js/Sim.js';
import type ChargesAndFieldsModel from '../charges-and-fields/model/ChargesAndFieldsModel.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, field, object, prepareFields, readFields, vector } from './stateFields.js';

type Element = {
  initialPosition: Vector2;
  positionProperty: { value: Vector2 };
  isActiveProperty: { value: boolean };
};

function coordinates( point: Vector2 ): [ number, number ] {
  return [ point.x, point.y ];
}

function point( value: unknown ): Vector2 {
  if ( !Array.isArray( value ) || value.length !== 2 ||
       !value.every( coordinate => Number.isFinite( coordinate ) && Math.abs( coordinate ) <= 100 ) ) {
    throw new Error( 'Invalid Charges and Fields position.' );
  }
  return new Vector2( value[ 0 ], value[ 1 ] );
}

function list<T>( value: unknown, decode: ( entry: unknown ) => T ): T[] {
  if ( !Array.isArray( value ) || value.length > 500 ) {
    throw new Error( 'Invalid Charges and Fields object list.' );
  }
  return value.map( decode );
}

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => {
    const screen = sim.simScreens[ 0 ];
    const model = screen.model as ChargesAndFieldsModel;
    const potential = model.electricPotentialSensor;
    const tape = model.measuringTape;
    const controls = {
      electricField: boolean( model.isElectricFieldVisibleProperty ),
      directionOnly: boolean( model.isElectricFieldDirectionOnlyProperty ),
      electricPotential: boolean( model.isElectricPotentialVisibleProperty ),
      values: boolean( model.areValuesVisibleProperty ),
      grid: boolean( model.isGridVisibleProperty ),

      // Version 2 could snap the objects to the grid; the release can't. The state keeps the value it was given.
      snapToGrid: field<boolean>( { value: false }, value => value, value => typeof value === 'boolean' ? value : undefined )
    };
    const tools = {
      potentialSensor: boolean( potential.isActiveProperty ),
      potentialSensorPosition: vector( potential.positionProperty ),
      measuringTape: boolean( tape.isActiveProperty ),
      measuringTapeBase: vector( tape.basePositionProperty ),
      measuringTapeTip: vector( tape.tipPositionProperty )
    };
    const readElement = ( element: Element ) => ( {
      origin: coordinates( element.initialPosition ),
      position: coordinates( element.positionProperty.value )
    } );
    const parseElement = ( input: unknown ) => {
      const state = object( input );
      return { origin: point( state.origin ), position: point( state.position ) };
    };

    return {
      bridge: 'webwriter-charges-and-fields/v1',
      build: 'charges-and-fields@1.0.65-webwriter.1',
      compatibleBuilds: [ 'charges-and-fields@1.1.0-dev.12-webwriter.1' ],
      screens: [ {
        id: 'charges-and-fields',
        screen,
        read: () => ( {
          controls: readFields( controls ),
          tools: readFields( tools ),
          charges: model.activeChargedParticles.getArrayCopy().map( charge => ( { ...readElement( charge ), sign: charge.charge } ) ),
          sensors: model.electricFieldSensors.getArrayCopy().filter( sensor => sensor.isActiveProperty.value ).map( readElement ),
          contours: model.electricPotentialLines.getArrayCopy().map( line => ( {
            position: coordinates( line.position ),
            label: coordinates( line.voltageLabelLocationProperty.value )
          } ) )
        } ),
        prepare: input => {
          const state = object( input );
          const applyControls = prepareFields( controls, state.controls );
          const applyTools = prepareFields( tools, state.tools );
          const charges = list( state.charges, entry => {
            const { sign } = object( entry );
            if ( sign !== 1 && sign !== -1 ) {
              throw new Error( 'Invalid particle charge.' );
            }
            return { ...parseElement( entry ), sign };
          } );
          const sensors = list( state.sensors, parseElement );
          const contours = list( state.contours, entry => {
            const line = object( entry );
            return { position: point( line.position ), label: point( line.label ) };
          } );
          if ( contours.length && ( !charges.length || contours.some( line =>
            charges.some( charge => charge.position.distance( line.position ) < 0.03 ) ) ) ) {
            throw new Error( 'Invalid equipotential line anchor.' );
          }
          return () => {
            screen.view.interruptSubtreeInput();
            model.clearElectricPotentialLines();

            // Deactivate first so charge listeners update the field with the final charge removed.
            model.chargedParticles.getArrayCopy().forEach( charge => { charge.isActive = false; } );
            model.chargedParticles.clear();
            model.electricFieldSensors.clear();
            applyControls();
            charges.forEach( ( { sign, origin, position } ) => {
              const tandem = model.chargedParticleGroupTandem.createNextTandem();
              const charge = sign === 1 ? model.addPositiveCharge( tandem ) : model.addNegativeCharge( tandem );
              charge.initialPosition = origin;
              charge.position = position;
              charge.isActive = true;
            } );
            sensors.forEach( ( { origin, position } ) => {
              const sensor = model.addElectricFieldSensor( model.electricFieldSensorGroupTandem.createNextTandem() );
              sensor.initialPosition = origin;
              sensor.position = position;
              sensor.isActive = true;
            } );
            applyTools();
            contours.forEach( ( { position, label } ) => {
              const lines = model.electricPotentialLines;
              const count = lines.length;
              model.addElectricPotentialLine( position );

              // The model adds no line where the charges cancel out.
              if ( lines.length > count ) {
                lines.get( lines.length - 1 ).voltageLabelLocationProperty.value = label;
              }
            } );
          };
        }
      } ]
    };
  } );
}
