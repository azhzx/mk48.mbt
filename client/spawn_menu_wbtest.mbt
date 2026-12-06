///|
test "spawn menu selects the player's current level and respects NPC eligibility" {
  assert_eq(spawn_menu_level(0), 1)
  assert_true(can_spawn_at_current_level(@com.EntityType::G5, 0, false))
  assert_false(can_spawn_at_current_level(@com.EntityType::Bismarck, 0, false))
  let bismarck_score = @com.level_to_score(
    @com.EntityType::Bismarck.data().level,
  )
  assert_false(
    can_spawn_at_current_level(
      @com.EntityType::Bismarck,
      bismarck_score - 1,
      false,
    ),
  )
  assert_true(
    can_spawn_at_current_level(@com.EntityType::Bismarck, bismarck_score, false),
  )
  let indiaman_score = @com.level_to_score(
    @com.EntityType::Indiaman.data().level,
  )
  assert_false(
    can_spawn_at_current_level(@com.EntityType::Indiaman, indiaman_score, false),
  )
  assert_true(
    can_spawn_at_current_level(@com.EntityType::Indiaman, indiaman_score, true),
  )
}

///|
test "spawn level navigation stays within the player's unlocked range" {
  assert_eq(clamp_spawn_level(0, 4), 1)
  assert_eq(clamp_spawn_level(3, 4), 3)
  assert_eq(clamp_spawn_level(9, 4), 4)
  assert_eq(clamp_spawn_level(3, 0), 1)
  assert_eq(shift_spawn_level(2, 1, 4), 3)
  assert_eq(shift_spawn_level(1, -1, 4), 1)
  assert_eq(shift_spawn_level(4, 1, 4), 4)
}

///|
test "spawn options filter by the selected level" {
  assert_true(can_spawn_at_level(@com.EntityType::G5, 1, false))
  assert_false(can_spawn_at_level(@com.EntityType::G5, 2, false))
  assert_true(
    can_spawn_at_level(
      @com.EntityType::Bismarck,
      @com.EntityType::Bismarck.data().level,
      false,
    ),
  )
}
