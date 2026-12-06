///|
test "bake_shadow lights flat ground and shadows a wall" {
  let flat = bake_shadow(8, 100.0, 0.5, 0.5, 0.8, 4, fn(_x, _y) { 0.0 })
  let mut lit = 0
  let mut i = 0
  while i < 8 * 8 {
    if flat[i * 4] > 200 {
      lit = lit + 1
    }
    i = i + 1
  }
  assert_eq(lit, 64)
  let wall = bake_shadow(8, 100.0, 0.5, 0.5, 0.8, 4, fn(x, _y) {
    if x > 20.0 && x < 40.0 {
      100.0
    } else {
      0.0
    }
  })
  let mut dark = 0
  i = 0
  while i < 8 * 8 {
    if wall[i * 4] < 200 {
      dark = dark + 1
    }
    i = i + 1
  }
  assert_true(dark > 0)
}
