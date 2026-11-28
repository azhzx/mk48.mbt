// Port of mk48 server/src/world_physics.rs: per-entity physics updates.

///|
/// Fate terminates the physics for a particular entity with a single fate.
#derive(Debug)
enum Fate {
  Remove(DeathReason)
  MoveSector
  DowngradeHq
}

///|
pub fn World::physics(self : World, delta : @com.Ticks) -> Unit {
  let delta_seconds = delta.to_secs()
  let border_radius = self.radius
  let border_radius_squared = self.radius * self.radius
  let terrain = self.terrain

  // Collected updates (order doesn't matter).
  let terrain_mutations : Array[(@com.TerrainMutation, EntityIndex?)] = []
  let barrel_spawns : Array[@com.Vec2] = []
  let reset_flags : Array[PlayerTuple] = []

  let fates : Array[(EntityIndex, Fate)] = []
  for entry in self.entities.iter_all() {
    let (index, entity) = entry
    let data = entity.data()

    if data.lifespan != @com.ticks_zero {
      entity.ticks = entity.ticks.saturating_add(delta)

      // Downgrade or die when expired.
      if entity.ticks > data.lifespan {
        if entity.entity_type is Hq {
          if entity.transform.position.y > WORLD_ARCTIC ||
            self.rng.gen_bool(0.25) {
            // Prevent excessive buildup of HQs.
            fates.push((index, Remove(Unknown)))
          } else {
            fates.push((index, DowngradeHq))
          }
        } else {
          fates.push((index, Remove(Unknown)))
        }
        continue
      }
    }

    if entity.player is Some(tuple) {
      let player = tuple.player

      // Remove limited entities if player upgrades or is dead.
      // Remove all of player's entities when player leaves.
      if (data.limited && (player.flags.upgraded || !player.status.is_alive())) ||
        player.flags.left_game {
        fates.push((index, Remove(Unknown)))
        continue
      }
    }

    let mut max_speed = data.speed.to_mps()
    let mut repair_eligible = true

    if data.kind is Aircraft {
      let position_diff = match entity.player {
        Some(tuple) =>
          match tuple.player.status {
            Alive(aim_target=Some(aim), ..) => aim - entity.transform.position
            _ => @com.Vec2::zero()
          }
        None => @com.Vec2::zero()
      }

      entity.guidance.direction_target = @com.Angle::from_vec(position_diff) +
        @com.Angle::from_radians((entity.hash() - 0.5) * @com.PI_F32 * 0.25)
      let distance_squared = position_diff.length_squared()

      let angle_deviation = (entity.transform.direction -
      entity.guidance.direction_target).abs()

      if data.sub_kind is Heli {
        if angle_deviation < @com.Angle::from_degrees(80.0) {
          max_speed *= @com.map_ranges(
            distance_squared, 5.0, 6400.0, 0.0, 1.0, true,
          )
        } else {
          // Turn in place.
          max_speed = 0.0
        }
      } else if data.sub_kind is Plane {
        if distance_squared < 2500.0 &&
          angle_deviation > @com.Angle::from_degrees(30.0) {
          max_speed = max_speed.min(30.0)
        }
      }

      ignore(entity.apply_altitude_target(terrain, None, 4.0, delta))
    } else if data.kind is (Collectible | Weapon | Decoy) {
      let altitude_change = entity.apply_altitude_target(
        terrain,
        None,
        3.0,
        delta,
      )
      if entity.altitude.is_submerged() {
        if data.sub_kind is (Missile | Rocket | RocketTorpedo | Sam) {
          // Wait until risen to surface.
          max_speed = @com.SURFACING_PROJECTILE_SPEED_LIMIT

          // Prevent weapons from timing out while rising to surface by
          // reversing delta.
          if data.lifespan != @com.ticks_zero &&
            altitude_change > @com.altitude_zero {
            entity.ticks = entity.ticks.saturating_sub(delta)
          }
        } else if data.sub_kind is Mine {
          // Delete mines when leaving populated team.
          if entity.player is Some(tuple2) &&
            tuple2.player.flags.left_populated_team {
            fates.push((index, Remove(Unknown)))
            continue
          }
        }
      }
    } else if data.kind is Boat {
      let altitude_target = match entity.player {
        Some(tuple) => Some(tuple.extension.altitude_target())
        None => None
      }
      ignore(entity.apply_altitude_target(terrain, altitude_target, 2.0, delta))

      if entity.player is Some(tuple3) &&
        tuple3.player.flags != Flags::default() {
        reset_flags.push(tuple3)
      }
    } else if data.kind is Obstacle {
      let rate : Float = if entity.entity_type is OilPlatform {
        1.0 / 4.0
      } else if entity.entity_type is Hq {
        2.0 / 4.0
      } else {
        0.0
      }
      ignore(rate)

      if self.rng.gen_bool(1.0 - @math.powf(1.0 - rate, delta_seconds)) {
        barrel_spawns.push(entity.transform.position)
      }
    }

    entity.transform.apply_guidance(
      data,
      entity.guidance,
      max_speed,
      delta_seconds,
    )
    entity.transform.do_kinematics(delta_seconds)

    let arctic = entity.transform.position.y >= WORLD_ARCTIC

    let collision = entity.collides_with_terrain(terrain, delta_seconds)
    if collision is Some(c) {
      // All non-boats die instantly to terrain.
      if !(data.kind is Boat) {
        fates.push((index, Remove(Terrain)))
        continue
      }

      let immune = data.sub_kind is Hovercraft ||
        (arctic && data.sub_kind is Icebreaker) ||
        (!arctic && data.sub_kind is Dredger)

      // Move boat away from terrain if it would take damage.
      if !immune {
        let delta_pos = (c.average_position - entity.transform.position).mul_float(
          1.0 / data.length,
        )
        let dot = entity.transform.direction.to_vec().dot(delta_pos)
        let push = @com.Velocity::from_mps(dot * -150.0)
        entity.transform.velocity = (entity.transform.velocity + push).clamp_magnitude(
          @com.Velocity::from_mps(5.0),
        )
      } else {
        entity.transform.velocity = entity.transform.velocity.clamp_magnitude(
          @com.Velocity::from_mps(5.0),
        )
      }

      if !(data.sub_kind is (Hovercraft | Dredger)) {
        let is_icebreaker = arctic && data.sub_kind is Icebreaker
        let max_breakable = if is_icebreaker {
          @com.altitude_max
        } else {
          @com.Altitude::from_repr(0)
        }

        if c.max_altitude >= @com.Altitude::from_repr(0) &&
          c.max_altitude <= max_breakable {
          // Break quicker for less points.
          let amount : Float = if is_icebreaker { -60.0 } else { -20.0 }

          // Ships break sand and ice they come into contact with.
          terrain_mutations.push(
            (
              @com.TerrainMutation::conditional(
                c.highest_position,
                amount,
                @com.Altitude::from_repr(0),
                max_breakable,
              ),
              if is_icebreaker {
                Some(index)
              } else {
                None
              },
            ),
          )
        }
      }

      if !immune {
        repair_eligible = false

        if entity.kill_in(delta, @com.Ticks::from_secs(4.0)) {
          fates.push((index, Remove(Terrain)))
          continue
        }
      }
    } else if data.kind is Boat && !arctic {
      let terrain_sample = match terrain.sample(entity.transform.position) {
        Some(alt) => alt
        None => @com.altitude_min
      }
      let below_keel = entity.altitude - terrain_sample - data.draft

      if below_keel < @com.altitude_zero {
        repair_eligible = false
        let speed_factor = @com.map_ranges(
          below_keel.to_meters(),
          -5.0,
          0.0,
          0.6,
          1.0,
          true,
        )

        entity.transform.velocity = entity.transform.velocity.clamp_magnitude(
          @com.Velocity::from_mps(max_speed * speed_factor),
        )
      }
    }

    let outside_border = entity.transform.position.length_squared() >
      border_radius_squared
    let outside_area = outside_strict_area(
      entity.entity_type,
      entity.transform.position,
    )

    if outside_border || outside_area {
      repair_eligible = false
      let dead = !(data.kind is Boat) ||
        entity.kill_in(delta, @com.Ticks::from_secs(1.0))

      // Normal of border facing inwards.
      let mut normal = @com.Vec2::zero()
      if outside_border {
        let n = entity.transform.position.normalize_or_zero()
        entity.transform.position = n.mul_float(border_radius)
        normal = @com.Vec2::zero() - n
      }
      if outside_area {
        entity.transform.position = @com.Vec2::new(
          entity.transform.position.x,
          clamp_y_to_strict_area_border(
            entity.entity_type,
            entity.transform.position.y,
          ),
        )
        normal = strict_area_border_normal(entity.entity_type).unwrap()
      }

      entity.transform.velocity = @com.Velocity::from_mps(
        10.0 * normal.dot(entity.transform.direction.to_vec()),
      )

      // Everything but boats is instantly killed by the border.
      if dead {
        fates.push((index, Remove(Border)))
        continue
      }
    }

    if data.kind is Boat {
      entity.update_turret_aim(delta_seconds)
      entity.reload(delta)
      entity.extension().update_tickers(delta)

      if repair_eligible {
        let repair_amount : Float = if data.length > 200.0 {
          3.0
        } else if data.length > 100.0 {
          2.0
        } else {
          1.0
        }
        entity.repair(delta.mul_float(repair_amount))
      }

      if data.sub_kind is Dredger {
        // Dredgers excavate land they come into contact with.
        terrain_mutations.push(
          (@com.TerrainMutation::simple(entity.transform.position, -17.5), None),
        )
      }
    }

    if index.changed(entity) {
      fates.push((index, MoveSector))
    }
  }

  for entry in terrain_mutations {
    let (mutation, award_entity_index) = entry
    if self.terrain.modify(mutation) is Some(true) {
      if award_entity_index is Some(index) {
        // @com.Terrain actually changed; award some points.
        let entity = self.entities.index(index)
        if entity.player is Some(tuple) {
          tuple.player.score += 1
        }
      }
    }
  }

  // Spawn barrels around oil platforms.
  for position_in in barrel_spawns {
    let barrel_radius : Float = 120.0
    let position = position_in +
      self.rng
      .next_angle()
      .to_vec()
      .mul_float(self.rng.gen_range_f32(barrel_radius / 2.0, barrel_radius))
    let direction = self.rng.next_angle()
    let velocity = @com.Velocity::from_mps(self.rng.gen_range_f32(10.0, 20.0))
    self.spawn_static(Barrel, position, direction, velocity, @com.ticks_zero)
  }

  // Sorted in reverse to remove correctly.
  fates.sort_by(fn(a, b) { b.0.as_key() - a.0.as_key() })

  for entry in fates {
    let (index, fate) = entry
    match fate {
      Remove(reason) => self.remove(index, reason)
      MoveSector => self.entities.move_sector(index)
      DowngradeHq => {
        let entity = self.entities.index(index)
        entity.ticks = @com.ticks_zero
        entity.change_entity_type(OilPlatform, self.arena, false)
      }
    }
  }

  // Clear flags at the end.
  for tuple in reset_flags {
    tuple.player.flags = Flags::default()
  }
}
