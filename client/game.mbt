// Main game loop and rendering
// Port of mk48 client/src/game.rs

///| Main game controller
pub struct Game {
  game_state : GameState
  mut canvas : CanvasContext?
  mut running : Bool
}

///| Create new game
pub fn Game::new() -> Game {
  {
    game_state: GameState::new(),
    canvas: None,
    running: false
  }
}

///| Initialize game with canvas
pub fn Game::init(self : Game, canvas : CanvasContext) -> Unit {
  self.canvas = Some(canvas)
  self.running = true
  
  // Spawn initial player
  self.game_state.spawn_player()
}

///| Update and render game frame
pub fn Game::frame(self : Game, dt : Float) -> Unit {
  if !self.running {
    return
  }
  
  // Update state
  self.game_state.handle_input()
  self.game_state.update(dt)
  
  // Render
  match self.canvas {
    Some(canvas) => {
      self.render(canvas)
    }
    None => ()
  }
}

///| Render frame
fn Game::render(self : Game, canvas : CanvasContext) -> Unit {
  let camera = self.game_state.camera
  
  // Clear and draw background
  render_background(camera, canvas)
  
  // Draw entities
  render_entities(self.game_state, camera, canvas)
  
  // Draw HUD
  render_hud(self.game_state, camera, canvas)
}

///| Handle keyboard input
pub fn Game::on_key_down(self : Game, key : String) -> Unit {
  match key {
    "w" | "W" | "ArrowUp" => self.game_state.input.forward = true
    "s" | "S" | "ArrowDown" => self.game_state.input.backward = true
    "a" | "A" | "ArrowLeft" => self.game_state.input.turn_left = true
    "d" | "D" | "ArrowRight" => self.game_state.input.turn_right = true
    " " => self.game_state.input.spawn_pressed = true
    _ => ()
  }
}

///| Handle keyboard input release
pub fn Game::on_key_up(self : Game, key : String) -> Unit {
  match key {
    "w" | "W" | "ArrowUp" => self.game_state.input.forward = false
    "s" | "S" | "ArrowDown" => self.game_state.input.backward = false
    "a" | "A" | "ArrowLeft" => self.game_state.input.turn_left = false
    "d" | "D" | "ArrowRight" => self.game_state.input.turn_right = false
    _ => ()
  }
}

///| Handle mouse move
pub fn Game::on_mouse_move(self : Game, screen_x : Float, screen_y : Float) -> Unit {
  let world_pos = self.game_state.camera.screen_to_world(screen_x, screen_y)
  self.game_state.input.mouse_world_pos = Some(world_pos)
}

///| Handle mouse click
pub fn Game::on_mouse_click(self : Game, _screen_x : Float, _screen_y : Float) -> Unit {
  self.game_state.input.fire_pressed = true
}

///| Handle canvas resize
pub fn Game::on_resize(self : Game, width : Float, height : Float) -> Unit {
  self.game_state.camera.set_canvas_size(width, height)
}
