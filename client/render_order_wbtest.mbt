///|
test "single-player render order places hull sprites between sea and airborne particles" {
  assert_eq(single_player_render_order(), [
    SeaParticles,
    Sprites,
    AirborneParticles,
    ShellTrails,
  ])
}
