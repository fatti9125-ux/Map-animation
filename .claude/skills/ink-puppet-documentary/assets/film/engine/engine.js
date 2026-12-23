// Ink-and-paper 3D engine: three.js sets with painted textures, ink-line + hatch post pass, 2D overlays on one 1920x1080 canvas.
// Everything is a pure function of t. No clock, no unseeded random.
(() => {
const T = THREE, W = 1920, H = 1080, PI = Math.PI;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k;
const ss = (a, b, x) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const io = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
const out = k => 1 - Math.pow(1 - clamp(k), 3), back = k => { k = clamp(k); const c = 1.7; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const noise1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u) * 2 - 1; };

// ---------- painted canvas helpers
const cv = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); return c; };
const tex = (c, rep = true) => { const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 12; if (rep) t.wrapS = t.wrapT = T.RepeatWrapping; return t; };
const hx = c => { const n = parseInt(c.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
const mix = (a, b, k) => { a = hx(a); b = hx(b); return '#' + a.map((v, i) => Math.round(lerp(v, b[i], k)).toString(16).padStart(2, '0')).join(''); };
const shade = (c, k) => k < 0 ? mix(c, '#1a1020', -k) : mix(c, '#fff6dc', k);
function strokes(g, r, x0, y0, x1, y1, n, cols, len, wid, ang, al = .25, spread = .3) {
  g.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x = lerp(x0, x1, r()), y = lerp(y0, y1, r()), a = ang + (r() - .5) * spread, l = len * (.4 + r());
    g.globalAlpha = al * (.4 + r() * .8); g.strokeStyle = cols[r() * cols.length | 0]; g.lineWidth = wid * (.4 + r());
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5 + (r() - .5) * wid, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
  g.globalAlpha = 1;
}
// coursed rubble / ashlar, tileable; px size S covers `m` metres
function stoneCanvas(seed, S, rows, cols, base, ink = '#3a2c2a', lw = 3) {
  return cv(S, S, g => {
    const r = rng(seed); g.fillStyle = shade(base[0], -.12); g.fillRect(0, 0, S, S);
    let hs = Array.from({ length: rows }, () => .75 + r() * .5), sum = hs.reduce((a, b) => a + b); hs = hs.map(h => h / sum * S);
    let y = 0;
    for (let j = 0; j < rows; j++) {
      let ws = Array.from({ length: cols }, () => .55 + r() * .9), sw = ws.reduce((a, b) => a + b); ws = ws.map(w => w / sw * S);
      let x = r() * ws[0];
      for (const w of ws) {
        const c = shade(base[r() * base.length | 0], (r() - .5) * .22), q = [r(), r(), r(), r()].map(v => (v - .5) * hs[j] * .12);
        for (const ox of [0, -S]) {
          if (x + ox > S || x + ox + w < 0) continue;
          const X = x + ox + lw * .6, Y = y + lw * .6, w2 = w - lw * 1.2, h2 = hs[j] - lw * 1.2, rr = Math.min(w2, h2) * .16;
          g.save(); g.beginPath(); g.moveTo(X + rr, Y + q[0]); g.lineTo(X + w2 - rr, Y + q[1]); g.quadraticCurveTo(X + w2, Y, X + w2 + q[2] * .4, Y + rr); g.lineTo(X + w2, Y + h2 - rr); g.quadraticCurveTo(X + w2, Y + h2, X + w2 - rr, Y + h2 + q[3] * .6); g.lineTo(X + rr, Y + h2); g.quadraticCurveTo(X, Y + h2, X, Y + h2 - rr); g.lineTo(X, Y + rr); g.quadraticCurveTo(X, Y, X + rr, Y + q[0]); g.closePath();
          g.fillStyle = c; g.fill(); g.clip();
          const r2 = rng(seed * 991 + j * 131 + (x * 7 | 0));
          strokes(g, r2, X, Y, X + w2, Y + h2, 9, [shade(c, .28), shade(c, -.22), shade(c, .14), '#a99bb8'], w2 * .6, h2 * .16, .05, .3, .5);
          g.globalAlpha = .5; g.fillStyle = shade(c, .4); g.fillRect(X, Y, w2, h2 * .09); g.globalAlpha = .28; g.fillStyle = '#4a3a4c'; g.fillRect(X, Y + h2 * .86, w2, h2 * .14); g.restore();
          g.strokeStyle = ink; g.globalAlpha = .8; g.lineWidth = lw * .8; g.stroke(); g.globalAlpha = 1;
        }
        x += w;
      }
      y += hs[j];
    }
  });
}
function groundCanvas(seed, S, base, cols, tufts) {
  return cv(S, S, g => {
    const r = rng(seed); g.fillStyle = base; g.fillRect(0, 0, S, S);
    const wrap = f => { for (const ox of [0, -S]) for (const oy of [0, -S]) { g.save(); g.translate(ox, oy); f(); g.restore(); } };
    for (let k = 0; k < 60; k++) { const x = r() * S, y = r() * S, R = 60 + r() * 220, c = cols[r() * cols.length | 0]; wrap(() => { const G = g.createRadialGradient(x, y, 0, x, y, R); G.addColorStop(0, c + '66'); G.addColorStop(1, c + '00'); g.fillStyle = G; g.fillRect(x - R, y - R, 2 * R, 2 * R); }); }
    const s0 = r() * 1e6 | 0; wrap(() => strokes(g, rng(s0), 0, 0, S, S, 2600, cols, 90, 9, .12, .22, .5));
    if (tufts) { const s1 = s0 + 7; wrap(() => { const q = rng(s1); g.lineCap = 'round'; for (let i = 0; i < tufts; i++) { const x = q() * S, y = q() * S; g.strokeStyle = q() < .5 ? '#5a4a26' : '#6e6a30'; g.globalAlpha = .5; g.lineWidth = 2; for (let k = -1; k < 2; k++) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + k * 5, y - 9 - q() * 6); g.stroke(); } } g.globalAlpha = 1; }); }
  });
}
function woodCanvas(seed, S, planks, base) {
  return cv(S, S, g => {
    const r = rng(seed), h = S / planks;
    for (let i = 0; i < planks; i++) {
      const c = shade(base, (r() - .5) * .3); g.fillStyle = c; g.fillRect(0, i * h, S, h);
      g.save(); g.beginPath(); g.rect(0, i * h, S, h); g.clip(); strokes(g, r, -40, i * h, S, i * h + h, 26, [shade(c, .25), shade(c, -.35), shade(c, -.2)], S * .5, h * .06, 0, .5, .03); g.restore();
      g.strokeStyle = '#2a1810'; g.globalAlpha = .85; g.lineWidth = 5; g.beginPath(); g.moveTo(0, i * h); g.lineTo(S, i * h); g.stroke(); g.globalAlpha = 1;
    }
  });
}
function skyCanvas(seed, top, mid, low, cloud, n = 150) {
  return cv(4096, 1024, (g, w, h) => {
    const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, top); G.addColorStop(.55, mid); G.addColorStop(1, low); g.fillStyle = G; g.fillRect(0, 0, w, h);
    const r = rng(seed);
    for (let i = 0; i < n; i++) { const x = r() * w, y = h * (.12 + r() * .8), L = 200 + r() * 700, k = r(); for (let j = 0; j < 7; j++) { g.globalAlpha = .05 + .1 * k; g.strokeStyle = cloud[r() * cloud.length | 0]; g.lineWidth = 6 + r() * 26 * k; g.lineCap = 'round'; const yy = y + (r() - .5) * 46, xx = x + (r() - .5) * 200; const e = xx + L * (.6 + .4 * r()); for (const o of [-w, 0, w]) { g.beginPath(); g.moveTo(xx + o, yy); g.bezierCurveTo(xx + o + L * .3, yy - 22, xx + o + L * .6, yy + 16, e + o, yy - 12); g.stroke(); } } }
    g.globalAlpha = 1;
  });
}

// ---------- geometry helpers: world-scaled UVs + merge, so every wall piece shares one painted texture grid
function worldUV(geo, m) { // m = metres per texture tile
  geo = geo.index ? geo.toNonIndexed() : geo; geo.computeVertexNormals(); const p = geo.attributes.position, n = geo.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i)), x = p.getX(i), y = p.getY(i), z = p.getZ(i); let u, v; if (ay > ax && ay > az) { u = x; v = z; } else if (ax > az) { u = z; v = y; } else { u = x; v = y; } uv[i * 2] = u / m; uv[i * 2 + 1] = v / m; }
  geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); return geo;
}
function merge(list) {
  let n = 0; for (const g of list) n += g.attributes.position.count; const P = new Float32Array(n * 3), N = new Float32Array(n * 3), U = new Float32Array(n * 2); let o = 0;
  for (const g of list) { P.set(g.attributes.position.array, o * 3); N.set(g.attributes.normal.array, o * 3); U.set(g.attributes.uv.array, o * 2); o += g.attributes.position.count; }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3)); g.setAttribute('uv', new T.BufferAttribute(U, 2)); return g;
}
const box = (x0, y0, z0, x1, y1, z1) => { const g = new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return g; };
const solid = (geos, m, mat) => { const M = new T.Mesh(merge(geos.map(g => worldUV(g, m))), mat); M.castShadow = M.receiveShadow = true; return M; };
const lam = (map, o = {}) => new T.MeshLambertMaterial({ map, ...o });

// ---------- lights
function sunRig(scene, { sun = '#ffe3b4', si = 2.9, sky = '#9aa6ff', gnd = '#b98f5e', hi = 1.25, pos = [40, 60, 45], tgt = [0, 8, 0], ext = 60, size = 2048, bias = -.0006 } = {}) {
  const h = new T.HemisphereLight(sky, gnd, hi), d = new T.DirectionalLight(sun, si); d.position.set(...pos); d.target.position.set(...tgt); d.castShadow = true;
  d.shadow.mapSize.set(size, size); const c = d.shadow.camera; c.left = c.bottom = -ext; c.right = c.top = ext; c.near = 1; c.far = 260; d.shadow.bias = bias; d.shadow.normalBias = .06; d.shadow.radius = 2; scene.add(h, d, d.target); return { h, d };
}
function skyDome(scene, map, R = 420) { const g = new T.SphereGeometry(R, 64, 40, 0, 2 * PI, 0, PI * .56), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) { const e = Math.asin(clamp(p.getY(i) / R, -1, 1)) * 180 / PI; u.setY(i, 1 - Math.pow(1 - clamp((e + 9) / 99), 2.1)); } const s = new T.Mesh(g, new T.MeshBasicMaterial({ map, side: T.BackSide, fog: false, depthWrite: false })); s.layers.set(1); s.renderOrder = -10; scene.add(s); return s; }

// ---------- renderer + ink post
let R, rtC, rtN, quad, qCam, qScene, U, glc, main, ctx;
const nMat = new T.MeshNormalMaterial({ side: T.DoubleSide });
const FS = `precision highp float; varying vec2 vUv; uniform sampler2D tC,tN,tD,tDn; uniform vec2 px; uniform float near,far,ink,hatch,vig,sat,fadeInk,expo; uniform vec3 inkCol,tint;
float lin(float d){float z=d*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float edge(vec2 uv){vec2 o=px*ink;float dc=lin(texture2D(tDn,uv).r);float dl=lin(texture2D(tDn,uv-vec2(o.x,0)).r),dr=lin(texture2D(tDn,uv+vec2(o.x,0)).r),du=lin(texture2D(tDn,uv+vec2(0,o.y)).r),dd=lin(texture2D(tDn,uv-vec2(0,o.y)).r);
 float lap=max(abs(dl+dr-2.*dc),abs(du+dd-2.*dc))/dc;float e=smoothstep(.014,.05,lap);
 vec3 a=texture2D(tN,uv-vec2(o.x,0)).xyz*2.-1.,b=texture2D(tN,uv+vec2(o.x,0)).xyz*2.-1.,c=texture2D(tN,uv+vec2(0,o.y)).xyz*2.-1.,d=texture2D(tN,uv-vec2(0,o.y)).xyz*2.-1.;
 float ne=max(1.-dot(normalize(a),normalize(b)),1.-dot(normalize(c),normalize(d)));e=max(e,smoothstep(.22,.6,ne)*.9);
 return e*(1.-smoothstep(fadeInk*.45,fadeInk,dc));}
vec3 toS(vec3 c){c=max(c,0.);return mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));}
void main(){vec2 uv=vUv;vec2 wob=(vec2(vn(uv*vec2(96.,54.)),vn(uv*vec2(96.,54.)+37.))-.5)*px*2.2;
 vec3 c=texture2D(tC,uv).rgb*tint*expo; c=c/(1.+max(max(c.r,max(c.g,c.b))-1.,0.)*.8);
 float zc=lin(texture2D(tD,uv).r),zn=lin(texture2D(tDn,uv).r);
 float e=0.;for(int i=0;i<4;i++){vec2 j=vec2(mod(float(i),2.)-.5,floor(float(i)/2.)-.5)*.5;e+=edge(uv+wob+j*px)*.25;}
 e*=step(zn,zc*1.004+.03);
 c=toS(c);float L=dot(c,vec3(.3,.59,.11));c=mix(vec3(L),c,sat);
 vec2 fp=uv/px;float hl=abs(fract((fp.x+fp.y)/8.)-.5)*2.;float hm=(1.-smoothstep(.16,.5,L))*step(zc,far*.8);c*=1.-hatch*hm*smoothstep(.45,.95,hl);
 c=mix(c,inkCol,e*.88);
 float g=vn(fp*.55)*.5+vn(fp*.13)*.5;c*=.965+.07*g;
 vec2 q=uv-.5;c*=1.-vig*dot(q,q)*1.5;
 gl_FragColor=vec4(clamp(c,0.,1.),1.);}`;
function init(canvas) {
  main = canvas; ctx = canvas.getContext('2d'); glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  R = new T.WebGLRenderer({ canvas: glc, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); R.setPixelRatio(1); R.setSize(W, H, false);
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.info.autoReset = true;
  const mk = (samples, type) => { const rt = new T.WebGLRenderTarget(W, H, { samples, type, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); rt.depthTexture = new T.DepthTexture(W, H); rt.depthTexture.type = T.UnsignedIntType; rt.depthTexture.minFilter = rt.depthTexture.magFilter = T.NearestFilter; return rt; };
  rtC = mk(4, T.HalfFloatType); rtN = mk(0, T.UnsignedByteType);
  U = { tC: { value: rtC.texture }, tN: { value: rtN.texture }, tD: { value: rtC.depthTexture }, tDn: { value: rtN.depthTexture }, px: { value: new T.Vector2(1 / W, 1 / H) }, near: { value: 1 }, far: { value: 1 }, ink: { value: 1.25 }, hatch: { value: .3 }, vig: { value: .35 }, sat: { value: 1.08 }, fadeInk: { value: 260 }, expo: { value: 1 }, inkCol: { value: new T.Color(.10, .07, .09) }, tint: { value: new T.Color(1, 1, 1) } };
  qScene = new T.Scene(); qCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: FS, depthTest: false, depthWrite: false })); quad.frustumCulled = false; qScene.add(quad);
}
const cam = new T.PerspectiveCamera(35, W / H, .3, 900);
function look(p, q, fov = 35, roll = 0) { cam.position.set(...p); cam.up.set(0, 1, 0); cam.lookAt(...q); if (roll) cam.rotateZ(roll); if (cam.fov !== fov) { cam.fov = fov; } cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
function render(scene, o = {}) {
  U.near.value = cam.near; U.far.value = cam.far; U.ink.value = o.ink ?? 1.25; U.hatch.value = o.hatch ?? .3; U.vig.value = o.vig ?? .38; U.sat.value = o.sat ?? 1.08; U.fadeInk.value = o.fadeInk ?? 260; U.expo.value = o.expo ?? 1; U.tint.value.set(o.tint || '#ffffff');
  cam.layers.enable(0); cam.layers.enable(1); R.setRenderTarget(rtC); R.setClearColor(o.clear || '#20303c', 1); R.clear(); R.render(scene, cam);
  const bg = scene.background; scene.background = null; cam.layers.disable(1); scene.overrideMaterial = nMat; const su = R.shadowMap.autoUpdate; R.shadowMap.autoUpdate = false; R.setRenderTarget(rtN); R.setClearColor('#8080ff', 1); R.clear(); R.render(scene, cam); scene.overrideMaterial = null; scene.background = bg; R.shadowMap.autoUpdate = su; cam.layers.enable(1);
  R.setRenderTarget(null); R.render(qScene, qCam); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(glc, 0, 0);
}
const proj = p => { const v = new T.Vector3(...p).project(cam); return [(v.x * .5 + .5) * W, (.5 - v.y * .5) * H, v.z]; };

// ---------- flames: opaque, banded, ink-rimmed cut-paper fire (shader)
const flames = [];
function flame(w, h, seed = 0) {
  const m = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { t: { value: 0 }, s: { value: seed }, k: { value: 1 } }, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `precision highp float;varying vec2 v;uniform float t,s,k;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
    void main(){vec2 u=v;float y=u.y/max(k,.02);float n=vn(vec2(u.x*5.+s*7.,y*2.6-t*2.6+s))*.6+vn(vec2(u.x*11.+s*3.,y*5.-t*4.4))*.4;float x=(u.x-.5)*2.;x+=(n-.5)*.55*y;float body=(1.-abs(x)*(1.05+.9*y))-y*.95+(n-.5)*.95*smoothstep(.02,.6,y)-smoothstep(.62,1.,y)*.55;
    if(body<.0||y>1.)discard;vec3 c=vec3(.13,.05,.05);if(body>.035)c=vec3(.78,.16,.04);if(body>.16)c=vec3(.98,.42,.06);if(body>.34)c=vec3(1.,.72,.18);if(body>.55)c=vec3(1.,.93,.6);gl_FragColor=vec4(pow(c,vec3(2.2))*1.5,1.);}` });
  const M = new T.Mesh(new T.PlaneGeometry(w, h).translate(0, h / 2, 0), m); M.layers.set(1); flames.push(M); return M;
}
// ---------- puffs: hard-edged painted dust/smoke that grows then shrinks away (keeps the paper look, covers ink lines)
const puffTex = ['#cdb48e', '#8f8794', '#e9dcc0'].map((c, k) => tex(cv(256, 256, g => {
  const r = rng(50 + k), pts = 11; g.translate(128, 128); g.beginPath(); for (let i = 0; i < pts; i++) { const a = i / pts * 2 * PI, R0 = 74 + r() * 16; g.moveTo(Math.cos(a) * R0 + 34, Math.sin(a) * R0); g.arc(Math.cos(a) * R0 * .86, Math.sin(a) * R0 * .86, 30 + r() * 10, 0, 7); } g.moveTo(80, 0); g.arc(0, 0, 80, 0, 7);
  g.fillStyle = c; g.strokeStyle = shade(c, -.34); g.lineWidth = 7; g.stroke(); g.fill(); g.clip(); const sh = g.createLinearGradient(-30, -90, 40, 110); sh.addColorStop(0, shade(c, .32)); sh.addColorStop(.5, c); sh.addColorStop(1, mix(c, '#6d5a72', .5)); g.fillStyle = sh; g.fillRect(-128, -128, 256, 256); strokes(g, r, -120, -120, 120, 120, 80, [shade(c, .35), shade(c, -.14), shade(c, .2)], 60, 10, -.6, .3, 1.2);
}), false));
const _o = new T.Object3D(), _q = new T.Quaternion();
function puffs(n, kind = 0) { const m = new T.InstancedMesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ map: puffTex[kind], alphaTest: .5, alphaToCoverage: true, side: T.DoubleSide }), n); m.layers.set(1); m.frustumCulled = false; m.userData.n = n;
  m.set = fn => { for (let i = 0; i < n; i++) { const p = fn(i); if (!p || p[3] <= 0) { _o.scale.setScalar(0); _o.position.set(0, -500, 0); } else { _o.position.set(p[0], p[1], p[2]); _o.quaternion.copy(cam.quaternion); _o.rotateZ(p[4] || 0); _o.scale.setScalar(p[3]); } _o.updateMatrix(); m.setMatrixAt(i, _o.matrix); } m.instanceMatrix.needsUpdate = true; }; return m; }

window.E = { T, W, H, PI, clamp, lerp, ss, io, out, back, rng, hash, noise1, cv, tex, mix, shade, strokes, stoneCanvas, groundCanvas, woodCanvas, skyCanvas, worldUV, merge, box, solid, lam, sunRig, skyDome, init, cam, look, render, proj, flame, flames, puffs, get ctx() { return ctx; }, get R() { return R; } };
})();
