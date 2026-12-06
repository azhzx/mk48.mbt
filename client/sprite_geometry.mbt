// Vertex packing follows upstream client/src/sprite.rs (SpriteVertex).

///|
pub fn view_csv(
  x : Float,
  y : Float,
  zoom : Float,
  width : Int32,
  height : Int32,
) -> String {
  let sx : Float = 2.0 * zoom / Float::from_int(width)
  let sy : Float = -2.0 * zoom / Float::from_int(height)
  "\{sx},0,0,0,\{sy},0,\{-x * sx},\{-y * sy},1"
}

///|
pub fn push_sprite(
  out : StringBuilder,
  center : @com.Vec2,
  half : @com.Vec2,
  angle : Float,
  uv : (Float, Float, Float, Float),
  alpha : Float,
  altitude : Float,
  height : Float,
) -> Unit {
  let c = Float::from_double(@math.cos(angle.to_double()))
  let s = Float::from_double(@math.sin(angle.to_double()))
  let corners : Array[(Float, Float, Float, Float)] = [
    (-half.x, -half.y, uv.0, uv.1),
    (half.x, -half.y, uv.2, uv.1),
    (half.x, half.y, uv.2, uv.3),
    (-half.x, -half.y, uv.0, uv.1),
    (half.x, half.y, uv.2, uv.3),
    (-half.x, half.y, uv.0, uv.3),
  ]
  for (x, y, u, v) in corners {
    if out.to_string().length() > 0 {
      out.write_string(",")
    }
    out.write_string(
      "\{center.x + x * c - y * s},\{center.y + x * s + y * c},\{altitude},\{height},\{u},\{v},\{alpha},\{c},\{s}",
    )
  }
}
