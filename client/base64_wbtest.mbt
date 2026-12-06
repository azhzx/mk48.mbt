///|
test "base64 roundtrip preserves bytes" {
  let data = Bytes::makei(4, fn(i) { (i * 3).to_byte() })
  let text = base64_encode(data)
  assert_eq(text.length() > 0, true)
  let back = base64_decode(text)
  assert_eq(back.length(), 4)
  assert_eq(back[0], (0 : Byte))
  assert_eq(back[2], (6 : Byte))
}
