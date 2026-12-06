// SPDX-License-Identifier: AGPL-3.0-or-later
// Port of upstream client/src/particle.rs and deterministic client emission rules.
// RNG deliberately uses a local fixed seed; exact thread_rng sequence is not portable.

///|
pub const PARTICLE_LIFESPAN : Float = 1.25

///|
pub struct Particle {
  position : @com.Vec2
  velocity : @com.Vec2
  color : Float
  radius : Float
  smoothness : Float
  created : Float
  altitude : Float
}

///|
pub struct ParticleSystem {
  mut particles : Array[Particle]
  mut sea_state : UInt64
  mut air_state : UInt64
}

///|
pub fn ParticleSystem::new() -> ParticleSystem {
  {
    particles: [],
    sea_state: 0x9E3779B97F4A7C15UL,
    air_state: 0xD1B54A32D192ED03UL,
  }
}

///|
pub fn Particle::new(
  position : @com.Vec2,
  velocity : @com.Vec2,
  color : Float,
  radius : Float,
  smoothness : Float,
  created : Float,
  altitude : Float,
) -> Particle {
  { position, velocity, color, radius, smoothness, created, altitude, }
}

///|
pub fn Particle::expired(self : Particle, time : Float) -> Bool {
  time - self.created >= PARTICLE_LIFESPAN
}

///|
pub fn Particle::position_at(
  self : Particle,
  time : Float,
  wind : @com.Vec2,
) -> @com.Vec2 {
  let age = (time - self.created).max(0.0)
  let drag : Float = (1.0 - @math.powf(0.25, age)) * 0.721347520444
  self.position + self.velocity.mul_float(drag) + wind.mul_float(age * age)
}

///|
pub fn ParticleSystem::count(self : ParticleSystem) -> Int32 {
  self.particles.length()
}

///|
pub fn ParticleSystem::count_at(
  self : ParticleSystem,
  altitude : @com.Altitude?,
) -> Int32 {
  let mut count = 0
  for particle in self.particles {
    if altitude is None || particle.altitude == altitude.unwrap().to_meters() {
      count += 1
    }
  }
  count
}

///|
pub fn ParticleSystem::snapshot(self : ParticleSystem) -> Array[Particle] {
  let out : Array[Particle] = []
  for p in self.particles {
    out.push(p)
  }
  out
}

///|
pub fn ParticleSystem::csv(
  self : ParticleSystem,
  altitude : @com.Altitude?,
) -> String {
  let out = StringBuilder()
  let altitude_meters = match altitude {
    Some(a) => a.to_meters()
    None => 0.0
  }
  let mut first = true
  for particle in self.particles {
    if altitude is Some(_) && particle.altitude != altitude_meters {
      continue
    }
    if !first {
      out.write_string(",")
    }
    first = false
    out.write_string(
      "\{particle.position.x},\{particle.position.y},\{particle.velocity.x},\{particle.velocity.y},\{particle.color},\{particle.radius},\{particle.smoothness},\{particle.created}",
    )
  }
  out.to_string()
}

///|
pub fn ParticleSystem::add(self : ParticleSystem, particle : Particle) -> Unit {
  if self.particles.length() < 4096 {
    self.particles.push(particle)
  }
}

///|
pub fn ParticleSystem::update(self : ParticleSystem, time : Float) -> Unit {
  let alive : Array[Particle] = []
  for particle in self.particles {
    if !particle.expired(time) {
      alive.push(particle)
    }
  }
  self.particles = alive
}

///|
pub fn emission_amount(
  per_second : Float,
  time : Float,
  delta : Float,
) -> Int32 {
  let sub_steps_f32 : Float = 1000.0 * Float::from_double(@math.PI)
  let phase_value = time.to_double() * sub_steps_f32.to_double()
  let phase : Float = Float::from_double(phase_value - phase_value.floor())
  (delta * per_second + phase).floor().max(0.0).to_int().min(100)
}

///|
fn next_unit(state : UInt64) -> (UInt64, Float) {
  let next = state ^ (state << 13)
  let next = next ^ (next >> 7)
  let next = next ^ (next << 17)
  let sample : Float = Float::from_double(
    (next & 0xFFFFFFUL).to_double() / 16777216.0,
  )
  (next, sample)
}

///|
fn next_signed(state : UInt64) -> (UInt64, Float) {
  let (next, sample) = next_unit(state)
  (next, sample - 0.5)
}

///|
fn perpendicular(v : @com.Vec2) -> @com.Vec2 {
  @com.Vec2::new(-v.y, v.x)
}

///|
pub fn ParticleSystem::emit_wakes(
  self : ParticleSystem,
  data : @com.EntityData,
  transform : @com.Transform,
  altitude : @com.Altitude,
  time : Float,
  delta : Float,
) -> Unit {
  let speed = transform.velocity.to_mps()
  let amount = emission_amount(data.width * 6.0 + speed * 2.0, time, delta)
  if amount == 0 {
    return
  }
  let direction = transform.direction.to_vec()
  let tangent = perpendicular(direction)
  let can_emit_wake = transform.velocity != @com.velocity_zero &&
    (
      data.sub_kind != Submarine ||
      transform.velocity > data.cavitation_speed(altitude)
    )
  let spread : Float = if !altitude.is_airborne() {
    0.16
  } else if data.kind is Aircraft {
    0.08
  } else if data.kind is Weapon &&
    (data.sub_kind is Rocket || data.sub_kind is RocketTorpedo) {
    0.08
  } else {
    0.04
  }
  if can_emit_wake {
    let start = transform.position
    let end = start + direction.mul_float(speed * delta)
    let inv_amount : Float = 1.0 / Float::from_int(amount)
    for i = 0; i < amount; i = i + 1 {
      let (state, random) = next_signed(self.sea_state)
      self.sea_state = state
      let position = start.lerp(end, Float::from_int(i) * inv_amount) -
        direction.mul_float(data.length * 0.485) +
        tangent.mul_float(data.width * random * 0.25)
      let velocity = direction.mul_float(speed * 0.75) +
        tangent.mul_float(speed * random * spread)
      self.particles.push(
        Particle::new(
          position,
          velocity,
          1.0,
          1.0,
          1.0,
          time,
          if altitude.is_airborne() {
            30.0
          } else {
            0.0
          },
        ),
      )
    }
    if data.kind is Boat &&
      !(data.sub_kind is Submarine) &&
      altitude == @com.altitude_zero {
      for i = 0; i < amount * 2; i = i + 1 {
        let (state, random) = next_signed(self.sea_state)
        self.sea_state = state
        let r = random - 0.1
        let (state, side_random) = next_unit(state)
        self.sea_state = state
        let side : Float = if side_random < 0.5 { -1.0 } else { 1.0 }
        let position = start +
          direction.mul_float(data.length * r * 0.5) +
          tangent.mul_float(data.width * side * 0.3)
        let velocity = direction.mul_float(speed * 0.1) +
          tangent.mul_float((spread + data.width * 0.01) * speed * side)
        self.particles.push(
          Particle::new(position, velocity, 1.0, 1.0, 1.0, time, 0.0),
        )
      }
    }
  }
}

///|
pub fn ParticleSystem::emit_exhausts(
  self : ParticleSystem,
  data : @com.EntityData,
  transform : @com.Transform,
  altitude : @com.Altitude,
  time : Float,
  delta : Float,
) -> Unit {
  if altitude.is_submerged() {
    return
  }
  let speed = transform.velocity.to_mps()
  let amount = emission_amount(data.width * 6.0 + speed * 2.0, time, delta)
  if amount == 0 {
    return
  }
  let direction = transform.direction.to_vec()
  let tangent = perpendicular(direction)
  for exhaust in data.exhausts {
    for i = 0; i < amount * 2; i = i + 1 {
      let (state, rx) = next_signed(self.air_state)
      self.air_state = state
      let (state, ry) = next_signed(state)
      self.air_state = state
      let (state, _rz) = next_signed(state)
      self.air_state = state
      let position = transform.position +
        direction.mul_float(exhaust.position_forward) +
        tangent.mul_float(exhaust.position_side) +
        @com.Vec2::new(rx, ry).mul_float(1.5)
      let velocity = @com.Vec2::new(rx, ry).mul_float(6.0)
      let color : Float = if data.label == "Oil Platform" { -1.0 } else { 0.23 }
      self.particles.push(
        Particle::new(position, velocity, color, 1.0, 1.0, time, 30.0),
      )
    }
  }
}
