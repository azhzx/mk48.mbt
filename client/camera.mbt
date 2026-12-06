// SPDX-License-Identifier: AGPL-3.0-or-later
// Port of upstream client/src/camera.rs, with release zoom limits.

///|
pub struct GameCamera {
  mut interpolated_zoom : Float
  mut saved_camera : (@com.Vec2, Float)?
  mut zoom_input : Float
}

///|
pub fn GameCamera::new() -> GameCamera {
  { interpolated_zoom: 180.0, saved_camera: None, zoom_input: 0.6, }
}

///|
pub fn GameCamera::camera(
  self : GameCamera,
  player : @sim.Contact?,
  aspect : Float,
) -> (@com.Vec2, Float) {
  let center = match player {
    Some(contact) => contact.transform().position
    None =>
      match self.saved_camera {
        Some((position, _)) => position
        None => @com.Vec2::zero()
      }
  }
  let zoom = if aspect > 1.0 {
    self.interpolated_zoom * aspect
  } else {
    self.interpolated_zoom
  }
  (center, zoom)
}

///|
pub fn GameCamera::update(
  self : GameCamera,
  player : @sim.Contact?,
  delta : Float,
  snap : Bool,
) -> Unit {
  let range = match player {
    Some(contact) => {
      let range = contact.entity_type().unwrap().data().camera_range()
      let p = contact.transform().position
      // Snapshot the position; MoonBit vectors/transforms have reference semantics.
      self.saved_camera = Some((@com.Vec2::new(p.x, p.y), range))
      range
    }
    None =>
      match self.saved_camera {
        Some((_, range)) => range
        None => 300.0
      }
  }
  let zoom = range * self.truncated_zoom_input()
  if snap {
    self.interpolated_zoom = zoom
  } else {
    self.interpolated_zoom += (zoom - self.interpolated_zoom) *
      ((6.0 : Float) * delta).min(1.0)
  }
}

///|
pub fn GameCamera::zoom(self : GameCamera, delta : Float) -> Unit {
  let factor = @math.powf(1.2909944, delta)
  self.zoom_input = (self.zoom_input * factor).clamp(min=0.216, max=1.0)
}

///|
pub fn GameCamera::zoom_wheel_events(
  self : GameCamera,
  deltas : FixedArray[Double],
) -> Unit {
  for delta in deltas {
    self.zoom(normalized_wheel_zoom_delta(delta))
  }
}

///|
fn GameCamera::truncated_zoom_input(self : GameCamera) -> Float {
  Float::from_double((self.zoom_input.to_double() * 65536.0).floor() / 65536.0)
}
