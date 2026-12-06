///|
test "locate highest terrain point for shadow probing" {
  let world = World::new(5000.0, 42UL)
  let mut best : Float = -1000.0
  let mut bx : Float = 0.0
  let mut by : Float = 0.0
  let mut x : Float = -4000.0
  while x <= 4000.0 {
    let mut y : Float = -4000.0
    while y <= 4000.0 {
      match world.terrain.sample(@com.Vec2::new(x, y)) {
        Some(a) => {
          let m : Float = Float::from_int(a.to_u8()) * (0.5 : Float) - 100.0
          if m > best {
            best = m
            bx = x
            by = y
          }
        }
        None => ()
      }
      y = y + 400.0
    }
    x = x + 400.0
  }
  println(
    "PEAK " + bx.to_string() + "," + by.to_string() + " h=" + best.to_string(),
  )
  assert_true(best > 0.0)
}
