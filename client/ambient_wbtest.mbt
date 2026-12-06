///|
test "ocean ambience plays during life and death but not before spawn" {
  assert_false(ocean_should_play(false, false))
  assert_true(ocean_should_play(true, false))
  assert_true(ocean_should_play(false, true))
} ///|

///|
test "ocean loop restarts when game is audible and source is absent" {
  assert_true(ocean_loop_should_start(true, true, false))
  assert_false(ocean_loop_should_start(true, true, true))
  assert_false(ocean_loop_should_start(false, true, false))
  assert_false(ocean_loop_should_start(true, false, false))
}
