// Regression test: values computed by an independent Python port of the same
// algorithm chain (rand_xorshift 0.2 -> rand 0.8.5 shuffle -> noise 0.7
// SuperSimplex 2D) so the MoonBit port must match bit-for-bit semantics.

///|
test "super simplex reference values" {
  let noise = @sim.SuperSimplex::new()
  let points = [
    (42700.0, 0.0),
    (42700.03, 0.03),
    (42700.3, 0.3),
    (42800.0, 100.0),
    (42650.5, -50.25),
  ]
  let expected = [
    -0.482318819797, -0.424356389392, 0.460156862561, 0.009916593086, -0.276636604911,
  ]
  for i = 0; i < points.length(); i = i + 1 {
    let got = noise.get2(points[i].0, points[i].1)
    assert_true((got - expected[i]).abs() < 0.000000001)
  }
}

///|
test "noise generator output range" {
  // @com.Terrain heights must be in 0..255.
  for x = 0; x < 300; x = x + 7 {
    for y = 0; y < 300; y = y + 7 {
      let h = @sim.noise_generator(x, y)
      assert_true(h >= 0 && h <= 255)
    }
  }
}
