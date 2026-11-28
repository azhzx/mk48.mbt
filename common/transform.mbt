// Port of mk48 common/src/transform.rs.

///|
/// Transform stores a position, direction, and single-component velocity
/// (along the direction).
#derive(Eq, Debug)
pub(all) struct Transform {
  mut position : Vec2
  mut direction : Angle
  mut velocity : Velocity
}

///|
/// A transform with added dimensions (aligned to the axis defined by
/// transform.direction).
#derive(Debug)
pub(all) struct DimensionTransform {
  transform : Transform
  mut dimensions : Vec2
}

///|
/// Returns a zero Transform.
pub fn Transform::new() -> Transform {
  { position: Vec2::zero(), direction: angle_zero, velocity: velocity_zero, }
}

///|
/// Returns a Transform with a position and zero angle/velocity.
pub fn Transform::from_position(position : Vec2) -> Transform {
  { position, direction: angle_zero, velocity: velocity_zero, }
}

///|
/// apply_guidance modifies a Transform according to a Guidance.
pub fn Transform::apply_guidance(
  self : Transform,
  data : EntityData,
  guidance : Guidance,
  max_speed_in : Float,
  delta_seconds : Float,
) -> Unit {
  let mut max_speed = max_speed_in.min(data.speed.to_mps())
  // Collectibles don't turn with guidance.
  // Shells and rockets (at least the ones currently in the game) can't turn.
  // Mines and depth charges have no control surfaces.
  if data.kind != Collectible &&
    !(data.sub_kind is (Shell | Rocket | Mine | DepthCharge)) {
    let delta_angle = guidance.direction_target - self.direction
    // Longer boats turn slower; everything else turns slower if moving faster.
    let turn_rate = if data.kind is Boat {
      (0.125 : Float) + (20.0 : Float) / data.length
    } else if data.kind is Aircraft {
      (2.0 : Float) *
      ((1.0 : Float) -
      self.velocity.abs().to_mps() / ((1.0 : Float) + data.speed.to_mps())).max(
        0.5,
      )
    } else {
      ((1.0 : Float) -
      self.velocity.abs().to_mps() / ((1.0 : Float) + data.speed.to_mps())).max(
        0.3,
      )
    }
    let turn_max = Angle::from_radians(
      (delta_seconds * turn_rate).clamp(min=0.0, max=PI_F32),
    )
    self.direction = self.direction + delta_angle.clamp_magnitude(turn_max)
    // Allow torpedoes to make a u-turn without getting too far off track.
    // Never will activate with only automatic homing.
    if data.sub_kind is Torpedo && delta_angle.abs() > Angle::from_degrees(80.0) {
      max_speed = max_speed * (1.0 / 3.0 : Float)
    }
  }
  // Velocity is brought within acceptable parameters not by clamping it directly,
  // but by always moving towards an in-range target velocity (clamped here). This is
  // so that zero-max-speed objects like collectibles can temporarily experience
  // non-zero velocity.
  let target_velocity = guidance.velocity_target
    .to_mps()
    .clamp(min=max_speed * VELOCITY_MAX_REVERSE_SCALE, max=max_speed)
  let delta_velocity = target_velocity - self.velocity.to_mps()
  // Delta cannot be proportional to possibly-zero max_speed, because zero-max-speed
  // depth charges must be able to dissipate initial velocity, so clamp minimum.
  // Clamp maximum acceleration to limit faster missiles.
  let max_accel = (1.0 / 3.0 : Float) *
    delta_seconds *
    max_speed.clamp(min=15.0, max=500.0)
  let min_delta : Float = if data.sub_kind is Heli {
    (-5.0 : Float) * max_accel
  } else {
    -max_accel
  }
  self.velocity = Velocity::from_mps(
    self.velocity.to_mps() + delta_velocity.clamp(min=min_delta, max=max_accel),
  )
}

///|
/// Updates the position field of a transform based on the direction and
/// velocity fields.
pub fn Transform::do_kinematics(
  self : Transform,
  delta_seconds : Float,
) -> Unit {
  self.position = self.position +
    self.direction
    .to_vec()
    .mul_float(self.velocity.to_mps())
    .mul_float(delta_seconds)
}

///|
/// Closest point on self's keel (a line segment from bow to stern) to position.
/// Tolerance is what fraction of the length of the keel to consider.
pub fn Transform::closest_point_on_keel_to(
  self : Transform,
  keel_length : Float,
  position : Vec2,
) -> Vec2 {
  let pos_diff = position - self.position
  if pos_diff.length_squared() < 1.0 {
    self.position
  } else {
    self.position +
    pos_diff
    .project_onto(self.direction.to_vec())
    .clamp_length_max(keel_length * 0.5)
  }
}

///|
/// Composes two transforms together (e.g.
/// `entity_transform.add(weapon_transform_relative_to_entity)`).
pub impl Add for Transform with fn add(self, rhs) {
  let normal : Vec2 = self.direction.to_vec()
  let position = Vec2::new(
    self.position.x + rhs.position.x * normal.x - rhs.position.y * normal.y,
    self.position.y + rhs.position.x * normal.y + rhs.position.y * normal.x,
  )
  let direction = self.direction + rhs.direction
  let new_normal : Vec2 = direction.to_vec()
  let velocity = self.velocity.mul_float(normal.dot(new_normal)) + rhs.velocity
  { position, direction, velocity, }
}
