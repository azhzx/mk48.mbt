///|
test "ships dialog lists boats by level with a close button" {
  let html = ships_dialog_html()
  assert_true(html.length() > 1000)
  assert_true(html.contains("Lv1"))
  assert_true(html.contains("FairmileD"))
  assert_true(html.contains("dialog:close"))
  assert_true(html.contains("ships-list"))
}
