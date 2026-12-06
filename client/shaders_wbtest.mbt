///|
test "upstream shaders keep original normal and particle integration formulas" {
  assert_true(sprite3_vert.has_prefix("#version 300 es\n"))
  assert_true(
    sprite3_frag.contains(
      "vec3 N = tsn.x * vTangent + tsn.y * vBitangent + tsn.z * vNormal;",
    ),
  )
  assert_true(particle_vert.contains("#define LN_0_25 0.721347520444"))
  assert_true(particle_frag.contains("fragColor.rgb *= vColor.rgb;"))
}

///|
test "upstream sprite batch appends all vertices and rotates its tangent" {
  let out = StringBuilder()
  push_sprite(
    out,
    @com.Vec2::zero(),
    @com.Vec2::new(4.0, 2.0),
    0.0,
    (0.0, 0.0, 1.0, 1.0),
    1.0,
    0.0,
    0.0,
  )
  push_sprite(
    out,
    @com.Vec2::zero(),
    @com.Vec2::new(4.0, 2.0),
    1.5707964,
    (0.0, 0.0, 1.0, 1.0),
    1.0,
    0.0,
    0.0,
  )
  assert_eq(out.to_string().split(",").count(), 108)
  let values = out.to_string().split(",").to_array()
  assert_eq(values[8].to_owned(), "0")
  assert_eq(values[62].to_owned(), "1")
}
