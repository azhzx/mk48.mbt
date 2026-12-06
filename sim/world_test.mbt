// Black-box tests for the simulation's public API.

///|
fn test_world() -> World {
  World::with_terrain(5000.0, 42UL, @com.Terrain::new())
}

///|
test "default world has a positive area" {
  assert_true(World::new_default().area() > 0.0)
}

///|
test "target radius grows with score" {
  assert_true(World::target_radius(0.0) <= World::target_radius(1000.0))
}

///|
test "fewer players means a smaller target count" {
  let world = test_world()
  assert_true(world.target_count(0.0) <= world.target_count(2000.0))
}

///|
test "add bot uses the given index" {
  // bot ids are clamped to at least 1 and flagged in the high bits
  let world = test_world()
  let a = world.add_bot(1)
  let b = world.add_bot(2)
  assert_eq(a.get(), 1)
  assert_eq(b.get(), 2)
  assert_true(a.is_bot())
}

///|
test "player id helpers" {
  let bot = PlayerId::bot(3)
  assert_true(bot.is_bot())
  assert_eq(bot.get(), 3)
  let human = PlayerId::human(4)
  assert_false(human.is_bot())
}

///|
test "rng is deterministic for a seed" {
  let a = Rng::new(1234UL)
  let b = Rng::new(1234UL)
  for i = 0; i < 10; i = i + 1 {
    assert_eq(a.next_u64(), b.next_u64())
  }
}

///|
test "rng different seeds diverge" {
  let a = Rng::new(1UL)
  let b = Rng::new(2UL)
  assert_true(a.next_u64() != b.next_u64())
}

///|
test "rng next_f32 is in unit range" {
  let rng = Rng::new(99UL)
  for i = 0; i < 100; i = i + 1 {
    let v = rng.next_f32()
    assert_true(v >= 0.0 && v < 1.0)
  }
}

///|
test "rng gen_bool extremes" {
  let rng = Rng::new(7UL)
  assert_false(rng.gen_bool(0.0))
  assert_true(rng.gen_bool(1.0))
}

///|
test "human ids are clamped to at least one" {
  assert_eq(PlayerId::human(0).get(), 1)
  assert_eq(PlayerId::human(-5).get(), 1)
  assert_eq(PlayerId::human(7).get(), 7)
}

///|
test "rng gen_range_i32 stays in bounds" {
  // the range is inclusive on both ends
  let rng = Rng::new(5UL)
  for i = 0; i < 50; i = i + 1 {
    let v = rng.gen_range_i32(10, 20)
    assert_true(v >= 10 && v <= 20)
  }
}

///|
test "rng gen_range_f32 stays in bounds" {
  let rng = Rng::new(5UL)
  for i = 0; i < 50; i = i + 1 {
    let v = rng.gen_range_f32(2.0, 4.0)
    assert_true(v >= 2.0 && v <= 4.0)
  }
}

///|
test "rng gen_radius respects the radius" {
  let rng = Rng::new(5UL)
  for i = 0; i < 50; i = i + 1 {
    let v = rng.gen_radius(100.0)
    assert_true(v.length() <= 100.001)
  }
}

///|
test "rng next_angle is a valid angle" {
  let rng = Rng::new(11UL)
  let a = rng.next_angle()
  assert_true(a.to_degrees() >= -180.0 && a.to_degrees() <= 180.0)
}

///|
test "random bot name is not empty" {
  let rng = Rng::new(3UL)
  assert_true(random_bot_name(rng).length() > 0)
}

///|
test "loot of a tanker is scrap or barrels" {
  let rng = Rng::new(3UL)
  // a natural death also scatters coins
  let loot = entity_loot(@com.EntityType::Tanker, 100, None, rng)
  assert_true(loot.length() > 0)
  for t in loot {
    assert_true(
      t is @com.EntityType::Scrap ||
      t is @com.EntityType::Barrel ||
      t is @com.EntityType::Coin,
    )
  }
}

///|
test "loot of a tanker killed by a player has no coins" {
  let rng = Rng::new(3UL)
  let loot = entity_loot(@com.EntityType::Tanker, 100, Some(500), rng)
  for t in loot {
    assert_false(t is @com.EntityType::Coin)
  }
}

///|
test "loot of a pirate is crates or coins" {
  let rng = Rng::new(3UL)
  let loot = entity_loot(@com.EntityType::Indiaman, 100, None, rng)
  for t in loot {
    assert_true(t is @com.EntityType::Crate || t is @com.EntityType::Coin)
  }
}

///|
test "natural death drops coins" {
  let rng = Rng::new(3UL)
  let loot = entity_loot(@com.EntityType::G5, 4000, None, rng)
  let mut coins = 0
  for t in loot {
    if t is @com.EntityType::Coin {
      coins = coins + 1
    }
  }
  assert_true(coins > 0)
}

///|
test "player kill drops no coins" {
  let rng = Rng::new(3UL)
  let loot = entity_loot(@com.EntityType::G5, 4000, Some(100), rng)
  for t in loot {
    assert_false(t is @com.EntityType::Coin)
  }
}

///|
test "radius collision detects overlap" {
  let a = @com.Transform::from_position(@com.Vec2::zero())
  let b = @com.Transform::from_position(@com.Vec2::new(5.0, 0.0))
  assert_true(radius_collision(a, 10.0, b, 10.0, 0.0))
}

///|
test "radius collision rejects distance" {
  let a = @com.Transform::from_position(@com.Vec2::zero())
  let b = @com.Transform::from_position(@com.Vec2::new(100.0, 0.0))
  assert_false(radius_collision(a, 10.0, b, 10.0, 0.0))
}

///|
test "sat collision rejects distant hulls" {
  let a = @com.Transform::from_position(@com.Vec2::zero())
  let b = @com.Transform::from_position(@com.Vec2::new(1000.0, 0.0))
  assert_false(
    sat_collision(
      a,
      @com.Vec2::new(10.0, 2.0),
      5.0,
      b,
      @com.Vec2::new(10.0, 2.0),
      5.0,
      0.0,
    ),
  )
}

///|
test "strict area border exists only for dredgers and icebreakers" {
  assert_true(strict_area_border(@com.EntityType::Dredger).is_some())
  assert_true(strict_area_border(@com.EntityType::G5).is_none())
}

///|
test "outside strict area is false at the origin" {
  assert_false(outside_strict_area(@com.EntityType::G5, @com.Vec2::zero()))
}

///|
test "outside strict area is true north of the arctic" {
  assert_true(
    outside_strict_area(@com.EntityType::Dredger, @com.Vec2::new(0.0, 1.0e7)),
  )
}

///|
test "distance to strict border is positive inside" {
  match
    distance_to_strict_area_border(@com.EntityType::Dredger, @com.Vec2::zero()) {
    Some(d) => assert_true(d > 0.0)
    None => assert_true(false)
  }
}

///|
test "boats have no strict border" {
  assert_true(
    distance_to_strict_area_border(@com.EntityType::G5, @com.Vec2::zero())
    is None,
  )
}

///|
test "soft area border is bounded" {
  let (radius, _) = soft_area_border(@com.EntityType::G5)
  assert_true(radius > 0.0)
}

///|
test "clamp y keeps a dredger south of the arctic" {
  assert_true(
    clamp_y_to_strict_area_border(@com.EntityType::Dredger, 1.0e7) < 1.0e7,
  )
}

///|
test "clamp y leaves boats untouched" {
  assert_eq(clamp_y_to_strict_area_border(@com.EntityType::G5, 1.0e7), 1.0e7)
}

///|
test "arena allocates increasing ids" {
  let arena = Arena::new()
  let a = arena.new_id(@com.EntityType::G5)
  let b = arena.new_id(@com.EntityType::G5)
  assert_true(a.id != b.id)
}

///|
test "arena counts allocations" {
  let arena = Arena::new()
  let before = arena.count(@com.EntityType::G5)
  let _ = arena.new_id(@com.EntityType::G5)
  assert_eq(arena.count(@com.EntityType::G5), before + 1)
}

///|
test "player tuple repo insert and get" {
  let repo = PlayerTupleRepo::new()
  let id = PlayerId::human(9)
  let tuple = PlayerTuple::new(TempPlayer::new(id, None))
  repo.insert(id, tuple)
  assert_true(repo.get(id).is_some())
  assert_eq(repo.len(), 1)
  ignore(repo.remove(id))
  assert_true(repo.get(id).is_none())
}

///|
test "status helpers" {
  let dead = Status::Dead(
    reason=DeathReason::Terrain,
    position=@com.Vec2::zero(),
    dead_tick=0,
    visual_range=100.0,
  )
  assert_true(dead.is_dead())
  assert_false(dead.is_alive())
  assert_true(Status::Spawning.is_dead() == false)
}

///|
test "death reason from a player is due to a player" {
  let weapon = DeathReason::Weapon(
    killer_alias="A",
    killer_score=1,
    weapon_type=@com.EntityType::Type53,
  )
  assert_true(weapon.is_due_to_player())
  assert_false(DeathReason::Terrain.is_due_to_player())
  assert_false(DeathReason::Border.is_due_to_player())
  assert_false(DeathReason::Unknown.is_due_to_player())
  assert_false(DeathReason::Landing(0).is_due_to_player())
}

///|
test "rank numbers are ordered" {
  assert_true(RankNumber::Rank1.get() < RankNumber::Rank6.get())
}

///|
test "entities max world radius is positive" {
  assert_true(Entities::max_world_radius() > 0.0)
}

///|
test "growth rate of level to score" {
  assert_true(@com.level_to_score(2) > @com.level_to_score(1))
}

///|
/// Builds a world with one human G5 boat, returns (world, tuple, boat index).
fn spawn_probe_world() -> (World, PlayerTuple, EntityIndex) {
  let world = World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let pid = PlayerId::human(1)
  let tuple = PlayerTuple::new(TempPlayer::new(pid, None))
  world.players.insert(pid, tuple)
  let spawn : SpawnCommand = {
    player_alias: None,
    entity_type: @com.EntityType::G5,
  }
  ignore(world.apply_command(pid, Command::CmdSpawn(spawn)))
  let idx = match tuple.status() {
    Alive(entity_index~, ..) => entity_index
    _ => abort("spawn failed")
  }
  (world, tuple, idx)
}

///|
test "visual range: an enemy inside the visual radius is a contact" {
  let (world, tuple, idx) = spawn_probe_world()
  let boat = world.entities.index(idx)
  boat.transform.position = @com.Vec2::new(0.0, 0.0)
  let data = @com.EntityType::G5.data()
  let visual = data.camera_range()
  let enemy = Entity::new(
    @com.EntityType::Bismarck,
    Some(PlayerTuple::new(TempPlayer::new(PlayerId::bot(1), None))),
  )
  enemy.transform.position = @com.Vec2::new(visual * 0.5, 0.0)
  world.add(enemy)
  let view = world.get_player_view(tuple)
  let found = view.contacts().any(fn(c) { c.id().id == enemy.id.id })
  assert_true(found)
}

///|
test "loot dropped on the water is collected by the boat that touches it" {
  let (world, tuple, idx) = spawn_probe_world()
  let boat = world.entities.index(idx)
  boat.transform.position = @com.Vec2::new(0.0, 0.0)
  let loot = Entity::new(@com.EntityType::Scrap, None)
  loot.transform.position = boat.transform.position
  loot.altitude = @com.altitude_zero
  world.add(loot)
  let before = world.get_player_view(tuple).score()
  world.update(@com.Ticks::from_repr(1))
  let after = world.get_player_view(tuple).score()
  assert_eq(after - before, 2)
}

///|
test "turret angles follow the aim target" {
  let world = World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let pid = PlayerId::bot(1)
  let tuple = PlayerTuple::new(TempPlayer::new(pid, None))
  tuple.set_score(@com.level_to_score(7))
  world.players.insert(pid, tuple)
  let spawn : SpawnCommand = {
    player_alias: None,
    entity_type: @com.EntityType::Bismarck,
  }
  ignore(world.apply_command(pid, Command::CmdSpawn(spawn)))
  let idx = match tuple.status() {
    Alive(entity_index~, ..) => entity_index
    _ => abort("spawn failed")
  }
  let boat = world.entities.index(idx)
  boat.transform.position = @com.Vec2::new(0.0, 0.0)
  let control : Control = {
    guidance: None,
    submerge: false,
    aim_target: Some(@com.Vec2::new(200.0, 200.0)),
    active: false,
    fire: None,
    pay: false,
  }
  ignore(world.apply_control(tuple, control))
  let before = boat.extension().turrets[0]
  for i = 0; i < 20; i = i + 1 {
    boat.update_turret_aim(0.1)
  }
  let after = boat.extension().turrets[0]
  assert_true(before != after)
}

///|
test "minimum altitude includes the hull draft" {
  let world = World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let boat = Entity::new(
    @com.EntityType::Bismarck,
    Some(PlayerTuple::new(TempPlayer::new(PlayerId::bot(1), None))),
  )
  let mut x : Float = 0.0
  let mut y : Float = 0.0
  let mut sample = @com.Altitude::from_repr(0)
  for i = 0; i < 400; i = i + 1 {
    let p = @com.Vec2::new(
      Float::from_int(i) * (50.0 : Float),
      Float::from_int(i) * (50.0 : Float),
    )
    match world.terrain.sample(p) {
      Some(alt) =>
        if alt < @com.Altitude::from_repr(-2) {
          x = p.x
          y = p.y
          sample = alt
          break
        }
      None => ()
    }
  }
  boat.transform.position = @com.Vec2::new(x, y)
  let (min_altitude, max_altitude) = boat.altitude_bounds(world.terrain)
  let draft = boat.data().draft.max(@com.altitude_unit)
  // entity.rs: (terrain.max(...) + draft.max(unit)).min(max)
  let expected = (sample + draft).min(max_altitude)
  assert_true(draft > @com.altitude_zero)
  assert_eq(min_altitude, expected)
}

///|
test "a negative armament index is rejected, not dereferenced" {
  let (world, tuple, _) = spawn_probe_world()
  let control : Control = {
    guidance: None,
    submerge: false,
    aim_target: None,
    active: false,
    fire: Some(-1),
    pay: false,
  }
  let err = world.apply_control(tuple, control)
  assert_true(err is Some(_))
}

///|
test "world update drains the terrain update set" {
  let world = World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let mutation : @com.TerrainMutation = {
    position: @com.Vec2::new(0.0, 0.0),
    amount: 40,
    condition_start: @com.altitude_min,
    condition_end: @com.altitude_max,
    clamp_start: @com.altitude_min,
    clamp_end: @com.altitude_max,
  }
  ignore(world.terrain.modify(mutation))
  assert_true(world.terrain.updated_chunks().length() > 0)
  world.update(@com.Ticks::from_repr(1))
  assert_eq(world.terrain.updated_chunks().length(), 0)
}

///|
test "one tick moves a hull by velocity times delta (no sweep leak)" {
  let (world, _tuple, idx) = spawn_probe_world()
  let boat = world.entities.index(idx)
  boat.transform.position = @com.Vec2::new(0.0, 0.0)
  boat.transform.direction = @com.Angle::from_repr(0)
  boat.transform.velocity = @com.Velocity::from_mps(10.0)
  boat.guidance.velocity_target = @com.Velocity::from_mps(10.0)
  boat.guidance.direction_target = @com.Angle::from_repr(0)
  world.physics(@com.Ticks::from_repr(1))
  // Terrain resolution may nudge the hull by ~1e-5; the sweep-leak check only
  // needs the step to be velocity*delta, not a swept distance.
  assert_true((boat.transform.position.x - 1.0).abs() < 0.001)
}
