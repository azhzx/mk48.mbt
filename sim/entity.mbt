// Port of mk48 server/src/entity.rs: a game object such as a boat, weapon,
// or obstacle, plus its behaviors.

///|
/// A nonexistent id that will be overwritten by world add.
pub const ENTITY_ID_UNSET : Int32 = 2147483647

///|
/// A game object, such as a boat, weapon, or obstacle.
pub(all) struct Entity {
  pub mut transform : @com.Transform
  pub mut guidance : @com.Guidance
  /// Cannot change without calling change_entity_type.
  pub mut entity_type : @com.EntityType
  pub mut altitude : @com.Altitude
  /// Unique id, useful for communicating contacts between client and server.
  pub mut id : EntityId
  /// All boats, aircraft, decoys, weapons, and paid coins have Some.
  pub player : PlayerTuple?
  /// When it represents damage, it is <= max_health. Otherwise it is the
  /// remaining lifetime (for entities with finite lifespan).
  pub mut ticks : @com.Ticks
}

///|
/// Allocates a new entity with some blank fields that should be populated.
pub fn Entity::new(
  entity_type : @com.EntityType,
  player : PlayerTuple?,
) -> Entity {
  {
    transform: @com.Transform::new(),
    guidance: @com.Guidance::new(),
    entity_type,
    id: { id: ENTITY_ID_UNSET, },
    altitude: @com.altitude_zero,
    player,
    ticks: @com.ticks_zero,
  }
}

///|
/// Gets the extension of the entity (boats only).
pub fn Entity::extension(self : Entity) -> EntityExtension {
  guard self.player is Some(tuple)
  tuple.extension
}

///|
/// change_entity_type is the only valid way to change an entity's type.
pub fn Entity::change_entity_type(
  self : Entity,
  entity_type : @com.EntityType,
  arena : Arena,
  boat_below_full_potential : Bool,
) -> Unit {
  let old_data = self.data()
  arena.change_type(self.entity_type, entity_type)
  self.entity_type = entity_type

  if !(entity_type.data().kind is Boat) {
    // Not a boat, no additional consideration needed.
    return
  }

  let new_data = self.data()

  // Regen a fraction of damage. Never results in a dead boat.
  let damage_fraction = self.ticks.to_secs() / old_data.max_health().to_secs()
  let new_damage_fraction = if boat_below_full_potential {
    damage_fraction
  } else {
    damage_fraction * 0.75
  }
  let max_health = new_data.max_health()
  self.ticks = max_health
    .mul_float(new_damage_fraction)
    .min(max_health - @com.ticks_one)

  let extension = self.extension()

  // Keep time until armaments reload. Start by counting the total ticks left
  // to reload (for non-limited armaments).
  let mut total_reload = 0
  for i in 0..<extension.reloads.length() {
    if !old_data.armaments[i].entity_type.data().limited {
      total_reload += extension.reloads[i].0
    }
  }

  // Penalty for upgrading with fired weapons to nerf upgrading during fights.
  total_reload = total_reload * 2

  // Change the extension to correspond with the new type.
  extension.change_entity_type(entity_type)

  // Finish by (un)reloading: consume in parity order. Upstream uses
  // `break 'outer`, which (unlike a return) still runs the turret pre-aim below.
  let mut reloads_consumed = false
  for parity in [0, 1] {
    if reloads_consumed {
      break
    }
    for i = 0; i < extension.reloads.length(); i = i + 1 {
      if i % 2 != parity {
        continue
      }
      let armament = new_data.armaments[i]
      if !armament.entity_type.data().limited {
        let to_consume = armament.reload().0.min(total_reload)
        extension.reloads[i] = @com.Ticks::from_repr(to_consume)
        total_reload -= to_consume
        if total_reload == 0 {
          reloads_consumed = true
          break
        }
      }
    }
  }

  // Pre-aim turrets at aim target.
  self.update_turret_aim(10.0)
}

///|
/// Adds a reference from player to self. Only call on boats.
pub fn Entity::create_index(self : Entity, i : EntityIndex) -> Unit {
  guard self.player is Some(tuple)
  let player = tuple.player
  // Set status to alive.
  guard !player.status.is_alive()
  player.status = Status::new_alive(i)
  // Clear flags when player's boat is spawned.
  player.flags = Flags::default()
  // Change entity type (allocate turrets/reloads).
  let entity_type = self.entity_type
  self.extension().change_entity_type(entity_type)
}

///|
/// Adjusts player's pointer to self, if applicable. Only call on boats.
pub fn Entity::set_index(self : Entity, i : EntityIndex) -> Unit {
  guard self.player is Some(tuple)
  guard tuple.player.status is Alive(entity_index=old_idx, aim_target=aim)
  tuple.player.status = Alive(entity_index=i, aim_target=aim)
  ignore(old_idx)
}

///|
/// Sets player to dead, removing reference to self. Only call on boats.
pub fn Entity::delete_index(
  self : Entity,
  reason : DeathReason,
  now_tick : Int32,
) -> Unit {
  let position = self.transform.position
  let visual_range = self.data().sensors.visual.range

  guard self.player is Some(tuple)
  let player = tuple.player
  player.status = if player.flags.left_game {
    Spawning
  } else {
    Dead(reason~, position~, dead_tick=now_tick, visual_range~)
  }
}

///|
/// Gets the entity's data, corresponding to its current entity type.
pub fn Entity::data(self : Entity) -> @com.EntityData {
  self.entity_type.data()
}

///|
/// Returns true iff the entity is of kind boat.
pub fn Entity::is_boat(self : Entity) -> Bool {
  self.entity_type.data().kind is Boat
}

///|
/// Determines if two entities would collide if delta_seconds elapsed.
pub fn Entity::collides_with(
  self : Entity,
  other : Entity,
  delta_seconds : Float,
) -> Bool {
  let data = self.data()
  let other_data = other.data()

  if data.sub_kind is Sam || other_data.sub_kind is Sam {
    // SAMs collide if within radius, simulating blast-fragmentation warheads.
    radius_collision(
      self.transform,
      data.radius,
      other.transform,
      other_data.radius,
      delta_seconds,
    )
  } else if data.kind is Boat &&
    other_data.sub_kind is DepthCharge &&
    self.altitude.is_submerged() {
    // Proximity is measured against the boat's hull, so the depth charge is
    // the receiver (upstream: other.is_in_proximity_to(self, ...)).
    other.is_in_proximity_to(self, @com.DEPTH_CHARGE_PROXIMITY)
  } else if data.sub_kind is DepthCharge &&
    other_data.kind is Boat &&
    other.altitude.is_submerged() {
    self.is_in_proximity_to(other, @com.DEPTH_CHARGE_PROXIMITY)
  } else {
    sat_collision(
      self.transform,
      data.dimensions(),
      data.radius,
      other.transform,
      other_data.dimensions(),
      other_data.radius,
      delta_seconds,
    )
  }
}

///|
/// Combines transform and dimensions.
pub fn Entity::dimension_transform(self : Entity) -> @com.DimensionTransform {
  { transform: self.transform, dimensions: self.data().dimensions(), }
}

///|
/// Closest point on self's keel to position. Tolerance is what fraction of
/// the keel length to consider.
pub fn Entity::closest_point_on_keel_to(
  self : Entity,
  position : @com.Vec2,
  tolerance : Float,
) -> @com.Vec2 {
  self.transform.closest_point_on_keel_to(
    self.data().length * tolerance,
    position,
  )
}

///|
/// Determines whether the entity collides with terrain.
pub fn Entity::collides_with_terrain(
  self : Entity,
  t : @com.Terrain,
  delta_seconds : Float,
) -> @com.TerrainCollision? {
  let arctic = self.transform.position.y >= WORLD_ARCTIC

  let threshold_base = if arctic && self.altitude.is_submerged() {
    // Below ice, so only collide with solid land.
    @com.Altitude::from_repr(2)
  } else {
    @com.altitude_zero
  }
  let threshold = threshold_base.max(self.altitude)

  t.collides_with(self.dimension_transform(), threshold, delta_seconds)
}

///|
/// Updates the aim of all turrets, assuming delta_seconds elapsed.
pub fn Entity::update_turret_aim(self : Entity, delta_seconds : Float) -> Unit {
  let aim_target = match self.player {
    Some(tuple) =>
      match tuple.player.status {
        Alive(aim_target=Some(aim), ..) => Some(aim)
        Alive(aim_target=None, ..) => None
        _ => abort("boat's player was not alive in update_turret_aim()")
      }
    None => abort("boat's player was not alive in update_turret_aim()")
  }

  // entity.rs: aims the extension's own turret array (a clone here meant turrets
  // never moved, and every azimuth check below used the initial angle).
  let turrets = self.extension().turrets
  let angles = FixedArray::make(turrets.length(), @com.angle_zero)
  for i = 0; i < turrets.length(); i = i + 1 {
    angles[i] = turrets[i]
  }
  self
  .data()
  .update_turret_aim(self.transform, angles, aim_target, delta_seconds)
  for i = 0; i < turrets.length(); i = i + 1 {
    turrets[i] = angles[i]
  }
}

///|
/// Marks a particular armament as consumed.
pub fn Entity::consume_armament(self : Entity, index : Int32) -> Unit {
  let a = self.data().armaments[index]
  // Limited armaments start their timer when they die.
  let reload = if a.entity_type.data().limited {
    @com.ticks_max
  } else {
    a.reload()
  }
  self.extension().reloads[index] = reload
}

///|
/// Repairs by a certain amount, up to maximum health.
pub fn Entity::repair(self : Entity, amount : @com.Ticks) -> Unit {
  self.ticks = self.ticks.saturating_sub(amount)
}

///|
/// Reloads arbitrary armaments/groups by a certain amount.
pub fn Entity::reload(self : Entity, amount : @com.Ticks) -> Unit {
  let armaments = self.data().armaments
  let reloads = self.extension().reloads
  if reloads.is_empty() {
    return
  }
  // Split reloads into ranges of similar armaments to reload in parallel.
  let mut current = armaments[0]
  let mut start = 0
  for end in 0..<armaments.length() {
    let next = armaments[end]
    if next.is_similar_to(current) {
      continue
    }
    reload_range(reloads, start, end, amount)
    current = next
    start = end
  }
  // Final iteration.
  reload_range(reloads, start, reloads.length(), amount)
}

///|
/// Reloads reloads[start..end] by amount, prioritizing lowest consumption.
fn reload_range(
  reloads : Array[@com.Ticks],
  start : Int32,
  end : Int32,
  amount_in : @com.Ticks,
) -> Unit {
  let mut amount = amount_in
  while amount > @com.ticks_zero {
    // Find the armament with the lowest remaining reload.
    let mut best = -1
    let mut best_value = @com.ticks_max
    for i = start; i < end; i = i + 1 {
      let r = reloads[i]
      if r != @com.ticks_zero && r != @com.ticks_max && r < best_value {
        best_value = r
        best = i
      }
    }
    if best >= 0 {
      let consumed = best_value.min(amount)
      reloads[best] = best_value - consumed
      amount = amount - consumed
    } else {
      // No armament has yet to be fully replenished; done.
      break
    }
  }
}

///|
/// Damages an entity and returns if it died. Boats only.
pub fn Entity::damage(self : Entity, amount : @com.Ticks) -> Bool {
  let data = self.data()
  if !(data.kind is Boat) {
    abort("damage only applies to boats")
  }
  self.ticks = self.ticks.saturating_add(amount).min(data.max_health())
  self.ticks == data.max_health()
}

///|
/// Kills an entity in kill_time. Returns true if now dead.
pub fn Entity::kill_in(
  self : Entity,
  delta : @com.Ticks,
  kill_time : @com.Ticks,
) -> Bool {
  self.damage(
    delta.mul_float(
      (Float::from_int(self.data().max_health().0) /
      Float::from_int(kill_time.0)).max(1.0),
    ),
  )
}

///|
/// Returns true if the entity obeys special altitude mechanics.
fn Entity::special_altitude_overlap(self : Entity) -> Bool {
  let data = self.data()
  data.sub_kind is Torpedo && !data.sensors.any()
}

///|
/// Returns true if two entities overlap considering only altitude.
pub fn Entity::altitude_overlapping(self : Entity, other : Entity) -> Bool {
  if (self.altitude.is_airborne() && other.altitude.is_submerged()) ||
    (self.altitude.is_submerged() && other.altitude.is_airborne()) {
    // Entities above water never collide with entities below water.
    return false
  }
  let margin = if self.special_altitude_overlap() ||
    other.special_altitude_overlap() {
    @com.altitude_special_overlap_margin
  } else {
    @com.altitude_overlap_margin
  }
  self.altitude.difference(other.altitude) <= margin
}

///|
/// Returns the amount altitude changed by.

///|
/// entity.rs: the altitude band a boat/weapon is allowed to occupy.
pub fn Entity::altitude_bounds(
  self : Entity,
  terrain : @com.Terrain,
) -> (@com.Altitude, @com.Altitude) {
  let data = self.data()
  let max_altitude = if data.kind is Boat {
    @com.altitude_zero
  } else if data.kind is Aircraft {
    @com.altitude_max
  } else if data.kind is Weapon {
    if data.sub_kind is (Missile | Sam | Rocket | RocketTorpedo | Shell) {
      @com.altitude_max
    } else {
      @com.altitude_zero
    }
  } else if data.kind is Decoy {
    if data.sub_kind is Sonar {
      @com.altitude_min
    } else {
      @com.altitude_zero
    }
  } else {
    @com.altitude_zero
  }

  let terrain_sample = match terrain.sample(self.transform.position) {
    Some(alt) =>
      if alt < @com.Altitude::from_repr(2) &&
        self.transform.position.y > WORLD_ARCTIC {
        // Under ice sheet.
        @com.altitude_min
      } else {
        alt
      }
    None => @com.altitude_min
  }

  // entity.rs: (terrain.max(depth.min).max(...) + data.draft.max(unit)).min(max)
  let base_altitude = terrain_sample.max(
    if data.sub_kind is Submarine {
      data.depth.mul_float(-1.0)
    } else {
      @com.altitude_min
    },
  )
  let min_altitude = (base_altitude + data.draft.max(@com.altitude_unit)).min(
    max_altitude,
  )
  (min_altitude, max_altitude)
}

///|
pub fn Entity::apply_altitude_target(
  self : Entity,
  terrain : @com.Terrain,
  target : @com.Altitude?,
  speed : Float,
  delta : @com.Ticks,
) -> @com.Altitude {
  let data = self.data()

  // This gives a decently wide collision spectrum (that includes zero).
  let unguided_weapon_altitude = if self.special_altitude_overlap() {
    @com.altitude_special_overlap_margin
  } else {
    @com.altitude_overlap_margin
  }

  let (min_altitude, max_altitude) = self.altitude_bounds(terrain)

  let target_altitude = (if data.kind is Boat {
    if data.sub_kind is Submarine {
      match target {
        Some(t) => t
        None => @com.altitude_zero
      }
    } else {
      @com.altitude_zero
    }
  } else if data.kind is Weapon {
    if data.sub_kind is Torpedo {
      match target {
        Some(t) => t
        None => unguided_weapon_altitude.mul_float(-1.0)
      }
    } else if data.sub_kind is DepthCharge {
      // Sink to bottom.
      @com.altitude_min
    } else if data.sub_kind is Mine {
      unguided_weapon_altitude.mul_float(-1.0)
    } else if data.sub_kind is (Shell | Rocket | RocketTorpedo | Missile) {
      unguided_weapon_altitude
    } else if data.sub_kind is Sam {
      match target {
        Some(t) => t
        None => unguided_weapon_altitude
      }
    } else {
      @com.altitude_zero
    }
  } else if data.kind is Decoy {
    if data.sub_kind is Sonar {
      unguided_weapon_altitude.mul_float(-1.0)
    } else {
      @com.altitude_zero
    }
  } else if data.kind is Aircraft {
    unguided_weapon_altitude.mul_float(1.5)
  } else if data.kind is Collectible {
    @com.altitude_zero
  } else {
    @com.altitude_zero
  }).clamp(min_altitude, max_altitude)

  let altitude_change = (target_altitude - self.altitude).clamp_magnitude(
    @com.altitude_unit.mul_float(speed * Float::from_int(delta.0)),
  )
  self.altitude = self.altitude + altitude_change

  altitude_change
}

///|
/// Returns true iff two entities are friendly (same player or same team).
pub fn Entity::is_friendly(self : Entity, other : Entity) -> Bool {
  self.is_friendly_to_player(other.player)
}

///|
pub fn Entity::is_friendly_to_player(
  self : Entity,
  other_player : PlayerTuple?,
) -> Bool {
  let (tuple_a, tuple_b) = match (self.player, other_player) {
    (Some(a), Some(b)) => (a, b)
    _ => return false
  }
  if tuple_a.player.player_id == tuple_b.player.player_id {
    return true
  }
  let team_a = tuple_a.player.team_id
  if team_a is None {
    return false
  }
  team_a == tuple_b.player.team_id
}

///|
/// Returns true iff two entities have identical players.
pub fn Entity::has_same_player(self : Entity, other : Entity) -> Bool {
  match (self.player, other.player) {
    (Some(a), Some(b)) => a.player.player_id == b.player.player_id
    _ => false
  }
}

///|
/// Returns Some(pad_index) iff self, an aircraft, can land on boat.
pub fn Entity::landing_pad(self : Entity, boat : Entity) -> Int32? {
  let data = self.data()
  let boat_data = boat.data()
  let boat_extension = boat.extension()
  for i in 0..<boat_data.armaments.length() {
    let armament = boat_data.armaments[i]
    if armament.entity_type != self.entity_type || !data.limited {
      // Irrelevant armament.
      continue
    }
    if boat_extension.reloads[i] < @com.ticks_max {
      // @com.Armament is not in need of landing an aircraft.
      continue
    }
    let transform = boat.transform +
      boat
      .data()
      .armament_transform(
        FixedArray::from_array(clone_array(boat_extension.turrets)),
        i,
      )
    if self.transform.position.distance_squared(transform.position) <
      data.radius * data.radius {
      // Helicopters can land at any angle; planes must be within 90 degrees.
      if data.sub_kind is Heli ||
        (self.transform.direction - transform.direction).abs() < @com.angle_pi_2 {
        return Some(i)
      }
    }
  }
  None
}

///|
/// Constant used for checking whether e.g. a weapon becomes visible
/// regardless of sensor ranges.
pub const CLOSE_PROXIMITY : Float = 60.0

///|
/// Calculates proximity to a boat.
pub fn Entity::proximity_to(self : Entity, boat : Entity) -> Float {
  let boat_data = boat.data()
  let normal = boat.transform.direction.to_vec()
  let tangent = @com.Vec2::new(-normal.y, normal.x)
  let normal_distance = (normal.dot(boat.transform.position) -
  normal.dot(self.transform.position)).abs()
  let tangent_distance = (tangent.dot(boat.transform.position) -
  tangent.dot(self.transform.position)).abs()
  (normal_distance - boat_data.length * 0.5)
  .max(tangent_distance - boat_data.width * 0.5)
  .max(0.0)
}

///|
/// Returns whether an entity is in close proximity to a boat.
pub fn Entity::is_in_proximity_to(
  self : Entity,
  boat : Entity,
  distance : Float,
) -> Bool {
  self.proximity_to(boat) <= distance
}

///|
/// Returns a float in range [0, 1) based on the entity's id.
pub fn Entity::hash(self : Entity) -> Float {
  @com.hash_u32_to_f32(self.id.id)
}
