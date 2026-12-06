///|
test "upgrade level navigation spans next level through score level" {
  assert_eq(upgrade_menu_min_level(1), 2)
  assert_eq(clamp_upgrade_level(1, 1, 4), 2)
  assert_eq(clamp_upgrade_level(3, 1, 4), 3)
  assert_eq(clamp_upgrade_level(9, 1, 4), 4)
  assert_eq(clamp_upgrade_level(1, 1, 1), 2)
}

///|
test "upgrade choices filter by selected level and NPC eligibility" {
  let current = @com.EntityType::G5
  let fletcher = @com.EntityType::Fletcher
  let level = fletcher.data().level
  let score = @com.level_to_score(level)
  assert_true(can_upgrade_at_level(current, fletcher, level, score, false))
  assert_false(can_upgrade_at_level(current, fletcher, level + 1, score, false))
  let npc = @com.EntityType::Indiaman
  let npc_level = npc.data().level
  let npc_score = @com.level_to_score(npc_level)
  assert_false(can_upgrade_at_level(current, npc, npc_level, npc_score, false))
  assert_true(can_upgrade_at_level(current, npc, npc_level, npc_score, true))
}
