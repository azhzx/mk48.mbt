///|
pub fn upgrade_progress(
  score : Int32,
  current_floor : Int32,
  next_floor : Int32,
) -> Float {
  if next_floor <= current_floor || score >= next_floor {
    1.0
  } else {
    let ceiling = Float::from_int(next_floor) - 0.1
    @com.map_ranges(
      Float::from_int(score),
      Float::from_int(current_floor),
      ceiling,
      0.0,
      1.0,
      true,
    )
    .max(0.0)
    .min(1.0)
  }
}

///|
pub fn upgrade_progress_label(progress : Float, level : Int32) -> String {
  let percent = (progress.max(0.0).min(1.0) * 100.0 + 0.5).to_int()
  "Level " + level.to_string() + " · " + percent.to_string() + "%"
}

///|
pub fn should_show_upgrade_meter(
  current_level : Int32,
  next_level : Int32,
  max_boat_level : Int32,
) -> Bool {
  current_level < max_boat_level && next_level <= max_boat_level
}
