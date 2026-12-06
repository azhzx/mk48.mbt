// Shadow map: terrain grid + unit quads rendered into an RGBA8 target with
// gl_FragCoord.z in the red channel. Depth is sampled manually (with PCF) by
// the background shader; 8-bit precision needs a generous bias.

///|
pub struct ShadowMap {
  gl : WebGL2
  size : Int32
  fbo : GlHandle
  color_tex : GlHandle
  depth_tex : GlHandle
  terrain_program : GlHandle
  terrain_buffer : GlHandle
  boat_program : GlHandle
  boat_buffer : GlHandle
  ok : Bool
}

///|
fn sm_compile(gl : WebGL2, kind : Int32, src : String) -> GlHandle? {
  let sh = gl_create_shader(gl, kind)
  gl_shader_source(gl, sh, src)
  gl_compile_shader(gl, sh)
  if gl_shader_ok(gl, sh) {
    Some(sh)
  } else {
    println("shadow shader: " + gl_shader_log(gl, sh))
    None
  }
}

///|
fn sm_link(gl : WebGL2, vs_src : String, fs_src : String) -> GlHandle? {
  let vs = sm_compile(gl, 35633, vs_src)
  let fs = sm_compile(gl, 35632, fs_src)
  match (vs, fs) {
    (Some(v), Some(f)) => {
      let p = gl_create_program(gl)
      gl_attach(gl, p, v)
      gl_attach(gl, p, f)
      gl_link(gl, p)
      if gl_program_ok(gl, p) {
        Some(p)
      } else {
        println("shadow link: " + gl_program_log(gl, p))
        None
      }
    }
    _ => None
  }
}

///|
pub fn ShadowMap::new(gl : WebGL2, size : Int32) -> ShadowMap {
  let fbo = gl_framebuffer(gl)
  let color = gl_color_texture(gl, size)
  gl_framebuffer_color(gl, fbo, color)
  let depth = gl_depth_texture(gl, size)
  gl_framebuffer_depth(gl, fbo, depth)
  gl_draw_color(gl)
  gl_read_color(gl)
  let complete = gl_check_framebuffer(gl)
  gl_bind_framebuffer(gl, gl_null_handle())
  let vs = "#version 300 es\n" +
    "in vec2 a_uv;\n" +
    "uniform mat4 uM;\n" +
    "uniform float uE;\n" +
    "uniform mat3 uTex;\n" +
    "uniform sampler2D uHeight;\n" +
    "out float vH;\n" +
    "void main() {\n" +
    "  vec2 w = a_uv * uE;\n" +
    "  float h = texture(uHeight, (uTex * vec3(w, 1.0)).xy).a;\n" +
    "  vH = h * 400.0 - 200.0;\n" +
    "  gl_Position = uM * vec4(w, vH, 1.0);\n" +
    "}\n"
  let fs = "#version 300 es\nprecision mediump float;\nin float vH;\nout vec4 o;\nvoid main() { o = vec4(clamp((vH + 200.0) / 400.0, 0.0, 1.0), 0.0, 0.0, 1.0); }\n"
  let terrain_program = match sm_link(gl, vs, fs) {
    Some(p) => p
    None => gl_create_program(gl)
  }
  let boat_vs = "#version 300 es\n" +
    "in vec3 a_pos;\n" +
    "uniform mat4 uM;\n" +
    "out float vH;\n" +
    "void main() { vH = a_pos.z; gl_Position = uM * vec4(a_pos, 1.0); }\n"
  let boat_program = match sm_link(gl, boat_vs, fs) {
    Some(p) => p
    None => gl_create_program(gl)
  }
  {
    gl,
    size,
    fbo,
    color_tex: color,
    depth_tex: depth,
    terrain_program,
    terrain_buffer: gl_buffer(gl),
    boat_program,
    boat_buffer: gl_buffer(gl),
    ok: complete,
  }
}

///|
pub fn ShadowMap::ready(self : ShadowMap) -> Bool {
  self.ok &&
  gl_program_ok(self.gl, self.terrain_program) &&
  gl_program_ok(self.gl, self.boat_program)
}

///|
pub fn ShadowMap::color_texture(self : ShadowMap) -> GlHandle {
  self.color_tex
}

///|
pub fn ShadowMap::read_pixel(self : ShadowMap, x : Int32, y : Int32) -> String {
  gl_bind_framebuffer(self.gl, self.fbo)
  let v = gl_read_pixel(self.gl, x, y)
  gl_bind_framebuffer(self.gl, gl_null_handle())
  v
}

///|
pub fn ShadowMap::read_avg(self : ShadowMap) -> String {
  gl_bind_framebuffer(self.gl, self.fbo)
  let v = gl_read_pixels_avg(self.gl, self.size, self.size)
  gl_bind_framebuffer(self.gl, gl_null_handle())
  v
}

///|
/// Column-major light matrix translating the camera to the origin.
pub fn shadow_light_matrix(
  cam_x : Float,
  cam_y : Float,
  extent : Float,
) -> String {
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
  let m00 = sx * rx
  let m01 = sx * ry
  let m10 = sx * ux
  let m11 = sx * uy
  let m12 = sx * uz
  let m20 = -sz * lx
  let m21 = -sz * ly
  let m22 = -sz * lz
  let tx = -(m00 * cam_x + m01 * cam_y)
  let ty = -(m10 * cam_x + m11 * cam_y)
  let tz = -(m20 * cam_x + m21 * cam_y)
  [
    m00.to_string(),
    m10.to_string(),
    m20.to_string(),
    "0",
    m01.to_string(),
    m11.to_string(),
    m21.to_string(),
    "0",
    "0",
    m12.to_string(),
    m22.to_string(),
    "0",
    tx.to_string(),
    ty.to_string(),
    tz.to_string(),
    "1",
  ].join(",")
}

///|
fn sm_grid_csv(n : Int32) -> String {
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
let shadow_grid : String = sm_grid_csv(64)

///|
/// Renders the terrain grid (and optional unit quads) into the shadow target.
/// boat_csv holds world-space triangles: x,y,z per vertex.
pub fn ShadowMap::render(
  self : ShadowMap,
  cam_x : Float,
  cam_y : Float,
  extent : Float,
  height_tex : GlHandle,
  half_extent : Float,
  boat_csv : String,
) -> Unit {
  gl_bind_framebuffer(self.gl, self.fbo)
  gl_viewport(self.gl, self.size, self.size)
  gl_clear(self.gl, 0.0, 0.0, 0.0)
  gl_depth_test(self.gl, true)
  gl_depth_mask(self.gl, true)
  let matrix = shadow_light_matrix(cam_x, cam_y, extent)
  // Terrain.
  gl_use(self.gl, self.terrain_program)
  gl_uniform_mat4(
    self.gl,
    gl_uniform(self.gl, self.terrain_program, "uM"),
    matrix,
  )
  gl_uniform1f(
    self.gl,
    gl_uniform(self.gl, self.terrain_program, "uE"),
    extent.to_double(),
  )
  let scale = (1.0 : Float) / (half_extent * 2.0)
  gl_uniform_mat3(
    self.gl,
    gl_uniform(self.gl, self.terrain_program, "uTex"),
    scale.to_string() + ",0,0,0," + scale.to_string() + ",0,0.5,0.5,1",
  )
  gl_uniform1i(self.gl, gl_uniform(self.gl, self.terrain_program, "uHeight"), 0)
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, height_tex)
  gl_bind_buffer(self.gl, self.terrain_buffer)
  gl_buffer_data_csv(self.gl, shadow_grid)
  gl_reset_attributes(self.gl)
  gl_attrib_pointer(
    self.gl,
    gl_attrib(self.gl, self.terrain_program, "a_uv"),
    2,
    2,
    0,
  )
  gl_draw_arrays(self.gl, 0, 64 * 64 * 6)
  // Units.
  if boat_csv.length() > 0 {
    gl_use(self.gl, self.boat_program)
    gl_uniform_mat4(
      self.gl,
      gl_uniform(self.gl, self.boat_program, "uM"),
      matrix,
    )
    gl_bind_buffer(self.gl, self.boat_buffer)
    gl_buffer_data_csv(self.gl, boat_csv)
    gl_reset_attributes(self.gl)
    gl_attrib_pointer(
      self.gl,
      gl_attrib(self.gl, self.boat_program, "a_pos"),
      3,
      3,
      0,
    )
    gl_draw_arrays(self.gl, 0, boat_csv.split(",").length() / 3)
  }
  gl_depth_test(self.gl, false)
  gl_bind_framebuffer(self.gl, gl_null_handle())
}
