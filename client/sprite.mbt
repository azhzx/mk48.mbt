// Sprite rendering system
// Port of mk48 client/src/sprite.rs and sortable_sprite.rs

///| Sprite data for rendering
pub struct Sprite {
  pub texture_id : Int
  pub position : @com.Vec2
  pub rotation : @com.Angle
  pub scale : Float
  pub z_index : Int
}

///| Create a new sprite
pub fn Sprite::new(texture_id : Int, position : @com.Vec2) -> Sprite {
  { texture_id, position, rotation: @com.angle_zero, scale: 1.0, z_index: 0 }
}

///| Sprite batch for efficient rendering
pub struct SpriteBatch {
  sprites : Array[Sprite]
}

///| Create a new sprite batch
pub fn SpriteBatch::new() -> SpriteBatch {
  { sprites: [] }
}

///| Add a sprite to the batch
pub fn SpriteBatch::add(self : SpriteBatch, sprite : Sprite) -> Unit {
  self.sprites.push(sprite)
}

///| Clear all sprites
pub fn SpriteBatch::clear(self : SpriteBatch) -> Unit {
  self.sprites.clear()
}

///| Sort sprites by z-index for correct rendering order
pub fn SpriteBatch::sort(self : SpriteBatch) -> Unit {
  // Simple bubble sort for now (good enough for MVP)
  let len = self.sprites.length()
  for i = 0; i < len; i = i + 1 {
    for j = 0; j < len - i - 1; j = j + 1 {
      if self.sprites[j].z_index > self.sprites[j + 1].z_index {
        let temp = self.sprites[j]
        self.sprites[j] = self.sprites[j + 1]
        self.sprites[j + 1] = temp
      }
    }
  }
}

///| Get all sprites
pub fn SpriteBatch::get_sprites(self : SpriteBatch) -> Array[Sprite] {
  self.sprites
}
