// 3D background: oil seals floating behind the top of the page, drawn with WebGL.
// They follow the mouse a little and take their colour from --top in style.css.
(() => {
  const top = document.querySelector(".top");
  const canvas = el("canvas", { className: "scene" });
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power" });
  if (!gl) return; // the plain background stays
  top.prepend(canvas);

  // Where each seal floats: across (-1 to 1), up (-1 to 1), distance, radius
  const SEALS = [
    [0.97, 0.72, 5, 1.0], [-0.98, -0.8, 4.6, 0.95], [0.22, -0.95, 6.5, 0.95],
    [-0.3, 1.0, 7.5, 1.15], [-1.02, 0.45, 9, 1.0], [1.0, -0.75, 7, 1.15]
  ];
  const N = SEALS.length;
  const vertex = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
  const fragment = `
    precision highp float;
    uniform vec2 size; uniform vec3 back;
    uniform vec4 pos[${N}]; uniform mat3 rot[${N}];
    float seal(vec3 p, float r) {
      vec2 q = vec2(length(p.xy) - r, p.z);
      vec2 b = abs(q) - vec2(.17, .12) * r;
      float d = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - .045 * r;
      d = max(d, .1 * r - length(q - vec2(0., .17 * r)));         // groove
      return min(d, length(q - vec2(0., .13 * r)) - .05 * r);     // spring
    }
    float map(vec3 p) {
      float d = 1e3;
      for (int i = 0; i < ${N}; i++) {
        vec3 q = p - pos[i].xyz;
        float far = length(q) - 1.35 * pos[i].w;
        d = min(d, far > .25 ? far : seal(rot[i] * q, pos[i].w));
      }
      return d;
    }
    void main() {
      vec2 uv = (2. * gl_FragCoord.xy - size) / size.y;
      vec3 ray = normalize(vec3(uv * .7, -1.));
      float t = 2.5, near = 1e3, hitT = 0.;
      for (int i = 0; i < 70; i++) {
        float d = map(ray * t);
        if (d / t < near) { near = d / t; hitT = t; }
        if (d < .001 * t || t > 13.) break;
        t += d * .9;
      }
      float glow = 1. - .08 * length(uv - vec2(.5, .5)) * .7;
      vec3 col = back * (glow + .1);
      float cover = 1. - smoothstep(.001, .0035, near);
      if (cover > 0.) {
        vec3 p = ray * hitT; vec2 e = vec2(.004, 0.);
        vec3 n = normalize(vec3(map(p + e.xyy) - map(p - e.xyy), map(p + e.yxy) - map(p - e.yxy), map(p + e.yyx) - map(p - e.yyx)));
        vec3 light = normalize(vec3(-.5, .8, .6));
        float lit = .5 + .5 * dot(n, light);
        float shine = pow(max(dot(reflect(ray, n), light), 0.), 28.);
        float edge = pow(1. - max(dot(n, -ray), 0.), 3.);
        vec3 body = back * mix(.55, 1.9, lit);
        body += shine * .16 + edge * .05;
        float fog = smoothstep(4., 12., hitT) * .65;
        col = mix(col, mix(body, col, fog), cover);
      }
      gl_FragColor = vec4(col, 1.);
    }`;
  const program = gl.createProgram();
  for (const [kind, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(kind);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = name => gl.getUniformLocation(program, name);
  const U = { size: at("size"), back: at("back"), pos: at("pos"), rot: at("rot") };

  const mouse = { x: 0, y: 0 }, eased = { x: 0, y: 0 };
  const pos = new Float32Array(N * 4), rot = new Float32Array(N * 9);
  let visible = true, frame = 0;

  function paint(now) {
    const gone = still.matches ? 0 : scrollY / innerHeight, s = now / 1000, aspect = canvas.width / canvas.height;
    eased.x += (mouse.x - eased.x) * .05;
    eased.y += (mouse.y - eased.y) * .05;
    SEALS.forEach(([x, y, far, r], i) => {
      const half = .7 * far, pull = 1.6 / far;
      pos.set([x * half * aspect + eased.x * pull, y * half + Math.sin(s * .5 + i * 1.7) * .14 + eased.y * pull + gone * 4 / far, -far, r], i * 4);
      const a = .75 * Math.sin(s * .17 + i * 2.1) + eased.y * .5 + gone * 1.6, b = .8 * Math.cos(s * .14 + i * 1.3) - eased.x * .6;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      rot.set([cb, sa * sb, -ca * sb, 0, ca, sa, sb, -sa * cb, ca * cb], i * 9);
    });
    gl.uniform4fv(U.pos, pos);
    gl.uniformMatrix3fv(U.rot, false, rot);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { paint(now); frame = visible && !still.matches ? requestAnimationFrame(loop) : 0; }
  function wake() { if (!frame) frame = requestAnimationFrame(loop); }

  function colours() {
    const hex = getComputedStyle(document.documentElement).getPropertyValue("--top").trim();
    gl.uniform3fv(U.back, [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255));
    wake();
  }
  new ResizeObserver(() => {
    // Large screens are drawn at a lower resolution to stay light on the computer
    const w = top.clientWidth, h = top.clientHeight, k = Math.min(devicePixelRatio, 2, Math.sqrt(1.3e6 / (w * h)));
    canvas.width = Math.round(w * k);
    canvas.height = Math.round(h * k);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(U.size, canvas.width, canvas.height);
    wake();
  }).observe(top);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) wake(); }).observe(top);
  addEventListener("pointermove", e => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = 1 - e.clientY / innerHeight * 2; });
  colours();
})();
