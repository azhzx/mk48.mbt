// Black-box tests for the generated sprite table.

///|
test "the atlas table is complete" {
  assert_true(@client.sprites.length() > 130)
}

///|
test "lookup is case insensitive" {
  assert_true(@client.find_sprite("Bismarck") is Some(_))
  assert_true(@client.find_sprite("bismarck") is Some(_))
}

///|
test "uvs are inside the atlas" {
  for s in @client.sprites {
    assert_true(s.u0 >= 0.0 && s.u0 <= 1.0)
    assert_true(s.v0 >= 0.0 && s.v0 <= 1.0)
    assert_true(s.u1 >= 0.0 && s.u1 <= 1.0)
    assert_true(s.v1 >= 0.0 && s.v1 <= 1.0)
    assert_true(s.aspect > 0.0)
  }
}

///|
test "animation frames are baked into the atlas table" {
  assert_eq(@client.animation_frame_count("explosion"), 28)
  assert_eq(@client.animation_frame_count("splash"), 35)
  assert_true(@client.animation_frame_sprite("explosion", 0) is Some(_))
  assert_true(@client.animation_frame_sprite("splash", 34) is Some(_))
  assert_true(@client.animation_frame_sprite("explosion", 28) is None)
}

///|
test "sprite lookup normalizes snake_case entity names to atlas keys" {
  assert_true(@client.find_sprite("fairmile_d") is Some(_))
  assert_true(@client.find_sprite("g5") is Some(_))
  assert_true(@client.find_sprite("super_etendard") is Some(_))
}

///|
test "lookup 57X441MmR sprite" {
  assert_true(@client.find_sprite("57_x441_mm_r") is Some(_))
  assert_true(@client.find_sprite("57X441MmR") is Some(_))
}
