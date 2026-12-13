// Projectile Motion WebWriter adapter for release 1.0.32, ported to newer common code. Distributed under GPL-3.0.
import Property from '../../../axon/js/Property.js';
import Vector2 from '../../../dot/js/Vector2.js';
import type { AnyScreen } from '../../../joist/js/Screen.js';
import type Sim from '../../../joist/js/Sim.js';
import ProjectileMotionConstants from '../common/ProjectileMotionConstants.js';
import DataPoint from '../common/model/DataPoint.js';
import type ProjectileMotionModel from '../common/model/ProjectileMotionModel.js';
import type ProjectileObjectType from '../common/model/ProjectileObjectType.js';
import Trajectory from '../common/model/Trajectory.js';
import type ProjectileMotionScreenView from '../common/view/ProjectileMotionScreenView.js';
import LabModel from '../lab/model/LabModel.js';
import installSimulationBridge from './installSimulationBridge.js';
import { boolean, field, number, object, prepareFields, readFields, vector } from './stateFields.js';

type XY = { x: number; y: number };
type Point = {
  time: number; position: XY; airDensity: number; velocity: XY; acceleration: XY; dragForce: XY;
  forceGravity: number; apex: boolean; reachedGround: boolean;
};

const ids = [ 'intro', 'vectors', 'drag', 'lab' ];

function finite( value: unknown, min = -Infinity ): number {
  if ( typeof value !== 'number' || !Number.isFinite( value ) || value < min ) {
    throw new Error( 'Invalid Projectile Motion number.' );
  }
  return value;
}

function flag( value: unknown ): boolean {
  if ( typeof value !== 'boolean' ) { throw new Error( 'Invalid Projectile Motion flag.' ); }
  return value;
}

function xy( input: unknown ): XY {
  const value = object( input );
  return { x: finite( value.x ), y: finite( value.y ) };
}

// The points of a trajectory, in the format version 2 saved them.
function point( input: unknown ): Point {
  const state = object( input );
  const time = finite( state.time, 0 );
  const position = xy( state.position );
  if ( time === 0 && position.x !== 0 ) { throw new Error( 'Invalid Projectile Motion starting point.' ); }
  return {
    time, position,
    airDensity: finite( state.airDensity, 0 ),
    velocity: xy( state.velocity ),
    acceleration: xy( state.acceleration ),
    dragForce: xy( state.dragForce ),
    forceGravity: finite( state.forceGravity ),
    apex: state.apex === undefined ? false : flag( state.apex ),
    reachedGround: state.reachedGround === undefined ? false : flag( state.reachedGround )
  };
}

function writePoint( item: DataPoint ): Point {
  const plain = ( vector: Vector2 ) => ( { x: vector.x, y: vector.y } );
  return {
    time: item.time,
    position: plain( item.position ),
    airDensity: item.airDensity,
    velocity: plain( item.velocity ),
    acceleration: plain( item.acceleration ),
    dragForce: plain( item.dragForce ),
    forceGravity: item.forceGravity,
    apex: !!item.apex,
    reachedGround: !!item.reachedGround
  };
}

function createPoint( item: Point ): DataPoint {
  const vector = ( value: XY ) => new Vector2( value.x, value.y );
  const created = new DataPoint( item.time, vector( item.position ), item.airDensity, vector( item.velocity ),
    vector( item.acceleration ), vector( item.dragForce ), item.forceGravity );
  if ( item.apex ) { created.apex = true; }
  if ( item.reachedGround ) { created.reachedGround = true; }
  return created;
}

// The projectile types of a screen. The Vectors and Drag screens have a single type without a benchmark.
function projectileTypes( model: ProjectileMotionModel ): ProjectileObjectType[] {
  return model.objectTypes ?? [ model.selectedProjectileObjectTypeProperty.value ];
}

function readTrajectory( model: ProjectileMotionModel, trajectory: Trajectory ) {
  const points = trajectory.dataPoints.map( writePoint );
  const first = points[ 0 ];
  const last = points[ points.length - 1 ];
  const reachedGround = !!trajectory.reachedGround;
  const projectiles = trajectory.projectileObjects.map( item => item.index );
  return {
    type: trajectory.projectileObjectType?.benchmark ?? null,
    mass: trajectory.mass,
    diameter: trajectory.diameter,
    dragCoefficient: trajectory.dragCoefficient,
    initialSpeed: Math.hypot( first.velocity.x, first.velocity.y ),
    initialHeight: first.position.y,
    // The release keeps the launch velocity, not the cannon angle; round off the error of recomputing the angle.
    initialAngle: Number( ( Math.atan2( first.velocity.y, first.velocity.x ) * 180 / Math.PI ).toFixed( 10 ) ),
    rank: trajectory.rankProperty.value,
    changedInMidAir: trajectory.changedInMidAir,
    reachedGround: reachedGround,
    maxHeight: trajectory.apexPoint ? trajectory.apexPoint.position.y : first.position.y,
    horizontalDisplacement: last.position.x,
    flightTime: last.time,
    // Version 2 recorded whether the projectile landed on the target. The release scores a landing without recording
    // it, so this compares the landing point with the target as the release scores it.
    hasHitTarget: reachedGround &&
                  Math.abs( last.position.x - model.score.targetXProperty.value ) <= ProjectileMotionConstants.TARGET_WIDTH / 2,
    apexIndex: trajectory.apexPoint ? trajectory.dataPoints.indexOf( trajectory.apexPoint ) : -1,
    points,

    // The release can move several projectiles along one trajectory. Version 2 had one, at the last point, which is
    // also what a state without this field means.
    ...( reachedGround && projectiles.length === 1 && projectiles[ 0 ] === points.length - 1 ? {} : { projectiles } )
  };
}

function prepareTrajectory( model: ProjectileMotionModel, input: unknown ): () => Trajectory {
  const state = object( input );
  const type = projectileTypes( model ).find( item => item.benchmark === state.type );
  if ( !type || !Array.isArray( state.points ) || state.points.length === 0 || state.points.length > 30000 ) {
    throw new Error( 'Invalid Projectile Motion trajectory.' );
  }
  const points = state.points.map( point );
  const reachedGround = flag( state.reachedGround );
  const rank = finite( state.rank, 0 );
  if ( !Number.isInteger( rank ) || points.some( ( item, index ) => index > 0 && item.time < points[ index - 1 ].time ) ||
       points[ 0 ].time !== 0 || points[ points.length - 1 ].reachedGround !== reachedGround ) {
    throw new Error( 'Invalid Projectile Motion trajectory sequence.' );
  }
  const mass = finite( state.mass, Number.MIN_VALUE );
  const diameter = finite( state.diameter, Number.MIN_VALUE );
  const drag = finite( state.dragCoefficient, 0 );
  const changedInMidAir = flag( state.changedInMidAir );
  if ( state.hasHitTarget !== undefined ) { flag( state.hasHitTarget ); }
  const apexIndex = finite( state.apexIndex, -1 );
  if ( !Number.isInteger( apexIndex ) || apexIndex >= points.length ||
       ( apexIndex >= 0 && !points[ apexIndex ].apex ) ) {
    throw new Error( 'Invalid Projectile Motion apex.' );
  }
  const projectiles = state.projectiles === undefined ? [ points.length - 1 ] : state.projectiles;
  if ( !Array.isArray( projectiles ) || projectiles.length === 0 || projectiles.length > 100 ||
       !projectiles.every( index => Number.isInteger( index ) && index >= 0 && index < points.length ) ) {
    throw new Error( 'Invalid Projectile Motion projectiles.' );
  }
  return () => {
    const trajectory = new Trajectory( model );
    const created = points.map( createPoint );
    trajectory.dataPoints.clear();
    created.forEach( item => trajectory.dataPoints.push( item ) );
    trajectory.projectileObjectType = type;
    trajectory.mass = mass;
    trajectory.diameter = diameter;
    trajectory.dragCoefficient = drag;
    trajectory.rankProperty.value = rank;
    trajectory.changedInMidAir = changedInMidAir;
    trajectory.reachedGround = reachedGround;
    trajectory.apexPoint = created[ apexIndex ] ?? null;
    trajectory.projectileObjects.clear();
    projectiles.forEach( ( index: number ) => {
      const landed = reachedGround && index === points.length - 1;
      trajectory.projectileObjects.push( { index, dataPointProperty: new Property( created[ index ] ), checkedScore: landed } );
      if ( !landed ) { model.numberOfMovingProjectilesProperty.value++; }
    } );
    return trajectory;
  };
}

// A field the release lacks, which takes only the value the release behaves like.
function fixed( value: number | boolean ) {
  return field( { value }, item => item, input => input === value ? input : undefined );
}

function inRange( property: { value: number }, range: { contains: ( value: number ) => boolean } ) {
  return number( property, false, value => range.contains( value ) );
}

function screenState( screen: AnyScreen, index: number ) {
  const model = screen.model as ProjectileMotionModel;
  const view = screen.view as ProjectileMotionScreenView;
  const types = projectileTypes( model );
  const visibility = view.vectorVisibilityProperties;
  // The checkboxes in the panel at the bottom right of each screen, in the order of version 2's vector fields.
  const vectors = [
    [ visibility.totalVelocityVectorOnProperty, visibility.componentsVelocityVectorsOnProperty,
      visibility.totalAccelerationVectorOnProperty, visibility.componentsAccelerationVectorsOnProperty ],
    [ visibility.velocityVectorsOnProperty, visibility.accelerationVectorsOnProperty, visibility.forceVectorsOnProperty ],
    [ visibility.velocityVectorsOnProperty, visibility.forceVectorsOnProperty ],
    [ model.airResistanceOnProperty ]
  ][ index ];
  const C = ProjectileMotionConstants;
  const fields: Parameters<typeof readFields>[ 0 ] = {
    projectile: field( model.selectedProjectileObjectTypeProperty, type => type.benchmark,
      value => types.find( type => type.benchmark === value ) ),
    mass: number( model.projectileMassProperty, false, value => value > 0 ),
    diameter: number( model.projectileDiameterProperty, false, value => value > 0 ),
    dragCoefficient: number( model.projectileDragCoefficientProperty, false, value => value >= 0 ),
    cannonHeight: inRange( model.cannonHeightProperty, C.CANNON_HEIGHT_RANGE ),
    cannonAngle: inRange( model.cannonAngleProperty, C.CANNON_ANGLE_RANGE ),
    launchSpeed: inRange( model.launchVelocityProperty, C.LAUNCH_VELOCITY_RANGE ),
    speedDeviation: fixed( 0 ),
    angleDeviation: fixed( 0 ),
    altitude: inRange( model.altitudeProperty, C.ALTITUDE_RANGE ),
    gravity: inRange( model.gravityProperty, C.GRAVITY_RANGE ),
    airResistance: boolean( model.airResistanceOnProperty ),
    zoom: number( view.zoomProperty, false, value => value >= C.MIN_ZOOM && value <= C.MAX_ZOOM ),
    playing: boolean( model.isPlayingProperty ),
    timeSpeed: field( model.speedProperty, value => value.toUpperCase(),
      value => value === 'NORMAL' || value === 'SLOW' ? value.toLowerCase() : undefined ),
    rapidFire: fixed( false ),
    targetPosition: number( model.score.targetXProperty ),
    tapeActive: boolean( model.measuringTape.isActiveProperty ),
    tapeBase: vector( model.measuringTape.basePositionProperty ),
    tapeTip: vector( model.measuringTape.tipPositionProperty ),
    probeActive: boolean( model.tracer.isActiveProperty ),
    probePosition: vector( model.tracer.positionProperty ),
    ...Object.fromEntries( vectors.map( ( property, index ) => [ `vector${index}`, boolean( property ) ] ) )
  };
  // The Lab screen keeps the settings of each projectile type, which the release saves when another type is selected.
  const lab = model instanceof LabModel ? model : null;
  const saved = ( type: ProjectileObjectType ) => lab!.savedValues[ type.benchmark ?? 'custom' ];
  const readTypes = () => lab ? types.map( type => type === model.selectedProjectileObjectTypeProperty.value ?
    [ model.projectileMassProperty.value, model.projectileDiameterProperty.value, model.projectileDragCoefficientProperty.value ] :
    [ saved( type ).mass, saved( type ).diameter, saved( type ).dragCoefficient ] ) : [];
  return {
    isPlaying: () => model.isPlayingProperty.value && model.numberOfMovingProjectilesProperty.value > 0,
    read: () => ( {
      ...readFields( fields ),
      labTypes: readTypes(),
      trajectories: model.trajectories.map( trajectory => readTrajectory( model, trajectory ) )
    } ),
    prepare: ( input: unknown ) => {
      const state = object( input );
      const labTypes = lab ? types : [];
      if ( !Array.isArray( state.trajectories ) || state.trajectories.length > C.MAX_NUMBER_OF_TRAJECTORIES ||
           !Array.isArray( state.labTypes ) || state.labTypes.length !== labTypes.length ) {
        throw new Error( 'Invalid Projectile Motion trajectories.' );
      }
      const controls = prepareFields( fields, state );
      const settings = state.labTypes.map( ( input, index ) => {
        const type = labTypes[ index ];
        // The release's piano has a drag coefficient of 1.2, outside the range of its slider.
        const defaults = [ type.mass, type.diameter, type.dragCoefficient ];
        if ( !Array.isArray( input ) || input.length !== 3 ||
             ![ type.massRange, type.diameterRange, type.dragCoefficientRange ].every( ( range, index ) =>
               typeof input[ index ] === 'number' && Number.isFinite( input[ index ] ) &&
               ( range.contains( input[ index ] ) || input[ index ] === defaults[ index ] ) ) ) {
          throw new Error( 'Invalid Projectile Motion Lab object settings.' );
        }
        const [ mass, diameter, dragCoefficient ] = input;
        return () => Object.assign( saved( type ), { mass, diameter, dragCoefficient } );
      } );
      const trajectories = state.trajectories.map( item => prepareTrajectory( model, item ) );
      return () => {
        screen.view.interruptSubtreeInput();
        model.eraseTrajectories();
        controls();
        settings.forEach( restore => restore() );
        trajectories.forEach( create => model.trajectories.push( create() ) );
        if ( model.tracer.isActiveProperty.value ) { model.tracer.updateData(); }
      };
    }
  };
}

export default function installWebWriter( sim: Sim ): void {
  installSimulationBridge( sim, () => ( {
    bridge: 'webwriter-projectile-motion/v1',
    build: 'projectile-motion@1.0.32-webwriter.1',
    compatibleBuilds: [ 'projectile-motion@1.1.0-dev.41-webwriter.1' ],
    screens: sim.simScreens.map( ( screen, index ) => ( { id: ids[ index ], screen, ...screenState( screen, index ) } ) )
  } ) );
}
