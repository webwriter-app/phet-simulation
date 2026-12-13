// Atomic Interactions state bindings for the release of States of Matter 1.2.21, ported to newer common code.
// Distributed under GPL-3.0.
import type { AnyScreen } from '../Screen.js';
import type DualAtomModel from '../../../states-of-matter/js/atomic-interactions/model/DualAtomModel.js';
import type AtomicInteractionsScreenView from '../../../states-of-matter/js/atomic-interactions/view/AtomicInteractionsScreenView.js';
import SOMConstants from '../../../states-of-matter/js/common/SOMConstants.js';
import { boolean, enumeration, number, object, prepareFields, readFields } from './stateFields.js';

type Button = { buttonModel: { firedEmitter: { emit(): void } } };

export default function atomicInteractionsState( screen: AnyScreen ) {
  const model = screen.model as DualAtomModel;
  const view = screen.view as AtomicInteractionsScreenView;

  // The release zooms the potential graph with its two buttons, from 5 grid lines (the start) to 7 and 9. Version 2 of
  // the package saved the zoom as 0, -1 or -2.
  const graph = view[ 'interactivePotentialGraph' ];
  const grid = graph[ 'gridNode' ] as { zoomInButton: Button; zoomOutButton: Button };
  const readZoom = (): number => ( 5 - graph.horizontalLineCount ) / 2;
  const zoom = {
    read: readZoom,
    prepare: ( input: unknown, name: string ) => {
      if ( input !== 0 && input !== -1 && input !== -2 ) {
        throw new Error( `Invalid simulation state field: ${name}.` );
      }
      return () => {
        for ( let steps = readZoom() - input; steps > 0; steps-- ) { grid.zoomOutButton.buttonModel.firedEmitter.emit(); }
        for ( let steps = readZoom() - input; steps < 0; steps++ ) { grid.zoomInButton.buttonModel.firedEmitter.emit(); }
      };
    }
  };
  const controls = {
    atomPair: enumeration( model.atomPairProperty ),
    strength: number( model.adjustableAtomInteractionStrengthProperty, false,
      value => value >= SOMConstants.MIN_EPSILON && value <= SOMConstants.MAX_EPSILON ),
    diameter: number( model.adjustableAtomDiameterProperty, false,
      value => value >= SOMConstants.MIN_SIGMA && value <= SOMConstants.MAX_SIGMA ),
    forces: enumeration( model.forcesDisplayModeProperty ),
    forcesExpanded: boolean( model.forcesExpandedProperty ),
    movementHint: boolean( model.movementHintVisibleProperty ),
    speed: enumeration( model.timeSpeedProperty ),
    zoom: zoom
  };
  const playback = { playing: boolean( model.isPlayingProperty ) };
  const movable = model.movableAtom;
  return {
    isPlaying: () => model.isPlayingProperty.value && !model.motionPausedProperty.value,
    read: () => ( {
      ...readFields( controls ),
      ...readFields( playback ),
      position: movable.getX(),
      velocity: movable.getVx(),
      acceleration: movable.getAx()
    } ),
    prepare: ( input: unknown ) => {
      const state = object( input );
      const applyControls = prepareFields( controls, state );
      const applyPlayback = prepareFields( playback, state );
      const { position, velocity, acceleration } = state;
      if ( typeof position !== 'number' || !Number.isFinite( position ) ||
           typeof velocity !== 'number' || !Number.isFinite( velocity ) ||
           typeof acceleration !== 'number' || !Number.isFinite( acceleration ) ) {
        throw new Error( 'Invalid Atomic Interactions motion.' );
      }
      return () => {
        view.interruptSubtreeInput();
        model.isPlayingProperty.value = false;
        model.setMotionPaused( false );
        // Pair and diameter changes can reposition the atom. Apply the saved motion after them.
        applyControls();
        movable.setVx( velocity );
        movable.setPosition( position, 0 );
        movable.setAx( acceleration );
        applyPlayback();
      };
    }
  };
}
