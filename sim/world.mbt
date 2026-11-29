// Port of mk48 server/src/world.rs: a game world of variable radius,
// consisting of entities and a terrain.

///|
/// A game world.
pub struct World {
  pub arena : Arena
  pub entities : Entities
  mut terrain : @com.Terrain
  pub mut radius : Float
  pub players : PlayerTupleRepo
  /// Current simulation tick (starts at 0, incremented by update).
  pub mut tick : Int32
  /// Gameplay RNG (deterministic replacement for thread_rng).
  pub rng : Rng
  /// Kills credited per player id (for leaderboards/stats).
  pub kills : Map[PlayerId, Int32]
}

///|
/// Creates a new World with the given initial radius.
pub fn World::new(initial_radius : Float, seed : UInt64) -> World {
  {
    arena: Arena::new(),
    entities: Entities::new(),
    terrain: @com.Terrain::with_generator(noise_generator),
    radius: initial_radius,
    players: PlayerTupleRepo::new(),
    tick: 0,
    rng: Rng::new(seed),
    kills: Map([]),
  }
}

///|
/// Creates a new World with an explicit terrain (for tests).
pub fn World::with_terrain(
  initial_radius : Float,
  seed : UInt64,
  terrain : @com.Terrain,
) -> World {
  let world = World::new(initial_radius, seed)
  world.terrain = terrain
  world
}

///|
/// Creates a new World with default radius and time-based seed.
pub fn World::new_default() -> World {
  World::new(5000.0, 0x853C49E6748FEA9BUL)
}

///|
/// Updates the internals of the world, spawning and updating entities.
pub fn World::update(self : World, delta : @com.Ticks) -> Unit {
  self.tick += delta.0
  self.terrain.set_tick(self.tick)
  // server.rs: pre_update converts pending chunk edits, post_update clears and regenerates.
  self.terrain.pre_update()
  self.spawn_statics(delta)
  self.physics(delta)
  self.physics_radius(delta)
  self.terrain.post_update(self.tick)
  self.arena.recycle()

  let mut total_visual_area : Float = 0.0
  for t in @com.EntityType::all() {
    let data = t.data()
    if data.kind is Boat {
      total_visual_area += Float::from_int(self.arena.count(t)) *
        data.visual_area()
    }
  }

  let target_radius = World::target_radius(total_visual_area)
  let s = delta.to_secs()

  if target_radius * target_radius > self.radius * self.radius + 1000.0 * 1000.0 {
    self.radius = target_radius
  } else {
    self.radius += (target_radius - self.radius).clamp(min=-s, max=2.0 * s)
  }
}

///|
/// Adds an entity to the world (assigning it an id).
pub fn World::add(self : World, entity : Entity) -> Unit {
  entity.id = self.arena.new_id(entity.entity_type)
  self.entities.add_internal(entity)
}

///|
/// Removes an entity with a given index and death reason.
pub fn World::remove(
  self : World,
  index : EntityIndex,
  reason : DeathReason,
) -> Unit {
  Mutation::on_world_remove(self, index, reason)
  let entity = self.entities.remove_internal(index, reason, self.tick)
  self.arena.drop_entity(entity.entity_type, entity.id)
}

///|
/// Returns the area of the world, based on its radius.
pub fn World::area(self : World) -> Float {
  self.radius * self.radius * @com.PI_F32
}

///|
/// Returns the target amount of something with a particular density.
pub fn World::target_count(self : World, density : Float) -> Int32 {
  (self.area() * density).to_int()
}

///|
/// Returns the eventual size of the world.
pub fn World::target_radius(total_visual_area : Float) -> Float {
  (total_visual_area * BOAT_VISUAL_OVERLAP / @com.PI_F32)
  .sqrt()
  .clamp(min=1000.0, max=World::max_radius())
}

///|
fn World::max_radius() -> Float {
  Entities::max_world_radius().min(@com.Terrain::max_world_radius())
}

///|
/// Target square meters of world per square meter of player vision.
pub const BOAT_VISUAL_OVERLAP : Float = 0.32
