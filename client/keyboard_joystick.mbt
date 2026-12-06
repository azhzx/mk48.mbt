///|
#derive(Eq, Debug)
pub(all) struct KeyboardJoystick {
  turn : Float
  throttle : Float
  stop : Bool
}

///|
pub fn KeyboardJoystick::new(
  turn : Float,
  throttle : Float,
  stop : Bool,
) -> KeyboardJoystick {
  { turn, throttle, stop, }
}

///|
pub fn keyboard_joystick(
  time : Float,
  w : Bool,
  arrow_up : Bool,
  s : Bool,
  arrow_down : Bool,
  a_since : Float?,
  arrow_left_since : Float?,
  d_since : Float?,
  arrow_right_since : Float?,
  stop : Bool,
) -> KeyboardJoystick? {
  let forward : Float = (if w || arrow_up { 1.0 } else { 0.0 }) -
    (if s || arrow_down { 1.0 } else { 0.0 })
  let left_since = earlier_key_time(a_since, arrow_left_since)
  let right_since = earlier_key_time(d_since, arrow_right_since)
  let left = match left_since {
    Some(pressed_at) => key_hold_gain(time - pressed_at)
    None => 0.0
  }
  let right = match right_since {
    Some(pressed_at) => key_hold_gain(time - pressed_at)
    None => 0.0
  }
  let turn = left - right
  if stop || forward != 0.0 || turn != 0.0 {
    Some({ turn, throttle: forward, stop, })
  } else {
    None
  }
}

///|
pub fn earlier_key_time(first : Float?, second : Float?) -> Float? {
  match (first, second) {
    (Some(a), Some(b)) => Some(a.min(b))
    (Some(a), None) => Some(a)
    (None, Some(b)) => Some(b)
    (None, None) => None
  }
}

///|
pub fn key_hold_gain(elapsed : Float) -> Float {
  @com.map_ranges(elapsed.max(0.0), 0.0, 1.0, 0.25, 1.0, true)
}

///|
pub fn key_down_since(timestamp_seconds : Double) -> Float? {
  if timestamp_seconds < 0.0 {
    None
  } else {
    Some(Float::from_double(timestamp_seconds))
  }
}

///|
pub fn keyboard_joystick_guidance(
  current_direction : @com.Angle,
  current_velocity : @com.Velocity,
  current_velocity_target : @com.Velocity,
  max_speed : Float,
  joystick : KeyboardJoystick,
) -> @com.Guidance {
  let direction_target = current_direction +
    @com.Angle::from_radians(0.5 * joystick.turn)
  let velocity_target = if joystick.stop {
    @com.velocity_zero
  } else if joystick.throttle.abs() > 0.05 {
    current_velocity +
    @com.Velocity::from_mps(0.25 * max_speed * joystick.throttle)
  } else {
    current_velocity_target
  }
  @com.Guidance::Guidance(direction_target~, velocity_target~)
}

///|
pub fn mouse_steering_velocity(
  velocity : @com.Velocity,
  reversing : Bool,
) -> @com.Velocity {
  if reversing {
    -velocity
  } else {
    velocity
  }
}

///|
pub fn mouse_steering_direction(
  current_direction : @com.Angle,
  mouse_direction : @com.Angle,
  reversing : Bool,
  stop : Bool,
) -> @com.Angle {
  let target = if reversing {
    mouse_direction + @com.angle_pi
  } else {
    mouse_direction
  }
  if stop {
    current_direction +
    (target - current_direction).clamp_magnitude(@com.Angle::from_radians(0.5))
  } else {
    target
  }
}

///|
pub fn combine_mouse_joystick_guidance(
  current_direction : @com.Angle,
  current_velocity : @com.Velocity,
  current_velocity_target : @com.Velocity,
  max_speed : Float,
  mouse_velocity : @com.Velocity,
  joystick : KeyboardJoystick?,
  mouse_direction : @com.Angle?,
  reversing : Bool,
) -> @com.Guidance {
  match (joystick, mouse_direction) {
    (Some(state), Some(direction)) => {
      let steering = mouse_steering_direction(
        current_direction,
        direction,
        reversing,
        state.stop,
      )
      let throttle = mouse_steering_velocity(mouse_velocity, reversing)
      if state.stop {
        @com.Guidance::Guidance(
          direction_target=steering,
          velocity_target=@com.velocity_zero,
        )
      } else {
        @com.Guidance::Guidance(
          direction_target=steering,
          velocity_target=throttle,
        )
      }
    }
    (Some(state), None) =>
      keyboard_joystick_guidance(
        current_direction, current_velocity, current_velocity_target, max_speed,
        state,
      )
    (None, Some(direction)) =>
      @com.Guidance::Guidance(
        direction_target=mouse_steering_direction(
          current_direction, direction, reversing, false,
        ),
        velocity_target=mouse_steering_velocity(mouse_velocity, reversing),
      )
    (None, None) =>
      @com.Guidance::Guidance(
        direction_target=current_direction,
        velocity_target=current_velocity_target,
      )
  }
}
