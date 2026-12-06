///|
test "Kodiak accepts only left middle and right DOM mouse buttons" {
  assert_eq(standard_mouse_button(0), Some(0))
  assert_eq(standard_mouse_button(1), Some(1))
  assert_eq(standard_mouse_button(2), Some(2))
  assert_eq(standard_mouse_button(3), None)
  assert_eq(standard_mouse_button(4), None)
  assert_eq(standard_mouse_button(-1), None)
}

///|
test "game context menu is suppressed without blocking HUD context menu" {
  assert_true(should_prevent_context_menu(true))
  assert_false(should_prevent_context_menu(false))
}
