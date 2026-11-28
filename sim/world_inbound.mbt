// Port of mk48 server/src/world_inbound.rs: player commands (spawn, control,
// fire, pay, upgrade).

///|
/// Command to control one's ship.
#derive(Debug)
pub(all) struct Control {
  /// Steering commands.
  guidance : @com.Guidance?
  /// Submerge submarine.
  submerge : Bool
  /// @com.Turret/aircraft/pay target.
  aim_target : @com.Vec2?
  /// Active sensors.
  active : Bool
  /// Fire a weapon.
  fire : Int32?
  /// Pay one coin.
  pay : Bool
}

///|
/// Spawn command (alias optional).
#derive(Debug)
pub(all) struct SpawnCommand {
  player_alias : String?
  entity_type : @com.EntityType
}

///|
/// Upgrade command.
#derive(Debug)
pub(all) struct UpgradeCommand {
  entity_type : @com.EntityType
}

///|
/// All command variants a player can send.
#derive(Debug)
pub(all) enum Command {
  CmdControl(Control)
  CmdSpawn(SpawnCommand)
  CmdUpgrade(UpgradeCommand)
  CmdQuit
}

///|
/// Returns an error message if the command could not be applied.
pub fn World::apply_command(
  self : World,
  player_id : PlayerId,
  command : Command,
) -> String? {
  let tuple = match self.players.get(player_id) {
    Some(t) => t
    None => return Some("player not found")
  }
  match command {
    CmdSpawn(spawn) => self.apply_spawn(tuple, spawn)
    CmdControl(control) => self.apply_control(tuple, control)
    CmdUpgrade(upgrade) => self.apply_upgrade(tuple, upgrade)
    CmdQuit => {
      tuple.player.flags.left_game = true
      None
    }
  }
}

///|
pub fn World::apply_spawn(
  self : World,
  tuple : PlayerTuple,
  spawn : SpawnCommand,
) -> String? {
  let player = tuple.player

  if player.status.is_alive() ||
    (player.status.is_dead() && player.flags.left_game) {
    return Some("cannot spawn while already alive or quitting")
  }

  // Un-quit.
  player.flags.left_game = false

  // Set alias.
  if spawn.player_alias is Some(alias) {
    player.alias = sanitize_alias(alias)
  }

  if !spawn.entity_type.can_spawn_as(player.score, true) {
    return Some("cannot spawn as given entity type")
  }

  // These initial positions may be overwritten later.
  let mut spawn_position = @com.Vec2::zero()
  let mut spawn_radius : Float = 0.8 * self.radius

  // Default to spawning near the center of the world, with more points
  // making you spawn further north (bots sometimes skip this).
  if !(player.is_bot() && self.rng.gen_bool(0.5)) {
    let raw_spawn_y = @com.map_ranges(
      Float::from_int(@com.score_to_level(player.score)),
      1.5,
      Float::from_int(@com.MAX_BOAT_LEVEL - 1),
      (-0.75 : Float) * self.radius,
      WORLD_ARCTIC.min(0.75 * self.radius),
      true,
    )

    // Don't spawn in the wrong area.
    let spawn_y = clamp_y_to_strict_area_border(spawn.entity_type, raw_spawn_y)

    if spawn_y.abs() > self.radius {
      return Some("unable to spawn this type of boat")
    }

    // Solve circle equation.
    let world_half_width_at_spawn_y = (self.radius * self.radius -
    spawn_y * spawn_y).sqrt()

    // Randomize horizontal a bit.
    let spawn_x = (self.rng.next_f32() - 0.5) * world_half_width_at_spawn_y

    spawn_position = @com.Vec2::new(spawn_x, spawn_y)
    spawn_radius = self.radius * (1.0 / 3.0)
  }

  // Death exclusion zone for fairness.
  let exclusion_zone = match player.status {
    Dead(reason=die_reason, position=die_pos, dead_tick=die_tick, ..) => {
      // Don't spawn too far from where you died.
      spawn_position = die_pos
      spawn_radius = ((0.4 : Float) * self.radius)
        .clamp(min=(1200.0 : Float), max=(3000.0 : Float))
        .min(self.radius)

      // Don't spawn right where you died either.
      let elapsed_ticks = self.tick - die_tick
      let exclusion_ticks = if player.score >
        @com.level_to_score(@com.MAX_BOAT_LEVEL / 2) {
        20 * 10
      } else {
        10 * 10
      }

      if die_reason.is_due_to_player() && elapsed_ticks < exclusion_ticks {
        Some(die_pos)
      } else {
        None
      }
    }
    _ => None
  }

  // Spawn near teammates (teams are rare in single player but ported).
  if player.team_id is Some(_) {
    for entry in self.entities.iter_all() {
      let (_, team_boat) = entry
      let data = team_boat.data()
      if !(data.kind is Boat) {
        continue
      }
      if exclusion_zone is Some(ez) &&
        team_boat.transform.position.distance_squared(ez) < 1100.0 * 1100.0 {
        continue
      }
      let same_team = match (player.team_id, team_boat.player) {
        (Some(tid), Some(t)) => t.player.team_id == Some(tid)
        _ => false
      }
      if same_team {
        spawn_position = team_boat.transform.position
        spawn_radius = team_boat.data().radius + 25.0
        break
      }
    }
  }

  let boat = Entity::new(spawn.entity_type, Some(tuple))
  boat.transform.position = spawn_position
  let spawned = self.spawn_here_or_nearby(boat, spawn_radius, exclusion_zone)
  println("DEBUG apply_spawn: spawned=\{spawned} type=\{spawn.entity_type.to_name()} pos=\{boat.transform.position.x},\{boat.transform.position.y}")
  if spawned {
    None
  } else {
    Some("failed to find enough space to spawn")
  }
}

///|
fn sanitize_alias(alias : String) -> String {
  // Truncate and trim like PlayerAlias::new_sanitized (simplified).
  let trimmed = alias.trim().to_owned()
  if trimmed.length() > 40 {
    trimmed[0:40].to_owned()
  } else {
    trimmed
  }
}

///|
pub fn World::apply_control(
  self : World,
  tuple : PlayerTuple,
  control : Control,
) -> String? {
  let player = tuple.player

  if player.flags.left_game {
    return Some("quit")
  }

  match player.status {
    Alive(entity_index~, aim_target=old_aim) => {
      let entity = self.entities.index(entity_index)

      // Movement.
      if control.guidance is Some(guidance) {
        entity.guidance = guidance
      }
      let aim_target = match control.aim_target {
        Some(aim) => {
          let clamped = aim
          let ok = is_finite_vec(clamped)
          if !ok {
            return Some("float not finite")
          }
          Some(
            (clamped - entity.transform.position).clamp_length_max(
              entity.data().sensors.max_range(),
            ) +
            entity.transform.position,
          )
        }
        None => None
      }
      player.status = Alive(entity_index~, aim_target~)

      let extension = entity.extension()
      extension.set_submerge(control.submerge)
      extension.set_active(control.active)

      if control.fire is Some(armament_index) {
        match self.apply_fire(tuple, armament_index) {
          Some(err) => return Some(err)
          None => ()
        }
      }

      if control.pay {
        match self.apply_pay(tuple) {
          Some(err) => return Some(err)
          None => ()
        }
      }

      None
    }
    _ => Some("cannot control while not alive")
  }
}

///|
fn is_finite_vec(v : @com.Vec2) -> Bool {
  v.x.is_finite() && v.y.is_finite()
}

///|
pub fn World::apply_fire(
  self : World,
  tuple : PlayerTuple,
  armament_index_in : Int32,
) -> String? {
  let player = tuple.player

  if player.flags.left_game {
    return Some("quit")
  }

  match player.status {
    Alive(entity_index~, aim_target=_) => {
      // Prevents limited armaments from being invalidated.
      if player.flags.upgraded {
        return Some("cannot fire right after upgrading")
      }

      let entity = self.entities.index(entity_index)

      let data = entity.data()

      let index = armament_index_in
      if index >= data.armaments.length() {
        return Some("armament index out of bounds")
      }

      if entity.extension().reloads[index] != @com.ticks_zero {
        return Some("armament not yet reloaded")
      }

      let armament = data.armaments[index]
      let armament_entity_data = armament.entity_type.data()

      // Can't fire if boat is a submerged former submarine.
      if entity.altitude.is_submerged() &&
        !armament_entity_data.override_can_fire_underwater &&
        (
          !(data.sub_kind is Submarine) ||
          armament_entity_data.kind is Aircraft ||
          armament_entity_data.sub_kind is (Shell | Sam)
        ) {
        return Some("cannot fire while surfacing as a boat")
      }

      if armament.turret is Some(turret_index) {
        let turret_angle = entity.extension().turrets[turret_index]
        let turret = data.turrets[turret_index]

        // The turret must not be fired if its current angle is out of range.
        if !turret.within_azimuth(turret_angle) {
          return Some("invalid turret azimuth")
        }
      }

      let armament_transform = entity.transform +
        data.armament_transform(
          FixedArray::from_array(clone_array(entity.extension().turrets)),
          index,
        )

      if armament_entity_data.sub_kind is Depositor {
        match player.status {
          Alive(entity_index=_, aim_target=Some(target)) => {
            // Can't deposit in arctic.
            let clamped_target = @com.Vec2::new(
              target.x,
              target.y.min(WORLD_ARCTIC - 2.0 * @com.TERRAIN_SCALE),
            )
            // Clamp target to valid range.
            let depositor_range : Float = 60.0
            let depositor = armament_transform.position
            match
              clamp_to_range(
                depositor,
                clamped_target,
                depositor_range,
                depositor_range * 2.0,
              ) {
              Ok(pos) =>
                ignore(
                  self.terrain.modify(@com.TerrainMutation::simple(pos, 60.0)),
                )
              Err(err) => return Some(err)
            }
          }
          _ => return Some("cannot deposit without aim target")
        }
      } else {
        // Fire weapon.
        let armament_entity = Entity::new(armament.entity_type, Some(tuple))

        armament_entity.transform = armament_transform
        armament_entity.altitude = entity.altitude

        let aim_angle = match aim_target_of(tuple) {
          Some(aim) =>
            @com.Angle::from_vec(aim - armament_entity.transform.position)
          None => entity.transform.direction
        }

        armament_entity.guidance.velocity_target = armament_entity_data.speed
        armament_entity.guidance.direction_target = aim_angle

        if armament.vertical {
          // Vertically-launched armaments can launch in any horizontal direction.
          armament_entity.transform.direction = armament_entity.guidance.direction_target
        }

        // Some weapons experience random deviation on launch.
        let deviation : Float = if armament_entity_data.sub_kind
          is (Rocket | RocketTorpedo) {
          0.05
        } else if armament_entity_data.sub_kind is Shell {
          0.01
        } else {
          0.03
        }
        armament_entity.transform.direction = armament_entity.transform.direction +
          self.rng.next_angle().mul_float((deviation : Float))

        if !self.spawn_here_or_nearby(armament_entity, 0.0, None) {
          return Some("failed to fire from current location")
        }
      }

      entity.consume_armament(index)
      entity.extension().clear_spawn_protection()

      None
    }
    _ => Some("cannot fire while not alive")
  }
}

///|
fn aim_target_of(tuple : PlayerTuple) -> @com.Vec2? {
  match tuple.player.status {
    Alive(entity_index=_, aim_target~) => aim_target
    _ => None
  }
}

///|
pub fn World::apply_pay(self : World, tuple : PlayerTuple) -> String? {
  let player = tuple.player

  if player.flags.left_game {
    return Some("quit")
  }

  match player.status {
    Alive(entity_index~, aim_target=Some(target)) => {
      let entity = self.entities.index(entity_index)

      // Clamp pay to range or error if too far.
      let max_range = entity.data().radii().end
      let cutoff_range = (max_range * 2.0).min(max_range + 60.0)
      let clamped_target = match
        clamp_to_range(
          entity.transform.position,
          target,
          max_range,
          cutoff_range,
        ) {
        Ok(t) => t
        Err(err) => return Some(err)
      }

      let pay = @com.COIN_VALUE // Value of coin.
      let withdraw = pay * 2 // Payment has 50% efficiency.

      if player.score < @com.level_to_score(entity.data().level) + withdraw {
        return Some("insufficient funds")
      }

      let payment = Entity::new(Coin, entity.player)

      payment.transform.position = clamped_target
      payment.altitude = entity.altitude

      // If payment successfully spawns, withdraw funds.
      if self.spawn_here_or_nearby(payment, 1.0, None) {
        player.score -= withdraw
      }

      None
    }
    _ => Some("cannot pay while not alive and aiming")
  }
}

///|
pub fn World::apply_upgrade(
  self : World,
  tuple : PlayerTuple,
  upgrade : UpgradeCommand,
) -> String? {
  let player = tuple.player

  if player.flags.left_game {
    return Some("quit")
  }

  match player.status {
    Alive(entity_index~, aim_target=_) => {
      let entity = self.entities.index(entity_index)
      if !entity.entity_type.can_upgrade_to(
          upgrade.entity_type,
          player.score,
          true,
        ) {
        return Some("cannot upgrade to provided entity type")
      }

      if outside_strict_area(upgrade.entity_type, entity.transform.position) {
        return Some("cannot upgrade outside the correct area")
      }

      player.flags.upgraded = true

      let below_full_potential = upgrade.entity_type.data().level <
        @com.score_to_level(player.score)

      entity.change_entity_type(
        upgrade.entity_type,
        self.arena,
        below_full_potential,
      )

      None
    }
    _ => Some("cannot upgrade while not alive")
  }
}

///|
/// Result of a range clamp (Ok for success).
#derive(Debug)
pub(all) enum RangeResult {
  Ok(@com.Vec2)
  Err(String)
}

///|
/// Clamps a center -> target vector to `range`, erroring past `cutoff_range`.
fn clamp_to_range(
  center : @com.Vec2,
  target : @com.Vec2,
  range : Float,
  cutoff_range : Float,
) -> RangeResult {
  let delta = target - center
  if delta.length_squared() > cutoff_range * cutoff_range {
    Err("outside maximum range")
  } else {
    Ok(center + delta.clamp_length_max(range))
  }
}
