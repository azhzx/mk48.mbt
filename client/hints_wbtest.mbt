///|
test "boat hint text maps all upstream single-player subclasses" {
  assert_eq(
    entity_kind_hint(@com.EntityKind::Boat, @com.EntitySubKind::Battleship),
    "Your ship has powerful guns and plenty of armor!",
  )
  assert_eq(
    entity_kind_hint(@com.EntityKind::Boat, @com.EntitySubKind::Submarine),
    "Your boat can deliver weapons from underwater!",
  )
  assert_eq(
    entity_kind_hint(@com.EntityKind::Boat, @com.EntitySubKind::Pirate),
    "Yer ship be a sittin' duck",
  )
  assert_eq(
    entity_kind_hint(@com.EntityKind::Weapon, @com.EntitySubKind::Torpedo),
    "",
  )
}

///|
test "hint visibility lasts five seconds after an entity changes" {
  assert_true(hint_visible(true, 10.0, 14.999))
  assert_false(hint_visible(true, 10.0, 15.0))
  assert_false(hint_visible(false, 10.0, 11.0))
}

///|
test "hull hint restarts when the selected entity type changes" {
  assert_true(hint_should_restart(None, Some("FairmileD")))
  assert_false(hint_should_restart(Some("FairmileD"), Some("FairmileD")))
  assert_true(hint_should_restart(Some("FairmileD"), Some("G5")))
  assert_true(hint_should_restart(Some("FairmileD"), None))
}
