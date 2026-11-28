// Port of mk48 common/src/entity/sensor.rs.

///|
#derive(Debug)
pub(all) struct Sensors {
  visual : Sensor
  radar : Sensor
  sonar : Sensor
}

///|
/// /// Returns whether any of the sensors have a non-zero range.
pub fn Sensors::any(self : Sensors) -> Bool {
  self.visual.range != 0.0 || self.radar.range != 0.0 || self.sonar.range != 0.0
}

///|
/// /// Returns the maximum range of all sensors.
pub fn Sensors::max_range(self : Sensors) -> Float {
  self.visual.range.max(self.radar.range.max(self.sonar.range))
}

///|
#derive(Debug)
pub(all) struct Sensor {
  range : Float
}

///|
pub fn Sensor::Sensor(range : Float) -> Sensor {
  { range, }
}
