///|
test "baked shadow injections land in the fragment source" {
  let src = background_frag_source(false, false, false, true, false)
  assert_true(src.contains("uniform sampler2D uShadowTex;"))
  assert_true(src.contains("sun *= texture(uShadowTex"))
  let mut i = 0
  for view in src.split("\n") {
    let line = view.to_string()
    if line.contains("uShadowTex") || line.contains("sun *=") {
      println(i.to_string() + ": " + line)
    }
    i = i + 1
  }
}
