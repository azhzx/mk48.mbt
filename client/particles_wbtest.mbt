///|
test "particle emission phase uses f64 multiplication after f32 SUB_STEPS" {
  let rate : Float = 10.0
  let time : Float = 0.010981690138578415
  assert_eq(emission_amount(rate, time, 0.05), 0)
  assert_eq(emission_amount(rate, time, 0.0), 0)
}

///|
test "particle shader integrates drag and quadratic wind" {
  let p = Particle::new(
    @com.Vec2::new(3.0, 4.0),
    @com.Vec2::new(2.0, -1.0),
    1.0,
    1.0,
    1.0,
    0.0,
    0.0,
  )
  let expected = @com.Vec2::new(3.0, 4.0) +
    @com.Vec2::new(2.0, -1.0).mul_float(
      (1.0 - @math.powf(0.25, 0.5)) * 0.721347520444,
    ) +
    @com.Vec2::new(2.0, 1.0).mul_float(0.25)
  assert_eq(p.position_at(0.5, @com.Vec2::new(2.0, 1.0)), expected)
}

///|
test "particle lifespan is 1.25 seconds" {
  let p = Particle::new(
    @com.Vec2::zero(),
    @com.Vec2::zero(),
    1.0,
    1.0,
    1.0,
    4.0,
    0.0,
  )
  assert_false(p.expired(5.249))
  assert_true(p.expired(5.25))
}

///|
test "shell trail endpoints use current velocity one tick backward" {
  let pos = @com.Vec2::new(10.0, 4.0)
  let vel = @com.Vec2::new(20.0, -5.0)
  let (start, end) = shell_trail_endpoints(pos, vel)
  assert_eq(end, pos)
  assert_eq(start, @com.Vec2::new(8.0, 4.5))
}

///|
test "shell trail alpha fades over one second and follows weather wind" {
  assert_true((trail_alpha(0.0) - 0.05).abs() < 0.0001)
  assert_true(trail_alpha(1.0).abs() < 0.0001)
  assert_eq(
    trail_wind_offset(@com.Vec2::new(7.0, 1.5), 0.4),
    @com.Vec2::new(2.8, 0.6),
  )
}

///|
test "particle layer altitude selectors are disjoint" {
  let particles = ParticleSystem::new()
  particles.particles.push(
    Particle::new(@com.Vec2::zero(), @com.Vec2::zero(), 1.0, 1.0, 1.0, 0.0, 0.0),
  )
  particles.particles.push(
    Particle::new(
      @com.Vec2::zero(),
      @com.Vec2::zero(),
      1.0,
      1.0,
      1.0,
      0.0,
      30.0,
    ),
  )
  assert_eq(particles.count_at(Some(@com.altitude_zero)), 1)
  assert_eq(particles.count_at(Some(@com.Altitude::from_whole_meters(30))), 1)
  assert_eq(particles.count_at(None), 2)
}

///|
test "particle emission is capped at 100 and ignores negative rates" {
  assert_eq(emission_amount(10000.0, 0.2, 1.0), 100)
  assert_eq(emission_amount(-100.0, 0.2, 1.0), 0)
}

///|
test "wake emission requires motion and includes side wake for surface boats" {
  let data = @com.EntityType::Bismarck.data()
  let stopped = ParticleSystem::new()
  stopped.emit_wakes(data, @com.Transform::new(), @com.altitude_zero, 0.0, 0.1)
  assert_eq(stopped.count(), 0)
  let transform = @com.Transform::new()
  transform.velocity = @com.Velocity::from_mps(20.0)
  let amount = emission_amount(data.width * 6.0 + 40.0, 0.0, 0.1)
  let moving = ParticleSystem::new()
  moving.emit_wakes(data, transform, @com.altitude_zero, 0.0, 0.1)
  assert_eq(moving.count(), amount * 3)
}

///|
test "wake and exhaust emission paths are independent" {
  let data = @com.EntityType::Bismarck.data()
  let transform = @com.Transform::new()
  let amount = emission_amount(data.width * 6.0, 0.0, 0.1)
  let particles = ParticleSystem::new()
  particles.emit_wakes(data, transform, @com.altitude_zero, 0.0, 0.1)
  assert_eq(particles.count(), 0)
  particles.emit_exhausts(data, transform, @com.altitude_zero, 0.0, 0.1)
  assert_eq(particles.count(), amount * data.exhausts.length() * 2)
}

///|
test "submarine suppresses wake below cavitation threshold and starts above it" {
  let data = @com.EntityType::Golf.data()
  let altitude = @com.Altitude::from_whole_meters(-20)
  let low : @com.Transform = {
    position: @com.Vec2::zero(),
    direction: @com.angle_zero,
    velocity: @com.Velocity::from_mps(1.0),
  }
  let particles = ParticleSystem::new()
  particles.emit_wakes(data, low, altitude, 0.0, 0.1)
  assert_eq(particles.count(), 0)
  let high : @com.Transform = {
    position: @com.Vec2::zero(),
    direction: @com.angle_zero,
    velocity: data.cavitation_speed(altitude) + @com.velocity_unit,
  }
  particles.emit_wakes(data, high, altitude, 0.0, 0.1)
  assert_true(particles.count() > 0)
}
