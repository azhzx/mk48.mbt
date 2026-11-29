// Sprite atlas lookups used by the renderer.

///|
pub fn Sprite::uv_rect(self : Sprite) -> (Float, Float, Float, Float) {
  (self.u0, self.v0, self.u1, self.v1)
}

///|
/// Case-insensitive atlas lookup, mirroring the entity type naming.
pub fn find_sprite(name : String) -> Sprite? {
  let lower = name.to_lower()
  for s in sprites {
    if s.name.to_lower() == lower {
      return Some(s)
    }
  }
  None
}
