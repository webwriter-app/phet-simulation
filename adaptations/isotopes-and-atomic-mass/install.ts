// Isotopes and Atomic Mass WebWriter adapter for release 1.1.26, ported to newer common code. Distributed under GPL-3.0.
import Vector2 from '../../../dot/js/Vector2.js';
import type Sim from '../../../joist/js/Sim.js';
import type { AnyScreen } from '../../../joist/js/Screen.js';
import AtomIdentifier from '../../../shred/js/AtomIdentifier.js';
import AccordionBox from '../../../sun/js/AccordionBox.js';
import MixIsotopesModel from '../mix-isotopes/model/MixIsotopesModel.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, field, object, prepareFields, readFields } from './stateFields.js';

// Version 2's names for the release's interactivity modes, in version 2's order.
type Mode = 'bucketsAndLargeAtoms' | 'slidersAndSmallAtoms';
const modes: Mode[] = [ 'bucketsAndLargeAtoms', 'slidersAndSmallAtoms' ];
const RELEASE_MODES: Record<Mode, string> = {
  bucketsAndLargeAtoms: MixIsotopesModel.InteractivityMode.BUCKETS_AND_LARGE_ATOMS,
  slidersAndSmallAtoms: MixIsotopesModel.InteractivityMode.SLIDERS_AND_SMALL_ATOMS
};
const MAX_ISOTOPES_ELEMENT = 10;
const MAX_MIXTURES_ELEMENT = 18;
const BUCKET_CAPACITY = 10;
const SLIDER_CAPACITY = 100;

type Property<T> = { value: T };
type Particle = {
  positionProperty: Property<Vector2>;
  destinationProperty: Property<Vector2>;
  zLayerProperty: Property<number>;
  setPositionAndDestination: ( position: Vector2 ) => void;
};
type ParticleList = Particle[] & { includes: ( particle: Particle ) => boolean };
type Bucket = {
  containsParticle: ( particle: Particle ) => boolean;
  removeParticle: ( particle: Particle, skipLayout?: boolean ) => void;
  addParticleFirstOpen: ( particle: Particle, animate: boolean ) => void;
  getParticleList: () => Particle[];
};
type MakeIsotopesModel = {
  numberAtom: {
    protonCountProperty: Property<number>;
    setSubAtomicParticleCount: ( protons: number, neutrons: number, electrons: number ) => void;
  };
  particleAtom: {
    neutrons: ParticleList;
    nucleusOffsetProperty: Property<Vector2>;
    addParticle: ( particle: Particle ) => void;
    removeParticle: ( particle: Particle ) => void;
  };
  neutrons: ParticleList;
  neutronBucket: Bucket;
};
type Isotope = Particle & { atomConfiguration: { neutronCount: number } };
type MixtureBucket = Bucket & { isIsotopeAllowed: ( protons: number, neutrons: number ) => boolean };
type MixState = { isotopeTestChamberState: { containedIsotopes: Isotope[] } };
type MixturesModel = {
  interactivityModeProperty: Property<string>;
  showingNaturesMixProperty: Property<boolean>;
  prototypeIsotope: { protonCountProperty: Property<number> };
  selectedAtomConfig: MakeIsotopesModel['numberAtom'];
  mapIsotopeConfigToUserMixState: Record<number, Record<string, MixState | undefined> | undefined>;
  bucketList: MixtureBucket[];
  numericalControllerList: { isotopeConfig: { neutronCountProperty: Property<number> }; setIsotopeQuantity: ( quantity: number ) => void }[];
  testChamber: {
    containedIsotopes: Isotope[];
    getTestChamberRect: () => { containsPoint: ( point: Vector2 ) => boolean };
    getIsotopeCount: ( config: unknown ) => number;
    addIsotopeToChamber: ( isotope: Isotope, performUpdates: boolean ) => void;
    updateAverageAtomicMassProperty: () => void;
  };
  reset: () => void;
};

function point( input: unknown, limit = 1000 ): Vector2 {
  if ( !Array.isArray( input ) || input.length !== 2 ||
       !input.every( value => typeof value === 'number' && Number.isFinite( value ) && Math.abs( value ) <= limit ) ) {
    throw new Error( 'Invalid isotope position.' );
  }
  return new Vector2( input[ 0 ], input[ 1 ] );
}

function coordinates( value: Vector2 ): number[] {
  return [ value.x, value.y ];
}

// The accordion boxes of a screen view, in the order version 2 named them.
function panelFields( screen: AnyScreen, names: string[] ) {
  const boxes = screen.view.children.filter( node => node instanceof AccordionBox ) as AccordionBox[];
  return Object.fromEntries( names.map( ( name, index ) => [ name, boolean( boxes[ index ].expandedProperty ) ] ) );
}

function element( input: unknown, maximum: number ): number {
  if ( typeof input !== 'number' || !Number.isInteger( input ) || input < 1 || input > maximum ) {
    throw new Error( 'Invalid element.' );
  }
  return input;
}

function isotopeState( screen: AnyScreen ) {
  const model = screen.model as unknown as MakeIsotopesModel;
  const panels = panelFields( screen, [ 'symbolExpanded', 'abundanceExpanded' ] );

  // The release compares the nucleus offset with Vector2.ZERO itself when it makes an unstable nucleus jump.
  const offset = field( model.particleAtom.nucleusOffsetProperty, coordinates as ( value: Vector2 ) => [ number, number ],
    input => {
      try {
        const value = point( input );
        return value.equals( Vector2.ZERO ) ? Vector2.ZERO : value;
      }
      catch {
        return undefined;
      }
    } );
  return {
    read: () => ( {
      ...readFields( panels ),
      nucleusOffset: offset.read(),
      element: model.numberAtom.protonCountProperty.value,
      neutrons: model.neutrons.map( neutron => ( {
        inNucleus: model.particleAtom.neutrons.includes( neutron ),
        position: coordinates( neutron.positionProperty.value ),
        destination: coordinates( neutron.destinationProperty.value )
      } ) )
    } ),
    prepare: ( input: unknown ) => {
      const state = object( input );
      const applyPanels = prepareFields( panels, state );
      const applyOffset = offset.prepare( state.nucleusOffset, 'nucleusOffset' );
      const protons = element( state.element, MAX_ISOTOPES_ELEMENT );
      const commonNeutrons = AtomIdentifier.getNumNeutronsInMostCommonIsotope( protons );

      // The release gives every element the neutrons of its most common isotope and four more in the bucket.
      if ( !Array.isArray( state.neutrons ) || state.neutrons.length !== commonNeutrons + 4 ) {
        throw new Error( 'Invalid isotope neutron count.' );
      }
      const neutrons = state.neutrons.map( input => {
        const neutron = object( input );
        if ( typeof neutron.inNucleus !== 'boolean' ) { throw new Error( 'Invalid neutron location.' ); }
        return { inNucleus: neutron.inNucleus, position: point( neutron.position ), destination: point( neutron.destination ) };
      } );
      return () => {
        screen.view.interruptSubtreeInput();
        applyPanels();

        // As the periodic table does, which builds the atom anew even for the same element.
        model.numberAtom.setSubAtomicParticleCount( protons, commonNeutrons, protons );
        model.neutrons.forEach( neutron => {
          if ( model.neutronBucket.containsParticle( neutron ) ) {
            model.neutronBucket.removeParticle( neutron, true );
          }
          else if ( model.particleAtom.neutrons.includes( neutron ) ) {
            model.particleAtom.removeParticle( neutron );
            neutron.zLayerProperty.value = 0;
          }
        } );
        model.neutrons.forEach( ( neutron, index ) => {
          if ( neutrons[ index ].inNucleus ) { model.particleAtom.addParticle( neutron ); }
          else { model.neutronBucket.addParticleFirstOpen( neutron, false ); }
        } );
        model.neutrons.forEach( ( neutron, index ) => {
          neutron.positionProperty.value = neutrons[ index ].position;
          neutron.destinationProperty.value = neutrons[ index ].destination;
        } );
        applyOffset();
      };
    }
  };
}

function mixtureState( screen: AnyScreen ) {
  const model = screen.model as unknown as MixturesModel;
  const panels = panelFields( screen, [ 'compositionExpanded', 'averageMassExpanded' ] );
  const modeOf = ( value: string ): Mode => modes.find( mode => RELEASE_MODES[ mode ] === value )!;
  const snapshot = ( isotopes: Isotope[] ) => isotopes.map( isotope => [
    isotope.atomConfiguration.neutronCount, ...coordinates( isotope.positionProperty.value )
  ] );

  // Selects an element and a mode as the user does, so that the release keeps the mixes it leaves.
  const visit = ( protons: number, mode: Mode ) => {
    if ( model.prototypeIsotope.protonCountProperty.value !== protons ) {
      model.selectedAtomConfig.setSubAtomicParticleCount( protons,
        AtomIdentifier.getNumNeutronsInMostCommonIsotope( protons ), protons );
    }
    model.interactivityModeProperty.value = RELEASE_MODES[ mode ];
  };

  // Puts isotopes into the test chamber in their order, from the buckets or with the sliders.
  const fill = ( protons: number, mode: Mode, atoms: { neutrons: number; position: Vector2 }[] ) => {
    const chamber = model.testChamber;
    atoms.forEach( ( { neutrons, position } ) => {
      if ( mode === 'bucketsAndLargeAtoms' ) {
        const bucket = model.bucketList.find( bucket => bucket.isIsotopeAllowed( protons, neutrons ) )!;
        const isotope = bucket.getParticleList()[ bucket.getParticleList().length - 1 ] as Isotope;
        bucket.removeParticle( isotope );
        isotope.setPositionAndDestination( position );
        chamber.addIsotopeToChamber( isotope, true );
      }
      else {
        const control = model.numericalControllerList.find( control => control.isotopeConfig.neutronCountProperty.value === neutrons )!;
        control.setIsotopeQuantity( chamber.getIsotopeCount( control.isotopeConfig ) + 1 );
      }
      chamber.containedIsotopes[ chamber.containedIsotopes.length - 1 ].setPositionAndDestination( position );
    } );
    chamber.updateAverageAtomicMassProperty();
  };

  return {
    read: () => {
      const protons = model.prototypeIsotope.protonCountProperty.value;
      const mode = modeOf( model.interactivityModeProperty.value );
      const nature = model.showingNaturesMixProperty.value;
      const mixes = [];
      for ( let index = 1; index <= MAX_MIXTURES_ELEMENT; index++ ) {
        for ( const value of modes ) {
          const isotopes = !nature && index === protons && value === mode ? model.testChamber.containedIsotopes :
                           model.mapIsotopeConfigToUserMixState[ index ]?.[ RELEASE_MODES[ value ] ]?.isotopeTestChamberState.containedIsotopes;
          if ( isotopes?.length ) {
            mixes.push( { element: index, mode: value, atoms: snapshot( isotopes ) } );
          }
        }
      }
      return {
        ...readFields( panels ),
        element: protons,
        mode: mode,
        nature: nature,
        mixes: mixes
      };
    },
    prepare: ( input: unknown ) => {
      const state = object( input );
      const applyPanels = prepareFields( panels, state );
      const protons = element( state.element, MAX_MIXTURES_ELEMENT );
      const mode = modes.find( mode => mode === state.mode );
      if ( !mode || typeof state.nature !== 'boolean' ) {
        throw new Error( 'Invalid isotope mixture mode.' );
      }
      const nature = state.nature;
      if ( !Array.isArray( state.mixes ) || state.mixes.length > 2 * MAX_MIXTURES_ELEMENT ) {
        throw new Error( 'Invalid isotope mixture count.' );
      }
      const unique = new Set<string>();
      const mixes = state.mixes.map( input => {
        const mix = object( input );
        const mixMode = modes.find( mode => mode === mix.mode );
        if ( !mixMode || !Array.isArray( mix.atoms ) || mix.atoms.length > 800 ) {
          throw new Error( 'Invalid isotope mixture.' );
        }
        const mixElement = element( mix.element, MAX_MIXTURES_ELEMENT );
        if ( unique.has( `${mixElement}:${mixMode}` ) ) { throw new Error( 'Invalid isotope mixture.' ); }
        unique.add( `${mixElement}:${mixMode}` );
        const stable = new Set( AtomIdentifier.getStableIsotopesOfElement( mixElement ).map( ( isotope: number[] ) => isotope[ 1 ] ) );
        const quantities = new Map<number, number>();
        const atoms = mix.atoms.map( atom => {
          if ( !Array.isArray( atom ) || atom.length !== 3 || !stable.has( atom[ 0 ] ) ) {
            throw new Error( 'Invalid mixture isotope.' );
          }
          const position = point( atom.slice( 1 ) );
          if ( !model.testChamber.getTestChamberRect().containsPoint( position ) ) {
            throw new Error( 'Invalid test chamber position.' );
          }
          const quantity = ( quantities.get( atom[ 0 ] ) ?? 0 ) + 1;
          quantities.set( atom[ 0 ], quantity );
          if ( quantity > ( mixMode === 'bucketsAndLargeAtoms' ? BUCKET_CAPACITY : SLIDER_CAPACITY ) ) {
            throw new Error( 'Too many isotopes of one kind.' );
          }
          return { neutrons: atom[ 0 ] as number, position: position };
        } );
        return { element: mixElement, mode: mixMode, atoms: atoms };
      } );

      // The mix of the selected element and mode comes last, so that the screen ends on it.
      const last = mixes.findIndex( mix => mix.element === protons && mix.mode === mode );
      const ordered = last < 0 ? mixes : [ ...mixes.filter( ( mix, index ) => index !== last ), mixes[ last ] ];
      return () => {
        screen.view.interruptSubtreeInput();
        model.reset();
        ordered.forEach( mix => {
          visit( mix.element, mix.mode );
          fill( mix.element, mix.mode, mix.atoms );
        } );
        visit( protons, mode );
        model.showingNaturesMixProperty.value = nature;
        applyPanels();
      };
    }
  };
}

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => ( {
    bridge: 'webwriter-isotopes-and-atomic-mass/v1',
    build: 'isotopes-and-atomic-mass@1.1.26-webwriter.1',
    compatibleBuilds: [ 'isotopes-and-atomic-mass@1.2.0-dev.1-webwriter.1' ],
    screens: sim.simScreens.map( ( screen, index ) => index === 0 ?
      { id: 'isotopes', screen, ...isotopeState( screen ) } : { id: 'mixtures', screen, ...mixtureState( screen ) } )
  } ) );
}
