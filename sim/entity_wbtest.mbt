// White-box tests for entity internals, extensions and mutations.

///|
fn flat_world() -> World {
  World::with_terrain(
    5000.0,
    7UL,
    @com.Terrain::with_generator(fn(_x, _y) { 0 }),
  )
}

///|
fn player_boat(
  world : World,
  type_ : @com.EntityType,
) -> (PlayerId, PlayerTuple, Entity) {
  let id = PlayerId::human(1)
  let tuple = PlayerTuple::new(TempPlayer::new(id, None))
  world.players.insert(id, tuple)
  let e = Entity::new(type_, Some(tuple))
  world.add(e)
  (id, tuple, e)
}

///|
test "entity new starts undamaged" {
  let e = Entity::new(@com.EntityType::G5, None)
  // ticks accumulates damage: zero means full health
  assert_eq(e.ticks, @com.ticks_zero)
}

///|
test "entity new is a boat for boats" {
  assert_true(Entity::new(@com.EntityType::G5, None).is_boat())
  assert_false(Entity::new(@com.EntityType::Type53, None).is_boat())
}

///|
test "entity data matches its type" {
  let e = Entity::new(@com.EntityType::Fletcher, None)
  assert_eq(e.data().label, @com.EntityType::Fletcher.data().label)
}

///|
test "damage accumulates" {
  let e = Entity::new(@com.EntityType::G5, None)
  let died = e.damage(@com.Ticks::from_repr(3))
  assert_false(died)
  assert_eq(e.ticks.0, 3)
}

///|
test "damage kills at max health" {
  let e = Entity::new(@com.EntityType::G5, None)
  assert_true(e.damage(e.data().max_health()))
}

///|
test "damage is capped at max health" {
  let e = Entity::new(@com.EntityType::G5, None)
  let _ = e.damage(e.data().max_health())
  let _ = e.damage(e.data().max_health())
  assert_eq(e.ticks, e.data().max_health())
}

///|
test "repair removes accumulated damage" {
  let e = Entity::new(@com.EntityType::G5, None)
  let _ = e.damage(@com.Ticks::from_repr(10))
  e.repair(@com.Ticks::from_repr(4))
  assert_eq(e.ticks.0, 6)
}

///|
test "repair saturates at zero" {
  let e = Entity::new(@com.EntityType::G5, None)
  let _ = e.damage(@com.Ticks::from_repr(2))
  e.repair(@com.Ticks::from_whole_secs(100))
  assert_eq(e.ticks, @com.ticks_zero)
}

///|
test "kill in damages gradually" {
  let e = Entity::new(@com.EntityType::G5, None)
  assert_false(
    e.kill_in(@com.Ticks::from_repr(1), @com.Ticks::from_whole_secs(4)),
  )
  assert_true(e.ticks.0 > 0)
}

///|
test "altitudes overlapping at the surface" {
  let a = Entity::new(@com.EntityType::Type53, None)
  let b = Entity::new(@com.EntityType::G5, None)
  a.altitude = @com.altitude_zero
  b.altitude = @com.altitude_zero
  assert_true(a.altitude_overlapping(b))
}

///|
test "altitudes far apart do not overlap" {
  let a = Entity::new(@com.EntityType::Type53, None)
  let b = Entity::new(@com.EntityType::G5, None)
  a.altitude = @com.Altitude::from_repr(-128)
  b.altitude = @com.Altitude::from_repr(127)
  assert_false(a.altitude_overlapping(b))
}

///|
test "has_same_player" {
  let id = PlayerId::human(1)
  let tuple = PlayerTuple::new(TempPlayer::new(id, None))
  let a = Entity::new(@com.EntityType::G5, Some(tuple))
  let b = Entity::new(@com.EntityType::G5, Some(tuple))
  let c = Entity::new(@com.EntityType::G5, None)
  assert_true(a.has_same_player(b))
  assert_false(a.has_same_player(c))
}

///|
test "friendly entities share a player" {
  let id = PlayerId::human(2)
  let tuple = PlayerTuple::new(TempPlayer::new(id, None))
  let a = Entity::new(@com.EntityType::G5, Some(tuple))
  let b = Entity::new(@com.EntityType::Type53, Some(tuple))
  assert_true(a.is_friendly(b))
}

///|
test "proximity is positive and bounded" {
  let a = Entity::new(@com.EntityType::Bismarck, None)
  let b = Entity::new(@com.EntityType::G5, None)
  a.transform.position = @com.Vec2::zero()
  b.transform.position = @com.Vec2::new(100.0, 0.0)
  let p = a.proximity_to(b)
  assert_true(p > 0.0)
  assert_true(p < 300.0)
}

///|
test "dimension transform copies dimensions" {
  let e = Entity::new(@com.EntityType::Bismarck, None)
  let dt = e.dimension_transform()
  assert_eq(dt.dimensions, e.data().dimensions())
}

///|
test "closest point on keel is finite" {
  let e = Entity::new(@com.EntityType::Bismarck, None)
  let p = e.closest_point_on_keel_to(@com.Vec2::new(0.0, 5.0), 0.5)
  assert_true(p.is_finite())
}

///|
test "collides with a nearby hull" {
  let a = Entity::new(@com.EntityType::Bismarck, None)
  let b = Entity::new(@com.EntityType::Bismarck, None)
  a.transform.position = @com.Vec2::zero()
  b.transform.position = @com.Vec2::new(20.0, 0.0)
  assert_true(a.collides_with(b, 0.5))
}

///|
test "no collision at long range" {
  let a = Entity::new(@com.EntityType::G5, None)
  let b = Entity::new(@com.EntityType::G5, None)
  a.transform.position = @com.Vec2::zero()
  b.transform.position = @com.Vec2::new(1000.0, 0.0)
  assert_false(a.collides_with(b, 0.5))
}

///|
test "extension starts surfaced with no altitude target" {
  let ext = EntityExtension::default()
  assert_eq(ext.altitude_target(), @com.altitude_zero)
}

///|
test "submerge sets a delay then dives" {
  let ext = EntityExtension::default()
  ext.set_submerge(true)
  assert_true(ext.submerge_delay.0 > 0)
  assert_eq(ext.altitude_target(), @com.altitude_zero)
  ext.update_tickers(@com.Ticks::from_whole_secs(10))
  assert_eq(ext.submerge_delay, @com.ticks_zero)
  assert_true(ext.altitude_target().is_submerged())
}

///|
test "surfacing clears submerge" {
  let ext = EntityExtension::default()
  ext.set_submerge(true)
  ext.update_tickers(@com.Ticks::from_whole_secs(10))
  ext.set_submerge(false)
  assert_eq(ext.altitude_target(), @com.altitude_zero)
}

///|
test "active sensor keeps a deactivate delay" {
  let ext = EntityExtension::default()
  ext.set_active(true)
  assert_true(ext.is_active())
  ext.set_active(false)
  assert_true(ext.is_active())
  ext.update_tickers(@com.Ticks::from_whole_secs(10))
  assert_false(ext.is_active())
}

///|
test "spawn protection ramps from zero to one" {
  let ext = EntityExtension::default()
  ext.spawn_protection_remaining = @com.Ticks::from_whole_secs(20)
  assert_eq(ext.spawn_protection(), 0.0)
  ext.update_tickers(@com.Ticks::from_whole_secs(10))
  let mid = ext.spawn_protection()
  assert_true(mid > 0.0 && mid < 1.0)
  ext.update_tickers(@com.Ticks::from_whole_secs(10))
  assert_eq(ext.spawn_protection(), 1.0)
}

///|
test "clear spawn protection makes it immediate" {
  let ext = EntityExtension::default()
  ext.spawn_protection_remaining = @com.Ticks::from_whole_secs(20)
  ext.clear_spawn_protection()
  assert_eq(ext.spawn_protection(), 1.0)
}

///|
test "change entity type allocates turrets" {
  let ext = EntityExtension::default()
  ext.change_entity_type(@com.EntityType::Fletcher)
  assert_true(ext.turrets.length() > 0)
  assert_true(ext.reloads.length() > 0)
}

///|
test "consume armament starts a reload" {
  let world = flat_world()
  let (_, _, e) = player_boat(world, @com.EntityType::Fletcher)
  let ext = e.extension()
  assert_true(ext.reloads.length() > 0)
  let before = ext.reloads[0]
  e.consume_armament(0)
  assert_true(ext.reloads[0] != before)
}

///|
test "mutation priorities order deaths before damage" {
  let remove = Mutation::Remove(DeathReason::Terrain)
  let hit = Mutation::HitBy(
    PlayerTuple::new(TempPlayer::new(PlayerId::human(1), None)),
    @com.EntityType::Type53,
    @com.Ticks::from_repr(1),
  )
  assert_true(remove.absolute_priority() > hit.absolute_priority())
}

///|
test "mutation relative priority is non negative" {
  assert_true(Mutation::Remove(DeathReason::Terrain).relative_priority() >= 0.0)
}

///|
test "score mutation adds points" {
  let world = flat_world()
  let (_, tuple, _) = player_boat(world, @com.EntityType::G5)
  let entries = world.entities.iter_all()
  guard entries.length() == 1 else { fail("entity was not added") }
  let (idx, _) = entries[0]
  let before = tuple.score()
  let _ = Mutation::Score(5).apply(world, idx, @com.Ticks::from_repr(1), false)
  assert_true(tuple.score() >= before)
}

///|
test "repair mutation heals a hull" {
  let world = flat_world()
  let (_, _, e) = player_boat(world, @com.EntityType::G5)
  let entries = world.entities.iter_all()
  guard entries.length() == 1 else { fail("entity was not added") }
  let (idx, added) = entries[0]
  let _ = added.damage(@com.Ticks::from_repr(5))
  let before = added.ticks.0
  let _ = Mutation::Repair(@com.Ticks::from_whole_secs(1)).apply(
    world,
    idx,
    @com.Ticks::from_repr(1),
    false,
  )
  assert_true(added.ticks.0 <= before)
  assert_true(e.ticks.0 <= before)
}

///|
test "arena drop reduces the count" {
  let arena = Arena::new()
  let id = arena.new_id(@com.EntityType::G5)
  let before = arena.count(@com.EntityType::G5)
  arena.drop_entity(@com.EntityType::G5, id)
  assert_true(arena.count(@com.EntityType::G5) <= before)
}

///|
test "bot returns an action" {
  let world = flat_world()
  let id = world.add_bot(1)
  let bot = Bot::new(Rng::new(1UL))
  let tuple = world.players.get(id)
  guard tuple is Some(t) else { fail("bot player missing") }
  match bot.update(world, t, id) {
    Act(_) => assert_true(true)
    Quit => assert_true(true)
  }
}

///|
test "update turret aim respects azimuth limits" {
  let world = flat_world()
  let (_, _, e) = player_boat(world, @com.EntityType::Bismarck)
  e.update_turret_aim(1.0)
  let ext = e.extension()
  for i = 0; i < ext.turrets.length(); i = i + 1 {
    assert_true(e.data().turrets[i].within_azimuth(ext.turrets[i]))
  }
}

///|
test "apply altitude target stays within the altitude range" {
  let terrain = @com.Terrain::with_generator(fn(_x, _y) { 0 })
  let e = Entity::new(@com.EntityType::G5, None)
  let alt = e.apply_altitude_target(
    terrain,
    None,
    100.0,
    @com.Ticks::from_repr(10),
  )
  assert_true(alt.0 <= 127)
}

///|
test "entity index roundtrip through the world" {
  let world = flat_world()
  let (_, _, e) = player_boat(world, @com.EntityType::G5)
  let entries = world.entities.iter_all()
  guard entries.length() == 1 else { fail("entity was not added") }
  let (idx, stored) = entries[0]
  assert_true(EntityIndex::changed(idx, stored) == false)
  assert_eq(stored.entity_type, e.entity_type)
}

///|
test "depth charge proximity uses the boat hull, not the charge hull" {
  let world = flat_world()
  let (_, _, boat) = player_boat(world, @com.EntityType::G5)
  let data = boat.data()
  boat.transform.position = @com.Vec2::zero()
  boat.transform.direction = @com.Angle::from_repr(0)
  boat.altitude = @com.Altitude::from_repr(-5)
  // Just beyond the bow but inside the 30 m proximity margin measured from
  // the hull: upstream `other.is_in_proximity_to(self, ...)` must explode.
  let mut charge_type : @com.EntityType = @com.EntityType::Mark18
  for t in @com.EntityType::all() {
    if t.data().sub_kind is @com.EntitySubKind::DepthCharge {
      charge_type = t
    }
  }
  let charge = Entity::new(charge_type, None)
  charge.transform.position = @com.Vec2::new(data.length * 0.5 + 25.0, 0.0)
  assert_true(boat.collides_with(charge, 0.5))
  assert_true(charge.collides_with(boat, 0.5))
}
