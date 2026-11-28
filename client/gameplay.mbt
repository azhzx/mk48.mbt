// Enhanced gameplay features

///| Spawn AI bots for single player
pub fn GameState::spawn_bots(self : GameState, count : Int) -> Unit {
  for i = 0; i < count; i = i + 1 {
    let bot_id = @sim.PlayerId::bot(i + 1)
    let bot_tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(bot_id, None))
    self.world.players.insert(bot_id, bot_tuple)
    
    // Random bot level
    let level = (i % 7) + 1
    bot_tuple.set_score(@com.level_to_score(level))
    
    // Random bot type
    let boat_type = match i % 5 {
      0 => @com.EntityType::G5
      1 => @com.EntityType::Dreadnought
      2 => @com.EntityType::Battleship
      3 => @com.EntityType::Destroyer
      _ => @com.EntityType::G5
    }
    
    let spawn_cmd = @sim.SpawnCommand::{
      player_alias: Some("Bot{i + 1}"),
      entity_type: boat_type
    }
    
    let _ = self.world.apply_command(bot_id, @sim.CmdSpawn(spawn_cmd))
  }
}

///| Update bot AI
pub fn GameState::update_bots(self : GameState) -> Unit {
  // Simple bot AI: random movement
  for entry in self.world.players.iter() {
    let (player_id, _tuple) = entry
    if player_id.is_bot() {
      // Bots move randomly
      if self.world.rng.gen_bool(0.05) {
        let control = @sim.Control::{
          guidance: Some(@com.Guidance::Guidance(
            direction_target=self.world.rng.next_angle(),
            velocity_target=@com.Velocity::from_mps(8.0)
          )),
          submerge: false,
          aim_target: None,
          active: false,
          fire: if self.world.rng.gen_bool(0.02) { Some(0) } else { None },
          pay: false
        }
        let _ = self.world.apply_command(player_id, @sim.CmdControl(control))
      }
    }
  }
}