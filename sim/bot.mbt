// Port of mk48 server/src/bot.rs: ship-controlling AI.

///|
/// Bot implements a ship-controlling AI equivalent to a player.
pub struct Bot {
  /// Chance of attacking, randomized to improve variety.
  aggression : Float
  /// Amount to offset steering by.
  steer_bias : @com.Angle
  /// Amount to offset aiming by.
  aim_bias : @com.Vec2
  /// Maximum level bot will try to upgrade to.
  level_ambition : Int32
  /// Whether the bot spawned at least once.
  mut spawned_at_least_once : Bool
  /// Whether the bot previously wanted to submerge.
  mut was_submerging : Bool
}

///|
/// This arbitrary value controls how chill the bots are.
const BOT_MAX_AGGRESSION : Float = 0.1

///|
pub fn Bot::new(rng : Rng) -> Bot {
  // Bias towards lower levels (two random picks, min).
  let random_level = fn() { rng.gen_range_i32(1, @com.MAX_BOAT_LEVEL) }
  {
    // Lower aggression values are more common.
    aggression: rng.next_f32() * rng.next_f32() * BOT_MAX_AGGRESSION,
    steer_bias: rng.next_angle().mul_float(0.1),
    aim_bias: rng.gen_radius(10.0),
    level_ambition: random_level().min(random_level()),
    spawned_at_least_once: false,
    was_submerging: false,
  }
}

///|
/// Returns true if there is land or border at the given position.
fn is_land_or_border(
  pos : @com.Vec2,
  terrain : @com.Terrain,
  world_radius : Float,
) -> Bool {
  if pos.length_squared() > world_radius * world_radius {
    return true
  }
  match terrain.sample(pos) {
    Some(alt) => alt >= @com.sand_level
    None => true
  }
}

///|
/// Bot actions.
#derive(Debug)
pub(all) enum BotAction {
  Act(Command)
  Quit
}

///|
/// Processes a complete update and returns some command (or quit).
pub fn Bot::update(
  self : Bot,
  world : World,
  tuple : PlayerTuple,
  player_id : PlayerId,
) -> BotAction {
  let aggression = self.aggression
  let rng = world.rng

  let view = world.get_player_view(tuple)
  let terrain = world.terrain

  let contacts = view.contacts()

  // Find own boat contact (first contact that is a boat owned by this player).
  let mut own_boat : Contact? = None
  for c in contacts {
    if c.is_boat() && c.player_id is Some(pid) && pid == player_id {
      own_boat = Some(c)
      break
    }
  }

  if own_boat is Some(boat) {
    self.spawned_at_least_once = true

    let boat_type = boat.entity_type.unwrap()
    let data = boat_type.data()
    let health_percent : Float = 1.0 -
      boat.damage().to_secs() / data.max_health().to_secs()

    // Weighted sums of direction vectors.
    let mut movement = @com.Vec2::zero()

    // @com.Terrain repulsion.
    let samples = 10
    for i in 0..<samples {
      let angle = @com.Angle::from_radians(
        Float::from_int(i) * (2.0 * @com.PI_F32 / Float::from_int(samples)),
      )
      let delta_position = angle.to_vec().mul_float(data.length)
      if is_land_or_border(
          boat.transform().position + delta_position,
          terrain,
          view.world_radius(),
        ) {
        // repel
        movement = movement -
          delta_position.mul_float(
            1.0 / (1.0 + 0.5 * data.length * data.length),
          )
      }
    }

    let mut closest_enemy : (Contact, Float)? = None

    // Scan sensor contacts to help make decisions.
    for contact in contacts {
      if contact.id() == boat.id() {
        // Skip processing self.
        continue
      }

      if contact.entity_type() is Some(contact_type) {
        let contact_data = contact_type.data()
        let delta_position = contact.transform().position -
          boat.transform().position
        let distance_squared = delta_position.length_squared()

        let friendly = contact.player_id() == Some(player_id)

        if contact_data.kind is Collectible {
          // attract
          movement = movement +
            delta_position.mul_float(1.0 / (1.0 + distance_squared))
        } else if !(!friendly &&
          contact_data.kind is Boat &&
          data.sub_kind is Ram) &&
          (!friendly || contact_data.kind is Boat) {
          // repel
          movement = movement -
            delta_position.mul_float(1.0 / (1.0 + distance_squared))
        }

        let is_threat = if friendly {
          if contact_data.kind is Boat {
            // Spring toward friendly boats at sum of radii.
            let distance = delta_position.length()
            let displacement = distance - (data.radius + contact_data.radius)
            movement = movement +
              delta_position.mul_float(
                displacement / (displacement * displacement + 1.0),
              )
          }
          false
        } else if contact_data.kind is Boat {
          // Don't kill smol/peaceful boats unless they get too close.
          (
            contact_data.level + 1 >= data.level &&
            !(contact_data.sub_kind is (Dredger | Icebreaker))
          ) ||
          (contact.player_id() is Some(id) && id.is_bot()) ||
          distance_squared < 1.5 * data.radius * data.radius ||
          health_percent < 1.0 / 3.0
        } else if contact_data.kind is Aircraft {
          true
        } else if contact_data.kind is Weapon {
          contact_data.sub_kind is (Missile | Torpedo)
        } else if contact_data.kind is Obstacle {
          movement = movement -
            delta_position.mul_float(
              1.0 /
              (
                1.0 +
                (distance_squared - contact_data.radius * contact_data.radius).max(
                  0.0,
                )
              ),
            )
          false
        } else {
          false
        }

        if is_threat {
          if closest_enemy is Some((_, existing_d2)) {
            if distance_squared < existing_d2 {
              closest_enemy = Some((contact, distance_squared))
            }
          } else {
            closest_enemy = Some((contact, distance_squared))
          }
        }
      }
    }

    let mut best_firing_solution : (Int32, @com.Vec2, @com.Angle)? = None

    if closest_enemy is Some((enemy, _)) {
      let reloads = boat.reloads()
      let enemy_data = enemy.entity_type().unwrap().data()
      for i in 0..<data.armaments.length() {
        if i >= reloads.length() || reloads[i] != @com.ticks_zero {
          // Not yet reloaded.
          continue
        }

        let armament = data.armaments[i]
        let armament_entity_data = armament.entity_type.data()
        if !(armament_entity_data.kind is (Weapon | Aircraft | Decoy)) {
          continue
        }

        let relevant = if enemy_data.kind is (Aircraft | Weapon) {
          if enemy.altitude().is_airborne() {
            armament_entity_data.sub_kind is Sam
          } else if enemy_data.sub_kind is Torpedo &&
            enemy_data.sensors.sonar.range > 0.0 {
            armament_entity_data.kind is Decoy &&
            armament_entity_data.sub_kind is Sonar
          } else {
            false
          }
        } else if enemy_data.kind is Boat {
          if enemy.data().level == 1 && armament_entity_data.sub_kind is Shell {
            // Don't sink level 1 boats with shells (toxic for new players).
            false
          } else if enemy.altitude().is_submerged() {
            armament_entity_data.sub_kind
            is (Torpedo | Plane | Heli | DepthCharge | RocketTorpedo)
          } else {
            armament_entity_data.sub_kind
            is (Torpedo | Plane | Heli | DepthCharge | Rocket | Missile | Shell)
          }
        } else {
          false
        }

        if !relevant {
          continue
        }

        if armament.turret is Some(turret_index) {
          if turret_index < data.turrets.length() &&
            turret_index < boat.turrets().length() {
            if !data.turrets[turret_index].within_azimuth(
                boat.turrets()[turret_index],
              ) {
              // Out of azimuth range; cannot fire.
              continue
            }
          }
        }

        let transform = boat.transform() +
          data.armament_transform(
            FixedArray::from_array(clone_array(boat.turrets())),
            i,
          )
        let angle = @com.Angle::from_vec(
          enemy.transform().position - transform.position,
        )

        let mut angle_diff = (angle - transform.direction).abs()
        if armament.vertical || armament_entity_data.kind is (Aircraft | Decoy) {
          angle_diff = @com.angle_zero
        }

        if angle_diff > @com.Angle::from_degrees(60.0) {
          continue
        }

        if best_firing_solution is Some((_, _, existing)) {
          if angle_diff < existing {
            best_firing_solution = Some(
              (i, enemy.transform().position, angle_diff),
            )
          }
        } else {
          best_firing_solution = Some(
            (i, enemy.transform().position, angle_diff),
          )
        }
      }
    }

    self.was_submerging = if data.sub_kind is Submarine {
      // Positive surface bias means want to surface, negative means dive.
      let surface_bias : Float = health_percent -
        aggression * (1.0 / BOT_MAX_AGGRESSION)

      // Hysteresis.
      if self.was_submerging && surface_bias >= 0.1 {
        false
      } else if !self.was_submerging && surface_bias <= -0.1 {
        true
      } else {
        self.was_submerging
      }
    } else {
      false
    }

    let mut ret = CmdControl({
      guidance: Some(
        @com.Guidance::Guidance(
          direction_target=@com.Angle::from_vec(movement) + self.steer_bias,
          velocity_target=data.speed.mul_float(0.8),
        ),
      ),
      submerge: self.was_submerging,
      aim_target: match best_firing_solution {
        Some(solution) => Some(solution.1 + self.aim_bias)
        None => None
      },
      active: health_percent >= 0.5,
      fire: match best_firing_solution {
        Some(solution) =>
          if rng.gen_bool(aggression.min(1.0)) {
            Some(solution.0)
          } else {
            None
          }
        None => None
      },
      pay: false,
    })

    if rng.gen_bool(aggression.min(0.25)) && data.level < self.level_ambition {
      // Upgrade, if possible.
      let options : Array[@com.EntityType] = []
      for t in @com.EntityType::all() {
        if boat_type.can_upgrade_to(t, view.score(), true) {
          options.push(t)
        }
      }
      if options.length() > 0 {
        let idx = rng.gen_range_i32(0, options.length() - 1)
        ret = CmdUpgrade({ entity_type: options[idx], })
      }
    }

    Act(ret)
  } else if self.spawned_at_least_once && rng.gen_bool(1.0 / 3.0) {
    // Rage quit.
    Quit
  } else {
    // Spawn as a random spawnable boat.
    let options : Array[@com.EntityType] = []
    for t in @com.EntityType::all() {
      if t.can_spawn_as(0, true) {
        options.push(t)
      }
    }
    guard options.length() > 0
    let idx = rng.gen_range_i32(0, options.length() - 1)
    Act(
      CmdSpawn(SpawnCommand::{
        player_alias: Some(random_bot_name(rng)),
        entity_type: options[idx],
      }),
    )
  }
}

///|
/// Random bot name (simplified port of kodiak's random_bot_name).
let bot_name_prefixes : FixedArray[String] = FixedArray::from_array([
  "HMS", "USS", "IJN", "KMS", "SMS", "ORP", "BAP", "ARA", "INS", "ROKS",
])

///|
let bot_name_suffixes : FixedArray[String] = FixedArray::from_array([
  "Zeal", "Fury", "Ghost", "Storm", "Wave", "Thunder", "Nova", "Viper", "Falcon",
  "Tide", "Reef", "Shard", "Comet", "Gale",
])

///|
pub fn random_bot_name(rng : Rng) -> String {
  let p = bot_name_prefixes[rng.gen_range_i32(0, bot_name_prefixes.length() - 1)]
  let s = bot_name_suffixes[rng.gen_range_i32(0, bot_name_suffixes.length() - 1)]
  "\{p} \{s}"
}

///|
/// Spawns a bot player into the world.
pub fn World::add_bot(self : World, bot_index : Int32) -> PlayerId {
  let player_id = PlayerId::bot(bot_index)
  let tuple = PlayerTuple::new(TempPlayer::new(player_id, None))
  self.players.insert(player_id, tuple)
  player_id
}

///|
/// Runs one bot's AI turn: applies its command (spawning it first if needed).
pub fn World::update_bot(self : World, player_id : PlayerId, bot : Bot) -> Unit {
  let tuple = self.players.get(player_id)
  if tuple is None {
    return
  }
  let tuple = tuple.unwrap()
  let action = bot.update(self, tuple, player_id)
  match action {
    Act(command) => ignore(self.apply_command(player_id, command))
    Quit => self.players.remove(player_id)
  }
}
