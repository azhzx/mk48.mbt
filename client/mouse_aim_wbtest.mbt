///|
test "mouse and touch aim sources are invalid when the document loses focus" {
  assert_false(mouse_aim_source_valid(true, false, false))
  assert_false(mouse_aim_source_valid(false, true, false))
  assert_true(mouse_aim_source_valid(true, false, true))
  assert_true(mouse_aim_source_valid(false, true, true))
  assert_false(mouse_aim_source_valid(false, false, true))
}

///|
test "mouse aim is absent after leaving canvas" {
  assert_eq(
    mouse_aim_world(
      false, 110, 70, 10.0, 20.0, 200.0, 100.0, 100.0, 50.0, 2.0, 2.0,
    ),
    None,
  )
}

///|
test "CSS rect center maps to camera center" {
  assert_eq(
    mouse_aim_world(
      true, 110, 70, 10.0, 20.0, 200.0, 100.0, 100.0, 50.0, 2.0, 2.0,
    ),
    Some(@com.Vec2::new(100.0, 50.0)),
  )
}

///|
test "fractional CSS rect uses normalized camera view transform" {
  let x = @com.map_ranges(101.0, 0.5, 201.0, -1.0, 1.0, false)
  let y = @com.map_ranges(51.0, 101.0, 0.5, -1.0, 1.0, false)
  let expected = @com.Vec2::new(100.0 + x * 2.0, 50.0 - y * 2.0)
  assert_eq(
    mouse_aim_world(
      true, 101, 51, 0.5, 0.5, 200.5, 100.5, 100.0, 50.0, 2.0, 2.0,
    ),
    Some(expected),
  )
}

///|
test "CSS pixel and DOMRect fractional precision is preserved to world point" {
  let x = @com.map_ranges(100.25, 0.125, 200.375, -1.0, 1.0, false)
  let y = @com.map_ranges(50.125, 100.625, 0.125, -1.0, 1.0, false)
  let expected = @com.Vec2::new(10.0 + x * 2.0, 20.0 - y * 2.0)
  assert_eq(
    mouse_aim_world(
      true, 100.25, 50.125, 0.125, 0.125, 200.25, 100.5, 10.0, 20.0, 2.0, 2.0,
    ),
    Some(expected),
  )
}

///|
test "zero CSS dimensions and non-positive zoom yield no aim" {
  assert_eq(
    mouse_aim_world(true, 0, 0, 0.0, 0.0, 0.0, 100.0, 10.0, 20.0, 2.0, 2.0),
    None,
  )
  assert_eq(
    mouse_aim_world(true, 0, 0, 0.0, 0.0, 100.0, 0.0, 10.0, 20.0, 2.0, 2.0),
    None,
  )
  assert_eq(
    mouse_aim_world(true, 0, 0, 0.0, 0.0, 100.0, 100.0, 10.0, 20.0, 0.0, 2.0),
    None,
  )
}

///|
test "touch aim stays valid after finger release until canvas/focus reset" {
  assert_true(mouse_aim_source_valid(false, true, true))
  assert_false(mouse_aim_source_valid(false, false, true))
  assert_false(mouse_aim_source_valid(false, true, false))
  assert_true(mouse_aim_source_valid(true, false, true))
}

///|
test "world to CSS projection keeps y up and scales backing pixels to CSS" {
  assert_eq(
    world_to_css_screen(
      10.0, 20.0, 10.0, 20.0, 4.0, 1600.0, 1200.0, 800.0, 600.0,
    ),
    (400.0, 300.0),
  )
  assert_eq(
    world_to_css_screen(
      110.0, 120.0, 10.0, 20.0, 4.0, 1600.0, 1200.0, 800.0, 600.0,
    ),
    (600.0, 100.0),
  )
  assert_eq(
    world_to_css_screen(10.0, 20.0, 10.0, 20.0, 4.0, 800.0, 600.0, 800.0, 600.0),
    (400.0, 300.0),
  )
}
