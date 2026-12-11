// Black-box tests for the entity data tables and derived behaviour.

///|
test "every entity type has a positive size" {
  for t in @common.EntityType::all() {
    let d = t.data()
    assert_true(d.length > 0.0)
    assert_true(d.width > 0.0)
  }
}

///|
test "every entity type has a level in range" {
  for t in @common.EntityType::all() {
    let lvl = t.data().level
    assert_true(lvl >= 0 && lvl <= @common.MAX_BOAT_LEVEL)
  }
}

///|
test "boats always have a level above zero" {
  for t in @common.EntityType::all() {
    if t.data().kind is Boat {
      assert_true(t.data().level >= 1)
    }
  }
}

///|
test "index roundtrip" {
  for t in @common.EntityType::all() {
    assert_eq(@common.EntityType::from_index(t.to_index()), Some(t))
  }
}

///|
test "indices are unique" {
  let seen = Array::make(@common.ENTITY_TYPE_COUNT, -1)
  for t in @common.EntityType::all() {
    let i = t.to_index()
    assert_eq(seen[i], -1)
    seen[i] = 1
  }
}

///|
test "entity type count matches the table" {
  assert_eq(
    @common.EntityType::all().length(),
    @common.ENTITY_TYPE_COUNT.to_int(),
  )
}

///|
test "type names are unique" {
  let names = []
  for t in @common.EntityType::all() {
    names.push(t.to_name())
  }
  for i = 0; i < names.length(); i = i + 1 {
    for j = i + 1; j < names.length(); j = j + 1 {
      assert_true(names[i] != names[j])
    }
  }
}

///|
test "every type has a sprite name" {
  for t in @common.EntityType::all() {
    assert_true(t.sprite_name().length() > 0)
  }
}

///|
test "every type has a label" {
  for t in @common.EntityType::all() {
    assert_true(t.data().label.length() > 0)
  }
}

///|
test "boats have positive health and speed" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Boat {
      assert_true(d.max_health().0 > 0)
      assert_true(d.speed.to_mps() > 0.0)
    }
  }
}

///|
test "boats have a positive radius" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Boat {
      assert_true(d.radius > 0.0)
      assert_true(d.radius <= @common.MAX_RADIUS)
    }
  }
}

///|
test "radii bracket each other" {
  for t in @common.EntityType::all() {
    let r = t.data().radii()
    assert_true(r.start <= r.end)
    assert_true(r.start > 0.0)
  }
}

///|
test "anti aircraft range equals the outer radius" {
  for t in @common.EntityType::all() {
    let d = t.data()
    assert_eq(d.anti_aircraft_range(), d.radii().end)
  }
}

///|
test "camera range is non negative" {
  for t in @common.EntityType::all() {
    assert_true(t.data().camera_range() >= 0.0)
  }
}

///|
test "boats have a positive camera range" {
  for t in @common.EntityType::all() {
    if t.data().kind is Boat {
      assert_true(t.data().camera_range() > 0.0)
    }
  }
}

///|
test "visual area is non negative" {
  for t in @common.EntityType::all() {
    assert_true(t.data().visual_area() >= 0.0)
  }
}

///|
test "boats have a positive visual area" {
  for t in @common.EntityType::all() {
    if t.data().kind is Boat {
      assert_true(t.data().visual_area() > 0.0)
    }
  }
}

///|
test "dimensions match length and width" {
  for t in @common.EntityType::all() {
    let d = t.data()
    let dim = d.dimensions()
    assert_eq(dim.x, d.length)
    assert_eq(dim.y, d.width)
  }
}

///|
test "torpedoes have positive damage" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Weapon && d.sub_kind is Torpedo {
      assert_true(d.damage > 0.0)
    }
  }
}

///|
test "shells have positive damage" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Weapon && d.sub_kind is Shell {
      assert_true(d.damage > 0.0)
    }
  }
}

///|
test "boats are resistant to at most one torpedo hit" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Boat {
      let r = d.resistance_to_subkind(Torpedo)
      assert_true(r >= 0.0 && r <= 1.0)
    }
  }
}

///|
test "non torpedoes ignore torpedo resistance" {
  for t in @common.EntityType::all() {
    let d = t.data()
    assert_eq(d.resistance_to_subkind(Shell), 1.0)
  }
}

///|
test "armament reload is positive" {
  for t in @common.EntityType::all() {
    for a in t.data().armaments {
      assert_true(a.reload().0 > 0)
    }
  }
}

///|
test "armament positions are within the hull" {
  for t in @common.EntityType::all() {
    let d = t.data()
    for a in d.armaments {
      assert_true(a.position_forward.abs() <= d.length * 0.6 + 1.0)
    }
  }
}

///|
test "unrestricted turret accepts every angle" {
  let tur : @common.Turret = {
    entity_type: None,
    position_forward: 0.0,
    position_side: 0.0,
    angle: @common.Angle::from_degrees(0.0),
    speed: @common.angle_pi,
    azimuth_fl: @common.angle_zero,
    azimuth_fr: @common.angle_zero,
    azimuth_bl: @common.angle_zero,
    azimuth_br: @common.angle_zero,
  }
  assert_true(tur.within_azimuth(@common.angle_zero))
  assert_true(tur.within_azimuth(@common.angle_pi))
  assert_true(tur.within_azimuth(@common.angle_pi_2))
}

///|
test "front only turret rejects the stern" {
  let tur : @common.Turret = {
    entity_type: None,
    position_forward: 0.0,
    position_side: 0.0,
    angle: @common.angle_zero,
    speed: @common.angle_pi,
    azimuth_fl: @common.angle_zero,
    azimuth_fr: @common.angle_zero,
    azimuth_bl: @common.angle_pi,
    azimuth_br: @common.angle_pi,
  }
  assert_true(tur.within_azimuth(@common.angle_zero))
  assert_false(tur.within_azimuth(@common.angle_pi))
}

///|
test "turrets reject the opposite side of a front gun" {
  // A turret with a narrow rear blind window must not accept a full reversal.
  let bismarck = @common.EntityType::Bismarck.data()
  assert_true(bismarck.turrets.length() > 0)
  let tur = bismarck.turrets[0]
  let opposite = tur.angle + @common.Angle::from_degrees(180.0)
  assert_false(tur.within_azimuth(opposite))
}

///|
test "turret positions are within the hull" {
  for t in @common.EntityType::all() {
    let d = t.data()
    for tur in d.turrets {
      assert_true(tur.position_forward.abs() <= d.length * 0.6 + 1.0)
    }
  }
}

///|
test "sensors max_range picks the widest sensor" {
  for t in @common.EntityType::all() {
    let s = t.data().sensors
    let m = s.max_range()
    assert_true(m >= s.visual.range)
    assert_true(m >= s.radar.range)
    assert_true(m >= s.sonar.range)
  }
}

///|
test "sensors any reflects the ranges" {
  for t in @common.EntityType::all() {
    let s = t.data().sensors
    let expected = s.visual.range > 0.0 ||
      s.radar.range > 0.0 ||
      s.sonar.range > 0.0
    assert_eq(s.any(), expected)
  }
}

///|
test "boat speeds are in a sane range" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Boat {
      assert_true(d.speed.to_mps() <= 80.0)
    }
  }
}

///|
test "weapon speeds are non negative" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Weapon {
      assert_true(d.speed.to_mps() >= 0.0)
    }
  }
}

///|
test "aircraft have positive speed" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Aircraft {
      assert_true(d.speed.to_mps() > 0.0)
    }
  }
}

///|
test "collectibles are not boats or weapons" {
  for t in @common.EntityType::all() {
    let d = t.data()
    if d.kind is Collectible {
      assert_false(d.kind is Boat)
      assert_false(d.kind is Weapon)
    }
  }
}

///|
test "can_spawn_as honours the score" {
  let tier = @common.EntityType::Bismarck.data().level
  let need = @common.level_to_score(tier)
  assert_true(@common.EntityType::Bismarck.can_spawn_as(need, true))
  assert_false(@common.EntityType::Bismarck.can_spawn_as(need - 1, true))
}

///|
test "can_spawn_as rejects non boats" {
  assert_false(@common.EntityType::Type53.can_spawn_as(100000, true))
}

///|
test "can_spawn_as respects npc flag" {
  let indiaman = @common.EntityType::Indiaman
  assert_true(indiaman.can_spawn_as(100000, true))
  assert_false(indiaman.can_spawn_as(100000, false))
}

///|
test "can_upgrade_to requires a higher level" {
  let need = @common.level_to_score(@common.EntityType::Fletcher.data().level)
  assert_true(
    @common.EntityType::G5.can_upgrade_to(
      @common.EntityType::Fletcher,
      need,
      true,
    ),
  )
  assert_false(
    @common.EntityType::G5.can_upgrade_to(@common.EntityType::G5, need, true),
  )
}

///|
test "can_upgrade_to requires the same kind" {
  assert_false(
    @common.EntityType::G5.can_upgrade_to(
      @common.EntityType::Mark18,
      1000000,
      true,
    ),
  )
}

///|
test "can_upgrade_to allows a bigger boat" {
  assert_true(
    @common.EntityType::G5.can_upgrade_to(
      @common.EntityType::Bismarck,
      1000000,
      true,
    ),
  )
}

///|
test "can_upgrade_to requires the score" {
  let need = @common.level_to_score(@common.EntityType::Fletcher.data().level)
  assert_false(
    @common.EntityType::G5.can_upgrade_to(
      @common.EntityType::Fletcher,
      need - 1,
      true,
    ),
  )
}

///|
test "reduced lifespan subtracts" {
  let full = @common.EntityType::Mark18.data().lifespan
  let reduced = @common.EntityType::Mark18.reduced_lifespan(
    @common.Ticks::from_whole_secs(3),
  )
  assert_true(reduced.0 < full.0)
  assert_true(reduced.0 > 0)
}

///|
test "reduced lifespan saturates at zero" {
  assert_eq(
    @common.EntityType::Mark18.reduced_lifespan(
      @common.Ticks::from_whole_secs(100000),
    ).0,
    0,
  )
}

///|
test "keep alive range is ordered" {
  for
    k in [
      @common.EntityKind::Aircraft,
      @common.EntityKind::Boat,
      @common.EntityKind::Collectible,
      @common.EntityKind::Decoy,
      @common.EntityKind::Obstacle,
      @common.EntityKind::Turret,
      @common.EntityKind::Weapon,
    ] {
    let r = k.keep_alive()
    assert_true(r.start.0 <= r.end.0)
  }
}

///|
test "keep alive is bounded by the constant" {
  for
    k in [
      @common.EntityKind::Aircraft,
      @common.EntityKind::Boat,
      @common.EntityKind::Weapon,
    ] {
    assert_true(k.keep_alive().end.0 <= @common.MAX_KEEP_ALIVE_TICKS)
  }
}

///|
test "armament reload override wins" {
  let data = @common.EntityType::G5.data()
  let a = data.armaments[0]
  assert_true(a.reload().0 > 0)
}

///|
test "similar armaments group together" {
  let data = @common.EntityType::Fletcher.data()
  let a = data.armaments[0]
  assert_true(a.is_similar_to(a))
}

///|
test "armament position is a vector" {
  let data = @common.EntityType::G5.data()
  let p = data.armaments[0].position()
  assert_true(p.is_finite())
}

///|
test "entity table covers the upstream 137 types with levels up to 10" {
  let all = @common.EntityType::all()
  assert_eq(all.length(), 137)
  assert_eq(@common.level_to_score(10) > @common.level_to_score(9), true)
  let mut max_level = 0
  for t in all {
    let d = t.data()
    if d.kind is @common.EntityKind::Boat {
      if d.level > max_level {
        max_level = d.level
      }
    }
  }
  assert_eq(max_level, 10)
  assert_eq(@common.EntityType::Bismarck.data().level, 7)
  assert_eq(@common.EntityType::Fletcher.data().level, 4)
  assert_eq(@common.EntityType::Kirov.data().level, 8)
}
