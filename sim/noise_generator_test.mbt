///|
/// Reference values from upstream mk48 `server/src/noise.rs` (SEED = 42700.0),
/// which generates the terrain for the real game. Coordinates are absolute
/// terrain coords (terrain.rs ARCTIC = 562, TROPICS = 422).
test "noise generator matches upstream Rust" {
  // Land and coast.
  assert_eq(@sim.noise_generator(0, 0), 98)
  assert_eq(@sim.noise_generator(0, 512), 65)
  assert_eq(@sim.noise_generator(320, 448), 105)
  assert_eq(@sim.noise_generator(256, 256), 104)
  assert_eq(@sim.noise_generator(768, 128), 101)
  // Negative raw heights: Rust's `as u8` saturates them to 0 (deep water).
  assert_eq(@sim.noise_generator(128, 512), 0)
  assert_eq(@sim.noise_generator(0, 576), 0)
  assert_eq(@sim.noise_generator(64, 640), 0)
  // Arctic ice sheet.
  assert_eq(@sim.noise_generator(512, 960), 159)
  assert_eq(@sim.noise_generator(960, 960), 143)
}

///|
/// Checksum over the 16x16 grid (step 64) of upstream noise values, so the
/// whole map stays bit-identical instead of only the sampled points above.
test "noise generator grid checksum matches upstream" {
  let mut sum = 0
  for y in 0..<1024 {
    if y % 64 != 0 {
      continue
    }
    for x in 0..<1024 {
      if x % 64 != 0 {
        continue
      }
      sum += @sim.noise_generator(x, y)
    }
  }
  assert_eq(sum, 25282)
}
