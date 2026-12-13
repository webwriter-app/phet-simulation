// Energy Skate Park: Basics WebWriter adapter for release 1.1.36, ported to newer common code. Distributed under GPL-3.0.
import Vector2 from '../../../dot/js/Vector2.js';
import type Sim from '../../../joist/js/Sim.js';
import type { AnyScreen } from '../../../joist/js/Screen.js';
import ControlPoint from '../energy-skate-park-basics/model/ControlPoint.js';
import Track from '../energy-skate-park-basics/model/Track.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, field, object, prepareFields, readFields } from './stateFields.js';

type Point = { x: number; y: number; equals: ( other: Point ) => boolean };
type ReleaseControlPoint = { sourcePosition: Point };
type ReleaseTrack = {
  physical: boolean;
  dropped: boolean;
  leftThePanel: boolean;
  slopeToGround: boolean;
  controlPoints: ReleaseControlPoint[];
  updateSplines: () => void;
  trigger: ( event: string ) => void;
};
type ReleaseSkater = {
  track: ReleaseTrack | null;
  u: number;
  uD: number;
  up: boolean;
  gravity: number;
  position: Point;
  velocity: Point;
  mass: number;
  direction: string;
  dragging: boolean;
  thermalEnergy: number;
  angle: number;
  speed: number;
  startingPosition: Point;
  startingU: number;
  startingUp: boolean;
  startingTrack: ReleaseTrack | null;
  startingAngle?: number;
  startingTrackControlPointSources?: Point[];
  updateEnergy: () => void;
  trigger: ( event: string ) => void;
};
type ReleaseModel = {
  draggableTracks: boolean;
  frictionAllowed: boolean;
  paused: boolean;
  skater: ReleaseSkater;
  tracks: {
    length: number;
    get: ( index: number ) => ReleaseTrack;
    getArrayCopy: () => ReleaseTrack[];
    add: ( track: ReleaseTrack ) => void;
    clear: () => void;
  };
  pieChartVisibleProperty: { value: boolean };
  barGraphVisibleProperty: { value: boolean };
  gridVisibleProperty: { value: boolean };
  speedometerVisibleProperty: { value: boolean };
  pausedProperty: { value: boolean };
  detachableProperty: { value: boolean };
  frictionProperty: { value: number };
  speedProperty: { value: string };
  sceneProperty?: { value: number };
  availableModelBoundsProperty: unknown;
  getPhysicalTracks: () => ReleaseTrack[];
  addDraggableTrack: () => void;
  trigger: ( event: string ) => void;
};

// The release's limit of control points on the Playground screen, in the play area and the toolbox together, and the
// number of points of a track in its toolbox.
const MAX_CONTROL_POINTS = 15;
const TOOLBOX_TRACK_POINTS = 3;

// Version 2's names of the scenes, in the order of the release's tracks, and of the speeds the release offers.
const SCENES = [ 'PARABOLA', 'RAMP', 'DOUBLE_WELL' ];
const SPEEDS = new Map( [ [ 'NORMAL', 'normal' ], [ 'SLOW', 'slow' ] ] );
const MAX_SAMPLES = 1200;

function finite( value: unknown, min: number, max: number ): number {
  if ( typeof value !== 'number' || !Number.isFinite( value ) || value < min || value > max ) {
    throw new Error( 'Invalid skate park number.' );
  }
  return value;
}

function flag( value: unknown ): boolean {
  if ( typeof value !== 'boolean' ) {
    throw new Error( 'Invalid skate park setting.' );
  }
  return value;
}

function coordinates( point: Point ): [ number, number ] {
  return [ point.x, point.y ];
}

function point( value: unknown, limit = 100 ): Vector2 {
  if ( !Array.isArray( value ) || value.length !== 2 ) {
    throw new Error( 'Invalid skate park point.' );
  }
  return new Vector2( finite( value[ 0 ], -limit, limit ), finite( value[ 1 ], -limit, limit ) );
}

function trackIndex( value: unknown, count: number ): number | null {
  if ( value === null ) {
    return null;
  }
  if ( typeof value !== 'number' || !Number.isInteger( value ) || value < 0 || value >= count ) {
    throw new Error( 'Unknown skate park track.' );
  }
  return value;
}

// Fields version 2 saved that the release has no counterpart for: it has no bar graph zoom, speed value, reference
// height line, measuring tape, stopwatch or skater path. The state keeps the value it was given.
function kept<T extends boolean | number | [ number, number ]>( initial: T, valid: ( value: unknown ) => boolean ) {
  return field<T>( { value: initial }, value => value, value => valid( value ) ? value as T : undefined );
}

function keptPoint() {
  return kept<[ number, number ]>( [ 0, 0 ], value => {
    try {
      point( value, 1e5 );
      return true;
    }
    catch {
      return false;
    }
  } );
}

function keptRecord<T>( initial: T, parse: ( value: unknown ) => T ) {
  let current = initial;
  return {
    read: (): T => structuredClone( current ),
    prepare: ( value: unknown ) => {
      const parsed = parse( value );
      return () => { current = parsed; };
    }
  };
}

// Version 2 recorded the skater's path on the first two screens. The release doesn't, so the samples stay as given.
function parseSamples( input: unknown ) {
  const state = object( input );
  if ( !Array.isArray( state.samples ) || state.samples.length > MAX_SAMPLES ||
       !state.samples.every( sample => sample && typeof sample === 'object' && !Array.isArray( sample ) ) ||
       JSON.stringify( state.samples ).length > 4e6 ) {
    throw new Error( 'Invalid skate park data samples.' );
  }
  return {
    path: flag( state.path ),
    time: finite( state.time, 0, 1e8 ),
    sinceLast: finite( state.sinceLast, 0, 1e8 ),
    samples: JSON.parse( JSON.stringify( state.samples ) ) as unknown[]
  };
}

function parseStopwatch( input: unknown ) {
  const state = object( input );
  return {
    position: coordinates( point( state.position, 1e5 ) ),
    visible: flag( state.visible ),
    running: flag( state.running ),
    time: finite( state.time, 0, 1e8 )
  };
}

function screenState( screen: AnyScreen ) {
  const model = screen.model as unknown as ReleaseModel;
  const skater = model.skater;
  const playground = model.draggableTracks;

  // Version 2 listed the tracks of the first two screens and the tracks in the play area of the Playground screen.
  const listed = (): ReleaseTrack[] => playground ? model.getPhysicalTracks() : model.tracks.getArrayCopy();
  const indexOf = ( track: ReleaseTrack | null, tracks: ReleaseTrack[] ) => track && tracks.includes( track ) ? tracks.indexOf( track ) : null;

  const controls = {
    pieChart: boolean( model.pieChartVisibleProperty ),
    barGraph: boolean( model.barGraphVisibleProperty ),
    barScale: kept( 1 / 30, value => typeof value === 'number' && Number.isFinite( value ) && value > 0 && value <= 10 ),
    grid: boolean( model.gridVisibleProperty ),
    speedometer: boolean( model.speedometerVisibleProperty ),
    speedValue: kept( false, value => typeof value === 'boolean' ),
    referenceHeight: kept( false, value => typeof value === 'boolean' ),
    measuringTape: kept( false, value => typeof value === 'boolean' ),
    tapeBase: keptPoint(),
    tapeTip: keptPoint(),
    friction: field( model.frictionProperty, value => value, value =>
      typeof value === 'number' && ( model.frictionAllowed ? value >= 0 && value <= 0.1 : value === 0 ) ? value : undefined ),
    sticking: field( model.detachableProperty, value => !value, value => typeof value === 'boolean' ? !value : undefined ),
    speed: field( model.speedProperty, value => value === 'slow' ? 'SLOW' : 'NORMAL', value =>
      typeof value === 'string' ? SPEEDS.get( value ) : undefined ),
    ...( model.sceneProperty ? {
      scene: field( model.sceneProperty, value => SCENES[ value ], value => {
        const index = SCENES.indexOf( value as string );
        return index < 0 ? undefined : index;
      } )
    } : {} )
  };
  const playback = { playing: field( model.pausedProperty, value => !value, value => typeof value === 'boolean' ? !value : undefined ) };
  const stopwatch = keptRecord( { position: [ 0, 0 ] as [ number, number ], visible: false, running: false, time: 0 }, parseStopwatch );
  const samples = playground ? null : keptRecord( { path: true, time: 0, sinceLast: 0, samples: [] as unknown[] }, parseSamples );
  const skaterReferenceHeight = { value: 0 };

  const readSkater = ( tracks: ReleaseTrack[] ) => ( {
    position: coordinates( skater.position ),
    velocity: coordinates( skater.velocity ),
    track: indexOf( skater.track, tracks ),
    angle: skater.angle,
    gravity: skater.gravity,
    mass: skater.mass,

    // Version 2's skater had a reference height for its potential energy; the release measures from the ground.
    referenceHeight: skaterReferenceHeight.value,
    thermalEnergy: skater.thermalEnergy,
    top: skater.up,
    parameter: skater.u,
    parameterSpeed: skater.uD
  } );

  const readReturn = ( tracks: ReleaseTrack[] ) => ( {
    position: coordinates( skater.startingPosition ),
    parameter: skater.startingU,
    top: skater.startingUp,
    angle: skater.startingAngle ?? 0,
    direction: skater.direction,
    track: indexOf( skater.startingTrack, tracks ),
    sourcePoints: ( skater.startingTrackControlPointSources ?? [] ).map( coordinates )
  } );

  const prepareTracks = ( input: unknown ) => {
    if ( !Array.isArray( input ) ) {
      throw new Error( 'Invalid skate park track count.' );
    }
    const tracks = input.map( ( entry, index ) => {
      const state = object( entry );
      if ( !Array.isArray( state.points ) || state.points.length < 2 ||
           ( !playground && state.points.length !== model.tracks.get( index ).controlPoints.length ) ) {
        throw new Error( 'Invalid track control points.' );
      }
      return { points: state.points.map( value => point( value ) ), physical: flag( state.physical ), slopeToGround: flag( state.slopeToGround ) };
    } );
    if ( playground ? tracks.some( track => !track.physical ) ||
                      tracks.reduce( ( sum, track ) => sum + track.points.length, 0 ) > MAX_CONTROL_POINTS :
         tracks.length !== model.tracks.length ) {
      throw new Error( 'Invalid skate park track count.' );
    }
    return tracks;
  };

  // A track in the play area of the Playground screen, as the release makes it when the user drags a track out of the
  // toolbox, joins, cuts or shortens tracks.
  const createTrack = ( points: Vector2[] ): ReleaseTrack => {
    const track = new Track( model, model.tracks, points.map( position => new ControlPoint( position.x, position.y ) ), true,
      null, model.availableModelBoundsProperty ) as ReleaseTrack;
    track.leftThePanel = true;
    track.dropped = true;
    return track;
  };

  const prepareSkater = ( input: unknown, count: number ) => {
    const state = object( input );
    return {
      position: point( state.position ),
      velocity: point( state.velocity, 1e4 ),
      track: trackIndex( state.track, count ),
      angle: finite( state.angle, -1e3, 1e3 ),
      gravity: finite( state.gravity, -30, -1 ),
      mass: finite( state.mass, 25, 100 ),
      referenceHeight: finite( state.referenceHeight, -100, 100 ),
      thermalEnergy: finite( state.thermalEnergy, 0, 1e8 ),
      up: flag( state.top ),
      u: finite( state.parameter, -10, 10 ),
      uD: finite( state.parameterSpeed, -1e4, 1e4 )
    };
  };

  const prepareReturn = ( input: unknown, count: number ) => {
    const state = object( input );
    if ( state.direction !== 'left' && state.direction !== 'right' ) {
      throw new Error( 'Invalid skater direction.' );
    }
    if ( !Array.isArray( state.sourcePoints ) || state.sourcePoints.length > MAX_CONTROL_POINTS ) {
      throw new Error( 'Invalid skater return track.' );
    }
    return {
      position: point( state.position ),
      u: finite( state.parameter, -10, 10 ),
      up: flag( state.top ),
      angle: finite( state.angle, -1e3, 1e3 ),
      direction: state.direction,
      track: trackIndex( state.track, count ),
      sources: state.sourcePoints.map( value => point( value ) )
    };
  };

  return {
    isPlaying: () => !model.paused && ( skater.position.y > 0 || skater.speed > 0 ),
    read: () => {
      const tracks = listed();
      return {
        controls: readFields( controls ),
        playback: readFields( playback ),
        stopwatch: stopwatch.read(),
        tracks: tracks.map( track => ( {
          physical: track.physical,
          slopeToGround: track.slopeToGround,
          points: track.controlPoints.map( controlPoint => coordinates( controlPoint.sourcePosition ) )
        } ) ),
        skater: readSkater( tracks ),
        returnSkater: readReturn( tracks ),
        samples: samples ? samples.read() : null
      };
    },
    prepare: ( input: unknown ) => {
      const state = object( input );
      const applyControls = prepareFields( controls, state.controls );
      const applyPlayback = prepareFields( playback, state.playback );
      const applyStopwatch = stopwatch.prepare( state.stopwatch );
      const applySamples = samples?.prepare( state.samples );
      const tracks = prepareTracks( state.tracks );
      const saved = prepareSkater( state.skater, tracks.length );
      const returning = prepareReturn( state.returnSkater, tracks.length );
      if ( saved.track !== null && !tracks[ saved.track ].physical ) {
        throw new Error( 'The skater is on a hidden track.' );
      }
      return () => {
        screen.view.interruptSubtreeInput();
        model.paused = true;

        // The scene comes first: changing it returns the skater and shows its track.
        applyControls();
        let restored: ReleaseTrack[];
        if ( playground ) {
          model.tracks.getArrayCopy().forEach( track => track.trigger( 'remove' ) );
          model.tracks.clear();
          const toolboxTracks = Math.floor( ( MAX_CONTROL_POINTS - tracks.reduce( ( sum, track ) => sum + track.points.length, 0 ) ) / TOOLBOX_TRACK_POINTS );
          for ( let i = 0; i < toolboxTracks; i++ ) {
            model.addDraggableTrack();
          }
          restored = tracks.map( ( { points } ) => createTrack( points ) );
        }
        else {
          restored = model.tracks.getArrayCopy();
        }
        tracks.forEach( ( { points, physical, slopeToGround }, i ) => {
          const track = restored[ i ];
          track.controlPoints.forEach( ( controlPoint, j ) => {
            if ( !controlPoint.sourcePosition.equals( points[ j ] ) ) {
              controlPoint.sourcePosition = points[ j ];
            }
          } );
          track.physical = physical;
          track.slopeToGround = slopeToGround;
          track.updateSplines();
          if ( playground ) {
            model.tracks.add( track );
          }
          track.trigger( 'update' );
        } );
        model.trigger( 'track-changed' );

        // The release takes the skater's position along a track in the same parametric coordinates as version 2:
        // control point i of n at i / n.
        skater.dragging = false;
        skater.track = saved.track === null ? null : restored[ saved.track ];
        skater.u = saved.u;
        skater.up = saved.up;
        skater.uD = saved.uD;
        skater.gravity = saved.gravity;
        skater.mass = saved.mass;
        skater.position = saved.position;
        skater.velocity = saved.velocity;
        skater.angle = saved.angle;
        skater.thermalEnergy = saved.thermalEnergy;
        skaterReferenceHeight.value = saved.referenceHeight;

        // Return Skater: the release point, its track and that track's control points when released. The direction
        // comes last, since the release turns the skater when its parametric speed is set.
        skater.startingPosition = returning.position;
        skater.startingU = returning.u;
        skater.startingUp = returning.up;
        skater.startingAngle = returning.angle;
        skater.startingTrack = returning.track === null ? null : restored[ returning.track ];
        skater.startingTrackControlPointSources = returning.sources;
        skater.direction = returning.direction;
        skater.updateEnergy();
        skater.trigger( 'updated' );
        applyStopwatch();
        applySamples?.();
        applyPlayback();
      };
    }
  };
}

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => {
    const ids = [ 'intro', 'friction', 'playground' ];
    return {
      bridge: 'webwriter-energy-skate-park-basics/v1',
      build: 'energy-skate-park-basics@1.1.36-webwriter.1',
      compatibleBuilds: [ 'energy-skate-park-basics@1.5.0-dev.2-webwriter.1' ],
      screens: sim.simScreens.map( ( screen, i ) => ( { id: ids[ i ], screen, ...screenState( screen ) } ) )
    };
  } );
}
