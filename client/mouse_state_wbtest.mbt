///|
test "Kodiak click release boundary is 180 milliseconds inclusive" {
  let fast = MouseButtonFrame::new()
  fast.press(2.0)
  fast.release(2.18)
  assert_true(fast.take_click())
  assert_false(fast.take_click())
  let long = MouseButtonFrame::new()
  long.press(2.0)
  long.release(2.181)
  assert_false(long.take_click())
}

///|
test "Kodiak held control begins strictly after 180 milliseconds" {
  let button = MouseButtonFrame::new()
  button.press(1.0)
  assert_false(button.is_down_not_click(1.18))
  assert_true(button.is_down_not_click(1.1801))
  assert_true(button.is_down())
}

///|
test "repeated press preserves original hold start" {
  let button = MouseButtonFrame::new()
  button.press(1.0)
  button.press(1.1)
  assert_true(button.is_down_not_click(1.181))
}

///|
test "release without down and reset never synthesize clicks" {
  let button = MouseButtonFrame::new()
  button.release(3.0)
  assert_false(button.take_click())
  button.press(3.0)
  button.reset()
  assert_false(button.is_down())
  assert_false(button.take_click())
}

///|
test "new press replaces an unconsumed click with down state" {
  let button = MouseButtonFrame::new()
  button.press(1.0)
  button.release(1.1)
  button.press(1.2)
  assert_false(button.take_click())
  assert_true(button.is_down())
  button.release(1.25)
  assert_true(button.take_click())
}

///|
test "fast click and hold timing match Kodiak boundaries" {
  let button = MouseButtonFrame::new()
  button.press(4.0)
  assert_false(button.is_down_not_click(4.1))
  button.release(4.1)
  assert_true(button.take_click())
}
