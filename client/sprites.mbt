// Sprite atlas lookups used by the renderer.

///|
pub fn Sprite::uv_rect(self : Sprite) -> (Float, Float, Float, Float) {
  (self.u0, self.v0, self.u1, self.v1)
}

///|
fn sprite_lookup_key(name : String) -> String {
  // NOTE: String::replace replaces only the first occurrence in this MoonBit
  // version, so loop until no underscores remain ("57_x441_mm_r").
  let mut key = name.to_lower()
  let mut prev = ""
  while key != prev {
    prev = key
    key = key.replace(old="_", new="")
  }
  key
}

///|
/// Case-insensitive atlas lookup that also folds snake_case entity names
/// (for example `fairmile_d`) onto their atlas keys (`FairmileD`).
pub fn find_sprite(name : String) -> Sprite? {
  let key = sprite_lookup_key(name)
  for s in sprites {
    if sprite_lookup_key(s.name) == key {
      return Some(s)
    }
  }
  None
}

///|
pub fn animation_frame_sprite(name : String, index : Int32) -> Sprite? {
  find_sprite(name + "@" + index.to_string())
}

///|
pub fn animation_frame_count(name : String) -> Int32 {
  let prefix = name.to_lower() + "@"
  let mut count = 0
  for sprite in sprites {
    if sprite.name.to_lower().has_prefix(prefix) {
      count = count + 1
    }
  }
  count
}
