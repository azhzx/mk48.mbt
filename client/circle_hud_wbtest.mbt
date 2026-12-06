///|
test "circle HUD defaults off and maps speed to throttle radii" {
  assert_false(stored_circle_hud_preference(""))
  assert_false(stored_circle_hud_preference("0"))
  assert_true(stored_circle_hud_preference("1"))
  assert_eq(circle_hud_radius(0.0, 100.0, 10.0, 20.0, false), 10.0)
  assert_eq(circle_hud_radius(50.0, 100.0, 10.0, 20.0, false), 15.0)
  assert_eq(circle_hud_radius(100.0, 100.0, 10.0, 20.0, false), 20.0)
  assert_eq(circle_hud_thickness(100.0), 0.25)
}

///|
test "circle HUD emits six vertices per segment" {
  let out = StringBuilder()
  let count = push_hud_circle(out, @com.Vec2::zero(), 10.0, 0.25, 0.2, 8)
  assert_eq(count, 48)
  assert_true(out.to_string().split(",").length() > 0)
}

///|
test "circle HUD bearing flips and colors according to reverse target" {
  assert_eq(circle_hud_bearing_angle(0.0, true), @com.PI_F32)
  assert_eq(circle_hud_bearing_angle(0.0, false), 0.0)
  assert_true(circle_hud_bearing_uses_reverse_color(-1.0, false, true))
  assert_false(circle_hud_bearing_uses_reverse_color(1.0, false, true))
  assert_true(circle_hud_bearing_uses_reverse_color(0.0, true, true))
}

///|
test "reverse indicator ranges occupy the outer ten percent after inner gap" {
  let (start, end) = reverse_hud_range(10.0, 100.0, 4.0)
  assert_eq(start, 12.0)
  assert_true((end - 20.8).abs() < 0.001)
}

///|
test "target bearing is shown with Circle HUD or held control" {
  assert_true(hud_bearing_visible(false, true))
  assert_true(hud_bearing_visible(true, false))
  assert_false(hud_bearing_visible(false, false))
}

///|
test "target bearing segment leaves gaps for throttle rings" {
  let (start, end) = circle_hud_bearing_segment(
    @com.Vec2::zero(),
    @com.Angle::from_radians(0.0),
    10.0,
    100.0,
    4.0,
    true,
  )
  assert_true((start.x - 12.0).abs() < 0.001)
  assert_true((end.x - 98.0).abs() < 0.01)
}

///|
test "reverse HUD availability follows upstream guidance spread" {
  assert_true(has_reverse_speed(2))
  assert_false(has_reverse_speed(1))
}

///|
test "non-circle bearing arrow never drops below minimum target segment size" {
  assert_true(circle_hud_bearing_arrow_scale(1.0, 0.5, 100.0, 100.0) >= 1.0)
  assert_true(circle_hud_bearing_arrow_scale(1.0, 0.0, 10.0, 10.0) >= 2.5)
}

///|
test "reverse HUD ticks require an eligible hull" {
  assert_true(circle_hud_has_reverse(2))
  assert_false(circle_hud_has_reverse(1))
}

///|
test "reverse target remains gated before first control" {
  assert_true(circle_hud_can_reverse(true, -1.0, true))
  assert_false(circle_hud_can_reverse(true, 1.0, true))
  assert_false(circle_hud_can_reverse(true, 0.0, false))
  assert_true(circle_hud_can_reverse(false, 0.0, true))
}

///|
test "Circle HUD ring batches are disabled unless the preference is on" {
  assert_false(circle_hud_should_draw_rings(false))
  assert_true(circle_hud_should_draw_rings(true))
}

///|
test "bearing arrow shortens the line by a fixed arrow scale" {
  let (line_end, arrow_center, arrow_scale) = circle_hud_arrow_geometry(
    @com.Vec2::zero(),
    @com.Angle::from_radians(0.0),
    10.0,
    100.0,
    4.0,
    0.5,
    false,
  )
  assert_true(line_end.x < 100.0)
  assert_true(arrow_center.x < 100.0 && arrow_center.x > 10.0)
  assert_true(arrow_scale >= 1.0)
}

///|
test "non-circle target ray length matches upstream speed ratio" {
  assert_eq(circle_hud_bearing_line_length(10.0, 100.0, 1.0, false), 89.0)
  assert_eq(circle_hud_bearing_line_length(10.0, 100.0, 1.0, true), 90.0)
}

///|
test "HUD triangle emits three vertices per triangle with centered size" {
  let out = StringBuilder()
  assert_eq(push_hud_triangle(out, @com.Vec2::zero(), 10.0, 0.0, 0.8), 3)
  assert_eq(out.to_string().split(",").count(), 15)
}

///|
test "non-circle bearing ray scales with target speed while Circle HUD stays full" {
  assert_eq(circle_hud_bearing_line_length(10.0, 100.0, 0.5, false), 44.0)
  assert_eq(circle_hud_bearing_line_length(10.0, 100.0, 0.0, false), 0.0)
  assert_eq(circle_hud_bearing_line_length(10.0, 100.0, 0.0, true), 90.0)
}

///|
test "reverse tick angular offsets match upstream REVERSE_ANGLE" {
  let (left, right) = circle_hud_reverse_offsets()
  assert_true((left + 0.5890486).abs() < 0.001)
  assert_true((right - 0.5890486).abs() < 0.001)
}

///|
test "reverse ticks use the upstream half REVERSE_ANGLE offset" {
  let (left, right) = circle_hud_reverse_offsets()
  assert_true((left + 0.5890486).abs() < 0.001)
  assert_true((right - 0.5890486).abs() < 0.001)
}
