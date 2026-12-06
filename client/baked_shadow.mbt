// Bakes a static terrain shadow mask by marching each texel toward the sun.
// Terrain is static in single player, so the mask is computed once. The mask
// is RGBA (r = shade, g/b/a = 255) to match the background texture uploader.

///|
/// Returns size*size RGBA bytes where 255 is fully lit and 0 is fully shadowed.
pub fn bake_shadow(
  size : Int32,
  extent : Float,
  sun_x : Float,
  sun_y : Float,
  sun_z : Float,
  steps : Int32,
  height_at : (Float, Float) -> Float,
) -> Bytes {
  let shades : Array[Int32] = Array::make(size * size, 255)
  let cell = extent * 2.0 / Float::from_int(size)
  let step_len = cell * 1.5
  let dx = sun_x / sun_z * step_len
  let dy = sun_y / sun_z * step_len
  for y = 0; y < size; y = y + 1 {
    let wy = -extent + (Float::from_int(y) + 0.5) * cell
    for x = 0; x < size; x = x + 1 {
      let wx = -extent + (Float::from_int(x) + 0.5) * cell
      let h0 = height_at(wx, wy)
      let mut shade : Float = 1.0
      let mut s = 1
      while s <= steps {
        let f = Float::from_int(s)
        let px = wx + dx * f
        let py = wy + dy * f
        let ray = h0 + step_len * f * (sun_z / 0.75)
        if height_at(px, py) > ray {
          shade = 0.45
          s = steps
        }
        s = s + 1
      }
      let v = (shade * 255.0).to_int()
      shades[y * size + x] = if v > 255 { 255 } else { v }
    }
  }
  Bytes::makei(size * size * 4, fn(i) {
    if i % 4 == 0 {
      shades[i / 4].to_byte()
    } else {
      (255 : Int32).to_byte()
    }
  })
}
