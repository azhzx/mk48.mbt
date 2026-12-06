///|
/// HTML for the Ships list dialog, mirroring upstream's /ships/ page: every
/// boat type grouped by level, with its hull name.
pub fn ships_dialog_html() -> String {
  let out = StringBuilder()
  out.write_string("<h2>Ships</h2><div class=\"ships-list\">")
  for level = 1; level <= 10; level = level + 1 {
    for t in @com.EntityType::all() {
      let d = t.data()
      if d.kind is @com.EntityKind::Boat && d.level == level {
        out.write_string(
          "<div class=\"ship-line\"><b>Lv" +
          level.to_string() +
          "</b> " +
          t.to_name() +
          "</div>",
        )
      }
    }
  }
  out.write_string(
    "</div><p><button data-act=\"dialog:close\">Close</button></p>",
  )
  out.to_string()
}
