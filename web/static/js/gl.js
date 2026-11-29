// WebGL2 renderer that runs the ORIGINAL mk48.io shaders verbatim.
// SPDX-License-Identifier: AGPL-3.0-or-later
// Shaders: client/src/shaders/{background,sprite}.{vert,frag} (Softbear, AGPL-3.0)

const TERRAIN_SCALE = 25.0;
const TERRAIN_OFFSET = 512;
const WORLD_ARCTIC = 1250.0;
const HEIGHT_FLIP = false;
const SHADOWS_ENABLED = true;
const SHADOW_MAP_SIZE = 1024;
const Z_RANGE = 400.0;
const KERNEL = 4;
const SHADOW_KERNEL = 4;

// ---- mat3 helpers (column-major, like glam) ----
function mat3Mul(a, b) {
  const o = new Float32Array(9);
  for (let c = 0; c < 3; c++) {
    for (let r = 0; r < 3; r++) {
      o[c*3+r] = a[0*3+r]*b[c*3+0] + a[1*3+r]*b[c*3+1] + a[2*3+r]*b[c*3+2];
    }
  }
  return o;
}
function mat3FromTranslation(x, y) { return new Float32Array([1,0,0, 0,1,0, x,y,1]); }
function mat3FromScale(x, y) { return new Float32Array([x,0,0, 0,y,0, 0,0,1]); }
function mat3FromAngle(a) { const c=Math.cos(a), s=Math.sin(a); return new Float32Array([c,s,0, -s,c,0, 0,0,1]); }
function mat3Invert(m) {
  const a=m[0],b=m[1],c=m[2],d=m[3],e=m[4],f=m[5],g=m[6],h=m[7],i=m[8];
  const A=e*i-f*h, B=f*g-d*i, C=d*h-e*g;
  const det = a*A + b*B + c*C;
  const id = 1.0/det;
  return new Float32Array([
    A*id, (c*h-b*i)*id, (b*f-c*e)*id,
    B*id, (a*i-c*g)*id, (c*d-a*f)*id,
    C*id, (b*g-a*h)*id, (a*e-b*d)*id,
  ]);
}

// ---- mat4 helpers (column-major, glam order) ----
function mat4Mul(a, b) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] = a[0 * 4 + r] * b[c * 4 + 0] + a[1 * 4 + r] * b[c * 4 + 1] +
                     a[2 * 4 + r] * b[c * 4 + 2] + a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return o;
}
function mat4LookAtRh(eye, target, up) {
  let f = [target[0] - eye[0], target[1] - eye[1], target[2] - eye[2]];
  let l = Math.hypot(f[0], f[1], f[2]) || 1;
  f = [f[0] / l, f[1] / l, f[2] / l];
  let s = [f[1] * up[2] - f[2] * up[1], f[2] * up[0] - f[0] * up[2], f[0] * up[1] - f[1] * up[0]];
  l = Math.hypot(s[0], s[1], s[2]) || 1;
  s = [s[0] / l, s[1] / l, s[2] / l];
  const u = [s[1] * f[2] - s[2] * f[1], s[2] * f[0] - s[0] * f[2], s[0] * f[1] - s[1] * f[0]];
  return new Float32Array([
    s[0], u[0], -f[0], 0,
    s[1], u[1], -f[1], 0,
    s[2], u[2], -f[2], 0,
    -(s[0] * eye[0] + s[1] * eye[1] + s[2] * eye[2]),
    -(u[0] * eye[0] + u[1] * eye[1] + u[2] * eye[2]),
    (f[0] * eye[0] + f[1] * eye[1] + f[2] * eye[2]), 1,
  ]);
}
// glam Mat4::orthographic_rh_gl
function mat4OrthoRhGl(left, right, bottom, top, near, far) {
  const rl = 1 / (right - left), tb = 1 / (top - bottom), fn = 1 / (far - near);
  return new Float32Array([
    2 * rl, 0, 0, 0,
    0, 2 * tb, 0, 0,
    0, 0, -2 * fn, 0,
    -(right + left) * rl, -(top + bottom) * tb, -(far + near) * fn, 1,
  ]);
}

class Mk48Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', {
      alpha: false, antialias: false, depth: false, premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });
    if (!gl) throw new Error('WebGL2 not supported');
    this.gl = gl;
    this.width = 1; this.height = 1;
    this.time = 0;
    this.spriteVertices = [];
    this.spriteTexture = null; // assigned by user

    this._createQuad();
    this._createFramebuffer();
    if (SHADOWS_ENABLED) this._createShadowTarget();
    this._createTextures();
  }

  _shader(type, source) {
    const gl = this.gl;
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(s);
      console.error('shader compile error:', log, source.slice(0, 400));
      throw new Error('shader compile error: ' + log);
    }
    return s;
  }

  _program(vertSrc, fragSrc) {
    const gl = this.gl;
    const p = gl.createProgram();
    gl.attachShader(p, this._shader(gl.VERTEX_SHADER, vertSrc));
    gl.attachShader(p, this._shader(gl.FRAGMENT_SHADER, fragSrc));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
      throw new Error('program link error: ' + gl.getProgramInfoLog(p));
    }
    const uniforms = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const info = gl.getActiveUniform(p, i);
      uniforms[info.name] = gl.getUniformLocation(p, info.name);
    }
    return { program: p, uniforms };
  }

  async loadShaders() {
    // Requests are issued one at a time with retries: the local dev server closes
    // connections per request, which occasionally aborts a parallel fetch.
    const read = async (p) => {
      let lastErr;
      for (let attempt = 0; attempt < 4; attempt++) {
        try {
          const r = await fetch(p + (attempt ? '?retry=' + attempt : ''), { cache: 'no-cache' });
          if (r.ok) return await r.text();
          lastErr = new Error('status ' + r.status);
        } catch (e) {
          lastErr = e;
        }
        await new Promise(res => setTimeout(res, 30));
      }
      throw new Error('failed to load ' + p + ': ' + lastErr);
    };
    const readAll = async (list) => {
      const out = [];
      for (const p of list) out.push(await read(p));
      return out;
    };
    const [bVert, bFrag, sVert, sFrag, pVert, pFrag] = await readAll([
      'shaders/background.vert',
      'shaders/background.frag',
      'shaders/sprite.vert',
      'shaders/sprite.frag',
      'shaders/particle.vert',
      'shaders/particle.frag',
    ]);
    const [shVert, shFrag] = await readAll([
      'shaders/background_shadow.vert',
      'shaders/shadow.frag',
    ]);

    // Same #defines the original client uses (see client/src/background.rs).
    const defines = [
      '#define ARCTIC ' + WORLD_ARCTIC.toFixed(1),
      '#define ANIMATIONS',
      '#define WAVES 6',
      SHADOWS_ENABLED ? '#define SHADOWS' : '',
    ].join('\n') + '\n';
    // background.frag already starts with "#version 300 es" and has a "#defines"
    // placeholder, exactly as client/src/background.rs builds it.
    const backgroundFrag = bFrag.replace('#defines', defines);
    const spriteFrag = '#version 300 es\n' + sFrag;

    this.background = this._program(bVert, backgroundFrag);
    this.sprite = this._program(sVert, spriteFrag);
    this.shadowProgram = this._program(shVert, shFrag);
    // particle.rs prepends "#version 300 es" + shadow defines to particle.vert.
    this.particle = this._program('#version 300 es\n' + pVert, '#version 300 es\n' + pFrag.replace(/^#version 300 es\s*/, ''));
    this.present = this._program(
      '#version 300 es\nin vec2 aPos; out vec2 vUv;\n' +
      'void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }',
      '#version 300 es\nprecision mediump float; in vec2 vUv; out vec4 fragColor;\n' +
      'uniform sampler2D uSampler;\n' +
      'void main(){\n' +
      '  vec4 linear = texture(uSampler, vUv);\n' +
      '  vec3 cl = linear.rgb;\n' +
      '  vec3 selector = ceil(cl - 0.0031308);\n' +
      '  vec3 under = 12.92 * cl;\n' +
      '  vec3 over = 1.055 * pow(cl, vec3(0.41666)) - 0.055;\n' +
      '  fragColor = vec4(mix(under, over, selector), linear.a);\n' +
      '}'
    );
  }

  _createQuad() {
    const gl = this.gl;
    // Full-screen triangle, exactly like kodiak BackgroundLayer::buffer_viewport.
    this.triBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.triBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,3, -1,-1, 3,-1]), gl.STATIC_DRAW);

    this.presentBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.presentBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);

    this.spriteVbo = gl.createBuffer();
  }

  _createShadowTarget() {
    const gl = this.gl;
    this.shadowTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    this.shadowFbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shadowTex, 0);
    gl.drawBuffers([gl.NONE]);   // depth-only framebuffer
    gl.readBuffer(gl.NONE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // Tessellation grid used by the shadow vertex shader (uv in 0..1).
    const nx = 384, ny = 216;
    const verts = new Float32Array((nx + 1) * (ny + 1) * 2);
    let v = 0;
    for (let x = 0; x <= nx; x++) {
      for (let y = 0; y <= ny; y++) {
        verts[v++] = x / nx;
        verts[v++] = y / ny;
      }
    }
    const idx = new Uint32Array(nx * ny * 6);
    let k = 0;
    for (let x = 0; x < nx; x++) {
      for (let y = 0; y < ny; y++) {
        const v00 = y + x * (ny + 1);
        const v10 = y + (x + 1) * (ny + 1);
        const v01 = (y + 1) + x * (ny + 1);
        const v11 = (y + 1) + (x + 1) * (ny + 1);
        idx[k++] = v00; idx[k++] = v10; idx[k++] = v11;
        idx[k++] = v11; idx[k++] = v01; idx[k++] = v00;
      }
    }
    this.shadowVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.shadowVbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    this.shadowIbo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.shadowIbo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
    this.shadowIndexCount = idx.length;
  }

  _createFramebuffer() {
    const gl = this.gl;
    this.fbo = gl.createFramebuffer();
    this.fboTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.fboTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  _createTextures() {
    const gl = this.gl;
    // Terrain height texture: TextureFormat::Alpha in the original -> here R8 with
    // alpha swizzled from red so that texelFetch(...).a in the shader works unchanged.
    this.heightTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.heightTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }

  // Loads an image while reporting download progress so the splash bar can move.
  // onProgress(src, receivedBytes, totalBytes) is called as chunks arrive.
  _loadImage(src, onProgress) {
    return new Promise((resolve, reject) => {
      fetch(src).then(async (res) => {
        if (!res.ok) throw new Error('failed to load ' + src);
        const total = parseInt(res.headers.get('content-length') || '0', 10);
        const toImage = async (blob) => {
          const url = URL.createObjectURL(blob);
          try {
            const img = new Image();
            await new Promise((ok, fail) => {
              img.onload = ok;
              img.onerror = () => fail(new Error('failed to decode ' + src));
              img.src = url;
            });
            return img;
          } finally {
            URL.revokeObjectURL(url);
          }
        };
        if (!res.body || !total) {
          const img = await toImage(await res.blob());
          if (onProgress) onProgress(src, 1, 1);
          resolve(img);
          return;
        }
        const reader = res.body.getReader();
        const chunks = [];
        let received = 0;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.length;
          if (onProgress) onProgress(src, received, total);
        }
        resolve(await toImage(new Blob(chunks, { type: 'image/png' })));
      }).catch(reject);
    });
  }

  async loadImages(onProgress) {
    const load = (src) => this._loadImage(src, onProgress);
    const [detail, atlasColor, atlasNormal] = await Promise.all([
      load('data/textures.png'),
      load('data/sprites_webgl.png'),
      load('data/sprites_normal_webgl.png'),
    ]);
    this.detailTexture = this._uploadImage(detail, true);
    this.atlasColor = this._uploadImage(atlasColor, true);
    this.atlasNormal = this._uploadImage(atlasNormal, true);
  }

  _uploadImage(img, mipmap) {
    const gl = this.gl;
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    if (mipmap) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    } else {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  }

  resize(width, height) {
    const gl = this.gl;
    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    gl.bindTexture(gl.TEXTURE_2D, this.fboTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, width, height, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.fboTexture, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  get aspect() { return this.width / this.height; }

  // ---- camera (kodiak Camera2d::View::new) ----
  cameraMatrices(center, zoom) {
    const aspect = this.aspect;
    const view = mat3Mul(mat3FromScale(1.0 / zoom, aspect / zoom), mat3FromTranslation(-center[0], -center[1]));
    return { view, camera: mat3Invert(view) };
  }

  // ---- terrain view + height texture (client/src/background.rs TerrainView) ----
  _terrainView(center, zoom) {
    const PADDING = KERNEL / 2 + SHADOW_KERNEL;
    const viewWidth = (z) => Math.max(Math.ceil(z * (1.0 / TERRAIN_SCALE)), PADDING) * 2 + PADDING * 2 + 1;
    const cx = Math.floor(center[0] / TERRAIN_SCALE + TERRAIN_OFFSET);
    const cy = Math.floor(center[1] / TERRAIN_SCALE + TERRAIN_OFFSET);
    return {
      cx, cy,
      dw: viewWidth(zoom),
      dh: viewWidth(zoom / this.aspect),
    };
  }

  _uploadHeight(view) {
    const gl = this.gl;
    const { cx, cy, dw, dh } = view;
    const x0 = cx - Math.trunc(dw / 2);
    const y0 = cy - Math.trunc(dh / 2);
    // The shader samples texelFetch(...).a, and the original uses an ALPHA texture.
    // We upload RGBA with every channel set so .a carries the height on any driver.
    const data = new Uint8Array(dw * dh * 4);
    for (let j = 0; j < dh; j++) {
      for (let i = 0; i < dw; i++) {
        const x = x0 + i;
        // Texture row 0 corresponds to the south edge (v increases northwards).
        const y = y0 + (HEIGHT_FLIP ? (dh - 1 - j) : j);
        let v = 0;
        if (x >= 0 && x < 1024 && y >= 0 && y < 1024) {
          v = (typeof terrainHeightByte === 'function')
            ? terrainHeightByte(x, y) : (noiseGenerator(x, y) & 0xf0);
        }
        const o = (j * dw + i) * 4;
        data[o] = v; data[o + 1] = v; data[o + 2] = v; data[o + 3] = v;
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, this.heightTexture);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, dw, dh, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  }

  // world -> terrain texture uv, exactly like background.rs world_space_to_uv_space():
  // translate(-center.corner()) then scale by 1/(dimensions*SCALE) then translate(0.5).
  _worldToUvMatrix(view) {
    const centerX = (view.cx - TERRAIN_OFFSET) * TERRAIN_SCALE;
    const centerY = (view.cy - TERRAIN_OFFSET) * TERRAIN_SCALE;
    const sx = 1.0 / (view.dw * TERRAIN_SCALE);
    const sy = 1.0 / (view.dh * TERRAIN_SCALE);
    return mat3Mul(mat3FromTranslation(0.5, 0.5),
      mat3Mul(mat3FromScale(sx, sy), mat3FromTranslation(-centerX, -centerY)));
  }

  // client/src/background.rs shadow_camera() (simplified to the equivalent ortho view)
  _shadowMatrices(camera, zoom, view) {
    const width = zoom * 2.0;
    const height = width / this.aspect;
    const sun = this._sun();

    // background.rs rotates the camera AABB by the sun and uses the rotated extents,
    // so the shadow map always covers the whole view.
    const zAxis = [sun[0], sun[1], sun[2]];
    let xAxis = [1, 0, 0];
    const up = [0, 1, 0];
    // xAxis = normalize(cross(up, zAxis))
    let cx = [up[1] * zAxis[2] - up[2] * zAxis[1], up[2] * zAxis[0] - up[0] * zAxis[2], up[0] * zAxis[1] - up[1] * zAxis[0]];
    let cl = Math.hypot(cx[0], cx[1], cx[2]) || 1;
    xAxis = [cx[0] / cl, cx[1] / cl, cx[2] / cl];
    const yAxis = [
      zAxis[1] * xAxis[2] - zAxis[2] * xAxis[1],
      zAxis[2] * xAxis[0] - zAxis[0] * xAxis[2],
      zAxis[0] * xAxis[1] - zAxis[1] * xAxis[0],
    ];
    // AABB of the view box (width x height x Z_RANGE, centred on the camera) in light space.
    // Including the z extent is what keeps the ortho depth range large enough: without it
    // the tilted light clips most of the view and leaves a hard shadow edge.
    const hw = width / 2, hh = height / 2, hz = Z_RANGE / 2;
    const ex = hw * Math.abs(xAxis[0]) + hh * Math.abs(xAxis[1]) + hz * Math.abs(xAxis[2]);
    const ey = hw * Math.abs(yAxis[0]) + hh * Math.abs(yAxis[1]) + hz * Math.abs(yAxis[2]);
    const ez = hw * Math.abs(zAxis[0]) + hh * Math.abs(zAxis[1]) + hz * Math.abs(zAxis[2]);
    const proj = mat4OrthoRhGl(-ex, ex, -ey, ey, 0.0, 2 * ez);

    const eye = [camera[0] + zAxis[0] * ez,
                 camera[1] + zAxis[1] * ez,
                 zAxis[2] * ez];
    const target = [camera[0], camera[1], 0];
    const view4 = mat4LookAtRh(eye, target, [0, 1, 0]);
    const vp = mat4Mul(proj, view4);

    // background.rs TerrainView::shadow_model_matrix() — like world_space_to_uv_space it is
    // centred on the view centre (center.corner()), not on the texture corner.
    const centerX = (view.cx - TERRAIN_OFFSET) * TERRAIN_SCALE;
    const centerY = (view.cy - TERRAIN_OFFSET) * TERRAIN_SCALE;
    const model = new Float32Array([
      view.dw * TERRAIN_SCALE, 0, 0, 0,
      0, view.dh * TERRAIN_SCALE, 0, 0,
      0, 0, Z_RANGE, 0,
      centerX - 0.5 * view.dw * TERRAIN_SCALE,
      centerY - 0.5 * view.dh * TERRAIN_SCALE,
      -Z_RANGE / 2, 1,
    ]);
    return { vp, model };
  }

  // Ships/obstacles cast their hulls into the same shadow map the terrain uses.
  _shadowCasterProgram() {
    if (this._casterProg) return this._casterProg;
    const vert = `#version 300 es
in vec2 aPos;
in float aAlt;
uniform mat4 uShadowMatrix;
void main() {
  gl_Position = uShadowMatrix * vec4(aPos, aAlt, 1.0);
}`;
    const frag = `#version 300 es
precision mediump float;
void main() {}`;
    this._casterProg = this._program(vert, frag);
    this._casterVbo = this.gl.createBuffer();
    return this._casterProg;
  }

  // casters: [{pos:[x,y], direction, length, width, altitude}]
  _renderShadowCasters(casters, vp) {
    if (!casters || !casters.length) return;
    const gl = this.gl;
    const sh = this._shadowCasterProgram();
    const verts = [];
    for (const c of casters) {
      const hl = Math.max(0.5, c.length * 0.5), hw = Math.max(0.3, c.width * 0.5);
      const cs = Math.cos(c.direction), sn = Math.sin(c.direction);
      const pt = (fx, fy) => [c.pos[0] + cs * fx - sn * fy, c.pos[1] + sn * fx + cs * fy];
      const p0 = pt(hl, hw), p1 = pt(hl, -hw), p2 = pt(-hl, -hw), p3 = pt(-hl, hw);
      for (const p of [p0, p1, p2, p0, p2, p3]) verts.push(p[0], p[1], c.altitude || 0);
    }
    gl.useProgram(sh.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this._casterVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
    const aPos = gl.getAttribLocation(sh.program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 12, 0);
    const aAlt = gl.getAttribLocation(sh.program, 'aAlt');
    if (aAlt >= 0) {
      gl.enableVertexAttribArray(aAlt);
      gl.vertexAttribPointer(aAlt, 1, gl.FLOAT, false, 12, 8);
    }
    if (sh.uniforms.uShadowMatrix) gl.uniformMatrix4fv(sh.uniforms.uShadowMatrix, false, vp);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.colorMask(false, false, false, false);
    gl.depthMask(true);
    gl.drawArrays(gl.TRIANGLES, 0, verts.length / 3);
  }

  _renderShadowMap(view, casters) {
    const gl = this.gl;
    const sh = this.shadowProgram;
    const { vp, model } = this._shadowMatrices(this._shadowCamera, this._shadowZoom, view);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.shadowFbo);
    gl.viewport(0, 0, SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
    gl.disable(gl.BLEND);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.colorMask(false, false, false, false);
    gl.depthMask(true);
    gl.clear(gl.DEPTH_BUFFER_BIT);

    gl.useProgram(sh.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.shadowVbo);
    const loc = gl.getAttribLocation(sh.program, 'position');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.shadowIbo);
    if (sh.uniforms.uModel) gl.uniformMatrix4fv(sh.uniforms.uModel, false, model);
    if (sh.uniforms.uViewProjection) gl.uniformMatrix4fv(sh.uniforms.uViewProjection, false, vp);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTexture);
    if (sh.uniforms.uHeight) gl.uniform1i(sh.uniforms.uHeight, 0);
    gl.drawElements(gl.TRIANGLES, this.shadowIndexCount, gl.UNSIGNED_INT, 0);

    this._renderShadowCasters(casters, vp);

    gl.disable(gl.DEPTH_TEST);
    gl.colorMask(true, true, true, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
    gl.viewport(0, 0, this.width, this.height);
    return vp;
  }

  // ---- drawing ----
  beginFrame(camera, zoom, time, casters) {
    const gl = this.gl;
    const view = this._terrainView(camera, zoom);
    this._uploadHeight(view);

    const m = this.cameraMatrices(camera, zoom);
    this._view = m.view;
    this._camera = m.camera;
    this._zoom = zoom; // used for particle pixels-per-unit

    let shadowMatrix = null;
    if (SHADOWS_ENABLED) {
      this._shadowCamera = camera;
      this._shadowZoom = zoom;
      shadowMatrix = this._renderShadowMap(view, casters);
      this._shadowMatrix = shadowMatrix;
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
    gl.viewport(0, 0, this.width, this.height);
    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    // background
    const bg = this.background;
    gl.useProgram(bg.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.triBuffer);
    const posLoc = gl.getAttribLocation(bg.program, 'position');
    const uvLoc = gl.getAttribLocation(bg.program, 'uv');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
    if (uvLoc >= 0) {
      gl.enableVertexAttribArray(uvLoc);
      gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 0, 0);
    }

    if (bg.uniforms.uCamera) gl.uniformMatrix3fv(bg.uniforms.uCamera, false, this._camera);
    if (bg.uniforms.uTexture) gl.uniformMatrix3fv(bg.uniforms.uTexture, false, this._worldToUvMatrix(view));
    if (bg.uniforms.uDerivative) gl.uniform1f(bg.uniforms.uDerivative, 2.0 * zoom / this.width);
    if (bg.uniforms.uTime) gl.uniform1f(bg.uniforms.uTime, time);
    if (bg.uniforms.uWind) gl.uniform2f(bg.uniforms.uWind, 7.0, 1.5);
    const sun = this._sun();
    if (bg.uniforms.uSun) gl.uniform3f(bg.uniforms.uSun, sun[0], sun[1], sun[2]);
    const ws = this._waterSun(sun);
    if (bg.uniforms.uWaterSun) gl.uniform3f(bg.uniforms.uWaterSun, ws[0], ws[1], ws[2]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heightTexture);
    if (bg.uniforms.uHeight) gl.uniform1i(bg.uniforms.uHeight, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.detailTexture);
    if (bg.uniforms.uDetail) gl.uniform1i(bg.uniforms.uDetail, 1);
    if (SHADOWS_ENABLED && shadowMatrix) {
      if (bg.uniforms.uShadowMatrix) gl.uniformMatrix4fv(bg.uniforms.uShadowMatrix, false, shadowMatrix);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
      if (bg.uniforms.uShadow) gl.uniform1i(bg.uniforms.uShadow, 2);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  _sun() {
    const v = [0.5, 0.5, 0.8];
    const l = Math.hypot(v[0], v[1], v[2]);
    return [v[0]/l, v[1]/l, v[2]/l];
  }
  _waterSun(sun) {
    const z = 0.6964;
    let dx = sun[0], dy = sun[1];
    const l = Math.hypot(dx, dy) || 1;
    dx /= l; dy /= l;
    return [dx * Math.sqrt(1 - z*z), dy * Math.sqrt(1 - z*z), z];
  }

  // sprite: {sprite, uvs, frame, center:[x,y], dimensions:[w,h], angle, alpha, altitude, height}
  drawSprites(sprites) {
    if (sprites.length === 0) return;
    const gl = this.gl;
    const sp = this.sprite;
    gl.useProgram(sp.program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const verts = [];
    for (const s of sprites) {
      const quad = this._spriteQuad(s);
      for (const v of quad) verts.push(v);
    }
    const data = new Float32Array(verts);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.spriteVbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);

    const stride = (4 + 2 + 1 + 2) * 4;
    const locPos = gl.getAttribLocation(sp.program, 'position');
    const locUv = gl.getAttribLocation(sp.program, 'uv');
    const locAlpha = gl.getAttribLocation(sp.program, 'alpha');
    const locTan = gl.getAttribLocation(sp.program, 'tangent');
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 4, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(locUv);
    gl.vertexAttribPointer(locUv, 2, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(locAlpha);
    gl.vertexAttribPointer(locAlpha, 1, gl.FLOAT, false, stride, 24);
    gl.enableVertexAttribArray(locTan);
    gl.vertexAttribPointer(locTan, 2, gl.FLOAT, false, stride, 28);

    if (sp.uniforms.uView) gl.uniformMatrix3fv(sp.uniforms.uView, false, this._view);
    const sun = this._sun();
    if (sp.uniforms.uSun) gl.uniform3f(sp.uniforms.uSun, sun[0], sun[1], sun[2]);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.atlasColor);
    // sprite lighting samples the shadow map (sprite.frag SHADOWS)
    if (sp.uniforms.uShadowMatrix && this._shadowMatrix) {
      gl.uniformMatrix4fv(sp.uniforms.uShadowMatrix, false, this._shadowMatrix);
    }
    if (sp.uniforms.uShadow && this.shadowTex) {
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
      gl.uniform1i(sp.uniforms.uShadow, 2);
    }
    if (sp.uniforms.uColor) gl.uniform1i(sp.uniforms.uColor, 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.atlasNormal);
    if (sp.uniforms.uNormal) gl.uniform1i(sp.uniforms.uNormal, 1);

    gl.drawArrays(gl.TRIANGLES, 0, verts.length / 9);
    gl.disable(gl.BLEND);
  }

  // Faithful to client/src/sprite.rs draw_inner()
  _spriteQuad(s) {
    const scale = [s.dimensions[0], s.dimensions[0] / s.aspect];
    const c = Math.cos(s.angle), sn = Math.sin(s.angle);
    const uvs = s.uvs;
    const corners = [[-0.5,-0.5, uvs[0]], [0.5,-0.5, uvs[1]], [0.5,0.5, uvs[2]], [-0.5,0.5, uvs[3]]];
    const out = [];
    const tangent = [c, sn];
    // two triangles: 0,1,2 and 2,3,0
    const order = [0,1,2, 2,3,0];
    for (const k of order) {
      const [px, py, uv] = corners[k];
      const x = s.center[0] + (px * scale[0]) * c - (py * scale[1]) * sn;
      const y = s.center[1] + (px * scale[0]) * sn + (py * scale[1]) * c;
      out.push(x, y, s.altitude, s.height, uv[0], uv[1], s.alpha, tangent[0], tangent[1]);
    }
    return out;
  }

  // Faithful to client/src/particle.rs + shaders/particle.{vert,frag}.
  // p = {position:[x,y], velocity:[x,y], color, radius, smoothness, created}
  drawParticles(particles, wind, time, altitude) {
    if (particles.length === 0) return;
    const gl = this.gl;
    const sh = this.particle;
    gl.useProgram(sh.program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const stride = 8 * 4; // position(2) velocity(2) color(1) radius(1) smoothness(1) created(1)
    const data = new Float32Array(particles.length * 8);
    particles.forEach((p, i) => {
      const o = i * 8;
      data[o] = p.position[0]; data[o + 1] = p.position[1];
      data[o + 2] = p.velocity[0]; data[o + 3] = p.velocity[1];
      data[o + 4] = p.color; data[o + 5] = p.radius;
      data[o + 6] = p.smoothness; data[o + 7] = p.created;
    });
    gl.bindBuffer(gl.ARRAY_BUFFER, this.particleVbo || (this.particleVbo = gl.createBuffer()));
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW);

    const attrs = [['position', 2, 0], ['velocity', 2, 8], ['color', 1, 16],
                   ['radius', 1, 20], ['smoothness', 1, 24], ['created', 1, 28]];
    for (const [name, size, off] of attrs) {
      const loc = gl.getAttribLocation(sh.program, name);
      if (loc < 0) continue;
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
    }
    if (sh.uniforms.uView) gl.uniformMatrix3fv(sh.uniforms.uView, false, this._view);
    if (sh.uniforms.uWind_uTime_uScale) {
      // camera.pixels_per_unit() = viewport / world extents (1 world unit in pixels)
      const pixelsPerUnit = this.width / (2 * this._zoom);
      gl.uniform4f(sh.uniforms.uWind_uTime_uScale, wind[0], wind[1], time, pixelsPerUnit);
    }
    if (sh.uniforms.altitude) gl.uniform1f(sh.uniforms.altitude, altitude || 0);
    if (sh.uniforms.uShadowMatrix && this._shadowMatrix) {
      gl.uniformMatrix4fv(sh.uniforms.uShadowMatrix, false, this._shadowMatrix);
    }
    if (sh.uniforms.uShadow && this.shadowTex) {
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, this.shadowTex);
      gl.uniform1i(sh.uniforms.uShadow, 2);
    }
    gl.drawArrays(gl.POINTS, 0, particles.length);
    gl.disable(gl.BLEND);
  }

  // trail.rs: a gradient line drawn as a quad strip in world space.
  _trailProgram() {
    if (this._trailProg) return this._trailProg;
    const vert = `#version 300 es
in vec2 aPos;
in float aAlpha;
in vec3 aColor;
uniform mat3 uView;
out float vAlpha;
out vec3 vColor;
void main() {
  vAlpha = aAlpha;
  vColor = aColor;
  gl_Position = vec4(uView * vec3(aPos, 1.0), 1.0);
}`;
    const frag = `#version 300 es
precision mediump float;
in float vAlpha;
in vec3 vColor;
out vec4 fragColor;
void main() {
  fragColor = vec4(vColor, vAlpha);
}`;
    this._trailProg = this._program(vert, frag);
    this._trailVbo = this.gl.createBuffer();
    return this._trailProg;
  }

  // trails: [{a:[x,y], b:[x,y], widthA, widthB, alphaA, alphaB}]
  drawTrails(trails) {
    if (!trails.length) return;
    const gl = this.gl;
    const sh = this._trailProgram();
    const verts = [];
    const push = (x, y, a, c) => verts.push(x, y, a, c[0], c[1], c[2]);
    for (const t of trails) {
      const dx = t.b[0] - t.a[0], dy = t.b[1] - t.a[1];
      const len = Math.hypot(dx, dy);
      if (len < 1e-4) continue;
      const nx = -dy / len, ny = dx / len;
      const h0 = t.widthA * 0.5, h1 = t.widthB * 0.5;
      const col = [1, 1, 1];
      const a0x = t.a[0] + nx * h0, a0y = t.a[1] + ny * h0;
      const a1x = t.a[0] - nx * h0, a1y = t.a[1] - ny * h0;
      const b0x = t.b[0] + nx * h1, b0y = t.b[1] + ny * h1;
      const b1x = t.b[0] - nx * h1, b1y = t.b[1] - ny * h1;
      push(a0x, a0y, t.alphaA, col); push(b0x, b0y, t.alphaB, col); push(b1x, b1y, t.alphaB, col);
      push(a0x, a0y, t.alphaA, col); push(b1x, b1y, t.alphaB, col); push(a1x, a1y, t.alphaA, col);
    }
    if (!verts.length) return;

    gl.useProgram(sh.program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindBuffer(gl.ARRAY_BUFFER, this._trailVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);

    this._bindOverlayAttribs(sh, verts);
    gl.drawArrays(gl.TRIANGLES, 0, verts.length / 6);
    gl.disable(gl.BLEND);
  }

  _bindOverlayAttribs(sh, verts) {
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this._trailVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.DYNAMIC_DRAW);
    const stride = 24;
    const aPos = gl.getAttribLocation(sh.program, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, stride, 0);
    const aAlpha = gl.getAttribLocation(sh.program, 'aAlpha');
    gl.enableVertexAttribArray(aAlpha);
    gl.vertexAttribPointer(aAlpha, 1, gl.FLOAT, false, stride, 8);
    const aColor = gl.getAttribLocation(sh.program, 'aColor');
    if (aColor >= 0) {
      gl.enableVertexAttribArray(aColor);
      gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, stride, 12);
    }
    if (sh.uniforms.uView) gl.uniformMatrix3fv(sh.uniforms.uView, false, this._view);
  }

  // markers: [{pos:[x,y], offsetY, sizePx, color:[r,g,b], alpha}] — screen-constant triangles
  drawMarkers(markers) {
    if (!markers.length) return;
    const gl = this.gl;
    const sh = this._trailProgram();
    gl.useProgram(sh.program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    const pxPerUnit = this.width / (2 * this._zoom);
    const verts = [];
    for (const m of markers) {
      const s = (m.sizePx || 10) / pxPerUnit;       // world units for a constant pixel size
      const x = m.pos[0], y = m.pos[1] + (m.offsetY || 0);
      const c = m.color || [1, 0.2, 0.2];
      const a = m.alpha === undefined ? 0.9 : m.alpha;
      // upward pointing triangle
      verts.push(x, y + s * 0.62, a, c[0], c[1], c[2]);
      verts.push(x - s * 0.55, y - s * 0.38, a, c[0], c[1], c[2]);
      verts.push(x + s * 0.55, y - s * 0.38, a, c[0], c[1], c[2]);
    }
    this._bindOverlayAttribs(sh, verts);
    gl.drawArrays(gl.TRIANGLES, 0, markers.length * 3);
    gl.disable(gl.BLEND);
  }

  endFrame() {
    const gl = this.gl;
    const p = this.present;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.width, this.height);
    gl.useProgram(p.program);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.presentBuffer);
    const loc = gl.getAttribLocation(p.program, 'aPos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.fboTexture);
    if (p.uniforms.uSampler) gl.uniform1i(p.uniforms.uSampler, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
