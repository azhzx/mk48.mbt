// Port of mk48 common/src/entity/data.rs.

///|
/// /// The static data associated with an EntityType. Populated by the generated /// table in entity_data_gen.mbt.
#derive(Debug)
pub(all) struct EntityData {
  kind : EntityKind
  sub_kind : EntitySubKind
  level : Int32
  /// For entity (sub) kinds that normally cannot be fired underwater, override that.
  limited : Bool
  override_can_fire_underwater : Bool
  npc : Bool
  lifespan : Ticks
  reload : Ticks
  speed : Velocity // Guaranteed to get the attention of any physicist.
  length : Float
  width : Float
  draft : Altitude // Type is a bit cheeky but kind of makes sense.
  mast : Altitude
  depth : Altitude
  radius : Float
  inv_size : Float
  damage : Float
  anti_aircraft : Float
  ram_damage : Float
  torpedo_resistance : Float
  stealth : Float
  sensors : Sensors
  armaments : FixedArray[Armament]
  turrets : FixedArray[Turret]
  exhausts : FixedArray[Exhaust]
  label : String
  link : String // Empty string means no link.
  range : Float
  position_forward : Float
  position_side : Float
}

///|
/// /// Missiles, rockets, SAMs, etc. that are rising from a submerged submarine /// don't move horizontally (very fast) until they reach the surface.
pub const SURFACING_PROJECTILE_SPEED_LIMIT : Float = 0.5

///|
/// /// Constant used for checking whether a depth charge should explode.
pub const DEPTH_CHARGE_PROXIMITY : Float = 30.0

///|
pub const COIN_VALUE : Int32 = 10

///|
/// /// Range of throttle (0-100%) and limit of collecting things.
pub fn EntityData::radii(self : EntityData) -> FRange {
  { start: self.length * 0.55, end: self.length, }
}

///|
/// /// Returns a Vec2 with the x component equal to the length and the y /// component equal to the width.
pub fn EntityData::dimensions(self : EntityData) -> Vec2 {
  Vec2::new(self.length, self.width)
}

///|
/// /// Returns an offset to use while rendering.
pub fn EntityData::offset(self : EntityData) -> Vec2 {
  Vec2::new(self.position_forward, self.position_side)
}

///|
/// /// Returns area, in square meters, of vision.
pub fn EntityData::visual_area(self : EntityData) -> Float {
  self.sensors.visual.range * self.sensors.visual.range * PI_F32
}

///|
/// /// The expected radius of a square view.
pub fn EntityData::camera_range(self : EntityData) -> Float { // Reduce camera range to fill more of screen with visual field.
  self.sensors.visual.range * 0.75
}

///|
/// /// Range of anti aircraft guns (whereas `self.anti_aircraft` is their power).
pub fn EntityData::anti_aircraft_range(self : EntityData) -> Float {
  self.radii().end
}

///|
/// /// Returns the minimum damage to kill a boat, aborting if the corresponding /// entity does not have health.
pub fn EntityData::max_health(self : EntityData) -> Ticks {
  if self.kind is Boat {
    return from_damage(self.damage)
  }
  abort("only boats have health")
}

///|
/// Returns multiplier for damage due to given sub kind.
pub fn EntityData::resistance_to_subkind(
  self : EntityData,
  sub_kind : EntitySubKind,
) -> Float {
  let resistance = match sub_kind {
    Torpedo => self.torpedo_resistance
    _ => 0.0
  }
  1.0 - resistance
}

///|
/// /// Returns minimum cavitation (making noisy bubbles) speed.
pub fn EntityData::cavitation_speed(
  self : EntityData,
  altitude : Altitude,
) -> Velocity {
  let lo = Velocity::from_knots(8.0)
  let hi = Velocity::from_knots(12.0)
  Velocity::from_mps(
    map_ranges_fast(
      altitude.to_norm(),
      0.0,
      -1.0,
      lo.to_mps(),
      hi.to_mps(),
      true,
      false, // to_norm can't return less than -1 (high).
    ) *
    (1.0 + self.stealth),
  )
}

///|
/// /// Returns the entity-relative transform of a given armament.
pub fn EntityData::armament_transform(
  self : EntityData,
  turret_angles : FixedArray[Angle],
  index : Int32,
) -> Transform {
  let armament = self.armaments[index]
  let transform : Transform = {
    position: armament.position(),
    direction: armament.angle,
    velocity: velocity_zero,
  }

  let weapon_data = armament.entity_type.data()
  // Shells start with all their velocity.
  if weapon_data.sub_kind is Shell {
    transform.velocity = weapon_data.speed
  } else if weapon_data.sub_kind is Plane { // Planes must attain minimum airspeed.
    transform.velocity = weapon_data.speed.mul_float(0.5)
  } else if armament.turret is Some(_) && weapon_data.sub_kind is Torpedo { // Compressed gas.
    transform.velocity = Velocity::from_mps(10.0)
  } else if !armament.vertical { // Minimal launch velocity (except if vertical, in which case only initial velocity is up).
    transform.velocity = Velocity::from_mps(1.0)
  }

  match armament.turret {
    Some(turret_index) => {
      let turret = self.turrets[turret_index]
      let turret_transform : Transform = {
        position: turret.position(),
        direction: turret_angles[turret_index],
        velocity: velocity_zero,
      }
      turret_transform + transform
    }
    None => transform
  }
}

///|
/// Brings turret_angles delta_seconds closer to position_target.
pub fn EntityData::update_turret_aim(
  self : EntityData,
  boat_transform : Transform,
  turret_angles : FixedArray[Angle],
  position_target : Vec2?,
  delta_seconds : Float,
) -> Unit {
  for i = 0; i < turret_angles.length(); i = i + 1 {
    let turret = self.turrets[i]
    let amount = Angle::from_radians(
      (delta_seconds * turret.speed.to_radians()).clamp(min=0.0, max=PI_F32),
    )
    let mut direction_target = turret.angle
    if position_target is Some(target) {
      let turret_transform : Transform = {
        position: turret.position(),
        direction: turret_angles[i],
        velocity: velocity_zero,
      }
      let turret_global_transform = boat_transform + turret_transform
      let global_direction = Angle::from_vec(
        target - turret_global_transform.position,
      )
      direction_target = global_direction - boat_transform.direction
    }
    let delta_angle = (direction_target - turret_angles[i]).clamp_magnitude(
      amount,
    )
    // Allow turning through, but not stopping in, restricted angles
    if delta_angle != angle_zero &&
      (
        turret.within_azimuth(turret_angles[i] + delta_angle) ||
        turret.within_azimuth(direction_target)
      ) {
      turret_angles[i] = turret_angles[i] + delta_angle
    }
  }
}
