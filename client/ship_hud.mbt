///|
fn ship_icon_markup(uv : (Float, Float, Float, Float)?) -> String {
  match uv {
    Some((u0, v0, u1, v1)) => {
      let atlas_w : Float = 4096.0
      let atlas_h : Float = 2048.0
      let width = ((u1 - u0) * atlas_w).max(1.0)
      let height = ((v0 - v1) * atlas_h).max(1.0)
      let limit_w : Float = 300.0 / width
      let limit_h : Float = 130.0 / height
      let scale = limit_w.min(limit_h).min(0.9)
      "<span class=\"ship-slot\"><span class=\"ship-icon\" style=\"width:" +
      width.to_int().to_string() +
      "px;height:" +
      height.to_int().to_string() +
      "px;background-position:-" +
      (u0 * atlas_w).to_int().to_string() +
      "px -" +
      (v1 * atlas_h).to_int().to_string() +
      "px;transform:scale(" +
      scale.to_string() +
      ")\"></span></span>"
    }
    None =>
      "<span class=\"ship-slot\"><span class=\"ship-icon ship-placeholder\"></span></span>"
  }
}

///|
pub fn ship_card_markup(
  sprite : String,
  name : String,
  uv : (Float, Float, Float, Float)?,
) -> String {
  ship_card_action_markup(sprite, name, uv, "spawn")
}

///|
pub fn ship_card_action_markup(
  sprite : String,
  name : String,
  uv : (Float, Float, Float, Float)?,
  action : String,
) -> String {
  let icon = ship_icon_markup(uv)
  "<button class=\"ship-card\" title=\"" +
  name +
  "\" data-act=\"" +
  action +
  ":" +
  sprite +
  "\">" +
  icon +
  "</button>"
}

///|
pub fn ship_rank_required(entity_type : @com.EntityType) -> Int32 {
  match entity_type {
    TypeViic | Oberon | Golf => 1
    Dredger | Lublin | TerryFox | Tanker => 2
    _ => 0
  }
}

///|
pub fn ship_unlock_attempts_required(
  entity_type : @com.EntityType,
  rank : Int32,
) -> Int32 {
  if entity_type.data().sub_kind is Pirate {
    1
  } else if ship_rank_required(entity_type) > rank {
    5
  } else {
    0
  }
}

///|
pub fn ship_lock_label(
  name : String,
  required_rank : Int32,
  attempts_left : Int32,
) -> String {
  if name == "Indiaman" || name == "Pirate" {
    "This ship is not combat-effective. Click to unlock."
  } else if required_rank == 0 {
    "This ship is not combat-effective. Click to unlock."
  } else {
    "Earn rank " +
    required_rank.to_string() +
    " to unlock " +
    name +
    " (" +
    attempts_left.to_string() +
    " attempts left)"
  }
}

///|
pub fn ship_card_with_lock_markup(
  sprite : String,
  name : String,
  uv : (Float, Float, Float, Float)?,
  lock_label : String?,
) -> String {
  let action = if lock_label is Some(_) { "unlock:" } else { "spawn:" }
  let icon = ship_icon_markup(uv)
  let lock_html = match lock_label {
    Some(label) => "<span class=\"ship-lock\">🔒 " + label + "</span>"
    None => ""
  }
  "<button class=\"ship-card\" title=\"" +
  name +
  "\" data-act=\"" +
  action +
  sprite +
  "\">" +
  icon +
  lock_html +
  "</button>"
}

///|
pub fn next_ship_unlock_attempt(attempts : Int32, required : Int32) -> Int32 {
  if required <= 0 {
    0
  } else {
    (attempts + 1).min(required).max(0)
  }
}

///|
pub fn ship_unlock_complete(attempts : Int32, required : Int32) -> Bool {
  required <= 0 || attempts >= required
}

///|
pub fn ship_attempt_after_click(
  attempts : Int32,
  required : Int32,
  outside_area : Bool,
) -> Int32 {
  if outside_area {
    attempts.max(0).min(required.max(0))
  } else {
    next_ship_unlock_attempt(attempts, required)
  }
}

///|
pub fn ship_card_strict_area_markup(
  sprite : String,
  name : String,
  uv : (Float, Float, Float, Float)?,
  action : String,
) -> String {
  let unlocked = ship_card_action_markup(sprite, name, uv, action)
  let no_action = unlocked.replace(
    old=" data-act=\"" + action + ":" + sprite + "\"",
    new=" disabled aria-disabled=\"true\"",
  )
  no_action.replace(
    old="</button>",
    new="<span class=\"ship-lock\">Cannot choose this ship in this area</span></button>",
  )
}

///|
pub fn ship_preview_position(
  current_hull : @com.Vec2?,
  respawn_position : @com.Vec2?,
  player_hint : @com.Vec2?,
) -> @com.Vec2? {
  match current_hull {
    Some(position) => Some(position)
    None =>
      match respawn_position {
        Some(position) => Some(position)
        None => player_hint
      }
  }
}
