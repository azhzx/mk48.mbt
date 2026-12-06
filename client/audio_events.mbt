///|
pub(all) enum LocalAudioCue {
  Fire
  Damage
  Collect
}

///|
pub fn local_audio_clip(cue : LocalAudioCue) -> String {
  match cue {
    Fire => "shell"
    Damage => "damage"
    Collect => "collect"
  }
}

///|
pub fn audio_volume_at(distance : Float) -> Float {
  1.0 / (1.0 + 0.05 * distance.max(0.0))
}

///|
pub fn weapon_audio(
  sub_kind : @com.EntitySubKind,
  friendly : Bool,
  distance : Float,
  length : Float,
) -> (String, Double)? {
  let volume = audio_volume_at(distance).to_double()
  match sub_kind {
    Torpedo =>
      if friendly {
        Some(("torpedo_launch", volume.min(0.5)))
      } else {
        None
      }
    Missile | Rocket | Sam | RocketTorpedo => Some(("rocket", volume))
    DepthCharge | Mine => Some(("splash", volume))
    Shell =>
      Some(
        (
          "shell",
          volume * @com.map_ranges(length, 0.5, 1.5, 0.5, 1.0, true).to_double(),
        ),
      )
    _ => None
  }
}

///|
pub fn inbound_toward_player(
  contact_direction : @com.Angle,
  contact_position : @com.Vec2,
  player_position : @com.Vec2,
) -> Bool {
  contact_direction.to_vec().dot(player_position - contact_position) > 0.0
}

///|
pub fn contact_alarm(
  kind : @com.EntityKind,
  sub_kind : @com.EntitySubKind,
  friendly : Bool,
  inbound : Bool,
  distance : Float,
) -> (String, Double)? {
  let volume = audio_volume_at(distance)
  match kind {
    Boat =>
      if !friendly && inbound {
        Some(("alarm_slow", ((0.25 : Float) * volume.max(0.5)).to_double()))
      } else {
        None
      }
    Aircraft =>
      if !friendly && inbound {
        Some(("alarm_slow", ((0.1 : Float) * volume.max(0.5)).to_double()))
      } else {
        None
      }
    Weapon =>
      match sub_kind {
        Missile | Rocket =>
          if !friendly && inbound {
            Some(("alarm_fast", volume.max(0.5).to_double()))
          } else {
            None
          }
        DepthCharge | Mine =>
          if !friendly {
            Some(("alarm_slow", volume.max(0.5).to_double()))
          } else {
            None
          }
        _ => None
      }
    _ => None
  }
}

///|
pub fn lost_contact_audio(
  kind : @com.EntityKind,
  distance : Float,
) -> (String, Double)? {
  let volume = audio_volume_at(distance).min(0.25).to_double()
  match kind {
    Boat => Some(("explosion_long", volume))
    Aircraft | Weapon => Some(("explosion_short", volume))
    _ => None
  }
}
