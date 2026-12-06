///|
test "sonar cues follow torpedo and decoy rules" {
  assert_eq(
    sonar_cue(@com.EntitySubKind::Torpedo, 100.0, true),
    Some(("sonar3", 1.0)),
  )
  assert_eq(
    sonar_cue(@com.EntitySubKind::Torpedo, 100.0, false),
    Some(("sonar3", 0.0)),
  )
  assert_eq(sonar_cue(@com.EntitySubKind::Torpedo, 0.0, true), None)
  assert_eq(
    sonar_cue(@com.EntitySubKind::Sonar, 0.0, false),
    Some(("sonar3", 0.0)),
  )
}
