///|
pub fn weapon_group_markup(
  sprite : String,
  name : String,
  ready : Int32,
  total : Int32,
  selected : Bool,
  uv : (Float, Float, Float, Float)?,
  shortcut : Int32,
) -> String {
  let image = match uv {
    Some((u0, v0, u1, v1)) => {
      let atlas_w : Float = 4096.0
      let atlas_h : Float = 2048.0
      let width = (u1 - u0) * atlas_w
      let height = (v0 - v1) * atlas_h
      let limit_w : Float = 60.0 / width
      let limit_h : Float = 48.0 / height
      let scale = limit_w.min(limit_h).min(1.0)
      "<span class=\"weapon-slot\"><span class=\"" +
      (if ready == 0 { "weapon-icon weapon-icon-dim" } else { "weapon-icon" }) +
      "\" style=\"width:" +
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
    None => "<span class=\"weapon-slot\"></span>"
  }
  "<button class=\"weapon-card" +
  (if selected { " selected" } else { "" }) +
  "\" data-act=\"weapon:" +
  sprite +
  "\" title=\"" +
  name +
  "\">" +
  image +
  "<span class=\"weapon-name\">" +
  shortcut.to_string() +
  ": " +
  name +
  "</span><span class=\"weapon-ready\">" +
  ready.to_string() +
  "/" +
  total.to_string() +
  "</span></button>"
}
