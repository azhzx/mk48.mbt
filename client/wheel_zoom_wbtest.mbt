///|
test "Kodiak wheel maps each 53px event to half zoom step" {
  assert_eq(normalized_wheel_zoom_delta(53.0), 0.5)
  assert_eq(normalized_wheel_zoom_delta(-53.0), -0.5)
  assert_eq(
    normalized_wheel_zoom_delta(30.0) + normalized_wheel_zoom_delta(30.0),
    1.0,
  )
  assert_eq(normalized_wheel_zoom_delta(60.0), 0.5)
}

///|
test "Kodiak wheel clamps sub-step input up to one signed half-step" {
  assert_eq(normalized_wheel_zoom_delta(1.0), 0.5)
  assert_eq(normalized_wheel_zoom_delta(-1.0), -0.5)
}

///|
test "Kodiak wheel truncates normalized amounts and caps at two steps" {
  assert_eq(normalized_wheel_zoom_delta(105.0), 0.5)
  assert_eq(normalized_wheel_zoom_delta(106.0), 1.0)
  assert_eq(normalized_wheel_zoom_delta(1000.0), 1.0)
  assert_eq(normalized_wheel_zoom_delta(-1000.0), -1.0)
}

///|
test "wheel event sequence applies each normalized zoom before next clamp" {
  let camera = GameCamera::new()
  camera.zoom(100.0)
  let expected = GameCamera::new()
  expected.zoom(100.0)
  expected.zoom(0.5)
  expected.zoom(-0.5)
  camera.zoom_wheel_events(FixedArray::from_array([53.0, -53.0]))
  assert_eq(camera.zoom_input, expected.zoom_input)
  assert_true(camera.zoom_input < 1.0)
}

///|
test "wheel queue ignores overlay events and preserves canvas event order" {
  let events = decode_game_wheel_events(
    FixedArray::from_array([53.0, 1.0, 120.0, 0.0, -53.0, 1.0, 40.0, 0.0]),
  )
  assert_eq(events, FixedArray::from_array([53.0, -53.0]))
}

///|
test "wheel queue rejects records that do not identify a game target" {
  assert_eq(
    decode_game_wheel_events(FixedArray::from_array([100.0, 0.0])),
    FixedArray::from_array(([] : Array[Double])),
  )
  assert_eq(
    decode_game_wheel_events(FixedArray::from_array([100.0])),
    FixedArray::from_array(([] : Array[Double])),
  )
}
