// Black-box tests for the generated sprite table.

///|
test "the atlas table is complete" {
  assert_true(sprites.length() > 130)
}

///|
test "lookup is case insensitive" {
  assert_true(find_sprite("Bismarck") is Some(_))
  assert_true(find_sprite("bismarck") is Some(_))
}

///|
test "uvs are inside the atlas" {
  for s in sprites {
    assert_true(s.u0 >= 0.0 && s.u0 <= 1.0)
    assert_true(s.v0 >= 0.0 && s.v0 <= 1.0)
    assert_true(s.u1 >= 0.0 && s.u1 <= 1.0)
    assert_true(s.v1 >= 0.0 && s.v1 <= 1.0)
    assert_true(s.aspect > 0.0)
  }
}
