///|
test "keyboard joystick cancels opposing motion and ramps key hold steering" {
  let out = keyboard_joystick(
    0.4,
    true,
    false,
    true,
    false,
    Some(0.0),
    None,
    None,
    None,
    false,
  ).unwrap()
  assert_eq(out.throttle, 0.0)
  assert_true((out.turn - 0.55).abs() < 0.0001)
  let one_second = keyboard_joystick(
    1.0,
    false,
    false,
    false,
    false,
    None,
    None,
    None,
    Some(0.0),
    false,
  ).unwrap()
  assert_eq(one_second.turn, -1.0)
}

///|
test "keyboard joystick combines aliases and supports stop" {
  let aliases = keyboard_joystick(
    0.3,
    false,
    true,
    false,
    false,
    None,
    Some(0.2),
    None,
    Some(0.25),
    false,
  ).unwrap()
  assert_true((aliases.turn - 0.0375).abs() < 0.0001)
  assert_eq(aliases.throttle, 1.0)
  let stop = keyboard_joystick(
    0.5,
    false,
    false,
    false,
    false,
    None,
    None,
    None,
    None,
    true,
  ).unwrap()
  assert_true(stop.stop)
  assert_eq(stop.turn, 0.0)
  assert_eq(stop.throttle, 0.0)
}

///|
test "keyboard joystick guidance adds acceleration from current transform velocity" {
  let state = KeyboardJoystick::new(0.5, -1.0, false)
  let guidance = keyboard_joystick_guidance(
    @com.angle_zero,
    @com.Velocity::from_mps(10.0),
    @com.velocity_zero,
    20.0,
    state,
  )
  assert_true((guidance.direction_target.to_radians() - 0.25).abs() < 0.001)
  assert_eq(guidance.velocity_target, @com.Velocity::from_mps(5.0))
  let stop = keyboard_joystick_guidance(
    @com.angle_zero,
    @com.Velocity::from_mps(10.0),
    @com.velocity_zero,
    20.0,
    KeyboardJoystick::new(0.5, 1.0, true),
  )
  assert_eq(stop.velocity_target, @com.velocity_zero)
}

///|
test "mouse-only reverse guidance negates cursor throttle velocity" {
  let current = @com.angle_zero
  let speed = @com.Velocity::from_mps(12.0)
  let guidance = combine_mouse_joystick_guidance(
    current,
    @com.Velocity::from_mps(8.0),
    @com.velocity_zero,
    20.0,
    speed,
    None,
    Some(@com.Angle::from_radians(1.0)),
    true,
  )
  assert_true(guidance.velocity_target.to_mps() < 0.0)
}

///|
test "mouse hold overrides joystick guidance and stop limits turn" {
  let current = @com.angle_zero
  let joystick = KeyboardJoystick::new(-1.0, 1.0, false)
  let result = combine_mouse_joystick_guidance(
    current,
    @com.Velocity::from_mps(8.0),
    @com.velocity_zero,
    20.0,
    @com.Velocity::from_mps(13.0),
    Some(joystick),
    Some(@com.Angle::from_radians(1.0)),
    true,
  )
  assert_eq(
    result.direction_target,
    @com.Angle::from_radians(1.0) + @com.angle_pi,
  )
  assert_true(result.velocity_target.to_mps() < 0.0)
  let stopped = combine_mouse_joystick_guidance(
    current,
    @com.Velocity::from_mps(8.0),
    @com.velocity_zero,
    20.0,
    @com.Velocity::from_mps(13.0),
    Some(KeyboardJoystick::new(0.0, 1.0, true)),
    Some(@com.Angle::from_radians(1.0)),
    false,
  )
  assert_true((stopped.direction_target.to_radians() - 0.5).abs() < 0.001)
  assert_eq(stopped.velocity_target, @com.velocity_zero)
}

///|
test "keyboard joystick remains guidance when no mouse control is held" {
  let current = @com.angle_zero
  let joystick = KeyboardJoystick::new(0.5, 0.0, false)
  let result = combine_mouse_joystick_guidance(
    current,
    @com.Velocity::from_mps(8.0),
    @com.Velocity::from_mps(12.0),
    20.0,
    @com.velocity_zero,
    Some(joystick),
    None,
    false,
  )
  assert_true((result.direction_target.to_radians() - 0.25).abs() < 0.001)
  assert_eq(result.velocity_target, @com.Velocity::from_mps(12.0))
}

///|
test "keyboard joystick emits no guidance when every movement key is up" {
  assert_eq(
    keyboard_joystick(
      2.0,
      false,
      false,
      false,
      false,
      None,
      None,
      None,
      None,
      false,
    ),
    None,
  )
}

///|
test "missing key timestamp uses the numeric sentinel instead of an Option ABI" {
  assert_eq(key_down_since(-1.0), None)
  assert_eq(key_down_since(0.0), Some(0.0))
  assert_eq(key_down_since(1.25), Some(1.25))
}
