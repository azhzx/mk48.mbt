// Input state management
// Port of mk48 client/src/settings.rs (input part)

///| Input state
pub struct InputState {
  pub mut forward : Bool
  pub mut backward : Bool
  pub mut turn_left : Bool
  pub mut turn_right : Bool
  pub mut fire_pressed : Bool
  pub mut spawn_pressed : Bool
  pub mut mouse_world_pos : @com.Vec2?
}

///| Create new input state
pub fn InputState::new() -> InputState {
  {
    forward: false,
    backward: false,
    turn_left: false,
    turn_right: false,
    fire_pressed: false,
    spawn_pressed: false,
    mouse_world_pos: None
  }
}

///| Reset frame-based inputs
pub fn InputState::reset_frame_inputs(self : InputState) -> Unit {
  self.fire_pressed = false
  self.spawn_pressed = false
}
