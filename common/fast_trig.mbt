// Port of the fastapprox crate (v0.3) fast sine/cosine, as used by kodiak's // Angle::to_vec. Pure polynomial/bit arithmetic — no libm, so results are // cross-platform deterministic.

///|
/// /// Fast sine for x in [-PI, PI].
fn fast_sin(x : Float) -> Float {
  let four_over_pi : Float = 1.2732395447351627
  let four_over_pi_sq : Float = 0.40528473456935109
  let q : Float = 0.78444488374548933
  let v = x.reinterpret_as_uint()
  let sign = v & 0x80000000U
  let abs_bits = v & 0x7fffffffU
  let p = (0.20363937680730309 : Float).reinterpret_as_uint() | sign
  let r = (0.015124940802184233 : Float).reinterpret_as_uint() | sign
  let s = (-0.0032225901625579573 : Float).reinterpret_as_uint() ^ sign
  let qpprox = four_over_pi * x -
    four_over_pi_sq * x * Float::reinterpret_from_uint(abs_bits)
  let qpproxsq = qpprox * qpprox
  q * qpprox +
  qpproxsq *
  (
    Float::reinterpret_from_uint(p) +
    qpproxsq *
    (
      Float::reinterpret_from_uint(r) +
      qpproxsq * Float::reinterpret_from_uint(s)
    )
  )
}

///|
/// /// Fast cosine for x in [-PI, PI].
fn fast_cos(x : Float) -> Float {
  let half_pi : Float = 1.5707963267948966
  let half_pi_minus_two_pi : Float = -4.7123889803846899
  let offset = if x > half_pi { half_pi_minus_two_pi } else { half_pi }
  fast_sin(x + offset)
}
