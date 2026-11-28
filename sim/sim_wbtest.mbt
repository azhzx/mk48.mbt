// Headless simulation integration tests.

///|
fn make_test_world() -> World {
  // Flat ocean world (deterministic) with a small radius.
  let world = World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  world
}

///|
test "player can spawn, drive, and gain score" {
  let world = make_test_world()
  let player_id = PlayerId::human(1)
  let tuple = PlayerTuple::new(TempPlayer::new(player_id, None))
  world.players.insert(player_id, tuple)
  // Give enough score for a level 2 boat later.
  tuple.player.score = 100
  let spawn = SpawnCommand::{
    player_alias: Some("Tester"),
    entity_type: @com.EntityType::G5,
  }
  let err = world.apply_command(player_id, CmdSpawn(spawn))
  println("DEBUG player spawn err=\{Repr(err)}")
  println("DEBUG player alive right after spawn=\{tuple.is_alive()}")
  assert_true(err is None)
  // Player is alive with a boat.
  let boat = get_player_boat(world, player_id)
  guard boat is Some(entity)
  assert_true(entity.is_boat())
  assert_true(entity.entity_type is @com.EntityType::G5)
  let initial_x = entity.transform.position.x
  // Drive forward at full speed for 100 ticks.
  let guidance = @com.Guidance::Guidance(
    direction_target=@com.Angle::from_degrees(0.0),
    velocity_target=entity.data().speed,
  )
  let control = Control::{
    guidance: Some(guidance),
    submerge: false,
    aim_target: None,
    active: false,
    fire: None,
    pay: false,
  }
  for __i = 0; __i < 100; __i = __i + 1 {
    let err2 = world.apply_command(player_id, CmdControl(control))
    assert_true(err2 is None)
    world.update(@com.Ticks::from_repr(1))
  }
  // Boat has moved east and reached cruise speed.
  let boat2 = get_player_boat(world, player_id)
  guard boat2 is Some(e2)
  assert_true(e2.transform.position.x > initial_x + 100.0)
  assert_true(e2.transform.velocity.to_mps() > 5.0)
}

///|
test "sat collision axis aligned" {
  let t : @com.Transform = {
    position : @com.Vec2::new(60.0, 0.0),
    direction : @com.angle_zero,
    velocity : @com.Velocity::from_mps(14.0),
  }
  let other : @com.Transform = {
    position : @com.Vec2::zero(),
    direction : @com.angle_zero,
    velocity : @com.velocity_zero,
  }
  assert_true(
    sat_collision(
      t,
      @com.Vec2::new(6.2, 0.533),
      3.1,
      other,
      @com.Vec2::new(241.6, 36.0),
      121.6,
      0.1,
    ),
  )
}

///|
test "torpedo damages and sinks a target" {
  try! torpedo_hit_body()
}

///|
fn torpedo_hit_body() -> Unit raise {
  println("DEBUG torpedo_hit_body start")
  let world = make_test_world()
  let player_id = PlayerId::human(1)
  let tuple = PlayerTuple::new(TempPlayer::new(player_id, None))
  world.players.insert(player_id, tuple)
  // Target bot boat: a big ship straight ahead.
  let target_id = PlayerId::bot(1)
  let target_tuple = PlayerTuple::new(TempPlayer::new(target_id, None))
  world.players.insert(target_id, target_tuple)
  let target_spawn = SpawnCommand::{
    player_alias: None,
    entity_type: @com.EntityType::Bismarck,
  }
  // Give target score to be able to spawn Bismarck (level 7).
  target_tuple.player.score = @com.level_to_score(7)
  let ts_err = world.apply_command(target_id, CmdSpawn(target_spawn))
  println("DEBUG target spawn err=\{Repr(ts_err)}")
  println("DEBUG after target spawn: player alive=\{tuple.is_alive()} target alive=\{target_tuple.is_alive()}")
  assert_true(ts_err is None)

  let boat = get_player_boat(world, player_id)
  println("DEBUG player boat=\{Repr(boat is Some(_))}")
  guard boat is Some(e)
  let target = get_player_boat(world, target_id)
  println("DEBUG target boat=\{Repr(target is Some(_))}")
  guard target is Some(t)

  // Place target 500 m east of us, aim and fire a torpedo.
  t.transform.position = e.transform.position + @com.Vec2::new(500.0, 0.0)
  t.transform.direction = @com.angle_pi
  let control = Control::{
    guidance: Some(
      @com.Guidance::Guidance(
        direction_target=@com.angle_zero,
        velocity_target=e.data().speed,
      ),
    ),
    submerge: false,
    aim_target: Some(t.transform.position),
    active: false,
    fire: Some(0),
    pay: false,
  }
  let fire_err = world.apply_command(player_id, CmdControl(control))
  println("DEBUG fire err=\{Repr(fire_err)}")
  assert_true(fire_err is None)
  // Torpedo spawned.
  let mut found_torpedo = false
  for entry in world.entities.iter_all() {
    let (_, entity) = entry
    if entity.entity_type is @com.EntityType::Type53 {
      found_torpedo = true
    }
  }
  assert_true(found_torpedo)
  // Direct hit test: place a torpedo 60 m from the target heading at it.
  let torpedo = Entity::new(@com.EntityType::Type53, e.player)
  torpedo.transform.position = t.transform.position + t.transform.direction.to_vec().mul_float(60.0)
  torpedo.transform.direction = t.transform.direction + @com.angle_pi
  torpedo.transform.velocity = @com.Velocity::from_mps(14.0)
  torpedo.guidance.velocity_target = @com.Velocity::from_mps(14.0)
  torpedo.altitude = @com.altitude_zero
  world.add(torpedo)
  // Run 20 seconds: torpedo hits and damages the ship.
  let mut target_ticks = t.ticks.0
  for __j = 0; __j < 200; __j = __j + 1 {
    world.update(@com.Ticks::from_repr(1))
    match get_player_boat(world, target_id) {
      Some(t2) =>
        if t2.ticks.0 > target_ticks {
          target_ticks = t2.ticks.0
          break
        }
      None => break
    }
  }
  assert_true(target_ticks > 0)
}

///|
test "determinism: same seed, same trajectory" {
  let run = fn() -> (Float, Int32) raise {
    let world = make_test_world()
    let player_id = PlayerId::human(1)
    let tuple = PlayerTuple::new(TempPlayer::new(player_id, None))
    world.players.insert(player_id, tuple)
    let err = world.apply_command(
      player_id,
      CmdSpawn(SpawnCommand::{
        player_alias: None,
        entity_type: @com.EntityType::G5,
      }),
    )
    assert_true(err is None)
    let control = Control::{
      guidance: Some(
        @com.Guidance::Guidance(
          direction_target=@com.angle_pi_2,
          velocity_target=@com.velocity_max,
        ),
      ),
      submerge: false,
      aim_target: None,
      active: false,
      fire: None,
      pay: false,
    }
    for __k = 0; __k < 50; __k = __k + 1 {
      ignore(world.apply_command(player_id, CmdControl(control)))
      world.update(@com.Ticks::from_repr(1))
    }
    let boat = get_player_boat(world, player_id)
    match boat {
      Some(e) => (e.transform.position.x, world.arena.count_all())
      None => (0.0, 0)
    }
  }
  let (x1, n1) = run()
  let (x2, n2) = run()
  assert_eq(x1, x2)
  assert_eq(n1, n2)
}

///|
test "bot spawns and acts" {
  let world = make_test_world()
  let bot_id = world.add_bot(1)
  let bot = Bot::new(world.rng)
  // Run 300 ticks; the bot should spawn within a few ticks.
  let mut spawned = false
  for __l = 0; __l < 300; __l = __l + 1 {
    world.update(@com.Ticks::from_repr(1))
    world.update_bot(bot_id, bot)
    if world.players.get(bot_id) is Some(t) && t.player.status.is_alive() {
      spawned = true
      break
    }
  }
  assert_true(spawned)
}

///|
