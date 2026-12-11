///|
test "position and decimal formatting match upstream status HUD" {
  assert_eq(
    fmt_status_position(@com.Vec2::new(12.4, -7.2)),
    "  (12E,    7S)",
  )
  assert_eq(
    fmt_status_position(@com.Vec2::new(-3.6, 4.4)),
    "   (4W,    4N)",
  )
  assert_eq(one_decimal(0.0), "0.0")
  assert_eq(one_decimal(1.25), "1.3")
  assert_eq(one_decimal(-2.04), "-2.0")
}

///|
test "status information follows upstream order" {
  let line = status_information(
    "G5",
    @com.Velocity::from_mps(10.0),
    @com.angle_zero,
    @com.Vec2::new(12.0, -7.0),
  )
  assert_true(line.has_prefix("G5 "))
  assert_true(line.contains("kn"))
  assert_true(line.contains("° ["))
  assert_true(line.has_suffix("  (12E,    7S)"))
}

///|
test "status information includes FPS only when the upstream setting enables it" {
  let base = status_information(
    "G5",
    @com.velocity_zero,
    @com.angle_zero,
    @com.Vec2::zero(),
  )
  assert_false(status_information_with_fps(base, None).contains("fps"))
  assert_true(
    status_information_with_fps(base, Some(123.4)).has_suffix("123.4 fps"),
  )
}

///|
test "status row uses upstream fixed-width nonbreaking-space columns" {
  let line = status_information(
    "G5",
    @com.Velocity::from_mps(0.0),
    @com.Angle::from_degrees(0.0),
    @com.Vec2::new(12.0, 7.0),
  )
  assert_eq(line, "G5 0.0kn  89° [E]    (12E,    7N)")
}

///|
test "status formatter pads fixed columns without breaking hull names" {
  assert_eq(pad_left_nbsp("0.0kn", 7), "  0.0kn")
  assert_eq(pad_right_nbsp("[E]", 6), "[E]   ")
  let line = status_information(
    "A B",
    @com.velocity_zero,
    @com.angle_zero,
    @com.Vec2::zero(),
  )
  assert_true(line.has_prefix("A B"))
  assert_eq(fmt_status_position(@com.Vec2::zero()), "   (0E,    0N)")
}

///|
test "coordinates pad the opening parenthesis in upstream six-column field" {
  assert_eq(fmt_status_position(@com.Vec2::zero()), "   (0E,    0N)")
}

///|
test "fps is right aligned to width five like upstream" {
  let expected12 = "x " + pad_left_nbsp("12.0", 5) + " fps"
  let expected123 = "x " + pad_left_nbsp("123.4", 5) + " fps"
  assert_eq(status_information_with_fps("x", Some(12.0)), expected12)
  assert_eq(status_information_with_fps("x", Some(123.4)), expected123)
}
