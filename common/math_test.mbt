// Black-box tests for vector math, transforms, guidance and range helpers.

///|
test "vec2 zero" {
  assert_eq(Vec2::zero().x, 0.0)
  assert_eq(Vec2::zero().y, 0.0)
}

///|
test "vec2 axes" {
  assert_eq(Vec2::x_axis().x, 1.0)
  assert_eq(Vec2::x_axis().y, 0.0)
  assert_eq(Vec2::y_axis().x, 0.0)
  assert_eq(Vec2::y_axis().y, 1.0)
}

///|
test "vec2 add" {
  let v = Vec2::new(1.0, 2.0) + Vec2::new(3.0, 4.0)
  assert_eq(v.x, 4.0)
  assert_eq(v.y, 6.0)
}

///|
test "vec2 sub" {
  let v = Vec2::new(3.0, 4.0) - Vec2::new(1.0, 2.0)
  assert_eq(v.x, 2.0)
  assert_eq(v.y, 2.0)
}

///|
test "vec2 neg" {
  let v = -Vec2::new(1.0, -2.0)
  assert_eq(v.x, -1.0)
  assert_eq(v.y, 2.0)
}

///|
test "vec2 mul_float" {
  let v = Vec2::new(1.0, 2.0).mul_float(3.0)
  assert_eq(v.x, 3.0)
  assert_eq(v.y, 6.0)
}

///|
test "vec2 div_float" {
  let v = Vec2::new(2.0, 4.0).div_float(2.0)
  assert_eq(v.x, 1.0)
  assert_eq(v.y, 2.0)
}

///|
test "vec2 dot" {
  assert_eq(Vec2::new(1.0, 2.0).dot(Vec2::new(3.0, 4.0)), 11.0)
}

///|
test "vec2 dot is commutative" {
  let a = Vec2::new(1.5, -2.5)
  let b = Vec2::new(-3.0, 4.0)
  assert_eq(a.dot(b), b.dot(a))
}

///|
test "vec2 perp_dot" {
  // x cross y = 1
  assert_eq(Vec2::x_axis().perp_dot(Vec2::y_axis()), 1.0)
  assert_eq(Vec2::y_axis().perp_dot(Vec2::x_axis()), -1.0)
}

///|
test "vec2 perp" {
  let p = Vec2::new(1.0, 0.0).perp()
  assert_eq(p.x, 0.0)
  assert_eq(p.y, 1.0)
}

///|
test "vec2 length" {
  assert_eq(Vec2::new(3.0, 4.0).length(), 5.0)
}

///|
test "vec2 length_squared" {
  assert_eq(Vec2::new(3.0, 4.0).length_squared(), 25.0)
}

///|
test "vec2 distance" {
  assert_eq(Vec2::new(0.0, 0.0).distance(Vec2::new(3.0, 4.0)), 5.0)
}

///|
test "vec2 distance_squared" {
  assert_eq(Vec2::new(1.0, 1.0).distance_squared(Vec2::new(4.0, 5.0)), 25.0)
}

///|
test "vec2 normalize" {
  let n = Vec2::new(3.0, 4.0).normalize()
  assert_true((n.x - 0.6).abs() < 0.0001)
  assert_true((n.y - 0.8).abs() < 0.0001)
}

///|
test "vec2 normalize_or_zero" {
  let n = Vec2::zero().normalize_or_zero()
  assert_eq(n.x, 0.0)
  assert_eq(n.y, 0.0)
}

///|
test "vec2 normalize keeps unit length" {
  let n = Vec2::new(-7.0, 2.0).normalize()
  assert_true((n.length() - 1.0).abs() < 0.0001)
}

///|
test "vec2 lerp" {
  let v = Vec2::new(0.0, 10.0).lerp(Vec2::new(10.0, 0.0), 0.5)
  assert_eq(v.x, 5.0)
  assert_eq(v.y, 5.0)
}

///|
test "vec2 min and max" {
  let a = Vec2::new(1.0, 5.0)
  let b = Vec2::new(3.0, 2.0)
  assert_eq(a.min(b), Vec2::new(1.0, 2.0))
  assert_eq(a.max(b), Vec2::new(3.0, 5.0))
}

///|
test "vec2 abs" {
  let a = Vec2::new(-1.0, -2.0).abs()
  assert_eq(a, Vec2::new(1.0, 2.0))
}

///|
test "vec2 clamp_length_max" {
  let v = Vec2::new(10.0, 0.0).clamp_length_max(5.0)
  assert_true((v.length() - 5.0).abs() < 0.0001)
}

///|
test "vec2 clamp_length_max keeps short vectors" {
  let v = Vec2::new(2.0, 0.0).clamp_length_max(5.0)
  assert_eq(v.x, 2.0)
}

///|
test "vec2 project_onto" {
  let v = Vec2::new(3.0, 4.0).project_onto(Vec2::x_axis())
  assert_eq(v.x, 3.0)
  assert_eq(v.y, 0.0)
}

///|
test "vec2 reject_from" {
  let v = Vec2::new(3.0, 4.0).reject_from(Vec2::x_axis())
  assert_eq(v.x, 0.0)
  assert_eq(v.y, 4.0)
}

///|
test "vec2 to_angle" {
  assert_true(Vec2::x_axis().to_angle().to_degrees().abs() < 0.1)
  assert_true((Vec2::y_axis().to_angle().to_degrees() - 90.0).abs() < 0.1)
}

///|
test "vec2 is_finite" {
  assert_true(Vec2::new(1.0, 2.0).is_finite())
}

///|
test "transform new is identity" {
  let t = Transform::new()
  assert_eq(t.position, Vec2::zero())
  assert_eq(t.direction, angle_zero)
  assert_eq(t.velocity, velocity_zero)
}

///|
test "transform from_position" {
  let t = Transform::from_position(Vec2::new(5.0, -5.0))
  assert_eq(t.position.x, 5.0)
  assert_eq(t.direction, angle_zero)
}

///|
test "guidance new is zero" {
  let g = Guidance::new()
  assert_eq(g.direction_target, angle_zero)
  assert_eq(g.velocity_target, velocity_zero)
}

///|
test "do_kinematics moves along direction" {
  let t = Transform::new()
  t.velocity = Velocity::from_mps(10.0)
  t.do_kinematics(1.0)
  assert_true((t.position.x - 10.0).abs() < 0.5)
  assert_true(t.position.y.abs() < 0.5)
}

///|
test "do_kinematics with no velocity does not move" {
  let t = Transform::new()
  t.do_kinematics(1.0)
  assert_eq(t.position, Vec2::zero())
}

///|
test "apply_guidance accelerates toward target" {
  let data = EntityType::G5.data()
  let t = Transform::new()
  let g = Guidance::new()
  g.direction_target = angle_zero
  g.velocity_target = Velocity::from_mps(10.0)
  t.apply_guidance(data, g, 10.0, 1.0)
  assert_true(t.velocity.to_mps() > 0.0)
}

///|
test "apply_guidance never exceeds max speed" {
  let data = EntityType::G5.data()
  let t = Transform::new()
  let g = Guidance::new()
  g.velocity_target = Velocity::from_mps(1000.0)
  for i = 0; i < 200; i = i + 1 {
    t.apply_guidance(data, g, 10.0, 0.1)
  }
  assert_true(t.velocity.to_mps() <= data.speed.to_mps() + 0.5)
}

///|
test "apply_guidance turns toward target" {
  let data = EntityType::G5.data()
  let t = Transform::new()
  let g = Guidance::new()
  g.direction_target = Angle::from_degrees(90.0)
  t.apply_guidance(data, g, 0.0, 0.1)
  assert_true(t.direction.to_degrees() > 0.0)
}

///|
test "shells do not turn" {
  let data = EntityType::W127X680MmR.data()
  let t = Transform::new()
  let g = Guidance::new()
  g.direction_target = Angle::from_degrees(90.0)
  t.apply_guidance(data, g, 100.0, 0.1)
  assert_eq(t.direction, angle_zero)
}

///|
test "closest point on keel is on the bow-stern line" {
  let t = Transform::new()
  let p = t.closest_point_on_keel_to(10.0, Vec2::new(3.0, 5.0))
  assert_true(p.y.abs() < 0.001)
  assert_true(p.x.abs() <= 5.0001)
}

///|
test "closest point on keel clamps beyond bow" {
  let t = Transform::new()
  let p = t.closest_point_on_keel_to(10.0, Vec2::new(100.0, 0.0))
  assert_true((p.x - 5.0).abs() < 0.001)
}

///|
test "map_ranges maps endpoints" {
  assert_eq(map_ranges(0.0, 0.0, 10.0, 0.0, 100.0, false), 0.0)
  assert_eq(map_ranges(10.0, 0.0, 10.0, 0.0, 100.0, false), 100.0)
}

///|
test "map_ranges maps midpoint" {
  assert_eq(map_ranges(5.0, 0.0, 10.0, 0.0, 100.0, false), 50.0)
}

///|
test "map_ranges extrapolates when not clamped" {
  assert_eq(map_ranges(20.0, 0.0, 10.0, 0.0, 100.0, false), 200.0)
}

///|
test "map_ranges clamps" {
  assert_eq(map_ranges(20.0, 0.0, 10.0, 0.0, 100.0, true), 100.0)
  assert_eq(map_ranges(-20.0, 0.0, 10.0, 0.0, 100.0, true), 0.0)
}

///|
test "map_ranges inverted output range" {
  assert_eq(map_ranges(0.0, 0.0, 10.0, 100.0, 0.0, false), 100.0)
}

///|
test "lerp endpoints" {
  assert_eq(lerp(0.0, 10.0, 0.0), 0.0)
  assert_eq(lerp(0.0, 10.0, 1.0), 10.0)
}

///|
test "lerp midpoint" {
  assert_eq(lerp(0.0, 10.0, 0.5), 5.0)
}

///|
test "deterministic atan2 quadrants" {
  let mut deg : Float = 0.0
  deg = deterministic_atan2(0.0, 1.0)
  assert_true(deg.abs() < 0.001)
  deg = deterministic_atan2(1.0, 0.0)
  assert_true((deg - PI_F32 / 2.0).abs() < 0.01)
  deg = deterministic_atan2(0.0, -1.0)
  assert_true((deg.abs() - PI_F32).abs() < 0.01)
  deg = deterministic_atan2(-1.0, 0.0)
  assert_true((deg + PI_F32 / 2.0).abs() < 0.01)
}

///|
test "deterministic atan2 is deterministic" {
  assert_eq(deterministic_atan2(0.3, 0.7), deterministic_atan2(0.3, 0.7))
}

///|
test "hash_u32_to_f32 stays in unit range" {
  for i = 0; i < 100; i = i + 7 {
    let v = hash_u32_to_f32(i)
    assert_true(v >= 0.0 && v < 1.0)
  }
}

///|
test "degrees radians conversion" {
  assert_true((degrees_to_radians(180.0) - PI_F32).abs() < 0.001)
  assert_true((radians_to_degrees(PI_F32) - 180.0).abs() < 0.001)
}

///|
test "signed coord corner maps the origin" {
  let c = signed_coord_corner(512, 512)
  assert_eq(c.x, 0.0)
  assert_eq(c.y, 0.0)
}

///|
test "signed coord corner scales by terrain scale" {
  let c = signed_coord_corner(513, 512)
  assert_eq(c.x, TERRAIN_SCALE)
  assert_eq(c.y, 0.0)
}
