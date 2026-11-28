// FFI bindings for WASM - JavaScript interop
// Port of mk48 client FFI operations

///| Canvas context for rendering (JavaScript FFI)
pub struct CanvasContext {
  // Opaque reference to JavaScript CanvasRenderingContext2D
  handle : Int
}

///| Create a canvas context from JavaScript
pub fn CanvasContext::from_js(handle : Int) -> CanvasContext {
  { handle }
}

///| Clear the canvas with a color
pub fn CanvasContext::clear(self : CanvasContext, color : String) -> Unit {
  // In real WASM, this would call:
  // external "canvas_clear" : (Int, String) -> Unit
  // For now, we just have the structure
  let _ = (self, color)
}

///| Draw a filled rectangle
pub fn CanvasContext::fill_rect(
  self : CanvasContext,
  x : Float,
  y : Float,
  width : Float,
  height : Float,
  color : String
) -> Unit {
  let _ = (self, x, y, width, height, color)
}

///| Draw a sprite/texture at position
pub fn CanvasContext::draw_sprite(
  self : CanvasContext,
  sprite_id : String,
  x : Float,
  y : Float,
  angle : @com.Angle,
  scale : Float
) -> Unit {
  let _ = (self, sprite_id, x, y, angle, scale)
}

///| Draw text on canvas
pub fn CanvasContext::draw_text(
  self : CanvasContext,
  text : String,
  x : Float,
  y : Float,
  color : String,
  font : String
) -> Unit {
  let _ = (self, text, x, y, color, font)
}

///| Set canvas transform (camera)
pub fn CanvasContext::set_transform(
  self : CanvasContext,
  tx : Float,
  ty : Float,
  scale : Float
) -> Unit {
  let _ = (self, tx, ty, scale)
}

///| Reset canvas transform
pub fn CanvasContext::reset_transform(self : CanvasContext) -> Unit {
  let _ = self
}

///| Log to JavaScript console
pub fn console_log(message : String) -> Unit {
  println(message) // In WASM, this goes to JS console
}

///| Get current timestamp from JavaScript
pub fn get_timestamp() -> Float {
  // Would be: external "performance_now" : () -> Float
  0.0 // Placeholder
}