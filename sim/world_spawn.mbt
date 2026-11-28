// Port of mk48 server/src/world_spawn.rs.

///|
/// Target density of crates (per square meter).
let crate_density_per_m2 : Float = 1.0 / 30000.0

///|
/// Target density of obstacles (per square meter).
let obstacle_density_per_m2 : Float = 1.0 / 1000000.0

///|
pub fn World::spawn_here_or_nearby(
  self : World,
  entity : Entity,
  initial_radius : Float,
  exclusion_zone : @com.Vec2?,
) -> Bool {
  let retry = initial_radius > 0.0
  let is_bot = if entity.is_boat() {
    match entity.player {
      Some(tuple) => tuple.player.is_bot()
      None => false
    }
  } else {
    false
  }
  if retry {
    let mut radius = initial_radius.max(1.0)
    let center = entity.transform.position
    let max_attempts_and_threshold : (Int32, Float) = if entity.is_boat() {
      if is_bot {
        (128, 4.0)
      } else {
        (1024, 6.0)
      }
    } else {
      (8, 4.0)
    }
    let max_attempts = max_attempts_and_threshold.0
    let mut threshold = max_attempts_and_threshold.1

    let mut governor = max_attempts
    let max_distance_from_center = (self.radius * 0.9 -
    entity.data().radius * 1.5).max(self.radius * 0.5)

    // Always randomize on the first iteration.
    for ;; {
      let excluded = match exclusion_zone {
        Some(ez) => {
          let limit = threshold.min(3.0) * 500.0 * (threshold.min(3.0) * 500.0)
          entity.transform.position.distance_squared(ez) < limit
        }
        None => false
      }
      if entity.transform.position != center &&
        !excluded &&
        self.can_spawn(entity, threshold, max_distance_from_center) {
        break
      }

      // Pick a new position.
      let position = self.rng.gen_radius(radius)
      entity.transform.position = center + position
      entity.transform.direction = self.rng.next_angle()

      radius = (radius * 1.05).min(max_distance_from_center)
      threshold = 0.005 + threshold * 0.995 // Approaches 1.0

      governor -= 1
      if governor == 0 {
        // Don't take down the server just because spawning failed.
        break
      }
    }

    // Without this, some entities would rotate to angle 0 after spawning.
    entity.guidance.direction_target = entity.transform.direction

    ignore(max_attempts)
  }

  self.try_spawn(entity)
}

///|
/// Attempts to spawn an entity at its current position.
pub fn World::try_spawn(self : World, entity : Entity) -> Bool {
  if self.can_spawn(entity, 1.0, self.radius) {
    self.add(entity)
    true
  } else {
    false
  }
}

///|
/// Threshold ranges from [1, infinity), making spawning more picky.
pub fn World::can_spawn(
  self : World,
  entity : Entity,
  threshold : Float,
  max_distance_from_center : Float,
) -> Bool {
  if entity.transform.position.length_squared() >
    max_distance_from_center * max_distance_from_center {
    // Outside world/max radius from center.
    return false
  }

  let data = entity.data()

  // Maximum distance over which collision with any other entity is possible.
  let max_collision_radius = data.radius + @com.MAX_RADIUS

  if data.kind is (Decoy | Weapon) {
    for
      entry in self.entities.iter_radius(
        entity.transform.position,
        max_collision_radius,
      ) {
      let (_, other_entity) = entry
      if other_entity.data().kind is Obstacle &&
        entity.collides_with(other_entity, 0.0) {
        // Cannot spawn.
        return false
      }
    }
    return entity.collides_with_terrain(self.terrain, @com.TICK_PERIOD_SECS)
      is None
  }
  if data.kind is (Collectible | Aircraft) {
    return entity.collides_with_terrain(self.terrain, 0.0) is None
  }
  if data.kind is Boat {
    // Reject boats spawning in the wrong area.
    if distance_to_soft_area_border(
        entity.entity_type,
        entity.transform.position,
      ) <
      data.radius + 50.0 * threshold {
      return false
    }
  }

  // Slow, conservative check.
  if self.terrain.land_in_square(
      entity.transform.position,
      (data.radius * threshold.min(2.0) + @com.TERRAIN_SCALE) * 2.0,
    ) {
    return false
  }

  for
    entry in self.entities.iter_radius(
      entity.transform.position,
      max_collision_radius * threshold,
    ) {
    let (_, other_entity) = entry
    let other_data = other_entity.data()

    if other_data.kind is Collectible {
      // Collectibles don't block spawning.
      continue
    }

    let distance_squared = entity.transform.position.distance_squared(
      other_entity.transform.position,
    )
    let collision_distance = data.radius + other_data.radius
    let factor : Float = if entity.is_friendly(other_entity) {
      1.0
    } else if entity.is_boat() &&
      other_entity.is_boat() &&
      (data.level - other_data.level).abs() > 1 {
      // Be extra careful when there is a level differential.
      threshold * 1.5
    } else if other_data.kind is Obstacle {
      threshold.min(1.5)
    } else {
      // Low level ships and weapons.
      threshold
    }
    let safe_distance = collision_distance * factor
    if distance_squared <= safe_distance * safe_distance {
      return false
    }
  }
  true
}

///|
/// Spawns basic entities (crates, oil platforms) to maintain their densities.
pub fn World::spawn_statics(self : World, ticks : @com.Ticks) -> Unit {
  let crate_count = self.arena.count(Crate)
  let platform_count = self.arena.count(OilPlatform) + self.arena.count(Hq)

  self.spawn_static_amount(
    fn(_position) { Some(Crate) },
    crate_count,
    self.target_count(crate_density_per_m2),
    ticks.0 * 150,
  )

  self.spawn_static_amount(
    fn(position) {
      if position.y >= WORLD_ARCTIC + 300.0 {
        Some(Hq)
      } else if position.y < WORLD_ARCTIC && self.rng.gen_bool(0.2) {
        Some(OilPlatform)
      } else {
        // Bias against ocean spawns, in favor of arctic.
        None
      }
    },
    platform_count,
    self.target_count(obstacle_density_per_m2),
    ticks.0 * 2,
  )
}

///|
/// Spawns a certain amount of basic entities throughout the world.
pub fn World::spawn_static_amount(
  self : World,
  get_entity_type : (@com.Vec2) -> @com.EntityType?,
  current : Int32,
  target : Int32,
  rate : Int32,
) -> Unit {
  let count = (target - current).max(0).min(rate)
  for _ in 0..<count {
    let position = self.rng.gen_radius(self.radius)
    let direction = self.rng.next_angle()

    if get_entity_type(position) is Some(entity_type) {
      let lifespan = entity_type.data().lifespan

      // Randomize lifespan a bit to avoid all entities dying at the same time.
      let ticks = if lifespan != @com.ticks_zero {
        lifespan.mul_float(self.rng.next_f32() * 0.25)
      } else {
        @com.ticks_zero
      }

      self.spawn_static(
        entity_type, position, direction, @com.velocity_zero, ticks,
      )
    }
  }
}

///|
/// Spawns one basic entity.
pub fn World::spawn_static(
  self : World,
  entity_type : @com.EntityType,
  position : @com.Vec2,
  direction : @com.Angle,
  velocity : @com.Velocity,
  ticks : @com.Ticks,
) -> Unit {
  let entity = Entity::new(entity_type, None)
  entity.transform.position = position
  entity.transform.direction = direction
  entity.transform.velocity = velocity
  entity.guidance = @com.Guidance::Guidance(
    direction_target=direction,
    velocity_target=@com.velocity_zero,
  )
  entity.ticks = ticks
  ignore(self.try_spawn(entity))
}
