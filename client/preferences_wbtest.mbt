///|
test "missing FPS preference defaults to upstream hidden state" {
  assert_false(stored_fps_preference(""))
}

///|
test "stored FPS preference overrides upstream default" {
  assert_true(stored_fps_preference("1"))
  assert_false(stored_fps_preference("0"))
}

///|
test "unknown FPS preference uses hidden fallback" {
  assert_false(stored_fps_preference("unexpected"))
}

///|
test "names preference retains its independent visible fallback" {
  assert_true(stored_bool_preference("", true))
  assert_false(stored_bool_preference("0", true))
  assert_true(stored_bool_preference("1", false))
}

///|
test "upstream animations preference defaults off" {
  assert_false(stored_animations_preference(""))
  assert_false(stored_animations_preference("0"))
  assert_true(stored_animations_preference("1"))
}

///|
test "music preference defaults enabled and stored value overrides it" {
  assert_true(stored_music_preference(""))
  assert_true(stored_music_preference("1"))
  assert_false(stored_music_preference("0"))
  assert_true(stored_music_preference("invalid"))
}

///|
test "nickname preference trims input and falls back to Player" {
  assert_eq(stored_alias("  Skipper  "), "Skipper")
  assert_eq(stored_alias(""), "Player")
  assert_eq(stored_alias("   "), "Player")
}

///|
test "splash is visible only before first spawn and not while dead" {
  assert_true(splash_should_show(false, false))
  assert_false(splash_should_show(true, false))
  assert_false(splash_should_show(false, true))
}

///|
test "dynamic waves default off and persist" {
  assert_false(stored_waves_preference(""))
  assert_true(stored_waves_preference("1"))
  assert_false(stored_waves_preference("0"))
}

///|
test "shadows default on and persist" {
  assert_true(stored_shadows_preference(""))
  assert_true(stored_shadows_preference("1"))
  assert_false(stored_shadows_preference("0"))
}
