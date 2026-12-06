///|
pub fn emission_delta_for_frame(dt : Double) -> Float {
  Float::from_double(dt).max(0.0)
}

///|
pub fn update_effects_for_frame(
  contacts : Array[@sim.Contact],
  sea_particles : ParticleSystem,
  air_particles : ParticleSystem,
  shell_trails : ShellTrailStore,
  render_time : Float,
  delta : Float,
) -> Unit {
  shell_trails.begin_render(render_time)
  for contact in contacts {
    if contact.entity_type() is Some(entity_type) {
      let data = entity_type.data()
      if data.sub_kind is Shell {
        let transform = contact.transform()
        let velocity = transform.direction
          .to_vec()
          .mul_float(transform.velocity.to_mps())
        let (start, end) = shell_trail_endpoints(transform.position, velocity)
        shell_trails.update(
          contact.id(),
          start,
          end,
          render_time - delta,
          render_time,
          data.width * 2.0,
        )
      } else {
        match contact.altitude().is_airborne() {
          true =>
            air_particles.emit_wakes(
              data,
              contact.transform(),
              contact.altitude(),
              render_time,
              delta,
            )
          false =>
            sea_particles.emit_wakes(
              data,
              contact.transform(),
              contact.altitude(),
              render_time,
              delta,
            )
        }
      }
      air_particles.emit_exhausts(
        data,
        contact.transform(),
        contact.altitude(),
        render_time,
        delta,
      )
    }
  }
  shell_trails.finish_render(render_time)
  sea_particles.update(render_time)
  air_particles.update(render_time)
}

///|
pub struct MuzzleTracker {
  reloads : Map[Int32, Array[Int32]]
}

///|
pub fn MuzzleTracker::new() -> MuzzleTracker {
  { reloads: Map([]), }
}

///|
/// Emits muzzle-flash particles when an armament's reload goes from zero to
/// non-zero, mirroring upstream interpolated_contact.rs.
pub fn MuzzleTracker::update(
  self : MuzzleTracker,
  contacts : Array[@sim.Contact],
  sea_particles : ParticleSystem,
  air_particles : ParticleSystem,
  time : Float,
) -> Int32 {
  let seen : Map[Int32, Unit] = Map([])
  let mut emitted = 0
  for c in contacts {
    if c.entity_type() is None {
      continue
    }
    if !c.is_boat() {
      continue
    }
    let id = c.id().id
    let reloads = c.reloads()
    let data = c.data()
    let prev = self.reloads.get(id)
    if prev is Some(pr) &&
      pr.length() == reloads.length() &&
      reloads.length() > 0 {
      let fa = FixedArray::from_array(c.turrets())
      if fa.length() == data.turrets.length() {
        let submerged = c.altitude().is_submerged()
        let t0 = c.transform()
        let boat_vel = t0.direction.to_vec().mul_float(t0.velocity.to_mps())
        for i = 0; i < reloads.length(); i = i + 1 {
          if i < data.armaments.length() && pr[i] == 0 && reloads[i].0 > 0 {
            let arm = data.armaments[i]
            let ad = arm.entity_type.data()
            let sub = ad.sub_kind
            if sub
              is (@com.EntitySubKind::Shell
              | @com.EntitySubKind::Rocket
              | @com.EntitySubKind::RocketTorpedo
              | @com.EntitySubKind::Missile) {
              let at = t0 + data.armament_transform(fa, i)
              let dir = if arm.vertical {
                @com.Vec2::zero()
              } else {
                at.direction.to_vec()
              }
              let perp = @com.Vec2::new(-dir.y, dir.x)
              let mut fwd : Float = Float::from_double(0.5) * ad.speed.to_mps()
              if fwd > Float::from_double(100.0) {
                fwd = Float::from_double(100.0)
              }
              let mut radius : Float = ad.width * Float::from_double(5.0)
              if radius < Float::from_double(1.0) {
                radius = Float::from_double(1.0)
              }
              if radius > Float::from_double(3.0) {
                radius = Float::from_double(3.0)
              }
              let offset : Float = Float::from_double(2.0)
              let amount : Int32 = 10
              for k = 0; k < amount; k = k + 1 {
                let frac = Float::from_int(k) / Float::from_int(amount)
                let jitter = Float::from_double(
                    @math.sin(Float::from_int(k).to_double() * 2.4),
                  ) *
                  (Float::from_double(0.15) * fwd)
                let particle = Particle::new(
                  at.position + dir.mul_float(offset),
                  boat_vel + dir.mul_float(fwd * frac) + perp.mul_float(jitter),
                  -1.0,
                  radius,
                  1.0,
                  time,
                  c.altitude().to_meters(),
                )
                emitted = emitted + 1
                if submerged {
                  sea_particles.add(particle)
                } else {
                  air_particles.add(particle)
                }
              }
            }
          }
        }
      }
    }
    let arr : Array[Int32] = []
    for r in reloads {
      arr.push(r.0)
    }
    self.reloads[id] = arr
    seen[id] = ()
  }
  let stale : Array[Int32] = []
  for entry in self.reloads {
    let (k, _) = entry
    if seen.get(k) is None {
      stale.push(k)
    }
  }
  for k in stale {
    self.reloads.remove(k)
  }
  emitted
}
