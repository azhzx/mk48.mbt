// SPDX-License-Identifier: AGPL-3.0-or-later
// Batched colored ribbon lines for upstream trail endpoints.

///|
pub struct TrailRenderer {
  gl : WebGL2
  program : GlHandle
  buffer : GlHandle
  view : GlHandle
  camera : GlHandle
  tint : GlHandle
}

///|
let trail_vert = "#version 300 es\nin vec2 a_pos;\nin vec2 a_uv;\nin float a_alpha;\nuniform vec2 u_view;\nuniform vec2 u_camera;\nout float v_alpha;\nvoid main(){vec2 p=(a_pos-u_camera)/u_view;gl_Position=vec4(p.x,-p.y,0.0,1.0);v_alpha=a_alpha;}\n"

///|
let trail_frag = "#version 300 es\nprecision mediump float;\nin float v_alpha;\nuniform vec4 u_tint;\nout vec4 out_color;\nvoid main(){out_color=vec4(u_tint.rgb,u_tint.a*v_alpha); }\n"

///|
pub fn TrailRenderer::new(gl : WebGL2) -> TrailRenderer {
  let vs = compile(gl, 35633, trail_vert)
  let fs = compile(gl, 35632, trail_frag)
  let program = gl_create_program(gl)
  gl_attach(gl, program, vs)
  gl_attach(gl, program, fs)
  gl_link(gl, program)
  if !gl_program_ok(gl, program) {
    abort(gl_program_log(gl, program))
  }
  {
    gl,
    program,
    buffer: gl_buffer(gl),
    view: gl_uniform(gl, program, "u_view"),
    camera: gl_uniform(gl, program, "u_camera"),
    tint: gl_uniform(gl, program, "u_tint"),
  }
}

///|
pub fn TrailRenderer::draw(
  self : TrailRenderer,
  w : Int32,
  h : Int32,
  cam_x : Float,
  cam_y : Float,
  zoom : Float,
  vertices : String,
  count : Int32,
) -> Unit {
  self.draw_tinted(
    w, h, cam_x, cam_y, zoom, vertices, count, 1.0, 1.0, 1.0, 1.0,
  )
}

///|
pub fn TrailRenderer::draw_tinted(
  self : TrailRenderer,
  w : Int32,
  h : Int32,
  cam_x : Float,
  cam_y : Float,
  zoom : Float,
  vertices : String,
  count : Int32,
  tint_r : Double,
  tint_g : Double,
  tint_b : Double,
  tint_a : Double,
) -> Unit {
  if count == 0 {
    return
  }
  let half_w = Float::from_int(w) / (2.0 : Float) / zoom
  let half_h = Float::from_int(h) / (2.0 : Float) / zoom
  gl_use(self.gl, self.program)
  gl_blend(self.gl)
  gl_uniform2f(self.gl, self.view, half_w.to_double(), half_h.to_double())
  gl_uniform2f(self.gl, self.camera, cam_x.to_double(), cam_y.to_double())
  gl_uniform4f(self.gl, self.tint, tint_r, tint_g, tint_b, tint_a)
  gl_bind_buffer(self.gl, self.buffer)
  gl_buffer_data_csv(self.gl, vertices)
  gl_reset_attributes(self.gl)
  gl_attrib_pointer(self.gl, gl_attrib(self.gl, self.program, "a_pos"), 2, 5, 0)
  gl_attrib_pointer(self.gl, gl_attrib(self.gl, self.program, "a_uv"), 2, 5, 2)
  gl_attrib_pointer(
    self.gl,
    gl_attrib(self.gl, self.program, "a_alpha"),
    1,
    5,
    4,
  )
  gl_draw_arrays(self.gl, 0, count)
}

///|
pub fn push_trail_ribbon(
  out : StringBuilder,
  start : @com.Vec2,
  end : @com.Vec2,
  half_width : Float,
  start_alpha : Float,
  end_alpha : Float,
) -> Unit {
  let direction = (end - start).normalize_or_zero()
  let perpendicular = @com.Vec2::new(-direction.y, direction.x).mul_float(
    half_width,
  )
  let points : Array[(@com.Vec2, Float)] = [
    (start + perpendicular, start_alpha),
    (end + perpendicular, end_alpha),
    (end - perpendicular, end_alpha),
    (start + perpendicular, start_alpha),
    (end - perpendicular, end_alpha),
    (start - perpendicular, start_alpha),
  ]
  for (point, alpha) in points {
    if out.to_string().length() > 0 {
      out.write_string(",")
    }
    out.write_string("\{point.x},\{point.y},0,0,\{alpha}")
  }
}
