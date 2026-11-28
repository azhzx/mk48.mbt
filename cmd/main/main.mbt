///|
fn main {
  let world = @sim.World::with_terrain(5000.0, 42UL, @com.Terrain::new())
  let player_id = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(player_id, None))
  world.players.insert(player_id, tuple)
  let target_id = @sim.PlayerId::bot(1)
  let target_tuple = @sim.PlayerTuple::new(
    @sim.TempPlayer::new(target_id, None),
  )
  world.players.insert(target_id, target_tuple)
  target_tuple.set_score(@com.level_to_score(7))
  let tspawn = @sim.SpawnCommand::{
    player_alias: None,
    entity_type: @com.EntityType::Bismarck,
  }
  ignore(world.apply_command(target_id, @sim.Command::CmdSpawn(tspawn)))
  let spawn = @sim.SpawnCommand::{
    player_alias: None,
    entity_type: @com.EntityType::G5,
  }
  ignore(world.apply_command(player_id, @sim.Command::CmdSpawn(spawn)))
  let boat = match tuple.status() {
    @sim.Alive(entity_index=idx, aim_target=_) =>
      Some(world.entities.index(idx))
    _ => None
  }
  let target = match target_tuple.status() {
    @sim.Alive(entity_index=idx, aim_target=_) =>
      Some(world.entities.index(idx))
    _ => None
  }
  match (boat, target) {
    (Some(e), Some(t)) => {
      let torpedo = @sim.Entity::new(@com.EntityType::Type53, e.player)
      torpedo.transform.position = t.transform.position +
        @com.Vec2::new(-60.0, 0.0)
      torpedo.transform.direction = t.transform.direction + @com.angle_pi
      torpedo.transform.velocity = @com.Velocity::from_mps(14.0)
      torpedo.guidance.velocity_target = @com.Velocity::from_mps(14.0)
      torpedo.altitude = @com.altitude_zero
      world.add(torpedo)
      for __i = 0; __i < 200; __i = __i + 1 {
        world.update(@com.Ticks::from_repr(1))
        println("t=\{__i} hp=\{t.ticks.0}")
      }
    }
    _ => println("spawn failed")
  }
}
