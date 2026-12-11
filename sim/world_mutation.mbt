// Port of mk48 server/src/world_mutation.rs: serialized mutations targeted at
// an indexed entity, ordered by priority.

///|
/// Mutations that affect an entity, queued during pairwise interactions.
pub(all) enum Mutation {
  CollidedWithBoat(
    other_player~ : PlayerTuple,
    damage~ : @com.Ticks,
    impulse~ : @com.Velocity,
    ram~ : Bool,
  )
  CollidedWithObstacle(impulse~ : @com.Velocity, entity_type~ : @com.EntityType)
  ClearSpawnProtection
  UpgradeHq
  Score(Int32)
  Remove(DeathReason)
  Repair(@com.Ticks)
  Reload(@com.Ticks)
  /// For things that may only be collected once.
  CollectedBy(PlayerTuple, Int32)
  HitBy(PlayerTuple, @com.EntityType, @com.Ticks)
  /// Position delta, velocity, altitude delta.
  Attraction(@com.Vec2, @com.Velocity, @com.Altitude)
  Guidance(
    direction_target~ : @com.Angle,
    altitude_target~ : @com.Altitude,
    signal_strength~ : Float,
  )
  FireAll(@com.EntitySubKind)
}

///|
/// The speed at which mines attract.
pub const MINE_SPEED : Float = 8.0

///|
/// Returns the absolute priority (higher goes first).
pub fn Mutation::absolute_priority(self : Mutation) -> Int32 {
  match self {
    FireAll(_) => 127 // so that ASROC can fire before expiring
    Remove(_) => 126
    HitBy(_, _, _) => 125
    CollidedWithBoat(..) => 124
    CollectedBy(_, _) => 123
    Attraction(_, _, _) => 101
    Guidance(..) => 100
    _ => 0
  }
}

///|
/// Returns the relative priority within the same absolute priority.
/// Higher relative priority goes first.
pub fn Mutation::relative_priority(self : Mutation) -> Float {
  match self {
    // If you die from two different things simultaneously, prioritize
    // giving another player your points.
    Remove(death_reason) =>
      if death_reason.is_due_to_player() {
        1.0
      } else {
        0.0
      }
    // The last guidance (highest signal strength) takes effect.
    Guidance(signal_strength=strength, ..) => -strength
    // Highest damage goes first.
    HitBy(_, _, damage) => damage.to_secs()
    CollidedWithBoat(damage~, ..) => damage.to_secs()
    // Closest attraction goes last (takes effect).
    Attraction(delta, _, altitude) => {
      let alt_term = altitude.to_meters() * (MINE_SPEED / 50.0)
      delta.length_squared() + alt_term * alt_term
    }
    _ => 0.0
  }
}

///|
/// Applies the Mutation to the entity at index. Returns if it was removed.
pub fn Mutation::apply(
  self : Mutation,
  world : World,
  index : EntityIndex,
  delta : @com.Ticks,
  is_last_of_type : Bool,
) -> Bool {
  match self {
    Remove(reason) => {
      world.remove(index, reason)
      return true
    }
    HitBy(other_player, weapon_type, damage) => {
      let entity = world.entities.index(index)
      if entity.damage(damage) {
        let e_score = entity.player.unwrap().player.score
        let other = other_player.player
        let killer_score = other.score
        let dead_id = entity.player.unwrap().player.player_id
        self.tally_kill(world, other.player_id)
        other.score += @com.kill_score(e_score, other.score)
        let killer_alias = other.player_alias
        world.remove(index, Weapon(killer_alias~, weapon_type~, killer_score~))
        ignore(dead_id)
        return true
      }
    }
    CollidedWithBoat(damage~, impulse~, other_player~, ram~) => {
      let entity = world.entities.index(index)
      if entity.damage(damage) {
        let e_score = entity.player.unwrap().player.score
        let other = other_player.player
        let killer_score = other.score
        self.tally_kill(world, other.player_id)
        other.score += @com.ram_score(
          entity.player.unwrap().player.score,
          e_score,
        )
        let killer_alias = other.player_alias
        world.remove(
          index,
          if ram {
            Ram(killer_alias~, killer_score~)
          } else {
            Boat(killer_alias~, killer_score~)
          },
        )
        return true
      }
      entity.transform.velocity = (entity.transform.velocity + impulse).clamp_magnitude(
        @com.Velocity::from_mps(15.0),
      )
    }
    CollidedWithObstacle(impulse~, entity_type~) => {
      let entity = world.entities.index(index)
      if entity.kill_in(delta, @com.Ticks::from_secs(6.0)) {
        world.remove(index, Obstacle(entity_type))
        return true
      }
      entity.transform.velocity = (entity.transform.velocity + impulse).clamp_magnitude(
        @com.Velocity::from_mps(20.0),
      )
    }
    ClearSpawnProtection =>
      world.entities.index(index).extension().clear_spawn_protection()
    UpgradeHq => {
      let entity = world.entities.index(index)
      entity.change_entity_type(Hq, world.arena, false)
      entity.ticks = @com.ticks_zero
    }
    Repair(amount) => world.entities.index(index).repair(amount)
    Reload(amount) => world.entities.index(index).reload(amount)
    Score(score) => {
      let entity = world.entities.index(index)
      if entity.player is Some(tuple) {
        tuple.player.score += score
      }
    }
    CollectedBy(player, score) => {
      player.player.score += score
      world.remove(index, Unknown)
      return true
    }
    Guidance(direction_target~, altitude_target~, ..) =>
      // apply_altitude_target is not reversible by another @com.Guidance
      // mutation, so only apply one @com.Guidance mutation per index.
      if is_last_of_type {
        let entity = world.entities.index(index)
        entity.guidance.direction_target = direction_target
        ignore(
          entity.apply_altitude_target(
            world.terrain,
            Some(altitude_target),
            5.0,
            delta,
          ),
        )
      }
    Attraction(delta_pos, velocity, delta_altitude) => {
      let entity = world.entities.index(index)
      entity.transform.direction = @com.Angle::from_vec(delta_pos)
      entity.transform.velocity = velocity
      // Same as above (can't do more than once).
      if is_last_of_type {
        entity.altitude = entity.altitude +
          delta_altitude.clamp_magnitude(
            @com.altitude_unit.mul_float(5.0 * Float::from_int(delta.0)),
          )
      }
    }
    FireAll(sub_kind) => {
      let entity = world.entities.index(index)

      // Reset entity lifespan (actively engaging in battle).
      entity.ticks = @com.ticks_zero

      let data = entity.data()
      let armament_entities : Array[Entity] = []
      for i in 0..<data.armaments.length() {
        let armament = data.armaments[i]
        let armament_data = armament.entity_type.data()
        if armament_data.sub_kind == sub_kind {
          let armament_entity = Entity::new(armament.entity_type, entity.player)
          armament_entity.ticks = armament.entity_type.reduced_lifespan(
            @com.Ticks::from_secs(
              150.0 / armament_data.speed.to_mps().clamp(min=15.0, max=50.0),
            ),
          )
          armament_entity.transform = entity.transform +
            data.armament_transform(FixedArray::make(0, @com.angle_zero), i)
          armament_entity.altitude = entity.altitude
          armament_entity.guidance = @com.Guidance::Guidance(
            direction_target=entity.transform.direction,
            velocity_target=armament.entity_type.data().speed,
          )
          // Max drop velocity.
          armament_entity.transform.velocity = armament_entity.transform.velocity.clamp_magnitude(
            @com.Velocity::from_mps(50.0),
          )
          armament_entities.push(armament_entity)
        }
      }

      // Cannot spawn in a loop that borrows the entity's guidance.
      for armament_entity in armament_entities {
        ignore(world.spawn_here_or_nearby(armament_entity, 0.0, None))
      }
    }
  }
  false
}

///|
fn Mutation::tally_kill(
  self : Mutation,
  world : World,
  killer_id : PlayerId,
) -> Unit {
  ignore(self)
  world.kills[killer_id] = world.kills.get(killer_id).unwrap_or(0) + 1
}

///|
/// Called by World::remove.
pub fn Mutation::on_world_remove(
  world : World,
  index : EntityIndex,
  reason : DeathReason,
) -> Unit {
  let entity_type = world.entities.index(index).entity_type
  let data = entity_type.data()

  if data.kind is Boat {
    let killer_score = match reason {
      Boat(killer_score=ks, ..)
      | Ram(killer_score=ks, ..)
      | Weapon(killer_score=ks, ..) => Some(ks)
      Border | Terrain | Unknown | Obstacle(_) => None
      Landing(_) => None
    }
    boat_died(world, index, killer_score, reason)
  } else {
    if reason is Terrain || data.sub_kind is DepthCharge {
      maybe_damage_terrain(world, index)
    }

    if data.limited {
      let boat_index = match world.entities.index(index).player {
        Some(tuple) =>
          match tuple.player.status {
            Alive(entity_index=idx, ..) => Some(idx)
            _ => None
          }
        None => None
      }

      if boat_index is Some(boat_index) {
        // Reload landed aircraft instantly on the correct pad.
        let landing_pad = match reason {
          Landing(pad) => Some(pad)
          _ => None
        }
        reload_limited_armament(world, boat_index, entity_type, landing_pad)
      }
    }
  }
}

///|
/// Called by on_world_remove when a boat dies: applies score reduction and
/// spawns loot.
fn boat_died(
  world : World,
  index : EntityIndex,
  killer_score : Int32?,
  _reason : DeathReason,
) -> Unit {
  let rng = world.rng
  let entity = world.entities.index(index)
  let player = entity.player.unwrap().player
  let score = player.score
  let data = entity.data()

  // Loot is based on the length of the boat.
  let center = entity.transform.position
  let normal = entity.transform.direction.to_vec()
  let tangent = @com.Vec2::new(-normal.y, normal.x)
  let altitude = entity.altitude

  let mut loot_value = 0
  for loot_type in entity_loot(entity.entity_type, score, killer_score, rng) {
    let loot_entity = Entity::new(loot_type, None)

    // Make loot roughly conform to rectangle of ship.
    loot_entity.transform.position = center +
      normal.mul_float((rng.next_f32() - 0.5) * data.length) +
      tangent.mul_float((rng.next_f32() - 0.5) * data.width)
    loot_entity.altitude = altitude

    // Randomize lifespan a bit to avoid all entities dying at the same time.
    let lifespan = loot_type.data().lifespan
    if lifespan != @com.ticks_zero {
      loot_entity.ticks = loot_entity.ticks.saturating_add(
        lifespan.mul_float(rng.next_f32() * 0.25),
      )
    }

    if world.spawn_here_or_nearby(loot_entity, data.radius * 0.15, None) {
      loot_value += if loot_type is Coin { @com.COIN_VALUE } else { 2 }
    }
  }

  let player = world.entities.index(index).player.unwrap().player
  let respawn = @com.respawn_score(
    player.score,
    killer_score,
    loot_value,
    rank_to_int(player.rank),
  )
  player.score = if player.is_bot() {
    // Make sure there are bots in the shallow area.
    respawn.min(@com.level_to_score(rng.gen_range_i32(1, 2)))
  } else {
    respawn
  }
}

///|
fn rank_to_int(rank : RankNumber?) -> Int32? {
  match rank {
    Some(r) => Some(r.get())
    None => None
  }
}

///|
/// Port of @com.EntityType::loot from _type.rs (RNG passed explicitly).
pub fn entity_loot(
  entity_type : @com.EntityType,
  score : Int32,
  killer_score : Int32?,
  rng : Rng,
) -> Array[@com.EntityType] {
  let data = entity_type.data()
  if !(data.kind is Boat) {
    abort("loot only applies to boats")
  }

  let coin_amount = if killer_score is None {
    @com.natural_death_coins(score)
  } else {
    0
  }

  // Loot is based on the length of the boat.
  let mut loot_amount = (data.length * 0.25 * (rng.next_f32() * 0.1 + 0.9)).to_int()

  if killer_score is Some(ks) &&
    ks.min(@com.level_to_score(@com.MAX_BOAT_LEVEL)) / 8 > score {
    loot_amount /= 2
  }

  let loot_table : Array[@com.EntityType] = []
  if data.sub_kind is Pirate {
    loot_table.push(Crate)
    loot_table.push(Coin)
  } else if data.sub_kind is Tanker {
    loot_table.push(Scrap)
    loot_table.push(Barrel)
  } else if entity_type is Olympias {
    loot_table.push(Crate)
  } else {
    loot_table.push(Scrap)
  }

  let out : Array[@com.EntityType] = []
  for __i = 0; __i < loot_amount; __i = __i + 1 {
    let idx = rng.gen_range_i32(0, loot_table.length() - 1)
    out.push(loot_table[idx])
  }
  for __i = 0; __i < coin_amount; __i = __i + 1 {
    out.push(Coin)
  }
  out
}

///|
/// Called by on_world_remove when a non-boat dies.
fn maybe_damage_terrain(world : World, entity_index : EntityIndex) -> Unit {
  let entity = world.entities.index(entity_index)
  let data = entity.data()

  // Dying weapons may leave a mark on the terrain.
  if data.kind is Weapon {
    if data.sub_kind is (DepthCharge | Missile | Rocket | Shell | Torpedo) {
      // Weapons less than 0.7 damage do 0.7 damage 0.7% of the time.
      let min_amount : Float = 0.7
      let damage = data.damage
      let probability = (damage * (1.0 / min_amount)).clamp(min=0.0, max=1.0)
      let amount = data.damage.max(min_amount)

      if world.rng.gen_bool(probability) {
        // Modify terrain slightly in front of death to account for tick rate.
        let pos = entity.transform.position +
          entity.transform.direction
          .to_vec()
          .mul_float(entity.transform.velocity.to_mps() * (0.1 * 0.5))
        ignore(
          world.terrain.modify(
            @com.TerrainMutation::conditional(
              pos,
              -20.0 * amount,
              @com.Altitude::from_repr(-10),
              @com.altitude_max,
            ),
          ),
        )
      }
    }
  }
}

///|
/// Reloads a limited armament of a boat (after its aircraft/weapon died).
fn reload_limited_armament(
  world : World,
  boat_index : EntityIndex,
  entity_type : @com.EntityType,
  landing_pad : Int32?,
) -> Unit {
  let armament_data = entity_type.data()
  let boat = world.entities.index(boat_index)
  let armaments = boat.data().armaments
  let consumption = boat.extension().reloads

  let try_reload = fn(i : Int32) -> Bool {
    let a = armaments[i]
    let c = consumption[i]
    if c == @com.ticks_max {
      consumption[i] = if landing_pad is Some(_) {
        @com.ticks_zero
      } else {
        a.reload()
      }
      true
    } else {
      false
    }
  }

  if landing_pad is Some(i) {
    if i < armaments.length() && try_reload(i) {
      return
    }
  }

  for i in 0..<armaments.length() {
    if armaments[i].entity_type == entity_type {
      if try_reload(i) {
        return
      }
    }
  }

  ignore(armament_data)
}
