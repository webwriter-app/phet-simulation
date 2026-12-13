// Blackbody Spectrum WebWriter adapter for release 1.0.24, ported to newer common code. Distributed under GPL-3.0.
import type Sim from '../../../joist/js/Sim.js';
import BlackbodyConstants from '../BlackbodyConstants.js';
import BlackbodyBodyModel from '../blackbody-spectrum/model/BlackbodyBodyModel.js';
import GraphDrawingNode from '../blackbody-spectrum/view/GraphDrawingNode.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, number, object, prepareFields, readFields } from './stateFields.js';

function temperature( value: unknown, nullable: boolean ): number | null {
  if ( value === null && nullable ) {
    return null;
  }
  if ( typeof value !== 'number' || value < BlackbodyConstants.minTemperature || value > BlackbodyConstants.maxTemperature ) {
    throw new Error( 'Invalid blackbody temperature.' );
  }
  return value;
}

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => {
    const screen = sim.simScreens[ 0 ];
    const model = screen.model;
    const graph = screen.view.children.find( child => child instanceof GraphDrawingNode );
    if ( !graph ) {
      throw new Error( 'The blackbody graph is unavailable.' );
    }
    const fields = {
      graphValuesVisible: boolean( model.graphValuesVisibleProperty ),
      intensityVisible: boolean( model.intensityVisibleProperty ),
      labelsVisible: boolean( model.labelsVisibleProperty ),
      horizontalZoom: number( graph.axes.horizontalZoomProperty ),
      verticalZoom: number( graph.axes.verticalZoomProperty ),
      probeWavelength: number( graph.draggablePointNode.wavelengthProperty )
    };
    // The release keeps up to two saved curves, oldest first. The state names the latest one first, as version 2 did.
    const saved = ( index: number ) => {
      const bodies = model.savedBodies;
      return bodies.length > index ? bodies.get( bodies.length - 1 - index ).temperatureProperty.value : null;
    };
    return {
      bridge: 'webwriter-blackbody-spectrum/v1',
      build: 'blackbody-spectrum@1.0.24-webwriter.1',
      compatibleBuilds: [ 'blackbody-spectrum@1.1.0-dev.0-webwriter.1' ],
      screens: [ {
        id: 'spectrum',
        screen,
        read: () => ( {
          temperature: model.mainBody.temperatureProperty.value,
          savedTemperatureOne: saved( 0 ),
          savedTemperatureTwo: saved( 1 ),
          ...readFields( fields )
        } ),
        prepare: input => {
          const state = object( input );
          const { temperature: main, savedTemperatureOne, savedTemperatureTwo, ...rest } = state;
          const mainTemperature = temperature( main, false ) as number;
          const latest = temperature( savedTemperatureOne, true );
          const earlier = temperature( savedTemperatureTwo, true );
          if ( latest === null && earlier !== null ) {
            throw new Error( 'Invalid saved blackbody curves.' );
          }
          const apply = prepareFields( fields, rest );
          return () => {
            screen.view.interruptSubtreeInput();
            model.clearSavedGraphs();
            for ( const value of [ earlier, latest ] ) {
              if ( value !== null ) {
                model.savedBodies.add( new BlackbodyBodyModel( value, model.savedBodiesGroupTandem.createNextTandem() ) );
              }
            }
            model.mainBody.temperatureProperty.value = mainTemperature;
            apply();
          };
        }
      } ]
    };
  } );
}
