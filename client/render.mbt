// WebGL2 renderer: ocean background plus textured sprite quads from the atlas.

///|
let sprite_vert : String = "#version 300 es\n" +
  "in vec2 a_pos;\n" +
  "in vec2 a_uv;\n" +
  "in float a_alpha;\n" +
  "uniform vec2 u_view;\n" +
  "uniform vec2 u_camera;\n" +
  "out vec2 v_uv;\n" +
  "out float v_alpha;\n" +
  "void main() {\n" +
  "  vec2 p = (a_pos - u_camera) / u_view;\n" +
  "  gl_Position = vec4(p.x, -p.y, 0.0, 1.0);\n" +
  "  v_uv = a_uv;\n" +
  "  v_alpha = a_alpha;\n" +
  "}\n"

///|
let sprite_frag : String = "#version 300 es\n" +
  "precision mediump float;\n" +
  "in vec2 v_uv;\n" +
  "in float v_alpha;\n" +
  "uniform sampler2D u_tex;\n" +
  "uniform vec4 u_tint;\n" +
  "out vec4 out_color;\n" +
  "void main() {\n" +
  "  vec4 c = texture(u_tex, v_uv);\n" +
  "  out_color = vec4(c.rgb * u_tint.rgb, c.a * u_tint.a * v_alpha);\n" +
  "}\n"

///|
pub struct Renderer {
  canvas : Canvas
  gl : WebGL2
  program : GlHandle
  attr_pos : Int32
  attr_uv : Int32
  attr_alpha : Int32
  uni_view : GlHandle
  uni_camera : GlHandle
  uni_tex : GlHandle
  uni_tint : GlHandle
  buffer : GlHandle
}

///|
fn cos_float(x : Float) -> Float {
  Float::from_double(@math.cos(x.to_double()))
}

///|
fn sin_float(x : Float) -> Float {
  Float::from_double(@math.sin(x.to_double()))
}

///|
fn compile(gl : WebGL2, kind : Int32, source : String) -> GlHandle {
  let sh = gl_create_shader(gl, kind)
  gl_shader_source(gl, sh, source)
  gl_compile_shader(gl, sh)
  if !gl_shader_ok(gl, sh) {
    abort("shader error: " + gl_shader_log(gl, sh))
  }
  sh
}

///|
pub fn Renderer::new(canvas : Canvas, antialias : Bool) -> Renderer {
  let gl = canvas_context(canvas, antialias)
  let vs = compile(gl, 35633, sprite_vert) // VERTEX_SHADER
  let fs_ = compile(gl, 35632, sprite_frag) // FRAGMENT_SHADER
  let program = gl_create_program(gl)
  gl_attach(gl, program, vs)
  gl_attach(gl, program, fs_)
  gl_link(gl, program)
  if !gl_program_ok(gl, program) {
    println("program error: " + gl_program_log(gl, program))
  }
  gl_use(gl, program)
  let buffer = gl_buffer(gl)
  {
    canvas,
    gl,
    program,
    attr_pos: gl_attrib(gl, program, "a_pos"),
    attr_uv: gl_attrib(gl, program, "a_uv"),
    attr_alpha: gl_attrib(gl, program, "a_alpha"),
    uni_view: gl_uniform(gl, program, "u_view"),
    uni_camera: gl_uniform(gl, program, "u_camera"),
    uni_tex: gl_uniform(gl, program, "u_tex"),
    uni_tint: gl_uniform(gl, program, "u_tint"),
    buffer,
  }
}

///|
/// Uploads the sprite atlas once it is decoded by the browser.
pub fn Renderer::upload_atlas(self : Renderer, image : ImageEl) -> GlHandle {
  let tex = gl_texture(self.gl)
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, tex)
  gl_texture_from_image(self.gl, image)
  gl_use(self.gl, self.program)
  gl_uniform1i(self.gl, self.uni_tex, 0)
  tex
}

///|
pub fn Renderer::gl_handle(self : Renderer) -> WebGL2 {
  self.gl
}

///|
/// Emits six vertices (two triangles) for one textured quad.
pub fn push_quad(
  out : StringBuilder,
  cx : Float,
  cy : Float,
  half_l : Float,
  half_w : Float,
  angle : Float,
  u0 : Float,
  v0 : Float,
  u1 : Float,
  v1 : Float,
  alpha : Float,
) -> Unit {
  let c : Float = cos_float(angle)
  let s : Float = sin_float(angle)
  let mut first = out.to_string().length() == 0
  let corners : Array[(Float, Float)] = [
    (-half_l, -half_w),
    (half_l, -half_w),
    (half_l, half_w),
    (-half_l, -half_w),
    (half_l, half_w),
    (-half_l, half_w),
  ]
  let uvs : Array[(Float, Float)] = [
    (u0, v0),
    (u1, v0),
    (u1, v1),
    (u0, v0),
    (u1, v1),
    (u0, v1),
  ]
  for i = 0; i < 6; i = i + 1 {
    let (lx, ly) = corners[i]
    let (u, v) = uvs[i]
    if !first {
      out.write_string(",")
    }
    first = false
    out.write_string((cx + lx * c - ly * s).to_string())
    out.write_string(",")
    out.write_string((cy + lx * s + ly * c).to_string())
    out.write_string(",")
    out.write_string(u.to_string())
    out.write_string(",")
    out.write_string(v.to_string())
    out.write_string(",")
    out.write_string(alpha.to_string())
  }
}

///|
pub fn Renderer::begin_frame(self : Renderer, w : Int32, h : Int32) -> Unit {
  gl_viewport(self.gl, w, h)
  gl_clear(self.gl, 0.055, 0.176, 0.278)
  gl_blend(self.gl)
  gl_use(self.gl, self.program)
}

///|
pub fn Renderer::draw(
  self : Renderer,
  w : Int32,
  h : Int32,
  cam_x : Float,
  cam_y : Float,
  zoom : Float,
  verts : String,
  count : Int32,
) -> Unit {
  gl_use(self.gl, self.program)
  let half_w : Float = Float::from_int(w) / (2.0 : Float) / zoom
  let half_h : Float = Float::from_int(h) / (2.0 : Float) / zoom
  gl_uniform2f(self.gl, self.uni_view, half_w.to_double(), half_h.to_double())
  gl_uniform2f(self.gl, self.uni_camera, cam_x.to_double(), cam_y.to_double())
  gl_uniform4f(self.gl, self.uni_tint, 1.0, 1.0, 1.0, 1.0)
  gl_bind_buffer(self.gl, self.buffer)
  gl_buffer_data_csv(self.gl, verts)
  gl_reset_attributes(self.gl)
  gl_attrib_pointer(self.gl, self.attr_pos, 2, 5, 0)
  gl_attrib_pointer(self.gl, self.attr_uv, 2, 5, 2)
  gl_attrib_pointer(self.gl, self.attr_alpha, 1, 5, 4)
  gl_draw_arrays(self.gl, 0, count)
}

///|
/// Uploads the terrain colour map (RGBA, size x size) as a texture on unit 0 and
/// draws it as one world-sized quad.
pub fn Renderer::upload_terrain(
  self : Renderer,
  csv : String,
  size : Int32,
) -> GlHandle {
  let tex = gl_texture(self.gl)
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, tex)
  gl_terrain_from_csv(self.gl, size, csv)
  gl_use(self.gl, self.program)
  gl_uniform1i(self.gl, self.uni_tex, 0)
  tex
}

///|
pub fn Renderer::bind_atlas(self : Renderer, tex : GlHandle) -> Unit {
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, tex)
}

///|
/// Draws the terrain quad spanning the whole world.
pub fn Renderer::draw_terrain(
  self : Renderer,
  w : Int32,
  h : Int32,
  cam_x : Float,
  cam_y : Float,
  zoom : Float,
  half : Float,
  tex : GlHandle,
) -> Unit {
  gl_active_texture(self.gl, 0)
  gl_bind_texture(self.gl, tex)
  gl_use(self.gl, self.program)
  gl_uniform1i(self.gl, self.uni_tex, 0)
  let verts = StringBuilder::new()
  push_quad(verts, 0.0, 0.0, half, half, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0)
  self.draw(w, h, cam_x, cam_y, zoom, verts.to_string(), 6)
}
