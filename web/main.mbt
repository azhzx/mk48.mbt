// WASM entry point
// Creates and manages the game instance

///| Main game loop function, called from JavaScript
pub fn game_loop() -> Unit {
  let game = @client.GameState::new()
  game.spawn_player()
  
  // TODO: Get canvas context from JavaScript via FFI
  // For now, just update the game state
  game.handle_input()
  game.update(0.016) // ~60 FPS
  
  // TODO: Render via canvas
}

///| Entry point called on WASM module load
pub fn start() -> Unit {
  println("MK48 WASM loaded successfully")
}
