// Single-player demo mode
// Can be used for testing without a server

///| Run demo mode
pub fn run_demo() -> Unit {
  let world = @sim.World::new(5000.0, 42)
  
  // Create a player
  let player_id = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(player_id, None))
  world.players.insert(player_id, tuple)
  
  // Set score using PlayerTuple method
  tuple.set_score(@com.level_to_score(3))
  
  // Spawn player boat
  let spawn_cmd = @sim.SpawnCommand::{
    player_alias: Some("DemoPlayer"),
    entity_type: @com.EntityType::Dreadnought
  }
  let _ = world.apply_command(player_id, @sim.CmdSpawn(spawn_cmd))
  
  // Create some bots
  for i = 0; i < 5; i = i + 1 {
    let bot_id = @sim.PlayerId::bot(i + 1)
    let bot_tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(bot_id, None))
    world.players.insert(bot_id, bot_tuple)
    bot_tuple.set_score(@com.level_to_score((i % 7) + 1))
    
    let bot_spawn = @sim.SpawnCommand::{
      player_alias: Some("Bot{i}"),
      entity_type: @com.EntityType::G5
    }
    let _ = world.apply_command(bot_id, @sim.CmdSpawn(bot_spawn))
  }
  
  // Run simulation for 60 seconds (600 ticks at 10 TPS)
  for tick = 0; tick < 600; tick = tick + 1 {
    world.update(@com.Ticks::from_repr(1))
    
    // Simple bot AI would go here
    // For now, bots just drift
  }
  
  println("Demo simulation completed!")
}
