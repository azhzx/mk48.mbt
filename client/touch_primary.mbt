///|
struct PrimaryTouchState {
  mut active_id : Int32?
}

///|
pub fn PrimaryTouchState::new() -> PrimaryTouchState {
  { active_id: None, }
}

///|
pub fn PrimaryTouchState::begin(
  self : PrimaryTouchState,
  identifier : Int32,
) -> Unit {
  if self.active_id is None {
    self.active_id = Some(identifier)
  }
}

///|
pub fn PrimaryTouchState::end(
  self : PrimaryTouchState,
  identifier : Int32,
) -> Bool {
  match self.active_id {
    Some(active) if active == identifier => {
      self.active_id = None
      true
    }
    _ => false
  }
}

///|
pub fn PrimaryTouchState::is_active(self : PrimaryTouchState) -> Bool {
  self.active_id is Some(_)
}

///|
pub fn PrimaryTouchState::reset(self : PrimaryTouchState) -> Unit {
  self.active_id = None
}

///|
pub fn touch_event_targets_canvas(is_canvas_target : Bool) -> Bool {
  is_canvas_target
}

///|
struct PrimaryTouchInput {
  mut active_id : Int32?
  mut down_at : Double
  mut pending_click : Bool
}

///|
pub fn PrimaryTouchInput::new() -> PrimaryTouchInput {
  { active_id: None, down_at: 0.0, pending_click: false, }
}

///|
pub fn PrimaryTouchInput::begin(
  self : PrimaryTouchInput,
  identifier : Int32,
  time : Double,
) -> Unit {
  if self.active_id is None {
    self.active_id = Some(identifier)
    self.down_at = time
    self.pending_click = false
  }
}

///|
pub fn PrimaryTouchInput::end(
  self : PrimaryTouchInput,
  identifier : Int32,
  time : Double,
) -> Bool {
  match self.active_id {
    Some(active) if active == identifier => {
      let is_click = time <= self.down_at + 0.180
      self.active_id = None
      self.pending_click = is_click
      is_click
    }
    _ => false
  }
}

///|
pub fn PrimaryTouchInput::is_held(
  self : PrimaryTouchInput,
  time : Double,
) -> Bool {
  match self.active_id {
    Some(_) => time > self.down_at + 0.180
    None => false
  }
}

///|
pub fn PrimaryTouchInput::take_click(self : PrimaryTouchInput) -> Bool {
  let result = self.pending_click
  self.pending_click = false
  result
}

///|
pub fn PrimaryTouchInput::reset(self : PrimaryTouchInput) -> Unit {
  self.active_id = None
  self.pending_click = false
}

///|
pub fn primary_touch_is_held(
  active : Bool,
  down_at_ms : Double,
  now_ms : Double,
) -> Bool {
  active && now_ms - down_at_ms > 180.0
}

///|
pub fn left_click_is_accepted(
  mouse_click : Bool,
  touch_click : Bool,
  primary_left_was_overridden : Bool,
) -> Bool {
  mouse_click || (touch_click && !primary_left_was_overridden)
}
