// Black-box tests for the scalar primitives (Angle, Ticks, Altitude, Velocity).

///|
test "angle from_repr roundtrip" {
  for repr = -32768; repr <= 32767; repr = repr + 997 {
    let a = @common.Angle::from_repr(repr)
    assert_eq(@common.Angle::from_repr(a.0), a)
  }
}

///|
test "angle zero is zero radians" {
  assert_true(@common.angle_zero.to_radians().abs() < 0.0001)
}

///|
test "angle pi is half a turn" {
  assert_true((@common.angle_pi.to_radians() - @common.PI_F32).abs() < 0.0001)
}

///|
test "angle pi_2 is a quarter turn" {
  assert_true(
    (@common.angle_pi_2.to_radians() - @common.PI_F32 / 2.0).abs() < 0.0001,
  )
}

///|
test "angle pi_4 is an eighth turn" {
  assert_true(
    (@common.angle_pi_4.to_radians() - @common.PI_F32 / 4.0).abs() < 0.0001,
  )
}

///|
test "angle radians roundtrip" {
  let mut deg : Float = -170.0
  while deg <= 170.0 {
    let a = @common.Angle::from_radians(deg * @common.PI_F32 / 180.0)
    assert_true((a.to_degrees() - deg).abs() < 0.05)
    deg = deg + 13.0
  }
}

///|
test "angle degrees roundtrip" {
  let mut deg : Float = -180.0
  while deg < 180.0 {
    let a = @common.Angle::from_degrees(deg)
    assert_true((a.to_degrees() - deg).abs() < 0.05)
    deg = deg + 7.5
  }
}

///|
test "angle from_revolutions quarter" {
  assert_true(
    (@common.Angle::from_revolutions(0.25).to_degrees() - 90.0).abs() < 0.05,
  )
}

///|
test "angle from_revolutions half" {
  assert_true(
    (@common.Angle::from_revolutions(0.5).to_degrees() - 180.0).abs() < 0.05,
  )
}

///|
test "angle to_revolutions" {
  assert_true(
    (@common.Angle::from_degrees(90.0).to_revolutions() - 0.25).abs() < 0.001,
  )
}

///|
test "angle zero to_vec is x axis" {
  let v = @common.angle_zero.to_vec()
  assert_true((v.x - 1.0).abs() < 0.0001)
  assert_true(v.y.abs() < 0.0001)
}

///|
test "angle pi_2 to_vec is y axis" {
  let v = @common.angle_pi_2.to_vec()
  assert_true(v.x.abs() < 0.0001)
  assert_true((v.y - 1.0).abs() < 0.0001)
}

///|
test "angle from_vec roundtrip" {
  let mut deg : Float = 0.0
  while deg < 360.0 {
    let a = @common.Angle::from_degrees(deg)
    let b = @common.Angle::from_vec(a.to_vec())
    assert_true((a.to_degrees() - b.to_degrees()).abs() < 0.1)
    deg = deg + 11.0
  }
}

///|
test "angle from_atan2 east" {
  assert_true(@common.Angle::from_atan2(0.0, 1.0).to_degrees().abs() < 0.1)
}

///|
test "angle from_atan2 north" {
  assert_true(
    (@common.Angle::from_atan2(1.0, 0.0).to_degrees() - 90.0).abs() < 0.1,
  )
}

///|
test "angle from_atan2 west" {
  let d = @common.Angle::from_atan2(0.0, -1.0).to_degrees()
  assert_true((d.abs() - 180.0).abs() < 0.1)
}

///|
test "angle from_atan2 south" {
  assert_true(
    (@common.Angle::from_atan2(-1.0, 0.0).to_degrees() + 90.0).abs() < 0.1,
  )
}

///|
test "angle to_bearing east is 90" {
  // one i16 unit is ~0.011 degrees, so allow a degree of quantisation
  assert_true((@common.angle_zero.to_bearing() - 90).abs() <= 1)
}

///|
test "angle to_bearing north is 0" {
  assert_eq(@common.Angle::from_degrees(90.0).to_bearing(), 0)
}

///|
test "angle to_bearing south is 180" {
  assert_true(
    (@common.Angle::from_degrees(-90.0).to_bearing() - 180).abs() <= 1,
  )
}

///|
test "angle to_bearing west is 270" {
  assert_eq(@common.Angle::from_degrees(180.0).to_bearing(), 270)
}

///|
test "angle to_bearing stays in range" {
  let mut deg : Float = -180.0
  while deg < 180.0 {
    let b = @common.Angle::from_degrees(deg).to_bearing()
    assert_true(b >= 0 && b < 360)
    deg = deg + 3.0
  }
}

///|
test "angle to_cardinal east" {
  assert_eq(@common.Angle::from_degrees(0.0).to_cardinal(), "E")
}

///|
test "angle to_cardinal north east" {
  assert_eq(@common.Angle::from_degrees(45.0).to_cardinal(), "NE")
}

///|
test "angle to_cardinal north" {
  assert_eq(@common.Angle::from_degrees(90.0).to_cardinal(), "N")
}

///|
test "angle to_cardinal north west" {
  assert_eq(@common.Angle::from_degrees(135.0).to_cardinal(), "NW")
}

///|
test "angle to_cardinal west" {
  assert_eq(@common.Angle::from_degrees(180.0).to_cardinal(), "W")
}

///|
test "angle to_cardinal south west" {
  assert_eq(@common.Angle::from_degrees(-135.0).to_cardinal(), "SW")
}

///|
test "angle to_cardinal south" {
  assert_eq(@common.Angle::from_degrees(-90.0).to_cardinal(), "S")
}

///|
test "angle to_cardinal south east" {
  assert_eq(@common.Angle::from_degrees(-45.0).to_cardinal(), "SE")
}

///|
test "angle to_cardinal_4" {
  assert_eq(
    @common.Angle::from_degrees(0.0).to_cardinal_4(),
    @common.Cardinal4::East,
  )
  assert_eq(
    @common.Angle::from_degrees(90.0).to_cardinal_4(),
    @common.Cardinal4::North,
  )
  assert_eq(
    @common.Angle::from_degrees(180.0).to_cardinal_4(),
    @common.Cardinal4::West,
  )
  assert_eq(
    @common.Angle::from_degrees(-90.0).to_cardinal_4(),
    @common.Cardinal4::South,
  )
}

///|
test "cardinal4 angle" {
  assert_true(@common.Cardinal4::East.angle().to_degrees().abs() < 0.1)
  assert_true(
    (@common.Cardinal4::North.angle().to_degrees() - 90.0).abs() < 0.1,
  )
}

///|
test "angle abs" {
  assert_eq(
    @common.Angle::from_degrees(-45.0).abs().to_degrees(),
    @common.Angle::from_degrees(45.0).abs().to_degrees(),
  )
}

///|
test "angle clamp_magnitude keeps small" {
  let limit = @common.Angle::from_degrees(10.0)
  assert_true(
    (@common.Angle::from_degrees(5.0).clamp_magnitude(limit).to_degrees() - 5.0).abs() <
    0.01,
  )
}

///|
test "angle clamp_magnitude clamps positive" {
  let limit = @common.Angle::from_degrees(10.0)
  assert_true(
    (@common.Angle::from_degrees(40.0).clamp_magnitude(limit).to_degrees() -
    10.0).abs() <
    0.01,
  )
}

///|
test "angle clamp_magnitude clamps negative" {
  let limit = @common.Angle::from_degrees(10.0)
  assert_true(
    (@common.Angle::from_degrees(-40.0).clamp_magnitude(limit).to_degrees() +
    10.0).abs() <
    0.01,
  )
}

///|
test "angle min and max" {
  let a = @common.Angle::from_degrees(10.0)
  let b = @common.Angle::from_degrees(20.0)
  assert_eq(a.min(b), a)
  assert_eq(a.max(b), b)
}

///|
test "angle lerp midpoint" {
  let a = @common.Angle::from_degrees(0.0)
  let b = @common.Angle::from_degrees(90.0)
  assert_true((a.lerp(b, 0.5).to_degrees() - 45.0).abs() < 0.2)
}

///|
test "angle add sub inverse" {
  let a = @common.Angle::from_degrees(30.0)
  let b = @common.Angle::from_degrees(20.0)
  assert_eq(a + b - b, a)
}

///|
test "angle neg twice is identity" {
  let a = @common.Angle::from_degrees(33.0)
  assert_eq(-(-a), a)
}

///|
test "angle mul_float scales" {
  assert_true(
    (@common.Angle::from_degrees(10.0).mul_float(2.0).to_degrees() - 20.0).abs() <
    0.1,
  )
}

///|
test "angle saturating_from_radians clamps high" {
  assert_eq(
    @common.Angle::saturating_from_radians(100.0).0,
    @common.ANGLE_MAX_REPR,
  )
}

///|
test "angle saturating_from_radians clamps low" {
  assert_eq(@common.Angle::saturating_from_radians(-100.0).0, -32768)
}

///|
test "ticks from_secs roundtrip" {
  let mut s : Float = 0.0
  while s < 10.0 {
    assert_true((@common.Ticks::from_secs(s).to_secs() - s).abs() < 0.2)
    s = s + 0.5
  }
}

///|
test "ticks from_whole_secs" {
  assert_eq(@common.Ticks::from_whole_secs(1).to_whole_secs(), 1)
  assert_eq(@common.Ticks::from_whole_secs(5).to_whole_secs(), 5)
}

///|
test "ticks from_whole_millis" {
  assert_eq(@common.Ticks::from_whole_millis(1000).to_whole_secs(), 1)
}

///|
test "ticks next" {
  assert_eq(@common.Ticks::from_repr(5).next().0, 6)
}

///|
test "ticks every" {
  assert_true(@common.Ticks::from_repr(10).every(@common.Ticks::from_repr(5)))
  assert_false(@common.Ticks::from_repr(10).every(@common.Ticks::from_repr(3)))
}

///|
test "ticks saturating_add" {
  let a = @common.Ticks::from_repr(5)
  assert_eq(a.saturating_add(a).0, 10)
}

///|
test "ticks saturating_sub" {
  assert_eq(
    @common.Ticks::from_repr(5).saturating_sub(@common.Ticks::from_repr(9)).0,
    0,
  )
}

///|
test "ticks min and max" {
  let a = @common.Ticks::from_repr(1)
  let b = @common.Ticks::from_repr(2)
  assert_eq(a.min(b), a)
  assert_eq(a.max(b), b)
}

///|
test "ticks mul_float" {
  assert_eq(@common.Ticks::from_repr(10).mul_float(0.5).0, 5)
}

///|
test "ticks add sub inverse" {
  let a = @common.Ticks::from_repr(7)
  let b = @common.Ticks::from_repr(3)
  assert_eq(a + b - b, a)
}

///|
test "altitude meters roundtrip" {
  let mut m : Float = -20.0
  while m <= 20.0 {
    assert_true((@common.Altitude::from_meters(m).to_meters() - m).abs() <= 2.0)
    m = m + 4.0
  }
}

///|
test "altitude to_meters scales by two" {
  assert_true(
    (@common.Altitude::from_repr(10).to_meters() - 20.0).abs() < 0.001,
  )
}

///|
test "altitude from_u8 to_u8 roundtrip" {
  for u = 0; u < 256; u = u + 17 {
    assert_eq(@common.Altitude::from_u8(u).to_u8(), u)
  }
}

///|
test "altitude norm roundtrip" {
  let mut n : Float = -1.0
  while n <= 1.0 {
    assert_true((@common.Altitude::from_norm(n).to_norm() - n).abs() < 0.05)
    n = n + 0.25
  }
}

///|
test "altitude submerged flag" {
  assert_true(@common.Altitude::from_meters(-10.0).is_submerged())
  assert_false(@common.Altitude::from_meters(-10.0).is_airborne())
}

///|
test "altitude airborne flag" {
  assert_true(@common.Altitude::from_meters(10.0).is_airborne())
  assert_false(@common.Altitude::from_meters(10.0).is_submerged())
}

///|
test "altitude zero flags" {
  assert_false(@common.altitude_zero.is_airborne())
  assert_false(@common.altitude_zero.is_submerged())
}

///|
test "altitude clamp" {
  let lo = @common.Altitude::from_repr(-5)
  let hi = @common.Altitude::from_repr(5)
  assert_eq(@common.Altitude::from_repr(-10).clamp(lo, hi), lo)
  assert_eq(@common.Altitude::from_repr(10).clamp(lo, hi), hi)
  assert_eq(
    @common.Altitude::from_repr(2).clamp(lo, hi),
    @common.Altitude::from_repr(2),
  )
}

///|
test "altitude clamp_magnitude" {
  let lim = @common.Altitude::from_repr(4)
  assert_eq(@common.Altitude::from_repr(9).clamp_magnitude(lim), lim)
  assert_eq(
    @common.Altitude::from_repr(-9).clamp_magnitude(lim),
    @common.Altitude::from_repr(-4),
  )
}

///|
test "altitude lerp" {
  assert_eq(
    @common.Altitude::from_repr(0).lerp(@common.Altitude::from_repr(10), 0.5).0,
    5,
  )
}

///|
test "altitude mul_float" {
  assert_eq(@common.Altitude::from_repr(6).mul_float(0.5).0, 3)
}

///|
test "altitude difference" {
  assert_eq(
    @common.Altitude::from_repr(10).difference(@common.Altitude::from_repr(4)).0,
    6,
  )
  assert_eq(
    @common.Altitude::from_repr(4).difference(@common.Altitude::from_repr(10)).0,
    6,
  )
}

///|
test "altitude add sub neg" {
  let a = @common.Altitude::from_repr(5)
  let b = @common.Altitude::from_repr(3)
  assert_eq(a + b - b, a)
  assert_eq(-a + a, @common.altitude_zero)
}

///|
test "velocity mps roundtrip" {
  let mut v : Float = 0.0
  while v < 30.0 {
    assert_true((@common.Velocity::from_mps(v).to_mps() - v).abs() < 0.2)
    v = v + 2.5
  }
}

///|
test "velocity knots roundtrip" {
  let mut k : Float = 0.0
  while k < 40.0 {
    assert_true((@common.Velocity::from_knots(k).to_knots() - k).abs() < 0.3)
    k = k + 3.5
  }
}

///|
test "velocity abs" {
  assert_eq(@common.Velocity::from_repr(-5).abs().0, 5)
  assert_eq(@common.Velocity::from_repr(5).abs().0, 5)
}

///|
test "velocity clamp" {
  let lo = @common.Velocity::from_repr(-5)
  let hi = @common.Velocity::from_repr(5)
  assert_eq(@common.Velocity::from_repr(-20).clamp(lo, hi), lo)
  assert_eq(@common.Velocity::from_repr(20).clamp(lo, hi), hi)
}

///|
test "velocity clamp_magnitude" {
  let lim = @common.Velocity::from_repr(4)
  assert_eq(@common.velocity_max.clamp_magnitude(lim), lim)
  assert_eq(
    @common.Velocity::from_repr(-9).clamp_magnitude(lim),
    @common.Velocity::from_repr(-4),
  )
}

///|
test "velocity lerp" {
  assert_eq(
    @common.Velocity::from_repr(0).lerp(@common.Velocity::from_repr(8), 0.5).0,
    4,
  )
}

///|
test "velocity difference" {
  assert_eq(
    @common.Velocity::from_repr(9).difference(@common.Velocity::from_repr(4)).0,
    5,
  )
}

///|
test "velocity add sub neg" {
  let a = @common.Velocity::from_repr(6)
  let b = @common.Velocity::from_repr(2)
  assert_eq(a + b - b, a)
  assert_eq(-a + a, @common.velocity_zero)
}

///|
test "velocity from whole cmps" {
  assert_true(@common.Velocity::from_whole_cmps(100).to_mps() > 0.0)
}
