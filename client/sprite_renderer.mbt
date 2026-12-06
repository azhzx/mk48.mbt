// Port of upstream client/src/sprite.rs and particle.rs; no shadow-map pass yet.

///|
pub struct SpriteRenderer {
  gl : WebGL2
  program : GlHandle
  buffer : GlHandle
  color : GlHandle
  normal : GlHandle
  u_view : GlHandle
  u_sun : GlHandle
  p_program : GlHandle
  p_buffer : GlHandle
  p_view : GlHandle
  p_wind : GlHandle
}

///|
fn link_program(gl : WebGL2, vertex : String, fragment : String) -> GlHandle {
  let p = gl_create_program(gl)
  gl_attach(gl, p, compile(gl, 35633, vertex))
  gl_attach(gl, p, compile(gl, 35632, fragment))
  gl_link(gl, p)
  if !gl_program_ok(gl, p) {
    abort(gl_program_log(gl, p))
  }
  p
}

///|
pub fn SpriteRenderer::new(gl : WebGL2) -> SpriteRenderer {
  let program = link_program(gl, sprite3_vert, sprite3_frag)
  let p_program = link_program(gl, particle_vert, particle_frag)
  {
    gl,
    program,
    buffer: gl_buffer(gl),
    color: gl_texture(gl),
    normal: gl_texture(gl),
    u_view: gl_uniform(gl, program, "uView"),
    u_sun: gl_uniform(gl, program, "uSun"),
    p_program,
    p_buffer: gl_buffer(gl),
    p_view: gl_uniform(gl, p_program, "uView"),
    p_wind: gl_uniform(gl, p_program, "uWind_uTime_uScale"),
  }
}

///|
pub fn SpriteRenderer::upload_maps(
  self : SpriteRenderer,
  color : ImageEl,
  normal : ImageEl,
) -> Unit {
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, self.color)
  gl_texture_from_image(self.gl, color)
  gl_active_texture(self.gl, 1)
  gl_bind_texture(self.gl, self.normal)
  gl_texture_from_image(self.gl, normal)
  gl_active_texture(self.gl, 0)
}

///|
pub fn SpriteRenderer::draw(
  self : SpriteRenderer,
  vertices : String,
  count : Int32,
  view : String,
) -> Unit {
  if count == 0 {
    return
  }
  let gl = self.gl
  gl_blend(gl)
  gl_use(gl, self.program)
  gl_active_texture(gl, 0)
  gl_bind_texture(gl, self.color)
  gl_uniform1i(gl, gl_uniform(gl, self.program, "uColor"), 0)
  gl_active_texture(gl, 1)
  gl_bind_texture(gl, self.normal)
  gl_uniform1i(gl, gl_uniform(gl, self.program, "uNormal"), 1)
  gl_active_texture(gl, 0)
  gl_uniform_mat3(gl, self.u_view, view)
  // weather.rs: normalize(vec3(0.5, 0.5, 0.8)).
  let norm = (1.14 : Double).sqrt()
  gl_uniform3f(gl, self.u_sun, 0.5 / norm, 0.5 / norm, 0.8 / norm)
  gl_bind_buffer(gl, self.buffer)
  gl_buffer_data_csv(gl, vertices)
  gl_reset_attributes(gl)
  gl_attrib_pointer(gl, gl_attrib(gl, self.program, "position"), 4, 9, 0)
  gl_attrib_pointer(gl, gl_attrib(gl, self.program, "uv"), 2, 9, 4)
  gl_attrib_pointer(gl, gl_attrib(gl, self.program, "alpha"), 1, 9, 6)
  gl_attrib_pointer(gl, gl_attrib(gl, self.program, "tangent"), 2, 9, 7)
  gl_draw_arrays(gl, 0, count)
}

///|
/// Packed particle layout is x,y,vx,vy,color,radius,smoothness,created.
pub fn SpriteRenderer::draw_particles(
  self : SpriteRenderer,
  vertices : String,
  count : Int32,
  view : String,
  wind : @com.Vec2,
  altitude : Float,
  time : Double,
  scale : Double,
) -> Unit {
  if count == 0 {
    return
  }
  let gl = self.gl
  gl_use(gl, self.p_program)
  gl_premultiplied_blend(gl)
  gl_uniform_mat3(gl, self.p_view, view)
  gl_uniform1f(
    gl,
    gl_uniform(gl, self.p_program, "altitude"),
    altitude.to_double(),
  )
  gl_uniform4f(
    gl,
    self.p_wind,
    wind.x.to_double(),
    wind.y.to_double(),
    time,
    scale,
  )
  gl_bind_buffer(gl, self.p_buffer)
  gl_buffer_data_csv(gl, vertices)
  gl_reset_attributes(gl)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "position"), 2, 8, 0)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "velocity"), 2, 8, 2)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "color"), 1, 8, 4)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "radius"), 1, 8, 5)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "smoothness"), 1, 8, 6)
  gl_attrib_pointer(gl, gl_attrib(gl, self.p_program, "created"), 1, 8, 7)
  gl_draw_points(gl, 0, count)
  gl_blend(gl)
}
