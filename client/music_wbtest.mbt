///|
test "music priority replaces lower-priority tracks and ignores equal/higher ones" {
  assert_true(music_can_play(None, 0.0, 1000.0, "intense"))
  assert_true(music_can_play(Some("intense"), 9000.0, 1000.0, "dodge"))
  assert_true(music_can_play(Some("dodge"), 9000.0, 1000.0, "achievement"))
  assert_false(music_can_play(Some("achievement"), 9000.0, 1000.0, "intense"))
  assert_false(music_can_play(Some("dodge"), 9000.0, 1000.0, "dodge"))
  assert_true(music_can_play(Some("achievement"), 500.0, 1000.0, "intense"))
}
