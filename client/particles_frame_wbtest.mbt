///|
test "one rendered effects update expires particles using render time" {
  let sea = ParticleSystem::new()
  let air = ParticleSystem::new()
  let trails = ShellTrailStore::new()
  sea.particles.push(
    Particle::new(@com.Vec2::zero(), @com.Vec2::zero(), 1.0, 1.0, 1.0, 0.0, 0.0),
  )
  update_effects_for_frame([], sea, air, trails, 1.25, 0.0)
  assert_eq(sea.count(), 0)
}

///|
test "frame delta greater than catch-up simulation emits one rate amount" {
  let rate : Float = 10.0
  let frame_delta = emission_delta_for_frame(0.35)
  assert_eq(emission_amount(rate, 0.2, frame_delta), 3)
}

///|
test "one effects update applies shell contact and expires removed shell trails" {
  let store = ShellTrailStore::new()
  let sea = ParticleSystem::new()
  let air = ParticleSystem::new()
  let mut shell_type : @com.EntityType? = None
  for entity_type in @com.EntityType::all() {
    if shell_type is None &&
      entity_type.data().sub_kind is @com.EntitySubKind::Shell {
      shell_type = Some(entity_type)
    }
  }
  let shell = @sim.Entity::new(shell_type.unwrap(), None)
  shell.transform.position = @com.Vec2::new(10.0, 20.0)
  shell.transform.velocity = @com.Velocity::from_mps(30.0)
  let contact = @sim.Contact::new(shell, true, true, true)
  update_effects_for_frame([contact], sea, air, store, 0.35, 0.05)
  assert_eq(store.count(), 1)
  let trail = store.get(contact.id()).unwrap()
  assert_eq(
    trail.line_endpoints(0.35, @com.Vec2::zero()).1,
    shell.transform.position,
  )
  update_effects_for_frame([], sea, air, store, 1.36, 0.0)
  assert_eq(store.count(), 0)
}
