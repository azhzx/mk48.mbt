// Port of mk48 server/src/world_physics_radius.rs: pairwise interactions
// between entities (guidance, ramming, hits, collecting, mines).

///|
/// Computes multiplier for damage such that hits closer to the center of a
/// boat do more damage.
fn collision_multiplier(d2 : Float, r2 : Float, is_sub : Bool) -> Float {
  let min : Float = if is_sub { 0.8 } else { 0.6 }
  ((r2 - d2) / r2 * ((1.0 : Float) - min) + min).clamp(min~, max=(1.0 : Float))
}

///|
/// Returns the radius that must be scanned to properly resolve all entity vs.
/// entity interactions.
fn minimum_scan_radius(entity : Entity, delta_seconds : Float) -> Float {
  let data = entity.data()

  // Enough for collision only.
  let mut radius = data.radius * 2.0 +
    entity.transform.velocity.abs().to_mps() * delta_seconds

  if data.kind is (Aircraft | Weapon) {
    // Enough for guidance, deploying sub-armaments, etc.
    radius = radius.max(data.sensors.max_range())
  }

  radius
}

///|
/// Sorted mutation entry.
priv struct PendingMutation {
  index : EntityIndex
  mutation : Mutation
}

///|
pub fn World::physics_radius(self : World, delta : @com.Ticks) -> Unit {
  let delta_seconds = delta.to_secs()

  let mutations : Array[PendingMutation] = []

  for entry in self.entities.iter_all() {
    let (index, entity) = entry
    let data = entity.data()

    if data.kind is Collectible {
      // Collectibles are affected by other entities iterating over them.
      continue
    }

    let radius = minimum_scan_radius(entity, delta_seconds)

    for
      other_entry in self.entities.iter_radius(
        entity.transform.position,
        radius,
      ) {
      let (other_index, other_entity) = other_entry
      if index == other_index {
        // Entities do not interact with themselves.
        continue
      }

      // Only process each pair once (see upstream for the reasoning).
      let other_radius = minimum_scan_radius(other_entity, delta_seconds)
      if other_radius > radius ||
        (other_radius == radius && index_lt(other_index, index) == false) {
        continue
      }

      let friendly = entity.is_friendly(other_entity)
      let altitude_overlap = entity.altitude_overlapping(other_entity)

      let boats = parcel_entities(entity, other_entity, Boat)
      let weapons = parcel_entities(entity, other_entity, Weapon)
      weapons.append(parcel_entities(entity, other_entity, Aircraft))
      let decoys = parcel_entities(entity, other_entity, Decoy)
      let collectibles = parcel_entities(entity, other_entity, Collectible)
      let obstacles = parcel_entities(entity, other_entity, Obstacle)

      let get_index = fn(e : Entity) -> EntityIndex {
        if e.id.id == entity.id.id {
          index
        } else {
          other_index
        }
      }

      let mutate = fn(e : Entity, m : Mutation) -> Unit {
        mutations.push({ index: get_index(e), mutation: m, })
      }

      let collides = entity.collides_with(other_entity, delta_seconds)
      if !collides || !altitude_overlap {
        if collectibles.length() == 1 && altitude_overlap {
          // Collectibles gravitate towards players.
          if boats.length() == 1 &&
            (
              !entity.has_same_player(other_entity) ||
              collectibles[0].ticks > @com.Ticks::from_secs(5.0)
            ) {
            mutate(
              collectibles[0],
              Attraction(
                boats[0].transform.position - collectibles[0].transform.position,
                @com.Velocity::from_mps(20.0),
                boats[0].altitude - collectibles[0].altitude,
              ),
            )
          }

          // Payments gravitate towards oil rigs.
          if obstacles.length() == 1 &&
            obstacles[0].entity_type is OilPlatform &&
            collectibles[0].player is Some(_) {
            mutate(
              collectibles[0],
              Attraction(
                obstacles[0].transform.position -
                collectibles[0].transform.position,
                @com.Velocity::from_mps(10.0),
                @com.altitude_zero,
              ),
            )
          }
        }

        // Repair obstacles near non-bots to prevent them from decaying.
        if boats.length() == 1 &&
          obstacles.length() == 1 &&
          !boats[0].player.unwrap().player.is_bot() &&
          obstacles[0].data().lifespan != @com.ticks_zero {
          // Repair them ten times as fast as they decay.
          mutate(obstacles[0], Repair(delta.mul_float(10.0)))
        }

        if !friendly {
          // Mines gravitate towards boats (even submerged subs).
          if boats.length() == 1 &&
            weapons.length() == 1 &&
            weapons[0].data().sub_kind is Mine &&
            weapons[0].is_in_proximity_to(boats[0], CLOSE_PROXIMITY) {
            let weapon_position = weapons[0].transform.position
            let closest_point = boats[0].closest_point_on_keel_to(
              weapon_position, 1.0,
            )
            mutate(
              weapons[0],
              Attraction(
                closest_point - weapon_position,
                @com.Velocity::from_mps(MINE_SPEED),
                boats[0].altitude - weapons[0].altitude,
              ),
            )
          }

          // Weapons/aircraft guidance and firing.
          for weapon in weapons {
            let weapon_data = weapon.data()
            let target = if weapon.id.id == entity.id.id {
              other_entity
            } else {
              entity
            }
            let target_data = target.data()

            let sub_kind = weapon_data.sub_kind
            let is_rocket_torpedo = data.sub_kind is RocketTorpedo
            let mut rocket_torpedo_sensed = false

            if weapon_data.sensors.any() && !(sub_kind is Rocket) {
              // Home towards target/decoy; sensor activates after 1 second.
              if weapons[0].ticks > @com.Ticks::from_secs(1.0) {
                let relevant = if sub_kind is Sam {
                  target_data.kind is Aircraft ||
                  target_data.sub_kind is (Missile | Rocket | RocketTorpedo)
                } else if sub_kind is Torpedo {
                  target_data.kind is (Boat | Decoy)
                } else if sub_kind is Missile {
                  target_data.kind is Boat &&
                  weapon.altitude_overlapping(target)
                } else {
                  target_data.kind is Boat
                }

                if relevant {
                  // Consider a position slightly ahead of the weapon.
                  let seeker_position = weapon.transform.position +
                    weapon.transform.direction
                    .to_vec()
                    .mul_float(weapon.transform.velocity.to_mps().max(2.0))
                  let target_position = target.closest_point_on_keel_to(
                    seeker_position, 0.5,
                  )
                  let diff = target_position - weapon.transform.position
                  let distance_squared = diff.length_squared()
                  let mut angle = @com.Angle::from_vec(diff)

                  // Should not exceed range.
                  let remaining_range = weapon.transform.velocity.to_mps() *
                    weapon.data().lifespan
                    .saturating_sub(weapon.ticks)
                    .to_secs() +
                    30.0
                  // Should not go off target.
                  let angle_target_diff = (angle -
                  weapon.guidance.direction_target).abs()
                  // Cannot sense beyond this angle.
                  let angle_diff = (angle - weapon.transform.direction).abs()

                  let (max_angle_target_diff, max_angle_diff) = if weapon.data().sub_kind
                    is Missile {
                    (
                      @com.Angle::from_degrees(30.0),
                      @com.Angle::from_degrees(40.0),
                    )
                  } else {
                    (
                      @com.Angle::from_degrees(60.0),
                      @com.Angle::from_degrees(80.0),
                    )
                  }
                  if (
                      is_rocket_torpedo ||
                      distance_squared <= remaining_range * remaining_range
                    ) &&
                    angle_target_diff <= max_angle_target_diff &&
                    angle_diff <= max_angle_diff {
                    if is_rocket_torpedo {
                      rocket_torpedo_sensed = true
                    } else {
                      let mut size = target_data.radius
                      if target_data.kind is Decoy {
                        // Decoys appear very large to weapons.
                        size += 200.0
                      } else if target_data.kind is Boat &&
                        target_data.sensors.any() &&
                        target.extension().is_active() {
                        // So do boats with active sensors.
                        size += 75.0
                      }

                      // Switch target from keel to center of boat if rotating away.
                      let center_diff = weapon.transform.position -
                        target.transform.position
                      let dot = center_diff.dot(
                        target.transform.direction.to_vec(),
                      )
                      let dir : Float = if dot >= 0.0 { 1.0 } else { -1.0 }
                      let target_delta_angle = target.guidance.direction_target -
                        target.transform.direction
                      if dir * target_delta_angle.to_degrees() > 5.0 {
                        let diff2 = target.transform.position -
                          weapon.transform.position
                        let a = @com.Angle::from_vec(diff2)
                        // Don't flip when above and passed center.
                        if (a - weapon.transform.direction).abs() <
                          @com.Angle::from_degrees(90.0) {
                          angle = a
                        }
                      }

                      // @com.Altitude diff.
                      let altitude_diff = weapon.altitude
                        .difference(target.altitude)
                        .to_norm()

                      let randomness = @com.hash_u32_to_f32(
                        target.id.id ^ weapon.id.id,
                      )
                      let strength = size / @com.MAX_RADIUS -
                        distance_squared / (radius * radius) -
                        angle_diff.to_radians() / @com.angle_max.to_radians() -
                        altitude_diff +
                        1.0 / 3.0 * randomness
                      mutate(
                        weapon,
                        Guidance(
                          direction_target=angle,
                          altitude_target=target.altitude,
                          signal_strength=strength,
                        ),
                      )
                    }
                  }
                }
              }
            }

            // Aircraft/ASROC firing.
            let fire_all_sub_kind = if weapon_data.sub_kind is RocketTorpedo &&
              weapon_data.armaments.length() > 0 &&
              target_data.kind is Boat {
              Some(weapon_data.armaments[0].entity_type.data().sub_kind)
            } else if weapon_data.kind is Aircraft {
              if target_data.kind is Boat {
                let mut found : @com.EntitySubKind? = None
                for a in weapon_data.armaments {
                  let s = a.entity_type.data().sub_kind
                  if s is Sam {
                    continue
                  }
                  if s is Missile && target.altitude.is_submerged() {
                    continue
                  }
                  found = Some(s)
                  break
                }
                found
              } else if target_data.kind is Aircraft {
                let mut found : @com.EntitySubKind? = None
                for a in weapon_data.armaments {
                  let s = a.entity_type.data().sub_kind
                  if s is Sam {
                    found = Some(s)
                    break
                  }
                }
                found
              } else {
                None
              }
            } else {
              None
            }

            if fire_all_sub_kind is Some(fire_sub_kind) {
              // More weapons being fired takes proportionally longer to reload.
              let mut amount = 0
              for a in weapon_data.armaments {
                if a.entity_type.data().sub_kind == fire_sub_kind {
                  amount += 1
                }
              }

              // Small window of opportunity to fire.
              let drop_time : Float = if weapon.data().sub_kind is Heli {
                2.5
              } else if weapon.data().sub_kind is RocketTorpedo {
                1.1
              } else {
                1.75
              }

              if rocket_torpedo_sensed ||
                (
                  !is_rocket_torpedo &&
                  weapon.ticks >
                  @com.Ticks::from_secs(3.0 * Float::from_int(amount)) &&
                  weapon.collides_with(target, drop_time + weapon.hash() * 0.25)
                ) {
                mutate(weapon, FireAll(fire_sub_kind))

                if weapon_data.sub_kind is RocketTorpedo {
                  // ASROC expires when dropping torpedo.
                  mutate(weapon, Remove(Unknown))
                }
              }
            }

            // Automatic anti-aircraft has a chance of killing aircraft.
            if target_data.anti_aircraft > 0.0 &&
              weapon_data.kind is Aircraft &&
              target_data.kind is Boat {
              let d2 = weapon.transform.position.distance_squared(
                target.transform.position,
              )
              let r2 = target_data.anti_aircraft_range() *
                target_data.anti_aircraft_range()

              if d2 <= r2 {
                let chance : Float = (1.0 - d2 / r2) *
                  target_data.anti_aircraft *
                  delta.to_secs()
                if self.rng.gen_bool(
                    chance.clamp(min=(0.0 : Float), max=(1.0 : Float)),
                  ) {
                  mutate(weapon, Remove(Unknown))
                }
              }
            }
          }
        } else if boats.length() == 1 &&
          weapons.length() == 1 &&
          boats[0].has_same_player(weapons[0]) &&
          weapons[0].data().kind is Aircraft &&
          weapons[0].ticks > @com.Ticks::from_secs(5.0) {
          if weapons[0].landing_pad(boats[0]) is Some(pad) {
            mutate(weapons[0], Remove(Landing(pad)))
          }
        }

        continue
      }

      if boats.length() == 1 && collectibles.length() == 1 {
        let is_tanker = boats[0].data().sub_kind is Tanker
        let score = if collectibles[0].entity_type is Barrel {
          if is_tanker {
            2
          } else {
            1
          }
        } else if collectibles[0].entity_type is Coin {
          @com.COIN_VALUE
        } else if collectibles[0].entity_type is Crate {
          2
        } else if collectibles[0].entity_type is Scrap {
          2
        } else {
          0
        }

        // world_physics_radius.rs: the *collector* is the boat, not the loot's owner.
        match boats[0].player {
          Some(collector) =>
            mutate(collectibles[0], CollectedBy(collector, score))
          None => ()
        }

        // Collecting your own coins does not have auxiliary benefits.
        if !friendly {
          if !(collectibles[0].entity_type is (Barrel | Coin)) {
            mutate(boats[0], Repair(@com.Ticks::from_secs(1.5)))
          }
          mutate(boats[0], Reload(collectibles[0].data().reload))
        }
      } else if boats.length() == 2 {
        // Boat vs boat collision.
        let base_damage = if friendly {
          @com.ticks_zero
        } else {
          let contribution_a = damage_contribution(entity)
          let contribution_b = damage_contribution(other_entity)
          contribution_a
          .min(contribution_b)
          .mul_float(Float::from_int(delta.0) / 10.0)
        }

        // Process both boats.
        let pairs = [(entity, other_entity), (other_entity, entity)]
        for pair in pairs {
          let (boat, other_boat) = pair
          let boat_data = boat.data()
          let other_data = other_boat.data()

          // Approximate mass.
          let mass = boat_data.width * boat_data.length
          let other_mass = other_data.width * other_data.length
          let mut relative_mass = other_mass / mass

          let mut damage = base_damage

          if base_damage > @com.ticks_zero {
            // Colliding with center of boat is more deadly.
            let front_pos = other_boat.transform.position +
              other_boat.transform.direction
              .to_vec()
              .mul_float(other_data.length * 0.5)
            let front_d2 = front_pos.distance_squared(boat.transform.position)
            damage = damage.mul_float(
              collision_multiplier(
                front_d2,
                boat_data.radius * boat_data.radius,
                boat_data.sub_kind is Submarine,
              ),
            )
            damage = damage.mul_float(boat.extension().spawn_protection())

            // Boats that do more ram damage take less recoil.
            if boat_data.ram_damage != 1.0 {
              relative_mass /= boat_data.ram_damage
            }

            if boat_data.sub_kind is Ram {
              mutate(boat, ClearSpawnProtection)
              // Rams take less recoil.
              relative_mass *= 0.1
              // Rams take less damage from ramming.
              damage = damage.mul_float(1.0 / boat_data.ram_damage)
            } else if boat_data.sub_kind is Submarine {
              // Subs take more damage from ramming (fRaGiLe).
              damage = damage.mul_float(1.5)
              // Rising boats take lots more damage.
            } else if boat.altitude.is_submerged() {
              damage = damage.mul_float(10.0)
            }

            damage = damage.mul_float(other_data.ram_damage)
          } else {
            // Friendly targets are repelled quicker.
            relative_mass *= 3.0
          }

          let closest_point_on_other_keel = other_boat.closest_point_on_keel_to(
            boat.transform.position,
            1.0,
          )

          // Direction of repulsion.
          let pos_diff = (boat.transform.position - closest_point_on_other_keel).normalize_or_zero()

          // @com.Velocity change to cause repulsion.
          let impulse = @com.Velocity::from_mps(
            2.0 *
            pos_diff.dot(boat.transform.direction.to_vec()) *
            relative_mass,
          )

          mutate(
            boat,
            CollidedWithBoat(
              other_player=other_boat.player.unwrap(),
              damage~,
              impulse~,
              ram=other_data.ram_damage > 1.0,
            ),
          )
        }
      } else if boats.length() == 1 && weapons.length() == 1 && !friendly {
        let boat_data = boats[0].data()
        let weapon_data = weapons[0].data()

        let d2 = boats[0].transform.position.distance_squared(
          weapons[0].transform.position,
        )
        let r2 = boat_data.radius * boat_data.radius

        let damage_resistance = boat_data.resistance_to_subkind(
            weapon_data.sub_kind,
          ) *
          boats[0].extension().spawn_protection()

        let damage = @com.from_damage(
          weapon_data.damage *
          collision_multiplier(d2, r2, boat_data.sub_kind is Submarine) *
          damage_resistance,
        )

        match weapons[0].player {
          Some(weapon_player) =>
            mutate(
              boats[0],
              HitBy(weapon_player, weapons[0].entity_type, damage),
            )
          None => ()
        }
        if weapons[0].player is Some(_) {
          mutate(weapons[0], Remove(Unknown))
        }
      } else if boats.length() == 1 && obstacles.length() == 1 {
        let pos_diff = (boats[0].transform.position -
        obstacles[0].transform.position).normalize_or_zero()

        let impulse = @com.Velocity::from_mps(
          (6.0 : Float) * pos_diff.dot(boats[0].transform.direction.to_vec()),
        ).clamp_magnitude(@com.Velocity::from_mps(30.0))

        mutate(
          boats[0],
          CollidedWithObstacle(impulse~, entity_type=obstacles[0].entity_type),
        )
      } else if collectibles.length() == 1 && obstacles.length() == 1 {
        // Coins get consumed by oil platforms (10% of the time).
        if obstacles[0].entity_type is OilPlatform &&
          collectibles[0].player is Some(_) {
          if self.rng.gen_bool(0.1) {
            mutate(obstacles[0], UpgradeHq)
          }
          mutate(collectibles[0], Remove(Unknown))
        }
        // Collectibles don't collide with obstacles.
      } else if boats.length() == 1 && decoys.length() == 1 {
        // No-op; boats don't collide with decoys.
      } else if weapons.length() == 1 &&
        collectibles.length() == 1 &&
        (
          collectibles[0].entity_type is Coin ||
          !(weapons[0].data().sub_kind is Torpedo)
        ) {
        // No-op; coins must not interfere with enemy weapons.
      } else if !friendly {
        // Aside from some edge cases, just remove both entities.
        for e in [entity, other_entity] {
          if e.data().kind is Obstacle {
            // Never remove obstacles (at least not here).
          } else if e.data().kind is Boat {
            abort("boat should be removed very intentionally")
          } else {
            mutate(e, Remove(Unknown))
          }
        }
      }
    }
  }

  // Sort by reverse EntityIndex while prioritizing Mutation ordering.
  mutations.sort_by(sort_mutations)

  // Apply mutations (already reversed).
  let mut skip : EntityIndex? = None
  let mut i = 0
  while i < mutations.length() {
    let entry = mutations[i]
    let next_is_same_type = i + 1 < mutations.length() &&
      mutations[i + 1].index == entry.index &&
      same_mutation_type(mutations[i + 1].mutation, entry.mutation)
    if !(skip is Some(idx) && idx == entry.index) {
      if entry.mutation.apply(self, entry.index, delta, !next_is_same_type) {
        skip = Some(entry.index)
      }
    }
    i += 1
  }
}

///|
fn same_mutation_type(a : Mutation, b : Mutation) -> Bool {
  // Types with distinct absolute priorities are discriminated by priority;
  // zero-priority mutations don't rely on last-of-type semantics.
  a.absolute_priority() == b.absolute_priority()
}

///|
fn sort_mutations(a : PendingMutation, b : PendingMutation) -> Int32 {
  let c = b.index.as_key() - a.index.as_key()
  if c != 0 {
    c
  } else {
    let ap = b.mutation.absolute_priority() - a.mutation.absolute_priority()
    if ap != 0 {
      ap
    } else {
      let fa = a.mutation.relative_priority()
      let fb = b.mutation.relative_priority()
      if fb < fa {
        -1
      } else if fb > fa {
        1
      } else {
        0
      }
    }
  }
}

///|
fn index_lt(a : EntityIndex, b : EntityIndex) -> Bool {
  a.as_key() < b.as_key()
}

///|
fn damage_contribution(boat : Entity) -> @com.Ticks {
  let damage = boat.ticks
  let max_health = boat.data().max_health()
  max_health - damage.mul_float(0.5)
}

///|
fn parcel_entities(
  entity : Entity,
  other_entity : Entity,
  kind : @com.EntityKind,
) -> Array[Entity] {
  let ret : Array[Entity] = []
  if entity.data().kind == kind {
    ret.push(entity)
  }
  if other_entity.data().kind == kind {
    ret.push(other_entity)
  }
  ret
}
