///|
pub fn weapon_groups(data : @com.EntityData) -> Array[@com.EntityType] {
  let groups : Array[@com.EntityType] = []
  for armament in data.armaments {
    if !groups.contains(armament.entity_type) {
      groups.push(armament.entity_type)
    }
  }
  groups
}

///|
pub fn next_weapon(
  groups : Array[@com.EntityType],
  current : @com.EntityType?,
) -> @com.EntityType? {
  if groups.length() == 0 {
    return None
  }
  match current {
    Some(t) => {
      for i = 0; i < groups.length(); i = i + 1 {
        if groups[i] == t {
          return Some(groups[(i + 1) % groups.length()])
        }
      }
      Some(groups[0])
    }
    None => Some(groups[0])
  }
}

///|
/// Keyboard digit mapping follows Key::digit_with_ten: 1..9 select indices 0..8;
/// 0 selects the tenth group; all other digits/indices are ignored.
pub fn weapon_digit(
  groups : Array[@com.EntityType],
  digit : Int32,
) -> @com.EntityType? {
  let index = if digit == 0 {
    9
  } else if digit >= 1 && digit <= 9 {
    digit - 1
  } else {
    -1
  }
  if index >= 0 && index < groups.length() {
    Some(groups[index])
  } else {
    None
  }
}

///|
pub struct FireLimiter {
  counters : Array[Int32]
  mut accumulator : Float
}

///|
pub fn FireLimiter::new() -> FireLimiter {
  { counters: [], accumulator: 0.0, }
}

///|
pub fn FireLimiter::ready(self : FireLimiter, index : Int32) -> Bool {
  index >= self.counters.length() || self.counters[index] == 0
}

///|
pub fn FireLimiter::fired(self : FireLimiter, index : Int32) -> Unit {
  while self.counters.length() <= index {
    self.counters.push(0)
  }
  self.counters[index] = 3
}

///|
pub fn FireLimiter::update(self : FireLimiter, elapsed : Float) -> Unit {
  self.accumulator += elapsed
  while self.accumulator >= 0.1 {
    for i = 0; i < self.counters.length(); i = i + 1 {
      self.counters[i] = (self.counters[i] - 1).max(0)
    }
    self.accumulator -= 0.1
  }
}

///|
pub fn mouse_can_reverse(
  first_control : Bool,
  current_velocity_target : @com.Velocity,
) -> Bool {
  !first_control || current_velocity_target < @com.velocity_zero
}

///|
pub fn find_best_armament(
  contact : @sim.Contact,
  mouse_position : @com.Vec2,
  selection : @com.EntityType?,
  limiter : FireLimiter,
  angle_limit : Bool,
) -> Int32? {
  guard selection is Some(selected) else { return None }
  guard contact.entity_type() is Some(entity_type) else { return None }
  let data = entity_type.data()
  let angles = contact.turrets()
  if angles.length() != data.turrets.length() {
    return None
  }
  let turret_angles = FixedArray::from_array(angles)
  let mut best : Int32? = None
  let mut best_score : Float = 0.0
  for i = 0; i < data.armaments.length(); i = i + 1 {
    let armament = data.armaments[i]
    if armament.entity_type != selected {
      continue
    }
    let weapon_data = armament.entity_type.data()
    let reloads = contact.reloads()
    if !(weapon_data.sub_kind is Depositor) &&
      !(i < reloads.length() &&
      reloads[i] == @com.ticks_zero &&
      limiter.ready(i)) {
      continue
    }
    if armament.turret is Some(turret_index) &&
      !data.turrets[turret_index].within_azimuth(angles[turret_index]) {
      continue
    }
    let transform = contact.transform() +
      data.armament_transform(turret_angles, i)
    let target_direction = @com.Angle::from_vec(
      mouse_position - transform.position,
    )
    let mut angle_diff = (target_direction - transform.direction).abs()
    if armament.vertical ||
      weapon_data.kind is Aircraft ||
      weapon_data.sub_kind is (Depositor | DepthCharge | Mine) {
      angle_diff = @com.angle_zero
    }
    let max_angle = (if armament.turret is None {
        @com.Angle::from_degrees(30.0)
      } else {
        @com.angle_zero
      }) +
      (match weapon_data.sub_kind {
        Shell => @com.Angle::from_degrees(30.0)
        Rocket => @com.Angle::from_degrees(45.0)
        RocketTorpedo => @com.Angle::from_degrees(75.0)
        Torpedo if weapon_data.sensors.sonar.range > 0.0 =>
          @com.Angle::from_degrees(150.0)
        _ => @com.Angle::from_degrees(90.0)
      })
    if !angle_limit || angle_diff < max_angle {
      let degrees = angle_diff.to_degrees()
      let score = (degrees * degrees +
      mouse_position.distance_squared(transform.position)).sqrt()
      if best is None || score + 2.5 < best_score {
        best = Some(i)
        best_score = score
      }
    }
  }
  best
}
