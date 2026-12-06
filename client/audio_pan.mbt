///|
/// Horizontal offset relative to the camera view, mapped to a stereo pan in
/// [-1, 1]. Zero when the view has no width.
pub fn audio_pan(offset_x : Float, half_width : Float) -> Float {
  if half_width <= 0.0 {
    0.0
  } else {
    (offset_x / half_width).clamp(min=-1.0, max=1.0)
  }
}
