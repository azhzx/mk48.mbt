///|
test "audio pan follows horizontal offset and clamps" {
  assert_eq(audio_pan(0.0, 100.0), 0.0)
  assert_eq(audio_pan(50.0, 100.0), 0.5)
  assert_eq(audio_pan(-50.0, 100.0), -0.5)
  assert_eq(audio_pan(500.0, 100.0), 1.0)
  assert_eq(audio_pan(-500.0, 100.0), -1.0)
  assert_eq(audio_pan(10.0, 0.0), 0.0)
}
