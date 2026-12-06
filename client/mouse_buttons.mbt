///|
pub fn standard_mouse_button(button : Int32) -> Int32? {
  if button >= 0 && button <= 2 {
    Some(button)
  } else {
    None
  }
}

///|
pub fn should_prevent_context_menu(target_is_game : Bool) -> Bool {
  target_is_game
}
