///|
test "an unrelated finger ending does not clear primary touch" {
  let touch = PrimaryTouchState::new()
  touch.begin(10)
  touch.begin(20)
  assert_false(touch.end(20))
  assert_true(touch.is_active())
  assert_true(touch.end(10))
  assert_false(touch.is_active())
}

///|
test "focus reset releases a stale primary touch identifier" {
  let touch = PrimaryTouchState::new()
  touch.begin(17)
  touch.reset()
  assert_false(touch.is_active())
  touch.begin(23)
  assert_true(touch.end(23))
}

///|
test "first finger owns primary touch until it ends" {
  let touch = PrimaryTouchState::new()
  touch.begin(7)
  touch.begin(8)
  assert_false(touch.end(8))
  assert_true(touch.end(7))
  touch.begin(8)
  assert_true(touch.end(8))
}

///|
test "touch handling captures only events originating on the game canvas" {
  assert_true(touch_event_targets_canvas(true))
  assert_false(touch_event_targets_canvas(false))
}

///|
test "primary touch release at 180ms counts as a click but long release does not" {
  let touch = PrimaryTouchInput::new()
  touch.begin(7, 4.0)
  assert_true(touch.end(7, 4.18))
  let click = touch.take_click()
  assert_true(click)
  touch.begin(8, 9.0)
  assert_false(touch.end(8, 9.181))
  assert_false(touch.take_click())
}

///|
test "long primary touch becomes held only after the strict threshold" {
  let touch = PrimaryTouchInput::new()
  touch.begin(11, 2.0)
  assert_false(touch.is_held(2.18))
  assert_true(touch.is_held(2.1801))
}

///|
test "ending a secondary finger leaves primary touch duration intact" {
  let touch = PrimaryTouchInput::new()
  touch.begin(20, 3.0)
  assert_false(touch.end(21, 3.1))
  assert_true(touch.is_held(3.181))
  assert_false(touch.end(20, 3.181))
}

///|
test "touch click tap is consumable once without interfering with held duration" {
  let touch = PrimaryTouchInput::new()
  touch.begin(7, 1.0)
  assert_false(touch.is_held(1.18))
  assert_true(touch.end(7, 1.18))
  assert_true(touch.take_click())
  assert_false(touch.take_click())
}

///|
test "touch long hold does not turn into click on release" {
  let touch = PrimaryTouchInput::new()
  touch.begin(8, 2.0)
  assert_true(touch.is_held(2.1801))
  assert_false(touch.end(8, 2.1801))
  assert_false(touch.take_click())
}

///|
test "touch focus reset clears pending tap and active control" {
  let touch = PrimaryTouchInput::new()
  touch.begin(9, 3.0)
  touch.reset()
  assert_false(touch.is_held(4.0))
  assert_false(touch.take_click())
}

///|
test "stationary primary touch becomes held after strict threshold" {
  assert_false(primary_touch_is_held(true, 500.0, 680.0))
  assert_true(primary_touch_is_held(true, 500.0, 680.01))
}

///|
test "touch hold starts from primary DOM timestamp and resets after right takeover" {
  let state = TouchControlHoldState::new()
  assert_false(state.update(true, false, 0.0, 0.0))
  assert_false(state.update(true, false, 0.0, 180.0))
  assert_true(state.update(true, false, 0.0, 180.01))
  assert_true(state.update(true, true, 0.0, 190.0))
  assert_true(state.update(true, true, 0.0, 191.0))
  assert_false(state.update(true, false, 0.0, 200.0))
  assert_false(state.update(true, false, 0.0, 380.0))
  assert_true(state.update(true, false, 0.0, 380.01))
  assert_false(state.update(false, false, 0.0, 382.0))
}

///|
test "physical click survives but overridden touch tap does not" {
  assert_true(left_click_is_accepted(true, false, true))
  assert_true(left_click_is_accepted(false, true, false))
  assert_false(left_click_is_accepted(false, true, true))
}

///|
test "touch hold state remembers and consumes a primary override while right survives" {
  let state = TouchControlHoldState::new()
  assert_false(state.primary_left_was_overridden())
  state.mark_primary_override()
  assert_true(state.primary_left_was_overridden())
  ignore(state.update(false, false, 0.0, 20.0))
  assert_true(state.primary_left_was_overridden())
  assert_true(state.take_primary_left_override())
  assert_false(state.primary_left_was_overridden())
}

///|
test "a batched right-touch start/end does not retain the prior left hold" {
  let state = TouchControlHoldState::new()
  assert_true(state.update(true, false, 0.0, 181.0))
  assert_true(state.update(true, true, 0.0, 181.0))
  assert_false(state.update(true, false, 0.0, 181.0))
  assert_false(state.update(true, false, 0.0, 361.0))
  assert_true(state.update(true, false, 0.0, 361.01))
}

///|
test "ordered raw override facts persist to touch-click consumption" {
  let state = TouchControlHoldState::new()
  state.mark_primary_override()
  assert_true(state.take_primary_left_override())
  assert_false(state.primary_left_was_overridden())
}
