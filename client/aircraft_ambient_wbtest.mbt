///|
test "aircraft ambience uses upstream logarithmic volume" {
  assert_eq(aircraft_ambient_volume(0.0), 0.0)
  assert_true(
    (aircraft_ambient_volume(1.0) - 0.6931471805599453).abs() < 0.0001,
  )
  assert_true(aircraft_ambient_should_play(0.02))
  assert_false(aircraft_ambient_should_play(0.01))
}
