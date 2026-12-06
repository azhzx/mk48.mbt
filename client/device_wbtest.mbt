///|
test "mobile user-agent detection matches upstream platforms" {
  assert_true(
    is_mobile_user_agent(
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)",
    ),
  )
  assert_true(
    is_mobile_user_agent("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)"),
  )
  assert_true(is_mobile_user_agent("Mozilla/5.0 (Linux; Android 14; Pixel 8)"))
  assert_true(
    is_mobile_user_agent(
      "Mozilla/5.0 (iPod touch; CPU iPhone OS 15_0 like Mac OS X)",
    ),
  )
  assert_false(
    is_mobile_user_agent(
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15",
    ),
  )
}

///|
test "antialias defaults on except on mobile" {
  assert_true(default_antialias(false))
  assert_false(default_antialias(true))
}

///|
test "stored antialias preference overrides the platform default" {
  assert_true(selected_antialias("", false))
  assert_false(selected_antialias("", true))
  assert_false(selected_antialias("0", false))
  assert_true(selected_antialias("1", true))
}
