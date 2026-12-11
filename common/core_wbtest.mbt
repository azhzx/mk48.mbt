// Tests for the core primitives (ported from kodiak/mk48 semantics).

///|
test "Angle wrapping arithmetic" {
  // i16 wraparound: PI + 1 wraps to MIN + 1.
  assert_eq((angle_pi + Angle(1)).0, -32768)
  assert_eq((angle_min - Angle(1)).0, 32767)
  // Negating MIN stays MIN (matches Rust ZERO - MIN wrap).
  assert_eq((-angle_min).0, -32768)
}

///|
test "Angle radians conversion" {
  let a = Angle::from_radians(PI_F32)
  assert_eq(a.0, 32767)
  assert_true((a.to_radians() - PI_F32).abs() < 0.0001)
  let half = Angle::from_radians(PI_F32 / 2.0)
  assert_true((half.to_radians() - PI_F32 / 2.0).abs() < 0.0001)
}

///|
test "Angle degrees conversion" {
  let a = Angle::from_degrees(90.0)
  // Each i16 unit is ~0.011 degrees; roundtrip error is sub-unit.
  assert_true((a.to_degrees() - 90.0).abs() < 0.02)
}

///|
test "deterministic atan2" {
  // atan2(1, 1) = PI/4.
  let r = deterministic_atan2(1.0, 1.0)
  assert_true((r - PI_F32 / 4.0).abs() < 0.001)
  // atan2(0, 1) = 0.
  assert_eq(deterministic_atan2(0.0, 1.0), 0.0)
  // atan2(0, 0) = 0 (via is_finite fallback).
  assert_eq(deterministic_atan2(0.0, 0.0), 0.0)
  // atan2(1, -1) = 3*PI/4.
  let r2 = deterministic_atan2(1.0, -1.0)
  assert_true((r2 - PI_F32 * 3.0 / 4.0).abs() < 0.001)
  // atan2(-1, 1) = -PI/4.
  let r3 = deterministic_atan2(-1.0, 1.0)
  assert_true((r3 + PI_F32 / 4.0).abs() < 0.001)
}

///|
test "Angle from_atan2 / to_vec" {
  let a = Angle::from_atan2(1.0, 1.0)
  let v = a.to_vec()
  // Both components ≈ sqrt(2)/2 ≈ 0.7071.
  assert_true((v.x - 0.7071).abs() < 0.001)
  assert_true((v.y - 0.7071).abs() < 0.001)
}

///|
test "fast trig reference values" {
  // From the fastapprox crate docstring: fast::cos(1.0) = 0.5402951.
  let c = fast_cos(1.0)
  assert_true((c - 0.5402951).abs() < 0.0001)
  // fast_sin(0) = 0, fast_cos(0) = 1.
  assert_eq(fast_sin(0.0), 0.0)
  assert_true((fast_cos(0.0) - 1.0).abs() < 0.0001)
  // Quarter circle: sin(PI/2) ≈ 1 (fast approx ~1e-4 error).
  assert_true((fast_sin(PI_F32 / 2.0) - 1.0).abs() < 0.001)
}

///|
test "Angle bearing and cardinal" {
  // Bearing is measured clockwise from straight up (north).
  // The original's PI is 1/65536 less than true PI, giving bearing 89 for East.
  assert_eq(angle_zero.to_bearing(), 89)
  assert_eq(angle_zero.to_cardinal(), "E")
  assert_eq(angle_pi_2.to_cardinal(), "N")
  assert_eq((-angle_pi_2).to_cardinal(), "S")
  assert_eq(angle_pi.to_cardinal(), "W")
}

///|
test "Angle clamp_magnitude and abs" {
  let a = Angle::from_degrees(170.0)
  assert_eq(
    a.clamp_magnitude(Angle::from_degrees(10.0)).0,
    Angle::from_degrees(10.0).0,
  )
  let b = Angle::from_degrees(-170.0)
  assert_eq(
    b.clamp_magnitude(Angle::from_degrees(10.0)).0,
    -Angle::from_degrees(10.0).0,
  )
  assert_eq((-Angle::from_degrees(30.0)).abs().0, Angle::from_degrees(30.0).0)
}

///|
test "Velocity conversions" {
  // 32 units = 1 m/s.
  assert_eq(Velocity::from_mps(1.0).0, 32)
  assert_true((Velocity(32).to_mps() - 1.0).abs() < 0.0001)
  // 10 knots ≈ 5.144 m/s.
  let kn = Velocity::from_knots(10.0)
  // Quantized to 1/32 m/s steps.
  assert_true((kn.to_mps() - 5.1444).abs() < 0.05)
  assert_true((kn.to_knots() - 10.0).abs() < 0.05)
  // Saturating add at bounds.
  assert_eq((velocity_max + Velocity(1)).0, 32767)
  assert_eq((velocity_min - Velocity(1)).0, -32768)
  // from_whole_cmps saturates.
  assert_eq(Velocity::from_whole_cmps(100000).0, 32000)
  assert_eq(Velocity::from_whole_cmps(200000).0, 32767)
  assert_eq(Velocity::from_whole_cmps(3200).0, 1024)
}

///|
test "Velocity lerp and difference" {
  let a = Velocity::from_mps(10.0)
  let b = Velocity::from_mps(20.0)
  assert_eq(a.difference(b).0, b.0 - a.0)
  let l = a.lerp(b, 0.5)
  assert_true((l.to_mps() - 15.0).abs() < 0.01)
}

///|
test "Altitude conversions" {
  assert_eq(Altitude::from_whole_meters(10).0, 5)
  assert_eq(Altitude::from_whole_meters(-5).0, -2)
  assert_eq(Altitude(10).to_meters(), 20.0)
  assert_eq(Altitude::from_meters(20.0).0, 10)
  assert_eq(altitude_max.0, 127)
  assert_eq(altitude_min.0, -128)
  assert_eq(altitude_overlap_margin.0, 31)
  assert_eq(altitude_special_overlap_margin.0, 63)
  assert_true(Altitude(-1).is_submerged())
  assert_true(Altitude(1).is_airborne())
  assert_true(!Altitude(0).is_submerged())
  // u8 roundtrip.
  assert_eq(Altitude::from_u8(Altitude(-1).to_u8()).0, -1)
}

///|
test "Altitude to_norm and from_norm" {
  // Asymmetric i8 range (-128..127) puts sea level slightly above 0.
  assert_true((Altitude(0).to_norm() - 1.0 / 255.0).abs() < 0.0001)
  assert_true((altitude_max.to_norm() - 1.0).abs() < 0.001)
  assert_true((altitude_min.to_norm() + 1.0).abs() < 0.001)
  assert_eq(Altitude::from_norm(1.0).0, 127)
  assert_eq(Altitude::from_norm(-1.0).0, -128)
}

///|
test "Ticks" {
  assert_eq(Ticks::from_secs(1.0).0, 10)
  assert_eq(Ticks::from_whole_secs(60).0, 600)
  assert_eq(Ticks::from_whole_millis(1500).0, 15)
  assert_eq(Ticks::from_repr(10).to_secs(), 1.0)
  assert_eq(Ticks::from_repr(10).to_whole_secs(), 1)
  assert_true(Ticks::from_repr(20).every(Ticks::from_repr(10)))
  assert_true(!Ticks::from_repr(21).every(Ticks::from_repr(10)))
  assert_eq(Ticks::from_repr(5).saturating_sub(Ticks::from_repr(10)).0, 0)
  assert_eq(Ticks::from_repr(65535).next().0, 0)
  // from_damage: 60 seconds per damage unit at 10 Hz.
  assert_eq(from_damage(1.0).0, 600)
  assert_eq(from_damage(2.5).0, 1500)
}

///|
test "map_ranges" {
  assert_eq(map_ranges(0.5, 0.0, 1.0, 0.0, 10.0, true), 5.0)
  // Clamping to range.
  assert_eq(map_ranges(2.0, 0.0, 1.0, 0.0, 10.0, true), 10.0)
  assert_eq(map_ranges(-1.0, 0.0, 1.0, 0.0, 10.0, true), 0.0)
  // Without clamping, extrapolates.
  assert_eq(map_ranges(2.0, 0.0, 1.0, 0.0, 10.0, false), 20.0)
  // Reversed ranges swap when clamping.
  assert_eq(map_ranges(0.5, 0.0, 1.0, 10.0, 0.0, true), 5.0)
}

///|
test "lerp (kodiak form)" {
  assert_eq(lerp(0.0, 10.0, 0.5), 5.0)
  assert_eq(lerp(10.0, 20.0, 0.0), 10.0)
  assert_eq(lerp(10.0, 20.0, 1.0), 20.0)
}

///|
test "Vec2 operations" {
  let a = Vec2::new(3.0, 4.0)
  assert_eq(a.length(), 5.0)
  assert_eq(a.length_squared(), 25.0)
  assert_eq(a.dot(Vec2::new(1.0, 0.0)), 3.0)
  assert_eq((a + Vec2::new(1.0, 1.0)).x, 4.0)
  assert_eq((a - Vec2::new(1.0, 1.0)).y, 3.0)
  assert_eq(a.mul_float(2.0).y, 8.0)
  assert_eq((-a).x, -3.0)
  // Normalize: length becomes 1.
  let n = a.normalize()
  assert_true((n.length() - 1.0).abs() < 0.0001)
  // Projection of x-axis onto 45-degree line.
  let p = Vec2::new(1.0, 0.0).project_onto(Vec2::new(1.0, 1.0))
  assert_true((p.x - 0.5).abs() < 0.001)
  assert_true((p.y - 0.5).abs() < 0.001)
  // Rejection is perpendicular remainder.
  let r = Vec2::new(1.0, 0.0).reject_from(Vec2::new(1.0, 1.0))
  assert_true((r.x - 0.5).abs() < 0.001)
  assert_true((r.y + 0.5).abs() < 0.001)
  // Perp rotation.
  assert_eq(Vec2::new(1.0, 0.0).perp().y, 1.0)
  // Distance.
  assert_eq(Vec2::new(0.0, 0.0).distance(Vec2::new(3.0, 4.0)), 5.0)
  // clamp_length_max.
  let c = a.clamp_length_max(2.0)
  inspect(c.length(), content="2")
  assert_true((c.length() - 2.0).abs() < 0.001)
}

///|
test "Vec2 to_angle" {
  let a = Vec2::new(1.0, 0.0).to_angle()
  assert_eq(a.0, 0)
  let b = Vec2::new(0.0, 1.0).to_angle()
  assert_true((b.to_degrees() - 90.0).abs() < 0.01)
}

///|
test "EntityKind keep_alive" {
  assert_eq(EntityKind::Boat.keep_alive().start.0, 0)
  assert_eq(EntityKind::Collectible.keep_alive().start.0, 2)
  assert_eq(EntityKind::Collectible.keep_alive().end.0, 5)
  assert_eq(EntityKind::Obstacle.keep_alive().end.0, MAX_KEEP_ALIVE_TICKS)
}

///|
test "Turret within_azimuth" {
  // A turret with unrestricted azimuth (all limits 0) can aim anywhere
  // except the exclusive zero-width forbidden windows.
  let turret : Turret = {
    entity_type: None,
    position_forward: 0.0,
    position_side: 0.0,
    angle: angle_zero,
    speed: angle_pi,
    azimuth_fl: angle_zero,
    azimuth_fr: angle_zero,
    azimuth_bl: angle_zero,
    azimuth_br: angle_zero,
  }
  // Front: forbidden window is (-0, 0) = empty; back likewise.
  assert_true(turret.within_azimuth(angle_zero))
  assert_true(turret.within_azimuth(angle_pi))
  // A turret forbidden to shoot backwards: empty front window (fl=fr=0),
  // back window spanning the whole rear (bl=br=PI).
  let front_only : Turret = {
    entity_type: None,
    position_forward: 0.0,
    position_side: 0.0,
    angle: angle_zero,
    speed: angle_pi,
    azimuth_fl: angle_zero,
    azimuth_fr: angle_zero,
    azimuth_bl: angle_pi,
    azimuth_br: angle_pi,
  }
  assert_true(front_only.within_azimuth(angle_zero))
  assert_true(!front_only.within_azimuth(angle_pi))
}

///|
test "Armament reload" {
  let arm : Armament = {
    entity_type: EntityType::Bismarck,
    reload_override: None,
    hidden: false,
    external: false,
    vertical: false,
    position_forward: 0.0,
    position_side: 0.0,
    angle: angle_zero,
    turret: None,
  }
  // Placeholder table data — reload is zero until the generator fills the table.
  assert_eq(arm.reload().0, 0)
  assert_eq(arm.position(), Vec2::new(0.0, 0.0))
}

///|
/// Builds a minimal EntityData for tests, overriding the common fields.
fn placeholder_entity_data_for_test(
  kind~ : EntityKind,
  sub_kind~ : EntitySubKind,
  length~ : Float,
  speed~ : Velocity,
) -> EntityData {
  let base = placeholder_entity_data()
  {
    kind,
    sub_kind,
    level: 0,
    limited: false,
    override_can_fire_underwater: false,
    npc: false,
    lifespan: ticks_zero,
    reload: ticks_zero,
    speed,
    length,
    width: 0.0,
    draft: altitude_zero,
    mast: altitude_zero,
    depth: altitude_zero,
    radius: 0.0,
    inv_size: 0.0,
    damage: 0.0,
    anti_aircraft: 0.0,
    ram_damage: 0.0,
    torpedo_resistance: 0.0,
    stealth: 0.0,
    sensors: base.sensors,
    armaments: base.armaments,
    turrets: base.turrets,
    exhausts: base.exhausts,
    label: "",
    link: "",
    range: 0.0,
    position_forward: 0.0,
    position_side: 0.0,
  }
}

///|
test "entity type indexing" {
  assert_eq(EntityType::Avenger.to_index(), 0)
  assert_eq(EntityType::Yj18.to_index(), ENTITY_TYPE_COUNT - 1)
  assert_eq(EntityType::from_index(0), Some(EntityType::Avenger))
  assert_eq(
    EntityType::from_index(ENTITY_TYPE_COUNT - 1),
    Some(EntityType::Yj18),
  )
  assert_eq(EntityType::from_index(ENTITY_TYPE_COUNT), None)
  assert_eq(EntityType::from_index(-1), None)
  // Roundtrip over all types.
  for i = 0; i < ENTITY_TYPE_COUNT; i = i + 1 {
    guard EntityType::from_index(i) is Some(t) else {
      fail("from_index(\{i}) returned None")
    }
    assert_eq(t.to_index(), i)
  }
}

///|
test "economy: level_to_score" {
  assert_eq(level_to_score(1), 0)
  assert_eq(level_to_score(2), 30)
  assert_eq(level_to_score(3), 80)
  assert_eq(level_to_score(4), 160)
  assert_eq(level_to_score(10), 2260)
}

///|
test "economy: score_to_level" {
  assert_eq(score_to_level(0), 1)
  assert_eq(score_to_level(29), 1)
  assert_eq(score_to_level(30), 2)
  assert_eq(score_to_level(79), 2)
  assert_eq(score_to_level(80), 3)
  assert_eq(score_to_level(100000), MAX_BOAT_LEVEL)
}

///|
test "economy: lose_n_levels" {
  // Dropping one level below the floor of level+1 lands at level's floor.
  for i in 1..<MAX_BOAT_LEVEL {
    assert_eq(level_to_score(i), lose_n_levels(level_to_score(i + 1), 1))
  }
}

///|
test "economy: kill_score" {
  assert_eq(kill_score(100, 200), 23)
  // Killer far above victim (killer/16 >= score): no score.
  assert_eq(kill_score(100, 1600), 0)
  // Killer below victim gets full raw.
  let raw = 10 + 100 / 4
  assert_eq(kill_score(100, 10), raw)
}

///|
test "economy: ram_score and respawn_score" {
  assert_eq(ram_score(100, 200), 11)
  // Natural death (no killer): lose score/10 then loot.
  assert_eq(respawn_score(0, None, 0, None), 0)
  assert_eq(respawn_score(5, None, 0, None), 5)
  // Capped at level_to_score(MAX_BOAT_LEVEL - 2).
  let cap = level_to_score(MAX_BOAT_LEVEL - 2)
  assert_eq(respawn_score(100000, None, 0, None), cap)
}

///|
test "economy: natural_death_coins" {
  assert_eq(natural_death_coins(1000), 25)
  assert_eq(natural_death_coins(40000), 200)
  assert_eq(natural_death_coins(0), 0)
}

///|
test "hash_u32_to_f32" {
  assert_eq(hash_u32_to_f32(0), 0.0)
  assert_eq(hash_u32_to_f32(32), 0.5)
  assert_eq(hash_u32_to_f32(63), 63.0 / 64.0)
  // Wraps within 64 buckets.
  assert_eq(hash_u32_to_f32(64), 0.0)
}

///|
test "Transform kinematics" {
  // Facing east (0 rad) at 10 m/s for 0.1 s moves 1 m east.
  let t : Transform = {
    position: Vec2::new(0.0, 0.0),
    direction: angle_zero,
    velocity: Velocity::from_mps(10.0),
  }
  t.do_kinematics(0.1)
  assert_true((t.position.x - 1.0).abs() < 0.001)
  assert_true(t.position.y.abs() < 0.001)
}

///|
test "Transform apply_guidance boat turn" {
  // Boat data: length 20, speed 10 m/s.
  let data : EntityData = placeholder_entity_data_for_test(
    kind=Boat,
    sub_kind=Destroyer,
    length=20.0,
    speed=Velocity::from_mps(10.0),
  )
  let t : Transform = {
    position: Vec2::zero(),
    direction: angle_zero,
    velocity: velocity_zero,
  }
  // Command 90 degree turn at full speed.
  t.apply_guidance(
    data,
    Guidance::Guidance(
      direction_target=Angle::from_degrees(90.0),
      velocity_target=Velocity::from_mps(10.0),
    ),
    100.0,
    0.1,
  )
  // Turn rate for boat: 0.125 + 20/20 = 1.125 rad/s * 0.1 s = 0.1125 rad.
  inspect(t.direction.0, content="1173")
  assert_true((t.direction.to_radians() - 0.1125).abs() < 0.001)
  // Acceleration: max_accel = 1/3 * 0.1 * max(15, 10) = 0.5 m/s^2 -> 0.5 m/s.
  assert_true((t.velocity.to_mps() - 0.5).abs() < 0.001)
}

///|
test "Transform apply_guidance torpedo u-turn slows" {
  let data : EntityData = placeholder_entity_data_for_test(
    kind=Weapon,
    sub_kind=Torpedo,
    length=6.0,
    speed=Velocity::from_mps(30.0),
  )
  let t : Transform = {
    position: Vec2::zero(),
    direction: angle_zero,
    velocity: Velocity::from_mps(30.0),
  }
  // Commanding a 180 degree u-turn at max speed.
  t.apply_guidance(
    data,
    Guidance::Guidance(
      direction_target=Angle::from_degrees(180.0),
      velocity_target=Velocity::from_mps(30.0),
    ),
    100.0,
    0.1,
  )
  // Torpedoes doing >80 degree turns have their max speed cut to 1/3,
  // but acceleration is still clamped, so velocity only decays a little.
  assert_true(t.velocity.to_mps() < 30.0)
}

///|
test "Transform closest_point_on_keel_to" {
  // Boat at origin facing east, keel length 20 (10 m each side).
  let t = Transform::from_position(Vec2::zero())
  // Point 100 m ahead: clamps to bow (10 m ahead).
  let bow = t.closest_point_on_keel_to(20.0, Vec2::new(100.0, 0.0))
  assert_true((bow.x - 10.0).abs() < 0.001)
  // Point 5 m to the side, 2 m ahead: projects onto keel at x=2.
  let side = t.closest_point_on_keel_to(20.0, Vec2::new(2.0, 5.0))
  assert_true((side.x - 2.0).abs() < 0.001)
  assert_true(side.y.abs() < 0.001)
  // Point at the center returns the center.
  let center = t.closest_point_on_keel_to(20.0, Vec2::new(0.5, 0.0))
  assert_eq(center.x, 0.0)
}

///|
test "Transform composition" {
  // Mount a weapon 5 m ahead of a boat facing east; world position is 5 m east.
  let boat : Transform = {
    position: Vec2::new(100.0, 100.0),
    direction: angle_zero,
    velocity: Velocity::from_mps(10.0),
  }
  let weapon : Transform = {
    position: Vec2::new(5.0, 0.0),
    direction: angle_zero,
    velocity: Velocity::from_mps(0.0),
  }
  let combined = boat + weapon
  assert_true((combined.position.x - 105.0).abs() < 0.001)
  assert_true((combined.position.y - 100.0).abs() < 0.001)
  // 45 degree rotation of a forward mount.
  let boat2 : Transform = {
    position: Vec2::new(0.0, 0.0),
    direction: Angle::from_degrees(90.0),
    velocity: velocity_zero,
  }
  let combined2 = boat2 + weapon
  assert_true(combined2.position.x.abs() < 0.001)
  assert_true((combined2.position.y - 5.0).abs() < 0.001)
}

///|
test "EntityData radii and camera" {
  let data : EntityData = placeholder_entity_data_for_test(
    kind=Boat,
    sub_kind=Destroyer,
    length=100.0,
    speed=Velocity::from_mps(15.0),
  )
  let radii = data.radii()
  assert_eq(radii.start, 55.0)
  assert_eq(radii.end, 100.0)
  assert_eq(data.dimensions(), Vec2::new(100.0, 0.0))
  assert_eq(data.camera_range(), 0.0)
}

///|
test "entity data: G5 torpedo boat" {
  let g5 = EntityType::G5.data()
  assert_eq(g5.kind, Boat)
  assert_eq(g5.sub_kind, Mtb)
  assert_eq(g5.level, 1)
  // Source: #[props(speed = 27.26557)] -> 2726 cm/s -> repr 872 (1/32 m/s per unit).
  assert_eq(g5.speed.0, Velocity::from_whole_cmps(2726).0)
  // Health: factor = 20/10/60 = 1/3 * length (18.85).
  assert_true((g5.damage - 0.6283334).abs() < 0.0001)
  // Boats have no lifespan/reload.
  assert_eq(g5.lifespan.0, 0)
  assert_eq(g5.reload.0, 0)
  // Visual sensor: min(2000, 400 + 3 * 18.85).
  assert_true((g5.sensors.visual.range - 456.55).abs() < 0.1)
  // G5 has two torpedo armaments (one mirrored).
  assert_eq(g5.armaments.length(), 2)
  assert_eq(g5.armaments[0].entity_type, EntityType::Type53)
  // Torpedoes sort first.
  assert_eq(g5.armaments[0].angle.0, g5.armaments[1].angle.0)
  // Radius = half-diagonal of (width, length).
  let hw = g5.width * 0.5
  let hl = g5.length * 0.5
  assert_true((g5.radius - (hw * hw + hl * hl).sqrt()).abs() < 0.001)
}

///|
test "entity data: Bismarck battleship" {
  let b = EntityType::Bismarck.data()
  assert_eq(b.sub_kind, Battleship)
  assert_eq(b.level, 7)
  assert_eq(b.speed.0, Velocity::from_whole_cmps(1543).0)
  // Battleship torpedo resistance.
  assert_eq(b.torpedo_resistance, 0.4)
  // Anti-aircraft: map_ranges(241.6, 30..300, 0.1..0.5, true) ≈ 0.413.
  assert_true((b.anti_aircraft - 0.413481).abs() < 0.001)
  // 10 armaments from 4 turrets with symmetrical mounts.
  assert_eq(b.armaments.length(), 10)
  assert_eq(b.turrets.length(), 4)
  // Turret speed: slow = 0.3 * PI -> i16 repr.
  assert_eq(b.turrets[0].speed.0, angle_pi.mul_float(0.3).0)
  // First armament: the 380mm shells pulled in from the Vickers turret mount
  // (Rust name _380X1700MmR -> MoonBit W380X1700MmR).
  assert_eq(b.armaments[0].entity_type, EntityType::W380X1700MmR)
  assert_eq(b.armaments[0].turret, Some(0))
}

///|
test "entity data: Mark18 torpedo" {
  let t = EntityType::Mark18.data()
  assert_eq(t.kind, Weapon)
  assert_eq(t.sub_kind, Torpedo)
  // Damage: 0.27 * length^0.7 (length 6.2, so 6.2^0.7 = 3.5864944).
  let dmg_coeff : Float = 0.27
  let dmg_base : Float = 3.5864944
  assert_true((t.damage - dmg_coeff * dmg_base).abs() < 0.0001)
  // Non-homing torpedo reload is 8 s.
  assert_eq(t.reload.0, Ticks::from_secs(8.0).0)
  // Lifespan from range/avg_speed: range 9100 (no cap at shell range).
  assert_true(t.lifespan.to_secs() > 90.0)
  assert_eq(t.armaments.length(), 0)
}

///|
test "entity data: derived fields" {
  // Icebreaker is a boat with level and no AA (not in the exempt list? it is not exempt).
  let akula = EntityType::Akula.data()
  assert_eq(akula.sub_kind, Submarine)
  // Submarine sonar: min(2000, 500 + 1.25 * length).
  let len = akula.length
  let expected_sonar : Float = 500.0 + 1.25 * len
  assert_true(
    (akula.sensors.sonar.range - expected_sonar.min(2000.0)).abs() < 0.01,
  )
  // inv_size = 1 / min(radius/30 * (1-stealth)^2, 1) — stealth 0.
  let inv_base : Float = akula.radius * 0.033333335
  let expected_inv : Float = 1.0 / inv_base.min(1.0)
  assert_true((akula.inv_size - expected_inv).abs() < 0.0001)
}

///|
test "entity data: spawn/upgrade eligibility" {
  assert_true(EntityType::G5.can_spawn_as(0, false))
  assert_true(!EntityType::Bismarck.can_spawn_as(0, false))
  assert_true(EntityType::Bismarck.can_spawn_as(level_to_score(7), false))
  assert_true(!EntityType::G5.can_upgrade_to(EntityType::G5, 0, false))
}
