// JS/ESM bridge for the browser build.
// `moon build --target js` emits these as real ES module exports, so the web
// client can drive the MoonBit simulation instead of a JS copy of it.

///|
pub fn probe() -> String {
  let world = @sim.World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let pid = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(pid, None))
  world.players.insert(pid, tuple)
  let spawn : @sim.SpawnCommand = {
    player_alias: Some("Probe"),
    entity_type: @com.EntityType::G5,
  }
  ignore(world.apply_command(pid, @sim.Command::CmdSpawn(spawn)))
  for i = 0; i < 100; i = i + 1 {
    world.update(@com.Ticks::from_repr(1))
  }
  let n = world.entities.iter_all().length()
  "probe ok entities=" + n.to_string()
}
