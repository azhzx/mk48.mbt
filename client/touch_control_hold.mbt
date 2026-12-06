///|
/// Effective left-touch hold timer; an active right touch overrides it.
pub struct TouchControlHoldState {
  mut primary_down_at_ms : Double?
  mut right_overrode_primary : Bool
  mut primary_left_override_pending : Bool
}

///|
pub fn TouchControlHoldState::new() -> TouchControlHoldState {
  {
    primary_down_at_ms: None,
    right_overrode_primary: false,
    primary_left_override_pending: false,
  }
}

///|
pub fn TouchControlHoldState::update(
  self : TouchControlHoldState,
  primary_active : Bool,
  right_active : Bool,
  primary_down_at_ms : Double,
  now_ms : Double,
) -> Bool {
  if right_active {
    self.primary_down_at_ms = None
    self.right_overrode_primary = primary_active
    self.primary_left_override_pending = self.primary_left_override_pending ||
      primary_active
    true
  } else if primary_active {
    match self.primary_down_at_ms {
      Some(down_at) => now_ms - down_at > 180.0
      None => {
        let down_at = if self.right_overrode_primary {
          now_ms
        } else {
          primary_down_at_ms
        }
        self.primary_down_at_ms = Some(down_at)
        self.right_overrode_primary = false
        now_ms - down_at > 180.0
      }
    }
  } else {
    self.primary_down_at_ms = None
    self.right_overrode_primary = false
    false
  }
}

///|
pub fn TouchControlHoldState::primary_left_was_overridden(
  self : TouchControlHoldState,
) -> Bool {
  self.primary_left_override_pending
}

///|
pub fn TouchControlHoldState::take_primary_left_override(
  self : TouchControlHoldState,
) -> Bool {
  let result = self.primary_left_override_pending
  self.primary_left_override_pending = false
  result
}

///|
pub fn TouchControlHoldState::mark_primary_override(
  self : TouchControlHoldState,
) -> Unit {
  self.primary_left_override_pending = true
}
