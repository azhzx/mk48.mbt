// Minimal WebGL2 / DOM bindings for the MoonBit client.
//
// Every function here is a thin wrapper over the browser API; all game logic
// stays in MoonBit (common/sim/client), and this file is the only place that
// knows about the host.

///|
type Canvas

///|
type WebGL2

///|
type GlHandle

///|
type ImageEl

///|
pub extern "js" fn canvas_by_id(id : String) -> Canvas =
  #| (id) => document.getElementById(id)

///|
pub extern "js" fn canvas_context(c : Canvas) -> WebGL2 =
  #| (c) => c.getContext("webgl2", { alpha: false, antialias: false, depth: true })

///|
pub extern "js" fn canvas_width(c : Canvas) -> Int =
  #| (c) => c.width

///|
pub extern "js" fn canvas_height(c : Canvas) -> Int =
  #| (c) => c.height

///|
pub extern "js" fn canvas_resize(c : Canvas, w : Int, h : Int) -> Unit =
  #| (c, w, h) => { c.width = w; c.height = h }

///|
pub extern "js" fn now_ms() -> Double =
  #| () => performance.now()

///|
pub extern "js" fn raf(cb : (Double) -> Unit) -> Unit =
  #| (cb) => requestAnimationFrame((t) => cb(t))

// ---------------------------------------------------------------- shaders

///|
pub extern "js" fn gl_create_shader(gl : WebGL2, kind : Int) -> GlHandle =
  #| (gl, kind) => gl.createShader(kind)

///|
pub extern "js" fn gl_shader_source(gl : WebGL2, sh : GlHandle, src : String) -> Unit =
  #| (gl, sh, src) => gl.shaderSource(sh, src)

///|
pub extern "js" fn gl_compile_shader(gl : WebGL2, sh : GlHandle) -> Unit =
  #| (gl, sh) => gl.compileShader(sh)

///|
pub extern "js" fn gl_shader_ok(gl : WebGL2, sh : GlHandle) -> Bool =
  #| (gl, sh) => gl.getShaderParameter(sh, gl.COMPILE_STATUS)

///|
pub extern "js" fn gl_shader_log(gl : WebGL2, sh : GlHandle) -> String =
  #| (gl, sh) => String(gl.getShaderInfoLog(sh))

///|
pub extern "js" fn gl_create_program(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createProgram()

///|
pub extern "js" fn gl_attach(gl : WebGL2, p : GlHandle, sh : GlHandle) -> Unit =
  #| (gl, p, sh) => gl.attachShader(p, sh)

///|
pub extern "js" fn gl_link(gl : WebGL2, p : GlHandle) -> Unit =
  #| (gl, p) => gl.linkProgram(p)

///|
pub extern "js" fn gl_program_ok(gl : WebGL2, p : GlHandle) -> Bool =
  #| (gl, p) => gl.getProgramParameter(p, gl.LINK_STATUS)

///|
pub extern "js" fn gl_program_log(gl : WebGL2, p : GlHandle) -> String =
  #| (gl, p) => String(gl.getProgramInfoLog(p))

///|
pub extern "js" fn gl_use(gl : WebGL2, p : GlHandle) -> Unit =
  #| (gl, p) => gl.useProgram(p)

///|
pub extern "js" fn gl_attrib(gl : WebGL2, p : GlHandle, name : String) -> Int =
  #| (gl, p, name) => gl.getAttribLocation(p, name)

///|
pub extern "js" fn gl_uniform(gl : WebGL2, p : GlHandle, name : String) -> GlHandle =
  #| (gl, p, name) => gl.getUniformLocation(p, name)

// ---------------------------------------------------------------- buffers

///|
pub extern "js" fn gl_buffer(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createBuffer()

///|
pub extern "js" fn gl_bind_buffer(gl : WebGL2, b : GlHandle) -> Unit =
  #| (gl, b) => gl.bindBuffer(gl.ARRAY_BUFFER, b)

///|
pub extern "js" fn gl_buffer_data_csv(gl : WebGL2, csv : String) -> Unit =
  #| (gl, csv) => {
  #|   const parts = csv.length === 0 ? [] : csv.split(",");
  #|   const a = new Float32Array(parts.length);
  #|   for (let i = 0; i < parts.length; i++) a[i] = +parts[i];
  #|   gl.bufferData(gl.ARRAY_BUFFER, a, gl.DYNAMIC_DRAW);
  #| }

///|
pub extern "js" fn gl_attrib_pointer(
  gl : WebGL2,
  loc : Int,
  size : Int,
  stride : Int,
  offset : Int,
) -> Unit =
  #| (gl, loc, size, stride, offset) => {
  #|   gl.enableVertexAttribArray(loc);
  #|   gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4);
  #| }

// ---------------------------------------------------------------- textures

///|
pub extern "js" fn gl_texture(gl : WebGL2) -> GlHandle =
  #| (gl) => gl.createTexture()

///|
pub extern "js" fn gl_bind_texture(gl : WebGL2, t : GlHandle) -> Unit =
  #| (gl, t) => gl.bindTexture(gl.TEXTURE_2D, t)

///|
pub extern "js" fn gl_texture_from_image(gl : WebGL2, img : ImageEl) -> Unit =
  #| (gl, img) => {
  #|   gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  #|   gl.generateMipmap(gl.TEXTURE_2D);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

///|
pub extern "js" fn image_by_id(id : String) -> ImageEl =
  #| (id) => document.getElementById(id)

///|
pub extern "js" fn image_ready(img : ImageEl) -> Bool =
  #| (img) => img.complete && img.naturalWidth > 0

// ---------------------------------------------------------------- uniforms

///|
pub extern "js" fn gl_uniform2f(gl : WebGL2, loc : GlHandle, x : Double, y : Double) -> Unit =
  #| (gl, loc, x, y) => gl.uniform2f(loc, x, y)

///|
pub extern "js" fn gl_uniform1f(gl : WebGL2, loc : GlHandle, x : Double) -> Unit =
  #| (gl, loc, x) => gl.uniform1f(loc, x)

///|
pub extern "js" fn gl_uniform4f(
  gl : WebGL2,
  loc : GlHandle,
  x : Double,
  y : Double,
  z : Double,
  w : Double,
) -> Unit =
  #| (gl, loc, x, y, z, w) => gl.uniform4f(loc, x, y, z, w)

///|
pub extern "js" fn gl_uniform1i(gl : WebGL2, loc : GlHandle, x : Int) -> Unit =
  #| (gl, loc, x) => gl.uniform1i(loc, x)

// ---------------------------------------------------------------- state

///|
pub extern "js" fn gl_viewport(gl : WebGL2, w : Int, h : Int) -> Unit =
  #| (gl, w, h) => gl.viewport(0, 0, w, h)

///|
pub extern "js" fn gl_clear(gl : WebGL2, r : Double, g : Double, b : Double) -> Unit =
  #| (gl, r, g, b) => {
  #|   gl.clearColor(r, g, b, 1.0);
  #|   gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  #| }

///|
pub extern "js" fn gl_blend(gl : WebGL2) -> Unit =
  #| (gl) => {
  #|   gl.enable(gl.BLEND);
  #|   gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
  #| }

///|
pub extern "js" fn gl_draw_arrays(gl : WebGL2, first : Int, count : Int) -> Unit =
  #| (gl, first, count) => {
  #|   gl.drawArrays(gl.TRIANGLES, first, count);

  #| }

///|
pub extern "js" fn gl_vertex_count_const() -> Int =
  #| () => 0

///|
pub extern "js" fn window_width() -> Int =
  #| () => window.innerWidth

///|
pub extern "js" fn window_height() -> Int =
  #| () => window.innerHeight

///|
pub extern "js" fn handle_is_null(h : GlHandle) -> Bool =
  #| (h) => h === null



///|
pub extern "js" fn gl_texture_from_bytes(
  gl : WebGL2,
  w : Int,
  h : Int,
  data : Bytes,
) -> Unit =
  #| (gl, w, h, data) => {
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

// ---------------------------------------------------------------- input

///|
pub extern "js" fn mouse_x() -> Int =
  #| () => window.__mk48_mouse_x || 0

///|
pub extern "js" fn mouse_y() -> Int =
  #| () => window.__mk48_mouse_y || 0

///|
pub extern "js" fn mouse_down() -> Bool =
  #| () => !!window.__mk48_mouse_down

///|
pub extern "js" fn key_down(code : String) -> Bool =
  #| (code) => !!window.__mk48_keys && !!window.__mk48_keys[code]

// ---------------------------------------------------------------- dom

///|
pub extern "js" fn set_text(id : String, text : String) -> Unit =
  #| (id, text) => { const e = document.getElementById(id); if (e) e.textContent = text; }

///|
/// Builds the terrain colour texture straight from a CSV of heights (metres).
/// Sampling and colouring are pure data prep; the terrain itself lives in
/// common/terrain.mbt.
pub extern "js" fn gl_terrain_from_csv(gl : WebGL2, size : Int, csv : String) -> Unit =
  #| (gl, size, csv) => {
  #|   const parts = csv.split(",");
  #|   const data = new Uint8Array(size * size * 4);
  #|   for (let i = 0; i < size * size; i++) {
  #|     const alt = +parts[i] || -100;
  #|     let r = 14, g = 43, b = 74;
  #|     if (alt >= -1) {
  #|       if (alt < 4) { r = 196; g = 178; b = 120; }
  #|       else if (alt < 30) { r = 96; g = 122; b = 70; }
  #|       else { r = 120; g = 120; b = 112; }
  #|     } else if (alt > -60) {
  #|       const t = (alt + 60) / 59;
  #|       r = 14 + t * 20; g = 43 + t * 40; b = 74 + t * 40;
  #|     }
  #|     data[i * 4] = r; data[i * 4 + 1] = g; data[i * 4 + 2] = b; data[i * 4 + 3] = 255;
  #|   }
  #|   gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  #|   gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  #| }

///|
/// Registers the browser input listeners once (mouse/keys are read by the loop).
pub extern "js" fn install_input() -> Unit =
  #| () => {
  #|   if (window.__mk48_input) return;
  #|   window.__mk48_input = true;
  #|   window.__mk48_keys = {};
  #|   window.addEventListener("keydown", (e) => {
  #|     window.__mk48_keys[e.code] = true;
  #|     if (e.code === "Space") e.preventDefault();
  #|   });
  #|   window.addEventListener("keyup", (e) => { window.__mk48_keys[e.code] = false; });
  #|   window.addEventListener("mousemove", (e) => {
  #|     window.__mk48_mouse_x = e.clientX;
  #|     window.__mk48_mouse_y = e.clientY;
  #|   });
  #|   window.addEventListener("mousedown", () => { window.__mk48_mouse_down = true; });
  #|   window.addEventListener("mouseup", () => { window.__mk48_mouse_down = false; });
  #|   window.addEventListener("blur", () => { window.__mk48_keys = {}; window.__mk48_mouse_down = false; });
  #|   window.addEventListener("wheel", (e) => {
  #|     e.preventDefault();
  #|     window.__mk48_wheel = (window.__mk48_wheel || 0) + e.deltaY;
  #|   }, { passive: false });
  #|   window.addEventListener("contextmenu", (e) => e.preventDefault());
  #| }

///|
/// Publishes a small state string for automated (CDP) checks.
pub extern "js" fn set_state(s : String) -> Unit =
  #| (s) => { window.__mk48_state = s; }

///|
pub extern "js" fn take_wheel() -> Double =
  #| () => { const v = window.__mk48_wheel || 0; window.__mk48_wheel = 0; return v; }

///|
pub extern "js" fn set_html(id : String, html : String) -> Unit =
  #| (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; }

///|
pub extern "js" fn show(id : String, visible : Bool) -> Unit =
  #| (id, visible) => { const e = document.getElementById(id); if (e) e.style.display = visible ? "" : "none"; }

///|
pub extern "js" fn install_clicks() -> Unit =
  #| () => {
  #|   if (window.__mk48_clicks) return;
  #|   window.__mk48_clicks = true;
  #|   window.__mk48_click = "";
  #|   document.addEventListener("click", (e) => {
  #|     const el = e.target.closest ? e.target.closest("[data-act]") : null;
  #|     if (el) window.__mk48_click = el.getAttribute("data-act");
  #|   });
  #| }

///|
pub extern "js" fn take_click() -> String =
  #| () => { const v = window.__mk48_click || ""; window.__mk48_click = ""; return v; }

///|
pub extern "js" fn value_of(id : String) -> String =
  #| (id) => { const e = document.getElementById(id); return e ? e.value : ""; }

///|
pub extern "js" fn set_value(id : String, v : String) -> Unit =
  #| (id, v) => { const e = document.getElementById(id); if (e) e.value = v; }

///|
pub extern "js" fn install_chat() -> Unit =
  #| () => {
  #|   if (window.__mk48_chat) return;
  #|   window.__mk48_chat = true;
  #|   window.__mk48_enter = false;
  #|   window.addEventListener("keydown", (e) => {
  #|     const input = document.getElementById("chat-input");
  #|     if (e.code === "Enter" && input) {
  #|       if (document.activeElement !== input) { input.focus(); }
  #|       else { window.__mk48_enter = true; e.preventDefault(); }
  #|     }
  #|   });
  #| }

///|
pub extern "js" fn take_enter() -> Bool =
  #| () => { const v = window.__mk48_enter; window.__mk48_enter = false; return !!v; }

///|
pub extern "js" fn storage_get(key : String) -> String =
  #| (key) => { try { return localStorage.getItem(key) || ""; } catch (e) { return ""; } }

///|
pub extern "js" fn storage_set(key : String, v : String) -> Unit =
  #| (key, v) => { try { localStorage.setItem(key, v); } catch (e) {} }

// ---------------------------------------------------------------- touch

///|
pub extern "js" fn install_touch() -> Unit =
  #| () => {
  #|   if (window.__mk48_touch) return;
  #|   window.__mk48_touch = true;
  #|   const set = (t) => { window.__mk48_mouse_x = t.clientX; window.__mk48_mouse_y = t.clientY; };
  #|   window.addEventListener("touchstart", (e) => {
  #|     if (e.touches.length) { set(e.touches[0]); window.__mk48_mouse_down = true; }
  #|     if (!document.getElementById("chat-input") || document.activeElement !== document.getElementById("chat-input")) e.preventDefault();
  #|   }, { passive: false });
  #|   window.addEventListener("touchmove", (e) => {
  #|     if (e.touches.length) set(e.touches[0]);
  #|   }, { passive: true });
  #|   window.addEventListener("touchend", () => { window.__mk48_mouse_down = false; });
  #| }

// ---------------------------------------------------------------- audio

///|
pub extern "js" fn audio_init(src : String) -> Unit =
  #| (src) => {
  #|   if (window.__mk48_audio_ctx) return;
  #|   const Ctx = window.AudioContext || window.webkitAudioContext;
  #|   if (!Ctx) return;
  #|   const ctx = new Ctx();
  #|   window.__mk48_audio_ctx = ctx;
  #|   window.__mk48_audio_ready = false;
  #|   fetch(src)
  #|     .then((r) => r.arrayBuffer())
  #|     .then((b) => ctx.decodeAudioData(b))
  #|     .then((buf) => { window.__mk48_audio_buf = buf; window.__mk48_audio_ready = true; })
  #|     .catch(() => {});
  #|   const resume = () => { if (ctx.state === "suspended") ctx.resume(); };
  #|   window.addEventListener("pointerdown", resume);
  #|   window.addEventListener("keydown", resume);
  #| }

///|
pub extern "js" fn audio_ready() -> Bool =
  #| () => !!window.__mk48_audio_ready

///|
pub extern "js" fn audio_play(start : Double, duration : Double, volume : Double) -> Unit =
  #| (start, duration, volume) => {
  #|   const ctx = window.__mk48_audio_ctx;
  #|   const buf = window.__mk48_audio_buf;
  #|   if (!ctx || !buf || volume <= 0.01) return;
  #|   const src = ctx.createBufferSource();
  #|   src.buffer = buf;
  #|   const gain = ctx.createGain();
  #|   gain.gain.value = Math.min(1, volume);
  #|   src.connect(gain).connect(ctx.destination);
  #|   try { src.start(0, start, duration); } catch (e) {}
  #| }
