///|
test "player boat label prefers the stored alias" {
  assert_eq(player_label(false, "Captain"), "Captain")
  assert_eq(player_label(true, "Red Shark"), "Red Shark")
}

///|
test "empty player aliases fall back to human or bot identity" {
  assert_eq(player_label(false, ""), "Player")
  assert_eq(player_label(true, ""), "bot")
}
