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
      a, @com.Vec2::new(10.0, 2.0), 5.0,
      b, @com.Vec2::new(10.0, 2.0), 5.0, 0.0,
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
  assert_true(outside_strict_area(@com.EntityType::Dredger, @com.Vec2::new(0.0, 1.0e7)))
}

///|
test "distance to strict border is positive inside" {
  match distance_to_strict_area_border(@com.EntityType::Dredger, @com.Vec2::zero()) {
    Some(d) => assert_true(d > 0.0)
    None => assert_true(false)
  }
}

///|
test "boats have no strict border" {
  assert_true(distance_to_strict_area_border(@com.EntityType::G5, @com.Vec2::zero()) is None)
}

///|
test "soft area border is bounded" {
  let (radius, _) = soft_area_border(@com.EntityType::G5)
  assert_true(radius > 0.0)
}

///|
test "clamp y keeps a dredger south of the arctic" {
  assert_true(clamp_y_to_strict_area_border(@com.EntityType::Dredger, 1.0e7) < 1.0e7)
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
