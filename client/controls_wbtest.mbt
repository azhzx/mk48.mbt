///|
test "first control permits reverse only for negative prior target" {
  assert_false(mouse_can_reverse(true, @com.velocity_zero))
  assert_false(mouse_can_reverse(true, @com.Velocity::from_mps(12.0)))
  assert_true(mouse_can_reverse(true, @com.Velocity::from_mps(-1.0)))
  assert_true(mouse_can_reverse(false, @com.velocity_zero))
}

///|
test "mouse click gate distinguishes first target from subsequent reverse eligibility" {
  assert_false(mouse_can_reverse(true, @com.velocity_zero))
  assert_true(mouse_can_reverse(false, @com.velocity_zero))
  assert_true(mouse_can_reverse(true, @com.Velocity::from_mps(-1.0)))
}

///|
test "fire limiter blocks three 100ms intervals after firing" {
  let limiter = FireLimiter::new()
  assert_true(limiter.ready(0))
  limiter.fired(0)
  assert_false(limiter.ready(0))
  limiter.update(0.1)
  assert_false(limiter.ready(0))
  limiter.update(0.1)
  assert_false(limiter.ready(0))
  limiter.update(0.1)
  assert_true(limiter.ready(0))
}

///|
test "weapon groups preserve first-seen mount order and remove duplicates" {
  let data = @com.EntityType::Bismarck.data()
  let groups = weapon_groups(data)
  assert_true(groups.length() < data.armaments.length())
  for i = 0; i < groups.length(); i = i + 1 {
    for j = i + 1; j < groups.length(); j = j + 1 {
      assert_true(groups[i] != groups[j])
    }
  }
}

///|
test "next weapon wraps and falls back to first for unknown selection" {
  let groups = weapon_groups(@com.EntityType::Bismarck.data())
  assert_eq(next_weapon(groups, None), Some(groups[0]))
  assert_eq(next_weapon(groups, Some(groups[0])), Some(groups[1]))
  assert_eq(next_weapon(groups, Some(@com.EntityType::G5)), Some(groups[0]))
  assert_eq(
    next_weapon(groups, Some(groups[groups.length() - 1])),
    Some(groups[0]),
  )
}

///|
test "keyboard weapon digit zero maps to tenth group" {
  let groups = weapon_groups(@com.EntityType::Yamato.data())
  assert_eq(weapon_digit(groups, 1), Some(groups[0]))
  assert_eq(
    weapon_digit(groups, 0),
    if groups.length() >= 10 {
      Some(groups[9])
    } else {
      None
    },
  )
  assert_eq(weapon_digit(groups, 11), None)
}
