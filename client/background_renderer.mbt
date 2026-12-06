// Port of mk48's Mk48BackgroundLayer draw path: a fullscreen quad evaluated
// against the terrain height texture and the detail texture.

///|
pub struct BackgroundRenderer {
  gl : WebGL2
  program : GlHandle
  buffer : GlHandle
  attr_pos : Int32
  attr_uv : Int32
  u_camera : GlHandle
  u_texture : GlHandle
  u_height : GlHandle
  u_detail : GlHandle
  u_derivative : GlHandle
  u_time : GlHandle
  u_sun : GlHandle
  u_water_sun : GlHandle
  u_wind : GlHandle
  u_shadow_matrix : GlHandle
  u_shadow : GlHandle
  u_shadow_tex : GlHandle
  shadows : Bool
  shadow_tex : GlHandle
  baked_shadows : Bool
  shadow_map : Bool
  u_shadow_map : GlHandle
  u_shadow_texel : GlHandle
  height_tex : GlHandle
  detail_tex : GlHandle
  mut height_half_extent : Float
  mut detail_ready : Bool
  mut ok : Bool
}

///|
fn background_compiles(gl : WebGL2, kind : Int32, source : String) -> GlHandle? {
  let sh = gl_create_shader(gl, kind)
  gl_shader_source(gl, sh, source)
  gl_compile_shader(gl, sh)
  if gl_shader_ok(gl, sh) {
    Some(sh)
  } else {
    println("background shader error: " + gl_shader_log(gl, sh))
    None
  }
}

///|
pub fn BackgroundRenderer::new(
  gl : WebGL2,
  dynamic_waves : Bool,
  animations : Bool,
  shadows : Bool,
  baked_shadows : Bool,
  shadow_map : Bool,
) -> BackgroundRenderer {
  let empty = {
    gl,
    program: gl_create_program(gl),
    buffer: gl_buffer(gl),
    attr_pos: 0,
    attr_uv: 0,
    u_camera: gl_uniform(gl, gl_create_program(gl), "uCamera"),
    u_texture: gl_uniform(gl, gl_create_program(gl), "uTexture"),
    u_height: gl_uniform(gl, gl_create_program(gl), "uHeight"),
    u_detail: gl_uniform(gl, gl_create_program(gl), "uDetail"),
    u_derivative: gl_uniform(gl, gl_create_program(gl), "uDerivative"),
    u_time: gl_uniform(gl, gl_create_program(gl), "uTime"),
    u_sun: gl_uniform(gl, gl_create_program(gl), "uSun"),
    u_water_sun: gl_uniform(gl, gl_create_program(gl), "uWaterSun"),
    u_wind: gl_uniform(gl, gl_create_program(gl), "uWind"),
    u_shadow_matrix: gl_uniform(gl, gl_create_program(gl), "uShadowMatrix"),
    u_shadow: gl_uniform(gl, gl_create_program(gl), "uShadow"),
    u_shadow_tex: gl_uniform(gl, gl_create_program(gl), "uShadowTex"),
    shadows,
    shadow_tex: gl_texture(gl),
    baked_shadows,
    shadow_map,
    u_shadow_map: gl_uniform(gl, gl_create_program(gl), "uShadowMap"),
    u_shadow_texel: gl_uniform(gl, gl_create_program(gl), "uShadowTexel"),
    height_tex: gl_texture(gl),
    detail_tex: gl_texture(gl),
    height_half_extent: 6000.0,
    detail_ready: false,
    ok: false,
  }
  let vs = background_compiles(gl, 35633, background_vert_source())
  let frag_mode = if debug_flag("bgprobe3") {
    "probe"
  } else if debug_flag("bgdebug") {
    "debug"
  } else {
    "normal"
  }
  let frag = if debug_flag("bgprobe3") {
    background_shadow_probe_frag_source()
  } else if debug_flag("bgdebug") {
    background_debug_frag_source()
  } else {
    background_frag_source(
      dynamic_waves, animations, shadows, baked_shadows, shadow_map,
    )
  }
  let fs = background_compiles(gl, 35632, frag)
  match (vs, fs) {
    (Some(v), Some(f)) => {
      let program = gl_create_program(gl)
      gl_attach(gl, program, v)
      gl_attach(gl, program, f)
      gl_bind_attrib(gl, program, 0, "position")
      gl_bind_attrib(gl, program, 1, "uv")
      gl_link(gl, program)
      if !gl_program_ok(gl, program) {
        println("background program error: " + gl_program_log(gl, program))
        empty
      } else {
        gl_use(gl, program)
        debug_mark(
          "bgattr",
          gl_attrib(gl, program, "position").to_string() +
          "," +
          gl_attrib(gl, program, "uv").to_string(),
        )
        let nulls = [
          ("uShadowMap", handle_is_null(gl_uniform(gl, program, "uShadowMap"))),
          (
            "uShadowMatrix",
            handle_is_null(gl_uniform(gl, program, "uShadowMatrix")),
          ),
          (
            "uShadowTexel",
            handle_is_null(gl_uniform(gl, program, "uShadowTexel")),
          ),
          ("uCamera", handle_is_null(gl_uniform(gl, program, "uCamera"))),
          ("uTexture", handle_is_null(gl_uniform(gl, program, "uTexture"))),
          ("uHeight", handle_is_null(gl_uniform(gl, program, "uHeight"))),
          ("uDetail", handle_is_null(gl_uniform(gl, program, "uDetail"))),
          ("uTime", handle_is_null(gl_uniform(gl, program, "uTime"))),
          ("uSun", handle_is_null(gl_uniform(gl, program, "uSun"))),
          ("uWind", handle_is_null(gl_uniform(gl, program, "uWind"))),
        ]
        let mut null_text = ""
        for pair in nulls {
          if pair.1 {
            null_text = null_text + pair.0 + ","
          }
        }
        debug_mark("bgnull", null_text)
        {
          gl,
          program,
          buffer: empty.buffer,
          attr_pos: gl_attrib(gl, program, "position"),
          attr_uv: gl_attrib(gl, program, "uv"),
          u_camera: gl_uniform(gl, program, "uCamera"),
          u_texture: gl_uniform(gl, program, "uTexture"),
          u_height: gl_uniform(gl, program, "uHeight"),
          u_detail: gl_uniform(gl, program, "uDetail"),
          u_derivative: gl_uniform(gl, program, "uDerivative"),
          u_time: gl_uniform(gl, program, "uTime"),
          u_sun: gl_uniform(gl, program, "uSun"),
          u_water_sun: gl_uniform(gl, program, "uWaterSun"),
          u_wind: gl_uniform(gl, program, "uWind"),
          u_shadow_matrix: gl_uniform(gl, program, "uShadowMatrix"),
          u_shadow: gl_uniform(gl, program, "uShadow"),
          u_shadow_tex: gl_uniform(gl, program, "uShadowTex"),
          shadows,
          shadow_tex: empty.shadow_tex,
          baked_shadows,
          shadow_map,
          u_shadow_map: gl_uniform(gl, program, "uShadowMap"),
          u_shadow_texel: gl_uniform(gl, program, "uShadowTexel"),
          height_tex: empty.height_tex,
          detail_tex: empty.detail_tex,
          height_half_extent: 6000.0,
          detail_ready: false,
          ok: true,
        }
      }
    }
    _ => empty
  }
}

///|
pub fn BackgroundRenderer::upload_shadow(
  self : BackgroundRenderer,
  size : Int32,
  data : Bytes,
) -> Unit {
  gl_active_texture(self.gl, 3)
  gl_bind_texture(self.gl, self.shadow_tex)
  gl_texture_from_bytes(self.gl, size, size, data)
  gl_active_texture(self.gl, 0)
}

///|
pub fn BackgroundRenderer::height_texture(
  self : BackgroundRenderer,
) -> GlHandle {
  self.height_tex
}

///|
pub fn BackgroundRenderer::ready(self : BackgroundRenderer) -> Bool {
  self.ok &&
  self.detail_ready &&
  !handle_is_null(self.height_tex) &&
  !handle_is_null(self.detail_tex)
}

///|
pub fn BackgroundRenderer::upload_height(
  self : BackgroundRenderer,
  size : Int32,
  half_extent : Float,
  data : Bytes,
) -> Unit {
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, self.height_tex)
  gl_texture_from_bytes(self.gl, size, size, data)
  self.height_half_extent = half_extent
}

///|
pub fn BackgroundRenderer::upload_detail(
  self : BackgroundRenderer,
  image : ImageEl,
) -> Unit {
  gl_active_texture(self.gl, 1)
  gl_bind_texture(self.gl, self.detail_tex)
  gl_texture_from_image(self.gl, image)
  gl_texture_repeat(self.gl)
  self.detail_ready = true
}

///|
pub fn BackgroundRenderer::draw(
  self : BackgroundRenderer,
  w : Int32,
  h : Int32,
  cam_x : Float,
  cam_y : Float,
  zoom : Float,
  time : Float,
  shadow_tex : GlHandle,
  shadow_matrix_csv : String,
  shadow_enabled : Bool,
) -> Unit {
  let half_w : Float = Float::from_int(w) / (2.0 : Float) / zoom
  let half_h : Float = Float::from_int(h) / (2.0 : Float) / zoom
  gl_use(self.gl, self.program)
  if shadow_enabled {
    gl_uniform_mat4(self.gl, self.u_shadow_matrix, shadow_matrix_csv)
    gl_uniform1i(self.gl, self.u_shadow, 2)
    gl_active_texture(self.gl, 2)
    gl_bind_texture(self.gl, shadow_tex)
    gl_active_texture(self.gl, 0)
  }
  if self.shadow_map && shadow_enabled {
    gl_uniform1i(self.gl, self.u_shadow_map, 4)
    gl_uniform_mat4(self.gl, self.u_shadow_matrix, shadow_matrix_csv)
    gl_uniform1f(self.gl, self.u_shadow_texel, 1.0 / 1024.0)
    gl_active_texture(self.gl, 4)
    gl_bind_texture(self.gl, shadow_tex)
    gl_active_texture(self.gl, 0)
  }
  if self.baked_shadows {
    gl_uniform1i(self.gl, self.u_shadow_tex, 3)
    gl_active_texture(self.gl, 3)
    gl_bind_texture(self.gl, self.shadow_tex)
    gl_active_texture(self.gl, 0)
  }
  gl_uniform1i(self.gl, self.u_height, 0)
  gl_uniform1i(self.gl, self.u_detail, 1)
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, self.height_tex)
  gl_active_texture(self.gl, 1)
  gl_bind_texture(self.gl, self.detail_tex)
  gl_uniform_mat3(
    self.gl,
    self.u_camera,
    half_w.to_string() +
    ",0,0,0," +
    (-half_h).to_string() +
    ",0," +
    cam_x.to_string() +
    "," +
    cam_y.to_string() +
    ",1",
  )
  let scale = (1.0 : Float) / (self.height_half_extent * 2.0)
  gl_uniform_mat3(
    self.gl,
    self.u_texture,
    scale.to_string() + ",0,0,0," + scale.to_string() + ",0,0.5,0.5,1",
  )
  let derivative : Float = 1.0 / zoom
  gl_uniform1f(self.gl, self.u_derivative, derivative.to_double())
  gl_uniform1f(self.gl, self.u_time, time.to_double())
  gl_uniform3f(self.gl, self.u_sun, 0.4683, 0.4683, 0.7493)
  gl_uniform3f(self.gl, self.u_water_sun, 0.5076, 0.5076, 0.6964)
  gl_uniform2f(self.gl, self.u_wind, 7.0, 1.5)
  gl_bind_buffer(self.gl, self.buffer)
  gl_buffer_data_csv(
    self.gl,
    "-1,-1,0,1,-1,-1,1,-1,0,1,1,-1,-1,1,0,1,-1,1,-1,1,0,1,-1,1,1,-1,0,1,1,-1,1,1,0,1,1,1",
  )
  gl_reset_attributes(self.gl)
  gl_attrib_pointer(self.gl, self.attr_pos, 4, 6, 0)
  gl_attrib_pointer(self.gl, self.attr_uv, 2, 6, 4)
  gl_clear_errors(self.gl)
  let mut steps = ""
  steps = steps + "a" + gl_error(self.gl).to_string() + ","
  gl_bind_buffer(self.gl, self.buffer)
  gl_buffer_data_csv(
    self.gl,
    "-1,-1,0,1,-1,-1,1,-1,0,1,1,-1,-1,1,0,1,-1,1,-1,1,0,1,-1,1,1,-1,0,1,1,-1,1,1,0,1,1,1",
  )
  steps = steps + "b" + gl_error(self.gl).to_string() + ","
  gl_reset_attributes(self.gl)
  gl_attrib_pointer(self.gl, self.attr_pos, 4, 6, 0)
  gl_attrib_pointer(self.gl, self.attr_uv, 2, 6, 4)
  steps = steps + "c" + gl_error(self.gl).to_string() + ","
  gl_clear_errors(self.gl)
  gl_clear_errors(self.gl)
  gl_draw_arrays(self.gl, 0, 6)
  if gl_error(self.gl) != 0 {
    self.ok = false
    return
  }
  steps = steps + "d0"
  gl_reset_attributes(self.gl)
  gl_clear_errors(self.gl)
  gl_draw_arrays(self.gl, 0, 6)
  steps = steps + ",bare" + gl_error(self.gl).to_string()
  debug_mark("bgerr", steps)
  gl_active_texture(self.gl, 0)
}
