///|
#derive(Eq, Debug)
pub(all) struct TouchPoint {
  identifier : Int32
  x : Float
  y : Float
}

///|
#derive(Eq, Debug)
pub(all) struct TouchGestureFrame {
  left : TouchPoint?
  right : TouchPoint?
  right_control_active : Bool
  pinch_zoom : Float?
}

///|
struct TouchGestureState {
  mut left_id : Int32?
  mut right_id : Int32?
  mut previous_pinch_distance : Float?
}

///|
pub fn TouchGestureState::new() -> TouchGestureState {
  { left_id: None, right_id: None, previous_pinch_distance: None, }
}

///|
pub fn decode_touch_snapshot(raw : FixedArray[Double]) -> Array[TouchPoint] {
  let count = match raw.get(0) {
    Some(value) => value.to_int().max(0).min(2)
    None => 0
  }
  let points : Array[TouchPoint] = []
  for i = 0; i < count; i = i + 1 {
    let offset = 1 + i * 3
    match (raw.get(offset), raw.get(offset + 1), raw.get(offset + 2)) {
      (Some(identifier), Some(x), Some(y)) =>
        points.push({
          identifier: identifier.to_int(),
          x: Float::from_double(x),
          y: Float::from_double(y),
        })
      _ => ()
    }
  }
  points
}

///|
#derive(Eq, Debug)
pub struct TouchEventSnapshot {
  points : Array[TouchPoint]
  primary_left_overridden : Bool
}

///|
pub fn decode_touch_event_queue(
  raw : FixedArray[Double],
) -> Array[TouchEventSnapshot] {
  let snapshots : Array[TouchEventSnapshot] = []
  let mut offset = 0
  while offset < raw.length() {
    let count = match raw.get(offset) {
      Some(value) => value.to_int().max(0).min(2)
      None => 0
    }
    let record_length = 2 + count * 3
    if offset + record_length > raw.length() {
      offset = raw.length()
    } else {
      let record = FixedArray::makei(1 + count * 3, i => {
        raw.get(offset + i).unwrap_or(0.0)
      })
      let overridden = raw.get(offset + record_length - 1).unwrap_or(0.0) == 1.0
      snapshots.push({
        points: decode_touch_snapshot(record),
        primary_left_overridden: overridden,
      })
      offset += record_length
    }
  }
  snapshots
}

///|
pub fn touch_aim_position(frame : TouchGestureFrame) -> @com.Vec2? {
  match frame.right {
    Some(point) => Some(@com.Vec2::new(point.x, point.y))
    None => frame.left.map(fn(point) { @com.Vec2::new(point.x, point.y) })
  }
}

///|
pub fn touch_right_button_down(frame : TouchGestureFrame) -> Bool {
  frame.right is Some(_)
}

///|
pub fn TouchGestureState::update(
  self : TouchGestureState,
  points : Array[TouchPoint],
) -> TouchGestureFrame {
  for point in points {
    if self.left_id is None && self.right_id != Some(point.identifier) {
      self.left_id = Some(point.identifier)
    } else if self.right_id is None && self.left_id != Some(point.identifier) {
      self.right_id = Some(point.identifier)
    }
  }
  let mut left : TouchPoint? = None
  let mut right : TouchPoint? = None
  for point in points {
    if self.left_id == Some(point.identifier) {
      left = Some(point)
    }
    if self.right_id == Some(point.identifier) {
      right = Some(point)
    }
  }
  if left is None {
    self.left_id = None
  }
  if right is None {
    self.right_id = None
  }
  let distance = match (left, right) {
    (Some(a), Some(b)) =>
      Some(((b.x - a.x) * (b.x - a.x) + (b.y - a.y) * (b.y - a.y)).sqrt())
    _ => None
  }
  let pinch_zoom = match (self.previous_pinch_distance, distance) {
    (Some(previous), Some(current)) =>
      Some(Float::from_double(0.03 * Float::to_double(previous - current)))
    _ => None
  }
  self.previous_pinch_distance = distance
  { left, right, right_control_active: right is Some(_), pinch_zoom, }
}
