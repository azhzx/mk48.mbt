///|
test "active sensor control appears only when a sensor is usable" {
  assert_true(active_sensor_available(true, false, false, false))
  assert_false(active_sensor_available(true, true, false, false))
  assert_true(active_sensor_available(false, false, true, false))
  assert_false(active_sensor_available(false, false, true, true))
  assert_false(active_sensor_available(false, false, false, false))
}

///|
test "surface toggle is available only to submarines" {
  assert_true(surface_control_available(@com.EntitySubKind::Submarine))
  assert_false(surface_control_available(@com.EntitySubKind::Destroyer))
}

///|
test "sensor button label and active state are explicit" {
  assert_eq(active_sensor_label(true), "Active sensors: On")
  assert_eq(active_sensor_label(false), "Active sensors: Off")
  assert_eq(surface_control_label(true), "Surface")
  assert_eq(surface_control_label(false), "Dive")
}
