///|
test "fairmile selects a torpedo toward an aim point" {
  let world = @sim.World::new(5000.0, 42UL)
  let id = world.add_bot(1)
  let mut fairmile : @com.EntityType? = None
  for t in @com.EntityType::all() {
    if t.to_name() == "FairmileD" {
      fairmile = Some(t)
    }
  }
  guard fairmile is Some(ftype) else { fail("missing FairmileD") }
  let cmd = @sim.CmdSpawn(@sim.SpawnCommand::{
    player_alias: None,
    entity_type: ftype,
  })
  ignore(world.apply_command(id, cmd))
  world.update(@com.Ticks::from_repr(1))
  let tuple = world.players.get(id).unwrap()
  guard tuple.is_alive() else { fail("bot did not spawn") }
  let view = world.get_player_view(tuple)
  let mut boat : @sim.Contact? = None
  for c in view.contacts() {
    if c.player_id() == Some(id) {
      boat = Some(c)
    }
  }
  guard boat is Some(contact) else { fail("no boat contact") }
  guard contact.entity_type() is Some(etype) else { fail("no type") }
  let sel = etype.data().armaments[0].entity_type
  let pos = contact.transform().position
  let dir = contact.transform().direction.to_vec()
  let aim = @com.Vec2::new(pos.x + dir.x * 300.0, pos.y + dir.y * 300.0)
  let index = find_best_armament(
    contact,
    aim,
    Some(sel),
    FireLimiter::new(),
    true,
  )
  assert_true(index is Some(_))
}
