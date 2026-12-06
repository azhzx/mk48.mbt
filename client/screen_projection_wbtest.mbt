///|
test "aim_world_scale is half the visible world width" {
  assert_eq(aim_world_scale(1000.0, 0.5), 1000.0)
  assert_eq(aim_world_scale(600.0, 2.0), 150.0)
  assert_eq(aim_world_scale(1000.0, 0.0), 0.0)
}
