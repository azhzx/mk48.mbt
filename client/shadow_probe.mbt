// Minimal off-screen render probe: draws a red fullscreen quad into an RGBA8
// FBO and reads it back. Used by ?shprobe=1 to verify rasterisation before
// wiring the real shadow pass.

///|
pub fn run_shadow_probe(gl : WebGL2) -> String {
  let size : Int32 = 128
  let fb = gl_framebuffer(gl)
  let color = gl_color_texture(gl, size)
  gl_framebuffer_color(gl, fb, color)
  let depth = gl_depth_texture(gl, size)
  gl_framebuffer_depth(gl, fb, depth)
  gl_draw_color(gl)
  gl_read_color(gl)
  let complete = gl_check_framebuffer(gl)
  let vs = gl_create_shader(gl, 35633)
  gl_shader_source(
    gl, vs, "#version 300 es\nin vec2 p;\nvoid main() { gl_Position = vec4(p, 0.0, 1.0); }\n",
  )
  gl_compile_shader(gl, vs)
  let fs = gl_create_shader(gl, 35632)
  gl_shader_source(
    gl, fs, "#version 300 es\nprecision mediump float;\nout vec4 o;\nvoid main() { o = vec4(1.0, 0.0, 0.0, 1.0); }\n",
  )
  gl_compile_shader(gl, fs)
  if !gl_shader_ok(gl, vs) || !gl_shader_ok(gl, fs) {
    return "shader:" + gl_shader_log(gl, vs) + gl_shader_log(gl, fs)
  }
  let program = gl_create_program(gl)
  gl_attach(gl, program, vs)
  gl_attach(gl, program, fs)
  gl_bind_attrib(gl, program, 0, "p")
  gl_link(gl, program)
  if !gl_program_ok(gl, program) {
    return "link:" + gl_program_log(gl, program)
  }
  let buffer = gl_buffer(gl)
  gl_bind_framebuffer(gl, fb)
  gl_viewport(gl, size, size)
  gl_clear_errors(gl)
  gl_use(gl, program)
  gl_bind_buffer(gl, buffer)
  gl_buffer_data_csv(gl, "-1,-1,1,-1,-1,1,-1,1,1,-1,1,1")
  gl_reset_attributes(gl)
  gl_attrib_pointer(gl, 0, 2, 2, 0)
  gl_draw_arrays(gl, 0, 6)
  let gl_err = gl_error(gl)
  let avg = gl_read_pixels_avg(gl, size, size)
  gl_bind_framebuffer(gl, gl_null_handle())
  gl_viewport(gl, 1280, 720)
  "ok=" + complete.to_string() + ",err=" + gl_err.to_string() + ",avg=" + avg
}

///|
/// Renders a flat 16x16 world-space grid through the light matrix into an
/// off-screen RGBA8 target (depth in the red channel) and returns the average.
pub fn run_grid_probe(gl : WebGL2) -> String {
  let size : Int32 = 256
  let extent : Float = 6000.0
  let fb = gl_framebuffer(gl)
  let color = gl_color_texture(gl, size)
  gl_framebuffer_color(gl, fb, color)
  let depth = gl_depth_texture(gl, size)
  gl_framebuffer_depth(gl, fb, depth)
  gl_draw_color(gl)
  gl_read_color(gl)
  let complete = gl_check_framebuffer(gl)
  let vs = gl_create_shader(gl, 35633)
  gl_shader_source(
    gl,
    vs,
    "#version 300 es\n" +
    "in vec2 a_uv;\n" +
    "uniform mat4 uM;\n" +
    "uniform float uE;\n" +
    "void main() { gl_Position = uM * vec4(a_uv * uE, 0.0, 1.0); }\n",
  )
  gl_compile_shader(gl, vs)
  let fs = gl_create_shader(gl, 35632)
  gl_shader_source(
    gl, fs, "#version 300 es\nprecision mediump float;\nout vec4 o;\nvoid main() { o = vec4(gl_FragCoord.z, 0.0, 0.0, 1.0); }\n",
  )
  gl_compile_shader(gl, fs)
  if !gl_shader_ok(gl, vs) || !gl_shader_ok(gl, fs) {
    return "shader:" + gl_shader_log(gl, vs) + gl_shader_log(gl, fs)
  }
  let program = gl_create_program(gl)
  gl_attach(gl, program, vs)
  gl_attach(gl, program, fs)
  gl_bind_attrib(gl, program, 0, "a_uv")
  gl_link(gl, program)
  if !gl_program_ok(gl, program) {
    return "link:" + gl_program_log(gl, program)
  }
  let buffer = gl_buffer(gl)
  gl_bind_framebuffer(gl, fb)
  gl_viewport(gl, size, size)
  gl_clear_errors(gl)
  gl_use(gl, program)
  gl_uniform_mat4(gl, gl_uniform(gl, program, "uM"), grid_matrix(extent))
  gl_uniform1f(gl, gl_uniform(gl, program, "uE"), extent.to_double())
  gl_bind_buffer(gl, buffer)
  gl_buffer_data_csv(gl, grid_csv(16))
  gl_reset_attributes(gl)
  gl_attrib_pointer(gl, 0, 2, 2, 0)
  gl_depth_test(gl, true)
  gl_depth_mask(gl, true)
  gl_clear_depth(gl)
  gl_draw_arrays(gl, 0, 16 * 16 * 6)
  let gl_err = gl_error(gl)
  let avg = gl_read_pixels_avg(gl, size, size)
  gl_depth_test(gl, false)
  gl_bind_framebuffer(gl, gl_null_handle())
  gl_viewport(gl, 1280, 720)
  "ok=" + complete.to_string() + ",err=" + gl_err.to_string() + ",avg=" + avg
}

///|
fn grid_csv(n : Int32) -> String {
  let out = StringBuilder()
  let mut first = true
  for y = 0; y < n; y = y + 1 {
    for x = 0; x < n; x = x + 1 {
      let denom : Float = Float::from_int(n)
      let x0 : Float = -1.0 + 2.0 * Float::from_int(x) / denom
      let x1 : Float = -1.0 + 2.0 * Float::from_int(x + 1) / denom
      let y0 : Float = -1.0 + 2.0 * Float::from_int(y) / denom
      let y1 : Float = -1.0 + 2.0 * Float::from_int(y + 1) / denom
      let verts = [(x0, y0), (x1, y0), (x0, y1), (x0, y1), (x1, y0), (x1, y1)]
      for v in verts {
        if first {
          first = false
        } else {
          out.write_string(",")
        }
        out.write_string(v.0.to_string() + "," + v.1.to_string())
      }
    }
  }
  out.to_string()
}

///|
fn grid_matrix(extent : Float) -> String {
  let lx : Float = 0.4683
  let ly : Float = 0.4683
  let lz : Float = 0.7493
  let rlen = (lx * lx + ly * ly).sqrt()
  let rx = -ly / rlen
  let ry = lx / rlen
  let ux = -lz * ry
  let uy = lz * rx
  let uz = lx * ry - ly * rx
  let sx : Float = 1.0 / (extent * 1.2)
  let sz : Float = 1.0 / (extent * 2.0)
  [
    (sx * rx).to_string(),
    (sx * ux).to_string(),
    (sz * lx).to_string(),
    "0",
    (sx * ry).to_string(),
    (sx * uy).to_string(),
    (sz * ly).to_string(),
    "0",
    "0",
    (sx * uz).to_string(),
    (sz * lz).to_string(),
    "0",
    "0",
    "0",
    "0",
    "1",
  ].join(",")
}
