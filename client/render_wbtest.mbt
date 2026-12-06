///|
test "sprite batches retain delimiters between quads" {
  let out = StringBuilder()
  push_quad(out, 1.0, 2.0, 3.0, 4.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0)
  push_quad(out, 1.0, 2.0, 3.0, 4.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0)
  assert_eq(out.to_string().split(",").count(), 60)
}

///|
test "upstream sprite batch has position altitude height uv alpha tangent" {
  let out = StringBuilder()
  push_sprite(
    out,
    @com.Vec2::new(10.0, 20.0),
    @com.Vec2::new(4.0, 2.0),
    0.0,
    (0.0, 0.0, 1.0, 1.0),
    0.75,
    2.0,
    3.0,
  )
  assert_eq(out.to_string().split(",").count(), 54)
  assert_true(out.to_string().has_prefix("6,18,2,3,0,0,0.75,1,0"))
}

///|
test "camera matrix maps current y-down screen coordinates" {
  assert_eq(
    view_csv(10.0, 20.0, 2.0, 800, 400),
    "0.005,0,0,0,-0.01,0,-0.049999997,0.19999999,1",
  )
}
