///|
test "upgrade progress maps score within current and next level thresholds" {
  assert_eq(upgrade_progress(1, 2, 10), 0.0)
  assert_true((upgrade_progress(15, 10, 20) - 0.5050505).abs() < 0.0001)
  assert_true(upgrade_progress(20, 10, 20) >= 0.999)
  assert_eq(upgrade_progress(30, 10, 20), 1.0)
  assert_eq(upgrade_progress(10, 10, 10), 1.0)
}

///|
test "upgrade meter label reports rounded percent and target level" {
  assert_eq(upgrade_progress_label(0.0, 2), "Level 2 · 0%")
  assert_eq(upgrade_progress_label(0.505, 5), "Level 5 · 51%")
  assert_eq(upgrade_progress_label(1.0, 10), "Level 10 · 100%")
}

///|
test "upgrade meter only renders when a next boat level exists" {
  assert_true(should_show_upgrade_meter(1, 2, 10))
  assert_false(
    should_show_upgrade_meter(
      @com.MAX_BOAT_LEVEL,
      @com.MAX_BOAT_LEVEL + 1,
      @com.MAX_BOAT_LEVEL,
    ),
  )
  assert_false(should_show_upgrade_meter(10, 11, 10))
}
