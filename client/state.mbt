// Client game state management
// Port of mk48 client/src/state.rs

///| Client game state
pub struct GameState {
  /// Local simulation world
  world : @sim.World
  /// Current player ID
  mut player_id : @sim.PlayerId?
  /// Camera
  camera : Camera
  /// Sprite batch
  sprites : SpriteBatch
  /// Current input state
  input : InputState
  /// Frame counter
  mut frame : Int
}

///| Create a new game state
pub fn GameState::new() -> GameState {
  let world = @sim.World::new(5000.0, 42) // 5km radius, seed 42
  {
    world,
    player_id: None,
    camera: Camera::new(),
    sprites: SpriteBatch::new(),
    input: InputState::new(),
    frame: 0
  }
}

///| Update game state
pub fn GameState::update(self : GameState, dt : Float) -> Unit {
  // Update world simulation
  let ticks = @com.Ticks::from_repr(1) // 1 tick per frame - use from_repr
  self.world.update(ticks)
  
  // Update camera to follow player
  match self.player_id {
    Some(pid) => {
      match @sim.get_player_boat(self.world, pid) {
        Some(entity) => {
          self.camera.lerp_to(entity.transform.position, 0.1)
        }
        None => ()
      }
    }
    None => ()
  }
  
  self.frame = self.frame + 1
}

///| Spawn player
pub fn GameState::spawn_player(self : GameState) -> Unit {
  let pid = @sim.PlayerId::human(1)
  let tuple = @sim.PlayerTuple::new(@sim.TempPlayer::new(pid, None))
  self.world.players.insert(pid, tuple)
  
  // Give some score to spawn as a decent boat
  tuple.set_score(@com.level_to_score(3))
  
  let spawn_cmd = @sim.SpawnCommand::{
    player_alias: Some("Player"),
    entity_type: @com.EntityType::Dreadnought
  }
  
  let _ = self.world.apply_command(pid, @sim.CmdSpawn(spawn_cmd))
  self.player_id = Some(pid)
}

///| Handle player input and send commands
pub fn GameState::handle_input(self : GameState) -> Unit {
  match self.player_id {
    Some(pid) => {
      if self.input.spawn_pressed {
        self.spawn_player()
        self.input.spawn_pressed = false
      }
      
      // Send control command based on input
      let control = @sim.Control::{
        guidance: if self.input.forward || self.input.backward || 
                     self.input.turn_left || self.input.turn_right {
          match @sim.get_player_boat(self.world, pid) {
            Some(entity) => {
              let mut dir = entity.transform.direction
              if self.input.turn_left {
                dir = dir - @com.Angle::from_radians(0.05)
              }
              if self.input.turn_right {
                dir = dir + @com.Angle::from_radians(0.05)
              }
              
              let speed = if self.input.forward {
                entity.data().speed
              } else if self.input.backward {
                @com.Velocity::from_mps(entity.data().speed.to_mps() * 0.5)
              } else {
                @com.Velocity::from_mps(0.0)
              }
              
              Some(@com.Guidance::Guidance(
                direction_target=dir,
                velocity_target=speed
              ))
            }
            None => None
          }
        } else {
          None
        },
        submerge: false,
        aim_target: self.input.mouse_world_pos,
        active: false,
        fire: if self.input.fire_pressed { Some(0) } else { None },
        pay: false
      }
      
      let _ = self.world.apply_command(pid, @sim.CmdControl(control))
      self.input.fire_pressed = false
    }
    None => {
      // No player yet, spawn on space
      if self.input.spawn_pressed {
        self.spawn_player()
        self.input.spawn_pressed = false
      }
    }
  }
}
