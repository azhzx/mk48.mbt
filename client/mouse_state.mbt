///|
pub const MOUSE_MAX_CLICK_TIME_SECS : Float = 0.180

///|
pub struct MouseButtonFrame {
  mut down_since : Float?
  mut pending_click : Bool
}

///|
pub fn MouseButtonFrame::new() -> MouseButtonFrame {
  { down_since: None, pending_click: false, }
}

///|
pub fn MouseButtonFrame::press(self : MouseButtonFrame, time : Float) -> Unit {
  self.pending_click = false
  if self.down_since is None {
    self.down_since = Some(time)
  }
}

///|
pub fn MouseButtonFrame::release(self : MouseButtonFrame, time : Float) -> Unit {
  match self.down_since {
    Some(start) =>
      self.pending_click = time <= start + MOUSE_MAX_CLICK_TIME_SECS
    None => self.pending_click = false
  }
  self.down_since = None
}

///|
pub fn MouseButtonFrame::is_down(self : MouseButtonFrame) -> Bool {
  self.down_since is Some(_)
}

///|
pub fn MouseButtonFrame::is_down_not_click(
  self : MouseButtonFrame,
  time : Float,
) -> Bool {
  match self.down_since {
    Some(start) => time > start + MOUSE_MAX_CLICK_TIME_SECS
    None => false
  }
}

///|
pub fn MouseButtonFrame::take_click(self : MouseButtonFrame) -> Bool {
  let clicked = self.pending_click
  self.pending_click = false
  clicked
}

///|
pub fn MouseButtonFrame::reset(self : MouseButtonFrame) -> Unit {
  self.down_since = None
  self.pending_click = false
}
