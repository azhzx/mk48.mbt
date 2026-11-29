// Port of mk48 server/src/world_outbound.rs + contact.rs: what a player can
// see. For local single-player play the bandwidth-oriented keep-alive
// scheduling and bitset reload encoding are simplified away; the visibility
// (uncertainty) model is ported exactly.

///|
/// What a player sees of an entity.
#derive(Debug)
pub(all) struct Contact {
  transform : @com.Transform
  altitude : @com.Altitude
  guidance : @com.Guidance
  damage : @com.Ticks
  entity_type : @com.EntityType?
  id : EntityId
  player_id : PlayerId?
  /// Real reload data when known.
  reloads : Array[@com.Ticks]?
  turrets : Array[@com.Angle]?
}

///|
pub fn Contact::new(
  entity : Entity,
  visible : Bool,
  known : Bool,
  has_type : Bool,
) -> Contact {
  let player_id = match entity.player {
    Some(tuple) => Some(tuple.player.player_id)
    None => None
  }
  let reloads = if has_type && entity.is_boat() && (visible || known) {
    Some(clone_array(entity.extension().reloads))
  } else {
    None
  }
  let turrets = if has_type && entity.is_boat() && (visible || known) {
    Some(clone_array(entity.extension().turrets))
  } else {
    None
  }
  {
    transform: entity.transform,
    altitude: entity.altitude,
    guidance: entity.guidance,
    damage: entity.ticks,
    entity_type: if has_type {
      Some(entity.entity_type)
    } else {
      None
    },
    id: entity.id,
    player_id,
    reloads,
    turrets,
  }
}

///|
pub fn Contact::entity_type(self : Contact) -> @com.EntityType? {
  self.entity_type
}

///|
pub fn Contact::id(self : Contact) -> EntityId {
  self.id
}

///|
pub fn Contact::transform(self : Contact) -> @com.Transform {
  self.transform
}

///|
pub fn Contact::altitude(self : Contact) -> @com.Altitude {
  self.altitude
}

///|
pub fn Contact::guidance(self : Contact) -> @com.Guidance {
  self.guidance
}

///|
pub fn Contact::damage(self : Contact) -> @com.Ticks {
  self.damage
}

///|
pub fn Contact::player_id(self : Contact) -> PlayerId? {
  self.player_id
}

///|
pub fn Contact::reloads(self : Contact) -> Array[@com.Ticks] {
  match self.reloads {
    Some(r) => r
    None => []
  }
}

///|
pub fn Contact::turrets(self : Contact) -> Array[@com.Angle] {
  match self.turrets {
    Some(t) => t
    None => []
  }
}

///|
pub fn Contact::reloads_known(self : Contact) -> Bool {
  self.reloads is Some(_)
}

///|
pub fn Contact::turrets_known(self : Contact) -> Bool {
  self.turrets is Some(_)
}

///|
pub fn Contact::data(self : Contact) -> @com.EntityData {
  self.entity_type.unwrap().data()
}

///|
pub fn Contact::is_boat(self : Contact) -> Bool {
  match self.entity_type {
    Some(t) => t.data().kind is Boat
    None => false
  }
}

///|
/// Simulates delta_seconds passing (approximation of server behavior).
pub fn Contact::simulate(self : Contact, delta_seconds : Float) -> Unit {
  if self.entity_type is Some(entity_type) {
    let guidance = self.guidance
    let max_speed = if entity_type.data().sub_kind
      is (Missile | Rocket | RocketTorpedo | Sam) &&
      self.altitude.is_submerged() {
      @com.SURFACING_PROJECTILE_SPEED_LIMIT
    } else {
      1000000.0
    }
    self.transform.apply_guidance(
      entity_type.data(),
      guidance,
      max_speed,
      delta_seconds,
    )
  }
  self.transform.do_kinematics(delta_seconds)
}

///|
/// Everything a player currently sees.
#derive(Debug)
pub(all) struct PlayerView {
  contacts : Array[Contact]
  death_reason : DeathReason?
  score : Int32
  world_radius : Float
}

///|
pub fn PlayerView::contacts(self : PlayerView) -> Array[Contact] {
  self.contacts
}

///|
pub fn PlayerView::death_reason(self : PlayerView) -> DeathReason? {
  self.death_reason
}

///|
pub fn PlayerView::score(self : PlayerView) -> Int32 {
  self.score
}

///|
pub fn PlayerView::world_radius(self : PlayerView) -> Float {
  self.world_radius
}

///|
/// The camera parameters used for the visibility model.
struct Camera {
  active : Bool
  inner : Float
  position : @com.Vec2
  radar : Float
  sonar : Float
  speed : Float
  view : Float
  visual : Float
}

///|
/// Gets the complete update for a player (everything they can see).
pub fn World::get_player_view(self : World, tuple : PlayerTuple) -> PlayerView {
  let player = tuple.player
  let player_entity = match player.status {
    Alive(entity_index~, aim_target=_) =>
      Some(self.entities.index(entity_index))
    _ => None
  }

  // Players, whether alive or dead, can see other entities based on these.
  let camera : Camera = if player_entity is Some(entity) {
    let data = entity.data()
    let sensors = data.sensors

    // Ranges from -1.0 to 1.0 where 0.0 is sea level.
    let norm_altitude = entity.altitude.to_norm()

    // Radar and visual don't work well under water.
    let visual_radar_efficacy = @com.map_ranges(
      norm_altitude, -0.35, 0.0, 0.0, 1.0, true,
    )

    let visual = sensors.visual.range * visual_radar_efficacy
    let radar = sensors.radar.range * visual_radar_efficacy

    // Sonar works at full effective range while not airborne.
    let sonar : Float = if entity.altitude.is_airborne() {
      0.0
    } else {
      sensors.sonar.range
    }

    {
      active: entity.extension().is_active(),
      inner: data.radii().start,
      position: entity.transform.position,
      radar,
      sonar,
      speed: entity.transform.velocity.abs().to_mps(),
      view: data.camera_range(),
      visual,
    }
  } else if player.status
    is Dead(position=dead_pos, dead_tick=dtick, visual_range=vr, ..) {
    let elapsed_secs = Float::from_int(self.tick - dtick) * 0.1
    // Fade out visibility over time.
    let range : Float = @com.map_ranges(
      elapsed_secs,
      (10.0 : Float),
      (2.0 : Float),
      (0.0 : Float),
      vr,
      true,
    ).max((500.0 : Float))
    {
      active: true,
      inner: (0.0 : Float),
      position: dead_pos,
      radar: range,
      sonar: range,
      speed: (0.0 : Float),
      view: range,
      visual: range,
    }
  } else {
    let range : Float = 500.0
    {
      active: true,
      inner: (0.0 : Float),
      position: @com.Vec2::zero(),
      radar: range,
      sonar: range,
      speed: (0.0 : Float),
      view: range,
      visual: range,
    }
  }

  // world_outbound.rs: camera.visual.powi(-2), i.e. 1 / range^2.
  let visual_range_inv = reciprocal_squared(camera.visual)
  let radar_range_inv = reciprocal_squared(camera.radar)
  let sonar_range_inv = reciprocal_squared(camera.sonar)
  let max_range = camera.visual.max(camera.radar.max(camera.sonar))
  let close_proximity_squared = match player_entity {
    Some(e) => {
      let r = e.data().radius + CLOSE_PROXIMITY
      r * r
    }
    None => 0.0
  }
  let inner_circle_squared = camera.inner * camera.inner

  let contacts : Array[Contact] = []

  if player_entity is Some(self_entity) {
    // Always see own boat.
    contacts.push(Contact::new(self_entity, true, true, true))
  }

  for entry in self.entities.iter_radius(camera.position, max_range) {
    let (_, entity) = entry
    if player_entity is Some(pe) && entity.id.id == pe.id.id {
      continue
    }

    let data = entity.data()

    let distance_squared = camera.position.distance_squared(
      entity.transform.position,
    )
    let same_player = entity.player is Some(p) &&
      p.player.player_id == tuple.player.player_id
    let friendly = entity.is_friendly_to_player(Some(tuple))
    let known = same_player || (friendly && distance_squared < 800.0 * 800.0)

    let mut visible = false
    let mut uncertainty : Float = 0.0
    let altitude = entity.altitude

    if !known {
      let inv_size = data.inv_size
      let default_ratio = distance_squared * inv_size
      uncertainty = (1.0 : Float)
      let entity_abs_vel = entity.transform.velocity.abs().to_mps()

      if radar_range_inv < (1000000000000.0 : Float) && !altitude.is_submerged() {
        let radar_ratio = default_ratio * radar_range_inv

        if camera.active {
          // Active radar can see moving targets easier.
          uncertainty = uncertainty.min(
            radar_ratio * (15.0 : Float) / ((15.0 : Float) + entity_abs_vel),
          )
        }

        // Always-on passive radar.
        let base_factor : Float = 25.0
        let base_emission : Float = 5.0
        let passive_radar_ratio = if data.kind is Boat {
          if entity.extension().is_active() && data.sensors.radar.range > 0.0 {
            // Active radar gives away entity's position.
            base_factor / (base_emission + 5.0 + 20.0)
          } else {
            base_factor / (base_emission + 5.0)
          }
        } else if data.sub_kind is Missile {
          base_factor / (base_emission + 30.0)
        } else {
          base_factor / base_emission
        }

        uncertainty = uncertainty.min(passive_radar_ratio)
      }

      if sonar_range_inv < (1000000000000.0 : Float) && !altitude.is_airborne() {
        let mut sonar_ratio = default_ratio * sonar_range_inv
        if camera.active {
          // Active sonar.
          uncertainty = uncertainty.min(sonar_ratio)
        }

        // Always-on passive sonar.
        let mut noise : Float = (2.0 : Float).max(
          entity_abs_vel - data.cavitation_speed(entity.altitude).to_mps(),
        )

        if data.kind is (Boat | Weapon | Decoy) {
          noise *= 2.0

          if !(data.kind is Boat) {
            noise += 100.0
          } else if entity.extension().is_active() &&
            data.sensors.sonar.range > 0.0 {
            // Active sonar gives away entity's position.
            noise += 20.0
          }
        }

        sonar_ratio /= noise

        // Making noise of your own reduces passive sonar performance.
        sonar_ratio *= (20.0 : Float) + camera.speed
        uncertainty = uncertainty.min(sonar_ratio)
      }

      if visual_range_inv < (1000000000000.0 : Float) {
        let mut visual_ratio : Float = default_ratio * visual_range_inv
        if altitude.is_submerged() {
          let extra : Float = if data.kind is Boat {
            let mut any_reload = false
            for t in entity.extension().reloads {
              if t > @com.ticks_zero {
                any_reload = true
                break
              }
            }
            if any_reload {
              // A submarine that fired recently is visible.
              0.05
            } else {
              0.0
            }
          } else {
            0.0
          }
          visual_ratio /= @com.map_ranges_fast(
              altitude.to_norm(),
              -0.5,
              1.0,
              0.0,
              0.8,
              true,
              false,
            ) +
            extra
          ignore(visual_ratio)
        }
        visible = visual_ratio < 1.0
        uncertainty = uncertainty.min(visual_ratio)
      }

      if player_entity is Some(pe) {
        let pe_data = pe.data()
        if data.kind is Weapon &&
          distance_squared < close_proximity_squared &&
          entity.is_in_proximity_to(pe, CLOSE_PROXIMITY) {
          // Give players a fighting chance against attracted mines.
          uncertainty = (0.4 : Float)
        }
        ignore(pe_data)
      }

      if uncertainty >= 1.0 {
        // This player has no knowledge of this entity.
        continue
      }
    }

    let has_type = data.kind is Collectible ||
      friendly ||
      uncertainty < 0.5 ||
      distance_squared < inner_circle_squared

    contacts.push(Contact::new(entity, visible, known, has_type))
  }

  let death_reason = match player.status {
    Dead(reason~, ..) => Some(reason)
    _ => None
  }

  { contacts, death_reason, score: player.score, world_radius: self.radius, }
}

///|
fn reciprocal_squared(x : Float) -> Float {
  if x > 0.0 {
    1.0 / (x * x)
  } else {
    1000000000000.0
  }
}

///|
fn reciprocal(x : Float) -> Float {
  if x > 0.0 {
    1.0 / x
  } else {
    1000000000000.0
  }
}
