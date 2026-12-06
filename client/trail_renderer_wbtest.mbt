///|
test "ribbon builder emits six alpha-interpolated vertices" {
  let out = StringBuilder()
  push_trail_ribbon(
    out,
    @com.Vec2::new(0.0, 0.0),
    @com.Vec2::new(0.0, 10.0),
    2.0,
    0.05,
    0.0,
  )
  let values = out.to_string().split(",").to_array()
  assert_eq(values.length(), 30)
  assert_eq(values[4], "0.05")
  assert_eq(values[9], "0")
}

///|
test "zero-length ribbon uses finite vertices" {
  let out = StringBuilder()
  push_trail_ribbon(out, @com.Vec2::zero(), @com.Vec2::zero(), 2.0, 0.05, 0.05)
  assert_eq(out.to_string().split(",").length(), 30)
  assert_false(out.to_string().contains("NaN"))
}
