///|
test "touch gesture assigns first canvas finger to left and second to right" {
  let gesture = TouchGestureState::new()
  let frame = gesture.update([
    TouchPoint::{ identifier: 10, x: 100.0, y: 20.0, },
    TouchPoint::{ identifier: 20, x: 300.0, y: 20.0, },
  ])
  assert_eq(frame.left.map(fn(t) { t.identifier }), Some(10))
  assert_eq(frame.right.map(fn(t) { t.identifier }), Some(20))
}

///|
test "touch gesture keeps finger roles stable when browser touch order changes" {
  let gesture = TouchGestureState::new()
  ignore(
    gesture.update([
      TouchPoint::{ identifier: 10, x: 100.0, y: 20.0, },
      TouchPoint::{ identifier: 20, x: 300.0, y: 20.0, },
    ]),
  )
  let frame = gesture.update([
    TouchPoint::{ identifier: 20, x: 310.0, y: 20.0, },
    TouchPoint::{ identifier: 10, x: 110.0, y: 20.0, },
  ])
  assert_eq(frame.left.map(fn(t) { t.identifier }), Some(10))
  assert_eq(frame.right.map(fn(t) { t.identifier }), Some(20))
}

///|
test "touch gesture applies Kodiak pinch zoom sign and scale" {
  let gesture = TouchGestureState::new()
  ignore(
    gesture.update([
      TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
      TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
    ]),
  )
  let frame = gesture.update([
    TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
    TouchPoint::{ identifier: 2, x: 200.0, y: 0.0, },
  ])
  assert_eq(frame.pinch_zoom, Some(-3.0))
}

///|
test "lifting a finger clears pinch baseline but preserves surviving role" {
  let gesture = TouchGestureState::new()
  ignore(
    gesture.update([
      TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
      TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
    ]),
  )
  let single = gesture.update([TouchPoint::{ identifier: 2, x: 120.0, y: 0.0, }])
  assert_eq(single.left, None)
  assert_eq(single.right.map(fn(t) { t.identifier }), Some(2))
  assert_eq(single.pinch_zoom, None)
}

///|
test "touch event snapshot decoder preserves two identifiers and positions" {
  let points = decode_touch_snapshot(
    FixedArray::from_array([2.0, 10.0, 100.0, 20.0, 20.0, 300.0, 40.0]),
  )
  assert_eq(points.length(), 2)
  assert_eq(points[0].identifier, 10)
  assert_eq(points[0].x, 100.0)
  assert_eq(points[0].y, 20.0)
  assert_eq(points[1].identifier, 20)
  assert_eq(points[1].x, 300.0)
  assert_eq(points[1].y, 40.0)
}

///|
test "touch event snapshot decoder treats zero touches as an empty snapshot" {
  assert_eq(decode_touch_snapshot(FixedArray::from_array([0.0])).length(), 0)
}

///|
test "touch snapshot decoder preserves identifiers and CSS positions" {
  let points = decode_touch_snapshot(
    FixedArray::from_array([2.0, 10.0, 100.0, 20.0, 20.0, 300.0, 40.0]),
  )
  assert_eq(points.length(), 2)
  assert_eq(points[0].identifier, 10)
  assert_eq(points[0].x, 100.0)
  assert_eq(points[0].y, 20.0)
  assert_eq(points[1].identifier, 20)
  assert_eq(points[1].x, 300.0)
  assert_eq(points[1].y, 40.0)
}

///|
test "touch snapshot decoder handles an empty target touch set" {
  assert_eq(decode_touch_snapshot(FixedArray::from_array([0.0])).length(), 0)
}

///|
test "touch event queue decoder preserves snapshot order and primary override markers" {
  let snapshots = decode_touch_event_queue(
    FixedArray::from_array([
      1.0, 5.0, 20.0, 30.0, 0.0, 2.0, 5.0, 21.0, 31.0, 9.0, 100.0, 40.0, 1.0,
    ]),
  )
  assert_eq(snapshots.length(), 2)
  assert_eq(snapshots[0].points.length(), 1)
  assert_eq(snapshots[0].points[0].identifier, 5)
  assert_false(snapshots[0].primary_left_overridden)
  assert_eq(snapshots[1].points.length(), 2)
  assert_eq(snapshots[1].points[1].identifier, 9)
  assert_true(snapshots[1].primary_left_overridden)
}

///|
test "touch gesture activates right control while both fingers are down" {
  let gesture = TouchGestureState::new()
  let frame = gesture.update([
    TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
    TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
  ])
  assert_true(frame.left is Some(_))
  assert_true(frame.right is Some(_))
  assert_true(frame.right_control_active)
}

///|
test "right control stays active after left finger leaves" {
  let gesture = TouchGestureState::new()
  ignore(
    gesture.update([
      TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
      TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
    ]),
  )
  let frame = gesture.update([TouchPoint::{ identifier: 2, x: 110.0, y: 0.0, }])
  assert_eq(frame.left, None)
  assert_true(frame.right_control_active)
}

///|
test "right touch role is exposed as an active right-button control" {
  let gesture = TouchGestureState::new()
  let single = gesture.update([TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, }])
  assert_false(single.right_control_active)
  let pair = gesture.update([
    TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
    TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
  ])
  assert_true(pair.right_control_active)
  let right = gesture.update([TouchPoint::{ identifier: 2, x: 110.0, y: 0.0, }])
  assert_true(right.right_control_active)
}

///|
test "right-touch role state mirrors touch gesture right-control flag" {
  let gesture = TouchGestureState::new()
  let one = gesture.update([TouchPoint::{ identifier: 5, x: 0.0, y: 0.0, }])
  assert_false(one.right_control_active)
  let two = gesture.update([
    TouchPoint::{ identifier: 5, x: 0.0, y: 0.0, },
    TouchPoint::{ identifier: 9, x: 10.0, y: 0.0, },
  ])
  assert_true(two.right_control_active)
}

///|
test "touch aim prefers right-touch position while right controller is active" {
  let left = TouchPoint::{ identifier: 1, x: 12.0, y: 34.0, }
  let right = TouchPoint::{ identifier: 2, x: 150.0, y: 250.0, }
  let frame = {
    left: Some(left),
    right: Some(right),
    right_control_active: true,
    pinch_zoom: None,
  }
  assert_eq(touch_aim_position(frame), Some(@com.Vec2::new(150.0, 250.0)))
}

///|
test "touch aim falls back to primary point when no right finger remains" {
  let left = TouchPoint::{ identifier: 1, x: 12.0, y: 34.0, }
  let frame = {
    left: Some(left),
    right: None,
    right_control_active: false,
    pinch_zoom: None,
  }
  assert_eq(touch_aim_position(frame), Some(@com.Vec2::new(12.0, 34.0)))
}

///|
test "touch aim is absent when there are no active target touches" {
  let frame = {
    left: None,
    right: None,
    right_control_active: false,
    pinch_zoom: None,
  }
  assert_eq(touch_aim_position(frame), None)
}

///|
test "right touch presence controls the Kodiak right button independently of primary touch" {
  let single = TouchGestureFrame::{
    left: Some(TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, }),
    right: None,
    right_control_active: false,
    pinch_zoom: None,
  }
  let both = TouchGestureFrame::{
    left: Some(TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, }),
    right: Some(TouchPoint::{ identifier: 2, x: 10.0, y: 0.0, }),
    right_control_active: true,
    pinch_zoom: None,
  }
  let right_only = TouchGestureFrame::{
    left: None,
    right: Some(TouchPoint::{ identifier: 2, x: 11.0, y: 0.0, }),
    right_control_active: true,
    pinch_zoom: None,
  }
  assert_false(touch_right_button_down(single))
  assert_true(touch_right_button_down(both))
  assert_true(touch_right_button_down(right_only))
}

///|
test "empty target touch snapshot clears gesture roles and pinch baseline" {
  let state = TouchGestureState::new()
  ignore(
    state.update([
      TouchPoint::{ identifier: 1, x: 0.0, y: 0.0, },
      TouchPoint::{ identifier: 2, x: 100.0, y: 0.0, },
    ]),
  )
  let cleared = state.update([])
  assert_eq(cleared.left, None)
  assert_eq(cleared.right, None)
  assert_eq(cleared.pinch_zoom, None)
  let next = state.update([
    TouchPoint::{ identifier: 3, x: 0.0, y: 0.0, },
    TouchPoint::{ identifier: 4, x: 150.0, y: 0.0, },
  ])
  assert_eq(next.pinch_zoom, None)
}

///|
test "empty reset snapshot releases both touch slots before next gesture" {
  let state = TouchGestureState::new()
  let snapshots = decode_touch_event_queue(
    FixedArray::from_array([
      // Start pair: count + 2*(id,x,y) + override marker.
      2.0, 1.0, 0.0, 0.0, 2.0, 100.0, 0.0, 1.0,
      // Empty reset: count + override marker.
       0.0, 0.0,
      // New pair: count + 2*(id,x,y) + no override.
       2.0, 3.0, 0.0, 0.0, 4.0, 150.0, 0.0, 0.0,
    ]),
  )
  let first = state.update(snapshots[0].points)
  assert_true(first.right_control_active)
  assert_true(snapshots[0].primary_left_overridden)
  let reset = state.update(snapshots[1].points)
  assert_false(reset.right_control_active)
  assert_eq(reset.pinch_zoom, None)
  assert_false(snapshots[1].primary_left_overridden)
  let next = state.update(snapshots[2].points)
  assert_true(next.right_control_active)
  assert_eq(next.pinch_zoom, None)
  assert_false(snapshots[2].primary_left_overridden)
  assert_eq(next.left.map(fn(p) { p.identifier }), Some(3))
  assert_eq(next.right.map(fn(p) { p.identifier }), Some(4))
}
