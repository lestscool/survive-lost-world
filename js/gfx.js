// Grafik-Grundlagen: gemeinsame Materialien, Geometrie-Baukasten, Figuren-Skelette, Vorschaubilder, Nachbearbeitung
import * as THREE from '../lib/three.min.js';
import { rng, Noise, clamp, TAU } from './util.js';

// ───────────── Oberflächen-Texturen (werden beim Start gezeichnet) ─────────────
export const L = { plain: 0, wood: 1, brick: 2, shingle: 3, bark: 4, metal: 5, straw: 6, cloth: 7, rock: 8, concrete: 9, circuit: 10, fur: 11 };
const TS = 256, LAYERS = 12;
function drawLayer(i) {
  const cv = document.createElement('canvas'); cv.width = cv.height = TS;
  const g = cv.getContext('2d', { willReadFrequently: true }), r = rng(77 + i * 13);
  const gray = (v, a = 1) => `rgba(${v},${v},${v},${a})`;
  g.fillStyle = gray(190); g.fillRect(0, 0, TS, TS);
  const specks = (n, sMin, sMax, lo, hi, a) => { for (let k = 0; k < n; k++) { const s = sMin + r() * (sMax - sMin); g.fillStyle = gray(lo + r() * (hi - lo), a); g.beginPath(); g.ellipse(r() * TS, r() * TS, s, s * (0.5 + r() * 0.5), r() * 3, 0, TAU); g.fill(); } };
  if (i === L.wood) {
    for (let p = 0; p < 4; p++) {
      const y = p * 64, off = p % 2 ? 128 : 0; g.fillStyle = gray(172 + r() * 40); g.fillRect(0, y, TS, 64);
      for (let k = 0; k < 16; k++) { const yy = y + 4 + r() * 56; g.strokeStyle = gray(120 + r() * 50, 0.35); g.lineWidth = 1 + r() * 1.5; g.beginPath(); g.moveTo(0, yy); g.bezierCurveTo(80, yy + (r() - 0.5) * 8, 170, yy + (r() - 0.5) * 8, TS, yy); g.stroke(); }
      if (r() > 0.4) { const kx = 40 + r() * 180; for (let q = 4; q > 0; q--) { g.strokeStyle = gray(105 + q * 12, 0.6); g.lineWidth = 1.5; g.beginPath(); g.ellipse(kx, y + 32, q * 4, q * 2.5, 0, 0, TAU); g.stroke(); } }
      g.fillStyle = gray(232, 0.5); g.fillRect(0, y + 2, TS, 3); g.fillStyle = gray(70); g.fillRect(0, y + 61, TS, 3); g.fillRect(off, y, 3, 64);
      g.fillStyle = gray(80, 0.8); for (const nx of [off + 10, off + TS - 10]) { g.beginPath(); g.arc(nx % TS, y + 32, 2.5, 0, TAU); g.fill(); }
    }
  } else if (i === L.brick) {
    g.fillStyle = gray(105); g.fillRect(0, 0, TS, TS);
    for (let y = 0; y < 4; y++) for (let x = -1; x < 3; x++) {
      const w = 85.3, ox = x * w + (y % 2) * 42, v = 165 + r() * 55; g.fillStyle = gray(v); g.beginPath(); g.roundRect(ox + 3, y * 64 + 3, w - 6, 58, 9); g.fill();
      if (ox + w > TS) { g.beginPath(); g.roundRect(ox - TS + 3, y * 64 + 3, w - 6, 58, 9); g.fill(); }
      g.fillStyle = gray(240, 0.35); g.fillRect(Math.max(0, ox + 9), y * 64 + 5, w - 18, 4); g.fillStyle = gray(90, 0.3); g.fillRect(Math.max(0, ox + 9), y * 64 + 54, w - 18, 5);
    }
    specks(260, 1, 4, 110, 230, 0.16);
  } else if (i === L.shingle) {
    for (let y = 3; y >= 0; y--) for (let x = -1; x < 5; x++) {
      const ox = x * 64 + (y % 2) * 32, v = 155 + r() * 65; const gr = g.createLinearGradient(0, y * 64, 0, y * 64 + 74); gr.addColorStop(0, gray(v * 0.55)); gr.addColorStop(0.35, gray(v)); gr.addColorStop(0.9, gray(Math.min(240, v * 1.15)));
      g.fillStyle = gr; g.beginPath(); g.roundRect(ox + 1, y * 64 - 8, 62, 76, [0, 0, 22, 22]); g.fill(); g.strokeStyle = gray(75, 0.7); g.lineWidth = 2; g.stroke();
    }
  } else if (i === L.bark) {
    for (let k = 0; k < 90; k++) { const x = r() * TS, w = 4 + r() * 12; g.strokeStyle = gray(100 + r() * 130, 0.5); g.lineWidth = w; g.beginPath(); g.moveTo(x, -10); for (let y = 0; y <= TS + 32; y += 32) g.lineTo(x + Math.sin(y / TS * TAU + k) * 9, y); g.stroke(); }
  } else if (i === L.metal) {
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) {
      g.fillStyle = gray(178 + r() * 30); g.fillRect(x * 128, y * 128, 128, 128); g.strokeStyle = gray(85); g.lineWidth = 4; g.strokeRect(x * 128 + 1, y * 128 + 1, 126, 126); g.strokeStyle = gray(235, 0.7); g.lineWidth = 2; g.strokeRect(x * 128 + 5, y * 128 + 5, 118, 118);
      for (const [a, b] of [[14, 14], [114, 14], [14, 114], [114, 114]]) { g.fillStyle = gray(110); g.beginPath(); g.arc(x * 128 + a, y * 128 + b, 4, 0, TAU); g.fill(); g.fillStyle = gray(235); g.beginPath(); g.arc(x * 128 + a - 1, y * 128 + b - 1, 2, 0, TAU); g.fill(); }
    }
    specks(60, 2, 12, 140, 220, 0.12);
  } else if (i === L.straw) {
    for (let k = 0; k < 900; k++) { const x = r() * TS, y = r() * TS, l = 20 + r() * 40; g.strokeStyle = gray(110 + r() * 140, 0.7); g.lineWidth = 1 + r() * 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 8, y + l); g.stroke(); }
    for (let y = 0; y < 2; y++) { g.fillStyle = gray(70, 0.35); g.fillRect(0, y * 128, TS, 8); }
  } else if (i === L.cloth) { for (let k = 0; k < TS; k += 8) { g.fillStyle = gray(k % 16 ? 175 : 205, 0.5); g.fillRect(k, 0, 8, TS); g.fillStyle = gray(k % 16 ? 170 : 210, 0.4); g.fillRect(0, k, TS, 8); } }
  else if (i === L.rock || i === L.concrete) {
    const nz = new Noise(5 + i), im = g.getImageData(0, 0, TS, TS);
    for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { // nahtlos über Spiegelung gemischt
      const u = x / TS, v = y / TS, f = (a, b) => i === L.rock ? nz.ridge(a * 4, b * 4, 4) * 1.2 : 0.55 + nz.fbm(a * 6, b * 6, 4) * 0.6;
      const val = (f(u, v) * (1 - u) + f(u - 1, v) * u) * (1 - v) + (f(u, v - 1) * (1 - u) + f(u - 1, v - 1) * u) * v;
      const c = clamp((i === L.rock ? 120 + val * 110 : 130 + val * 110), 60, 245), q = (y * TS + x) * 4; im.data[q] = im.data[q + 1] = im.data[q + 2] = c;
    }
    g.putImageData(im, 0, 0); if (i === L.concrete) { g.strokeStyle = gray(95, 0.7); g.lineWidth = 3; g.strokeRect(0, 0, TS, TS); for (let k = 0; k < 5; k++) { let x = r() * TS, y = r() * TS; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 7; s++) g.lineTo(x += (r() - 0.5) * 50, y += r() * 26); g.stroke(); } }
  } else if (i === L.circuit) {
    g.fillStyle = gray(150); g.fillRect(0, 0, TS, TS); g.lineWidth = 4;
    for (let k = 0; k < 26; k++) { let x = Math.floor(r() * 16) * 16 + 8, y = Math.floor(r() * 16) * 16 + 8; g.strokeStyle = gray(205 + r() * 50); g.beginPath(); g.moveTo(x, y); for (let s = 0; s < 4; s++) { if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * 32; else y += (r() > 0.5 ? 1 : -1) * 32; g.lineTo(x, y); } g.stroke(); g.fillStyle = gray(255); g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
  } else if (i === L.fur) { for (let k = 0; k < 1500; k++) { const x = r() * TS, y = r() * TS; g.strokeStyle = gray(140 + r() * 110, 0.45); g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 5, y + 7 + r() * 9); g.stroke(); } }
  else specks(160, 4, 26, 170, 215, 0.1);
  return g.getImageData(0, 0, TS, TS).data;
}
// Je Oberfläche: Grundrauheit, Einfluss der Tiefe auf die Rauheit, Stärke der Normal Map
const PBR = [[0.66, 0.2, 0.7], [0.68, 0.35, 1.7], [0.84, 0.3, 2.3], [0.62, 0.35, 1.9], [0.9, 0.2, 2.4], [0.34, 0.5, 1.5], [0.92, 0.1, 1.5], [0.94, 0.1, 1], [0.82, 0.3, 2.4], [0.78, 0.35, 1.5], [0.36, 0.3, 1.4], [0.9, 0.1, 1.1]];
let atlas = null;
// Textur-Atlas: R = Helligkeit, G und B = Normal Map, A = Roughness Map
export function getAtlas() {
  if (atlas) return atlas;
  const data = new Uint8Array(TS * TS * LAYERS * 4), h = new Float32Array(TS * TS), nz = new Noise(404), M = TS - 1;
  for (let l = 0; l < LAYERS; l++) {
    const d = drawLayer(l), [ro, dep, st] = PBR[l], base = l * TS * TS * 4;
    // Höhenfeld aus der Zeichnung plus feines, kachelbares Rauschen
    for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) { const a = x / TS * TAU, b = y / TS * TAU, m = nz.get(Math.cos(a) * 9 + Math.cos(b) * 9 + l, Math.sin(a) * 9 + Math.sin(b) * 9); h[y * TS + x] = d[(y * TS + x) * 4] / 255 + m * 0.018; }
    for (let y = 0; y < TS; y++) for (let x = 0; x < TS; x++) {
      const k = y * TS + x, o = base + k * 4, H = (i, j) => h[((y + j) & M) * TS + ((x + i) & M)];
      const nx = (H(-1, 0) * 2 + H(-1, -1) + H(-1, 1) - H(1, 0) * 2 - H(1, -1) - H(1, 1)) * st, ny = (H(0, -1) * 2 + H(-1, -1) + H(1, -1) - H(0, 1) * 2 - H(-1, 1) - H(1, 1)) * st, len = Math.hypot(nx, ny, 1);
      data[o] = d[k * 4]; data[o + 1] = 127.5 + nx / len * 127.5; data[o + 2] = 127.5 + ny / len * 127.5; data[o + 3] = clamp(ro + (0.72 - h[k]) * dep, 0.06, 1) * 255;
    }
  }
  atlas = new THREE.DataArrayTexture(data, TS, TS, LAYERS);
  atlas.format = THREE.RGBAFormat; atlas.wrapS = atlas.wrapT = THREE.RepeatWrapping; atlas.minFilter = THREE.LinearMipmapLinearFilter; atlas.magFilter = THREE.LinearFilter;
  atlas.generateMipmaps = true; atlas.anisotropy = 4; atlas.needsUpdate = true;
  return atlas;
}
// Kachelbares Rauschen für Boden, Wolken, Wasser
let noiseTex = null;
export function getNoiseTex() {
  if (noiseTex) return noiseTex;
  const S = 256, d = new Uint8Array(S * S * 4), ns = [1, 2, 3, 4].map(s => new Noise(s * 31));
  const tile = (f, u, v) => (f(u, v) * (1 - u) + f(u - 1, v) * u) * (1 - v) + (f(u, v - 1) * (1 - u) + f(u - 1, v - 1) * u) * v;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const u = x / S, v = y / S, o = (y * S + x) * 4;
    d[o] = clamp(128 + tile((a, b) => ns[0].fbm(a * 5, b * 5, 4), u, v) * 210, 0, 255); d[o + 1] = clamp(tile((a, b) => ns[1].ridge(a * 6, b * 6, 3), u, v) * 255, 0, 255);
    d[o + 2] = clamp(128 + tile((a, b) => ns[2].fbm(a * 22, b * 22, 3), u, v) * 220, 0, 255); d[o + 3] = clamp(128 + tile((a, b) => ns[3].fbm(a * 12, b * 12, 2), u, v) * 230, 0, 255);
  }
  noiseTex = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping; noiseTex.minFilter = THREE.LinearMipmapLinearFilter; noiseTex.magFilter = THREE.LinearFilter; noiseTex.generateMipmaps = true; noiseTex.anisotropy = 4; noiseTex.needsUpdate = true;
  return noiseTex;
}
// Normal Map aus dem Rauschen: RG = feine Körnung, BA = grobe Kanten
let noiseNrm = null;
export function getNoiseNrm() {
  if (noiseNrm) return noiseNrm;
  const S = 256, M = S - 1, s = getNoiseTex().image.data, d = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = (y * S + x) * 4, H = (i, j, c) => s[(((y + j) & M) * S + ((x + i) & M)) * 4 + c] / 255; [[2, 2.6], [1, 5]].forEach(([c, k], q) => { const nx = (H(-1, 0, c) - H(1, 0, c)) * k, ny = (H(0, -1, c) - H(0, 1, c)) * k, l = Math.hypot(nx, ny, 1); d[o + q * 2] = 127.5 + nx / l * 127.5; d[o + q * 2 + 1] = 127.5 + ny / l * 127.5; }); }
  noiseNrm = new THREE.DataTexture(d, S, S, THREE.RGBAFormat); noiseNrm.wrapS = noiseNrm.wrapT = THREE.RepeatWrapping; noiseNrm.minFilter = THREE.LinearMipmapLinearFilter; noiseNrm.magFilter = THREE.LinearFilter; noiseNrm.generateMipmaps = true; noiseNrm.anisotropy = 4; noiseNrm.needsUpdate = true;
  return noiseNrm;
}
function canvasTex(w, h, draw, srgb = true) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const leafCache = {};
export function leafTex(kind) { // Blattbüschel mit Transparenz
  return leafCache[kind] ||= canvasTex(128, 128, (g, w) => {
    const r = rng(kind.length * 99 + 3), c = w / 2;
    for (let i = 0; i < (kind === 'needle' ? 90 : 46); i++) {
      const a = r() * TAU, d = Math.sqrt(r()) * 46, x = c + Math.cos(a) * d, y = c + Math.sin(a) * d, v = 165 + r() * 90;
      g.save(); g.translate(x, y); g.rotate(a + (r() - 0.5) * 1.4); g.fillStyle = `rgb(${v},${v},${v})`;
      if (kind === 'needle') g.fillRect(-2, -12, 3.5, 26); else if (kind === 'chip') g.fillRect(-7, -7, 13, 13); else { g.beginPath(); g.moveTo(-12, 0); g.quadraticCurveTo(0, -10, 14, 0); g.quadraticCurveTo(0, 10, -12, 0); g.fill(); g.strokeStyle = 'rgba(80,80,80,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(-10, 0); g.lineTo(12, 0); g.stroke(); }
      g.restore();
    }
  });
}

// ───────────── Materialien ─────────────
export const shared = { uTime: { value: 0 }, uNight: { value: 0 }, uWind: { value: 1 }, uTopCol: { value: new THREE.Color(1, 1, 1) }, uTopAmt: { value: 0 }, uPlayer: { value: new THREE.Vector3() }, uEye: { value: 0 },
  uWet: { value: 0 }, uSunD: { value: new THREE.Vector3(0, 1, 0) }, uSunL: { value: new THREE.Color(0, 0, 0) }, uEnvT: { value: new THREE.Color(0.3, 0.5, 0.8) }, uEnvH: { value: new THREE.Color(0.7, 0.8, 0.9) }, uEnvG: { value: new THREE.Color(0.1, 0.1, 0.08) },
  tRef: { value: null }, uRefM: { value: new THREE.Matrix4() }, uRefY: { value: 0 }, uRefA: { value: 0 }, uRefW: { value: 0 } };
export const envU = () => Object.fromEntries(['uWet', 'uEnvT', 'uEnvH', 'uEnvG', 'tRef', 'uRefM', 'uRefY', 'uRefA'].map(k => [k, shared[k]]));
// Spiegelnde Umgebung: HDR-Himmel als Verlauf nach Rauheit, dazu die ebene Spiegelung für nasse Flächen
export const envGLSL = `uniform vec3 uEnvT,uEnvH,uEnvG;uniform float uWet,uRefY,uRefA;uniform sampler2D tRef;uniform mat4 uRefM;
vec3 envC(vec3 r,float ro){float k=.1+ro*.7;vec3 c=mix(uEnvH,uEnvT,smoothstep(-.1,k+.35,r.y));return mix(uEnvG,c,smoothstep(-k,k*.4,r.y));}
vec3 envB(vec3 f0,float ro,float nv){vec4 q=ro*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;vec2 ab=vec2(-1.04,1.04)*a+q.zw;return f0*ab.x+ab.y;}
vec3 planar(vec3 w,vec2 dis){vec4 q=uRefM*vec4(w.x,uRefY,w.z,1.);return texture2D(tRef,clamp(q.xy/q.w+dis,.002,.998)).rgb;}`;
// Weiche Schatten: vier Prüfpunkte erkennen den Halbschatten, nur dort wird fein nachgetastet
THREE.ShaderChunk.shadowmap_pars_fragment = THREE.ShaderChunk.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample\( 0, 5[\s\S]*?\) \* 0\.2;/, `float pr = 0.0;
				for ( int i = 0; i < 4; i ++ ) pr += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 4, phi ) * radius * 1.25, shadowCoord.z ) );
				if ( pr < 0.01 ) shadow = 0.0; else if ( pr < 3.99 ) { shadow = pr; for ( int i = 0; i < 9; i ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( i, 9, phi + 1.3 ) * radius, shadowCoord.z ) ); shadow /= 13.0; }`);
export function makeUber({ flash = false, top = true, side = THREE.FrontSide, transparent = false, opacity = 1 } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, side, transparent, opacity });
  m.userData.u = { uFlash: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) } };
  const tex = getAtlas();
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, envU(), { uAtlas: { value: tex }, tN: { value: getNoiseTex() }, uTime: shared.uTime, uNight: shared.uNight, uEye: shared.uEye, uTopCol: shared.uTopCol, uTopAmt: top ? shared.uTopAmt : { value: 0 }, uFlash: m.userData.u.uFlash, uTint: m.userData.u.uTint });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aMat;varying vec2 vMat;varying vec2 vUvA;varying float vIn;varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat=aMat;vUvA=uv;vIn=0.;\n#ifdef USE_INSTANCING\nvIn=1.;\n#endif')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwq=instanceMatrix*wq;\n#endif\nvW=(modelMatrix*wq).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray;uniform sampler2DArray uAtlas;uniform sampler2D tN;uniform float uNight,uTime;uniform vec3 uTopCol;uniform float uTopAmt;uniform float uFlash;uniform vec3 uTint;uniform float uEye;varying vec2 vMat;varying vec2 vUvA;varying float vIn;varying vec3 vW;
${envGLSL}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
if(vIn>.5){${eyeGLSL}}
float lay=floor(vMat.x+.5);vec4 tx=texture(uAtlas,vec3(vUvA,lay));float tv=tx.r;vec4 nz=texture2D(tN,vUvA*.29+.17);diffuseColor.rgb*=uTint*(.35+tv*.87)*(.88+.24*nz.r);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(tx.a+(nz.b-.5)*.3,.07,1.);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor=lay==5.?.72:lay==10.?.35:0.;')
      .replace('#include <normal_fragment_maps>', `vec3 gN=inverseTransformDirection(normal,viewMatrix);float pud=0.;
{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vUvA),s1=dFdy(vUvA);vec3 a=cross(q1,normal),b=cross(normal,q0),T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y;float dt=max(dot(T,T),dot(B,B)),sc=dt==0.?0.:inversesqrt(dt);vec3 tn=tx.gbb*2.-1.;tn.xy*=1.-smoothstep(25.,70.,vViewPosition.z);normal=normalize(T*(tn.x*sc)+B*(tn.y*sc)+normal*sqrt(max(.1,1.-dot(tn.xy,tn.xy))));}
vec3 wN=inverseTransformDirection(normal,viewMatrix);
if(uTopAmt>0.){float t=smoothstep(.45,.75,wN.y+tv*.25-.12)*uTopAmt;diffuseColor.rgb=mix(diffuseColor.rgb,uTopCol,t);roughnessFactor=mix(roughnessFactor,.6,t);}
if(uWet>.01){float wt=uWet*smoothstep(-.3,.8,wN.y);diffuseColor.rgb*=1.-.32*wt;roughnessFactor=mix(roughnessFactor,roughnessFactor*.42,wt);
pud=smoothstep(.96,.99,gN.y)*smoothstep(.47,.57,texture2D(tN,vW.xz*.041).r+uWet*.1-.05)*uWet*smoothstep(.16,.06,abs(vW.y-uRefY));
if(pud>.01){vec2 rp=(texture2D(tN,vW.xz*.3+uTime*.04).rb-.5)*.05;normal=normalize(mix(normal,(viewMatrix*vec4(rp.x,1.,rp.y,0.)).xyz,pud));roughnessFactor=mix(roughnessFactor,.05,pud);diffuseColor.rgb*=1.-.45*pud;}}`)
      .replace('#include <emissivemap_fragment>', `float em=vMat.y<0.?-vMat.y*uNight*1.35:vMat.y;totalEmissiveRadiance+=diffuseColor.rgb*em;`)
      .replace('#include <opaque_fragment>', `{vec3 eV=normalize(vViewPosition),eR=inverseTransformDirection(reflect(-eV,normal),viewMatrix);vec3 eC=envC(eR,roughnessFactor)*(.35+.65*tv);if(pud*uRefA>.01)eC=mix(eC,planar(vW,eR.xz*.0),pud*uRefA);outgoingLight+=eC*envB(mix(vec3(.04),diffuseColor.rgb,metalnessFactor),roughnessFactor,saturate(dot(normal,eV)));
float rim=pow(1.-saturate(dot(normal,eV)),3.);outgoingLight+=rim*(diffuseColor.rgb*.16)*(1.-uNight*.5);}outgoingLight=mix(outgoingLight,vec3(1.6,1.3,1.1),uFlash);
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'uber' + (top ? 1 : 0);
  return m;
}
// Was zwischen Kamera und Figur steht, löst sich im Punktraster auf
const eyeGLSL = `if(vViewPosition.z<uEye){float q=max(1.-smoothstep(1.3,2.5,length(vViewPosition.xy)-vViewPosition.z*.1),1.-smoothstep(1.5,3.,vViewPosition.z));if(fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))<q*.94)discard;}`;
// Gegenlicht durch Blätter und Halme
export const backGLSL = 'uniform vec3 uSunD,uSunL;vec3 backL(vec3 c,vec3 v){vec3 l=(viewMatrix*vec4(uSunD,0.)).xyz;return c*c*uSunL*pow(max(dot(normalize(-v),l),0.),5.);}';
const windGLSL = `uniform float uTime;uniform float uWind;
vec3 windOff(vec3 wp,float k){float a=sin(uTime*1.6+wp.x*.11+wp.z*.07)+.5*sin(uTime*2.9+wp.x*.23-wp.z*.19);float b=sin(uTime*4.3+wp.x*1.7+wp.y*2.1+wp.z*1.3);return vec3(a*.5+b*.18,b*.06,a*.25+b*.14)*k*uWind;}`;
export function makeFoliage(kind, side = THREE.DoubleSide) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: leafTex(kind), alphaTest: 0.45, side });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, { uTime: shared.uTime, uWind: shared.uWind, uTopCol: shared.uTopCol, uTopAmt: shared.uTopAmt, uNight: shared.uNight, uEye: shared.uEye, uSunD: shared.uSunD, uSunL: shared.uSunL });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aMat;varying float vEm;\n' + windGLSL).replace('#include <begin_vertex>', `#include <begin_vertex>
vEm=aMat.y;
#ifdef USE_INSTANCING
vec3 wp0=(instanceMatrix*vec4(position,1.)).xyz;
#else
vec3 wp0=position;
#endif
transformed+=windOff(wp0,.012*max(position.y,0.));`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uTopCol;uniform float uTopAmt;uniform float uNight;uniform float uEye;varying float vEm;' + backGLSL)
      .replace('#include <map_fragment>', '#include <map_fragment>\n' + eyeGLSL)
      // Normalen zeigen vom Kronenzentrum weg, darum nie umdrehen: das ergibt weiche, plastische Kronen
      .replace('#include <normal_fragment_begin>', 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;')
      .replace('#include <normal_fragment_maps>', `if(uTopAmt>0.){float ny=inverseTransformDirection(normal,viewMatrix).y;diffuseColor.rgb=mix(diffuseColor.rgb,uTopCol*(.75+.25*diffuseColor.g),smoothstep(.0,.55,ny)*uTopAmt);}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*(.05+(vEm<0.?-vEm*uNight:vEm))+backL(diffuseColor.rgb,vViewPosition)*.8;');
  };
  m.customProgramCacheKey = () => 'foliage';
  // Schatten brauchen dieselbe Transparenz
  m.userData.depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: leafTex(kind), alphaTest: 0.45, side: THREE.DoubleSide });
  return m;
}
export { windGLSL };
let _uber, _uberT;
export const uber = () => _uber ||= makeUber();
export const uberNoTop = () => _uberT ||= makeUber({ top: false });
// Leuchtende, durchscheinende Energie (Portale, Schilde, Auren)
export function makeEnergy(col1, col2, mode = 0) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uTime: shared.uTime, uEye: shared.uEye, c1: { value: new THREE.Color(col1) }, c2: { value: new THREE.Color(col2) }, uA: { value: 1 }, tN: { value: getNoiseTex() } },
    vertexShader: 'varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}',
    fragmentShader: `uniform float uTime,uEye;uniform vec3 c1,c2;uniform float uA;uniform sampler2D tN;varying vec2 vUv;varying vec3 vN,vV;void main(){${mode === 0 ? `
vec2 p=vUv*2.-1.;float r=length(p),a=atan(p.y,p.x);float s=texture2D(tN,vec2(a/6.2832+r*.55-uTime*.06,r*.5-uTime*.22)).r;float s2=texture2D(tN,vec2(a/6.2832*2.+r*1.1+uTime*.05,r*.9-uTime*.3)).g;
float k=smoothstep(1.,.78,r);vec3 c=mix(c1,c2,smoothstep(.3,.75,s+.25*(1.-r)));c+=c2*pow(s2,3.)*1.6;c+=vec3(1.)*smoothstep(.35,0.,r)*.5;c+=c2*smoothstep(.16,.0,abs(r-.9))*1.5;gl_FragColor=vec4(c*k*uA*1.25,k*uA);` : mode === 1 ? `
float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.2);float n=texture2D(tN,vUv*vec2(4.,3.)+vec2(uTime*.04,-uTime*.08)).g;gl_FragColor=vec4(mix(c1,c2,n)*(f*1.5+n*n*.35),1.)*uA;` : `
float n=texture2D(tN,vec2(vUv.x*1.5,vUv.y*.6-uTime*.5)).r;float n2=texture2D(tN,vec2(vUv.x*3.+.3,vUv.y*.9-uTime*.8)).b;float e=smoothstep(0.,.14,vUv.x)*smoothstep(1.,.86,vUv.x);float v=smoothstep(.35,.75,n*.6+n2*.5);gl_FragColor=vec4(mix(c1,c2,v)*e,1.)*uA;`}if(vV.z<uEye)gl_FragColor*=.1+.9*smoothstep(uEye-1.2,uEye,vV.z);}`,
  });
}

// ───────────── Kit: Geometrie-Baukasten, alles landet in einem Mesh ─────────────
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Color(), _c2 = new THREE.Color();
const geoCache = {};
const cached = (k, f) => geoCache[k] ||= f();
function roundBox() { // Einheitswürfel mit 4x4 Punkten je Seite; die Rundung wird beim Einfügen berechnet
  return cached('rb', () => new THREE.BoxGeometry(1, 1, 1, 3, 3, 3));
}
export class Kit {
  constructor() { this.p = []; this.n = []; this.u = []; this.c = []; this.a = []; this.b = []; this.i = []; this.stack = [new THREE.Matrix4()]; this.cols = []; this.lamps = []; this.bone = 0; this.r = rng(1234); this.def = {}; }
  get mat() { return this.stack[this.stack.length - 1]; }
  at(x, y, z, ry, fn, s = 1) { const m = new THREE.Matrix4().compose(_v.set(x, y, z), _q.setFromEuler(_e.set(0, ry || 0, 0)), _s.set(s, s, s)); this.stack.push(this.mat.clone().multiply(m)); fn(this); this.stack.pop(); return this; }
  // Kernfunktion: fügt eine Geometrie mit Farbe, Oberfläche (m) und Leuchten (e) ein
  add(geo, x, y, z, o = {}) {
    o = { ...this.def, ...o };
    _m.compose(_v.set(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0, 'YXZ')), _s.set(o.sx ?? 1, o.sy ?? 1, o.sz ?? 1)); _m.premultiply(this.mat);
    const nm = new THREE.Matrix3().getNormalMatrix(_m), pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv, base = this.p.length / 3;
    _c.set(o.c ?? 0xffffff); if (o.j) _c.multiplyScalar(1 + (this.r() - 0.5) * o.j); const grad = o.c2 !== undefined; if (grad) _c2.set(o.c2);
    let y0 = 0, y1 = 1; if (grad) { geo.computeBoundingBox(); y0 = geo.boundingBox.min.y; y1 = geo.boundingBox.max.y; }
    const U = o.uv || [1, 1], lay = o.m || 0, em = o.e || 0;
    for (let k = 0; k < pos.count; k++) {
      _v.fromBufferAttribute(pos, k); const t = grad ? (_v.y - y0) / (y1 - y0) : 0; _v.applyMatrix4(_m); _n.fromBufferAttribute(nor, k).applyMatrix3(nm).normalize();
      this.p.push(_v.x, _v.y, _v.z); this.n.push(_n.x, _n.y, _n.z); this.u.push(uv ? uv.getX(k) * U[0] : 0, uv ? uv.getY(k) * U[1] : 0);
      if (grad) this.c.push(_c2.r + (_c.r - _c2.r) * t, _c2.g + (_c.g - _c2.g) * t, _c2.b + (_c.b - _c2.b) * t); else this.c.push(_c.r, _c.g, _c.b);
      this.a.push(lay, em); this.b.push(this.bone);
    }
    const flip = _m.determinant() < 0;
    if (geo.index) { const ix = geo.index.array; for (let k = 0; k < ix.length; k += 3) this.i.push(base + ix[k], base + ix[k + (flip ? 2 : 1)], base + ix[k + (flip ? 1 : 2)]); } else for (let k = 0; k < pos.count; k++) this.i.push(base + k);
    return this;
  }
  box(w, h, d, x, y, z, o = {}) {
    const s = o.us || 0.5, g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], ox = this.r() * 3;
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { let a = uv.getX(f * 4 + k) * dims[f][0] * s, b = uv.getY(f * 4 + k) * dims[f][1] * s; if (o.v) [a, b] = [b, a]; uv.setXY(f * 4 + k, a + ox, b); }
    if (o.col) this.collider(w, h, d, x, y, z, o.ry || 0, o.col);
    return this.add(g, x, y, z, o);
  }
  rbox(w, h, d, x, y, z, o = {}) { // gerundeter Quader: macht Figuren und Möbel weich
    const r = Math.min(o.r ?? 0.06, w / 2, h / 2, d / 2), g = roundBox().clone(), p = g.attributes.position, n = g.attributes.normal, uv = g.attributes.uv, H = [w / 2, h / 2, d / 2];
    const tap = o.tap ?? 1; // Verjüngung nach unten
    for (let k = 0; k < p.count; k++) {
      const c = [p.getX(k), p.getY(k), p.getZ(k)], q = [0, 0, 0], e = [0, 0, 0];
      for (let a = 0; a < 3; a++) { const sg = Math.sign(c[a]), outer = Math.abs(c[a]) > 0.4; q[a] = sg * (H[a] - r); e[a] = outer ? sg : 0; }
      // mittlere Punkte liegen auf der Innenkante der Rundung, äußere auf der Oberfläche
      const l = Math.hypot(e[0], e[1], e[2]) || 1; let P = [q[0] + e[0] / l * r, q[1] + e[1] / l * r, q[2] + e[2] / l * r];
      if (tap !== 1) { const t = tap + (1 - tap) * ((P[1] + H[1]) / h); P[0] *= t; P[2] *= t; }
      p.setXYZ(k, ...P); n.setXYZ(k, e[0] / l, e[1] / l, e[2] / l); uv.setXY(k, (P[0] + P[2]) * (o.us || 1), (P[1] + P[2]) * (o.us || 1));
    }
    return this.add(g, x, y, z, o);
  }
  cyl(rt, rb, h, x, y, z, o = {}) { const sg = o.seg || 10, g = cached(`c${rt}|${rb}|${h}|${sg}|${o.open ? 1 : 0}`, () => new THREE.CylinderGeometry(rt, rb, h, sg, 1, !!o.open)); if (o.col) this.collider(rb * 1.8, h, rb * 1.8, x, y, z, 0, o.col); return this.add(g, x, y, z, { uv: [Math.max(1, Math.round(rb * 3)), h * 0.5], ...o }); }
  cone(r, h, x, y, z, o = {}) { const sg = o.seg || 10; return this.add(cached(`k${r}|${h}|${sg}`, () => new THREE.ConeGeometry(r, h, sg)), x, y, z, { uv: [Math.max(1, Math.round(r * 2)), h * 0.5], ...o }); }
  ball(r, x, y, z, o = {}) { const sg = o.seg || 12; return this.add(cached(`s${r}|${sg}`, () => new THREE.SphereGeometry(r, sg, Math.max(6, Math.round(sg * 0.7)))), x, y, z, { uv: [r * 4, r * 3], ...o }); }
  rock(r, x, y, z, o = {}) { // kantiger Fels
    const g = cached(`r${o.det || 1}|${o.sd || 1}`, () => { const nz = new Noise((o.sd || 1) * 17), b = new THREE.IcosahedronGeometry(1, o.det || 1), p = b.attributes.position; for (let k = 0; k < p.count; k++) { _v.fromBufferAttribute(p, k); const f = 0.82 + nz.get(_v.x * 1.7 + 3, _v.y * 1.7 + _v.z * 1.3) * 0.42; _v.multiplyScalar(f); if (_v.y < -0.45) _v.y = -0.45; p.setXYZ(k, _v.x, _v.y, _v.z); } b.computeVertexNormals(); const u = b.attributes.uv; for (let k = 0; k < p.count; k++) u.setXY(k, p.getX(k) + p.getY(k) * 0.3, p.getZ(k) + p.getY(k) * 0.7); return b; });
    return this.add(g, x, y, z, { m: L.rock, sx: r * (o.wx || 1), sy: r * (o.hy || 1), sz: r * (o.wz || 1), ...o });
  }
  crystal(r, h, x, y, z, o = {}) { const g = cached('cry', () => { const a = new THREE.CylinderGeometry(0.72, 1, 1, 6, 1).toNonIndexed(), b = new THREE.ConeGeometry(0.72, 0.55, 6).toNonIndexed(); a.translate(0, 0.5, 0); b.translate(0, 1.27, 0); const m = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) m.setAttribute(k, new THREE.BufferAttribute(new Float32Array([...a.attributes[k].array, ...b.attributes[k].array]), k === 'uv' ? 2 : 3)); m.computeVertexNormals(); return m; }); return this.add(g, x, y, z, { sx: r, sy: h / 1.55, sz: r, ...o }); }
  gable(w, h, d, x, y, z, o = {}) { // Satteldach: Breite w, First entlang z
    const g = new THREE.BufferGeometry(), a = w / 2, b = d / 2, sl = Math.hypot(a, h), s = o.us || 0.5, th = 0.18, P = [], U = [], q = (A, B, C, D, uw, uh) => { P.push(...A, ...B, ...C, ...A, ...C, ...D); U.push(0, 0, uw, 0, uw, uh, 0, 0, uw, uh, 0, uh); };
    q([a, 0, b], [a, 0, -b], [0, h, -b], [0, h, b], d * s, sl * s); q([-a, 0, -b], [-a, 0, b], [0, h, b], [0, h, -b], d * s, sl * s);
    q([a, -th, -b], [a, -th, b], [0, h - th, b], [0, h - th, -b], d * s, sl * s); q([-a, -th, b], [-a, -th, -b], [0, h - th, -b], [0, h - th, b], d * s, sl * s);
    for (const e of [b, -b]) { const f = e > 0; const A = [-a, -th, e], B = [0, h - th, e], C = [0, h, e], D = [-a, 0, e]; f ? q(A, B, C, D, sl * s, 0.1) : q(D, C, B, A, sl * s, 0.1); const A2 = [a, -th, e], D2 = [a, 0, e]; f ? q(B, A2, D2, C, sl * s, 0.1) : q(C, D2, A2, B, sl * s, 0.1); }
    q([a, -th, b], [a, -th, -b], [a, 0, -b], [a, 0, b], d * s, 0.1); q([-a, -th, -b], [-a, -th, b], [-a, 0, b], [-a, 0, -b], d * s, 0.1);
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return this.add(g, x, y, z, o);
  }
  tri(w, h, d, x, y, z, o = {}) { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return this.add(g, x, y, z, { uv: [0.5, 0.5], ...o }); }
  torus(r, t, x, y, z, o = {}) { const sg = o.seg || 24; return this.add(cached(`t${r}|${t}|${sg}|${o.arc || 0}`, () => new THREE.TorusGeometry(r, t, 6, sg, o.arc || TAU)), x, y, z, o); }
  // Kollisionskörper: gedrehte Kästen; kind 'ramp' steigt entlang +z an
  collider(w, h, d, x, y, z, ry = 0, kind = 1) { _v.set(x, y, z).applyMatrix4(this.mat); const e = new THREE.Euler().setFromRotationMatrix(this.mat, 'YXZ'); this.cols.push({ x: _v.x, y: _v.y - h / 2, z: _v.z, w: w / 2, h, d: d / 2, ry: e.y + ry, ramp: kind === 'ramp' }); return this; }
  lamp(x, y, z, c = 0xffb45a, p = 1) { _v.set(x, y, z).applyMatrix4(this.mat); this.lamps.push({ x: _v.x, y: _v.y, z: _v.z, c, p }); return this; }
  geometry(skin) {
    const g = new THREE.BufferGeometry(), f = (k, a, n, T = Float32Array) => g.setAttribute(k, new THREE.BufferAttribute(new T(a), n));
    f('position', this.p, 3); f('normal', this.n, 3); f('uv', this.u, 2); f('color', this.c, 3); f('aMat', this.a, 2);
    if (skin) { const c = this.b.length, si = new Uint16Array(c * 4), sw = new Float32Array(c * 4); for (let k = 0; k < c; k++) { si[k * 4] = this.b[k]; sw[k * 4] = 1; } g.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4)); }
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.i), 1) : new THREE.BufferAttribute(new Uint16Array(this.i), 1)); return g;
  }
  mesh(mat = uber(), shadow = true) { const m = new THREE.Mesh(this.geometry(), mat); m.castShadow = m.receiveShadow = shadow; return m; }
}

// ───────────── Rig: Figur mit Knochen in einem einzigen Zeichenaufruf ─────────────
const rigGeo = {};
// bones: { name: [elternteil, x, y, z] }, draw: { name: kit => … } in Knochen-Koordinaten
export function makeRig(key, bones, draw) {
  const names = Object.keys(bones), world = {};
  for (const n of names) { const [p, x, y, z] = bones[n], w = p ? world[p] : [0, 0, 0]; world[n] = [w[0] + x, w[1] + y, w[2] + z]; }
  let geo = rigGeo[key];
  if (!geo) {
    const k = new Kit();
    names.forEach((n, i) => { if (draw[n]) { k.bone = i; k.at(...world[n], 0, () => draw[n](k)); } });
    geo = k.geometry(true); geo.computeBoundingSphere(); geo.boundingSphere.radius *= 1.6; rigGeo[key] = geo;
  }
  const mat = makeUber({ top: false }), mesh = new THREE.SkinnedMesh(geo, mat), B = {};
  const arr = names.map(n => { const b = new THREE.Bone(); b.name = n; b.position.set(bones[n][1], bones[n][2], bones[n][3]); B[n] = b; return b; });
  names.forEach(n => { const p = bones[n][0]; (p ? B[p] : mesh).add(B[n]); });
  mesh.updateMatrixWorld(true); mesh.bind(new THREE.Skeleton(arr)); mesh.boundingSphere = geo.boundingSphere; mesh.castShadow = true; mesh.receiveShadow = true;
  const root = new THREE.Group(); root.add(mesh);
  const rest = {}; for (const n of names) rest[n] = B[n].position.clone();
  return { root, mesh, B, rest, mat, u: mat.userData.u, dispose() { mesh.skeleton.dispose(); mat.dispose(); root.removeFromParent(); } };
}

// ───────────── Vorschaubilder: Symbole und Kartenbilder aus den echten 3D-Modellen ─────────────
let thumb = null;
export function renderThumb(renderer, obj, { size = 128, ry = 0.6, rx = 0.25, zoom = 1, w = 0, oy = 0, warm = 0xfff0d8, rim = 0x8fc4ff } = {}) {
  const W = w || size, H = size;
  if (!thumb) { const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(28, 1, 0.05, 200), key = new THREE.DirectionalLight(0xffffff, 3.4), back = new THREE.DirectionalLight(0xffffff, 2.6), h = new THREE.HemisphereLight(0xe8f0ff, 0x8a7a6a, 2.1); key.position.set(3, 5, 5); back.position.set(-4, 3, -5); s.add(key, back, h); thumb = { s, cam, key, back }; }
  thumb.key.color.set(warm); thumb.back.color.set(rim);
  const holder = new THREE.Group(); holder.add(obj); thumb.s.add(holder); holder.updateMatrixWorld(true);
  const bb = new THREE.Box3().setFromObject(holder, false), c = bb.getCenter(new THREE.Vector3()), sp = bb.getSize(new THREE.Vector3()).length() / 2 || 1;
  const d = sp / Math.sin(14 * Math.PI / 180) * 0.82 / zoom; c.y += oy * sp;
  thumb.cam.aspect = W / H; thumb.cam.position.set(c.x + Math.sin(ry) * Math.cos(rx) * d, c.y + Math.sin(rx) * d, c.z + Math.cos(ry) * Math.cos(rx) * d); thumb.cam.lookAt(c); thumb.cam.far = d * 4; thumb.cam.updateProjectionMatrix();
  const rt = new THREE.WebGLRenderTarget(W * 2, H * 2, { samples: 4, colorSpace: THREE.SRGBColorSpace }), pc = new THREE.Color(), pa = renderer.getClearAlpha(), prt = renderer.getRenderTarget(), sh = renderer.shadowMap.enabled, nv = shared.uNight.value, ey = shared.uEye.value, ta = shared.uTopAmt.value;
  renderer.getClearColor(pc); renderer.setClearColor(0, 0); renderer.setRenderTarget(rt); shared.uNight.value = 1; shared.uTopAmt.value = shared.uEye.value = 0; const wet = shared.uWet.value, ra = shared.uRefA.value, ev = ['uEnvT', 'uEnvH', 'uEnvG'].map(k => shared[k].value.clone()); shared.uWet.value = shared.uRefA.value = 0; shared.uEnvT.value.setRGB(0.75, 0.85, 1); shared.uEnvH.value.setRGB(1, 0.97, 0.9); shared.uEnvG.value.setRGB(0.3, 0.27, 0.24); renderer.clear(); renderer.render(thumb.s, thumb.cam);
  const px = new Uint8Array(W * H * 16); renderer.readRenderTargetPixels(rt, 0, 0, W * 2, H * 2, px); renderer.setRenderTarget(prt); renderer.setClearColor(pc, pa); renderer.shadowMap.enabled = sh; shared.uWet.value = wet; shared.uRefA.value = ra; ['uEnvT', 'uEnvH', 'uEnvG'].forEach((k, i) => shared[k].value.copy(ev[i])); shared.uNight.value = nv; shared.uEye.value = ey; shared.uTopAmt.value = ta; rt.dispose(); thumb.s.remove(holder); holder.remove(obj);
  const big = document.createElement('canvas'); big.width = W * 2; big.height = H * 2; const g = big.getContext('2d'), im = g.createImageData(W * 2, H * 2), row = W * 8;
  for (let y = 0; y < H * 2; y++) im.data.set(px.subarray((H * 2 - 1 - y) * row, (H * 2 - y) * row), y * row);
  // Bildpunkte liegen linear vor: für die Anzeige nach sRGB umrechnen
  const lut = renderThumb.lut ||= Uint8ClampedArray.from({ length: 256 }, (_, i) => 255 * Math.pow(i / 255, 1 / 2.2)); for (let i = 0; i < im.data.length; i += 4) { const a = im.data[i + 3] / 255 || 1; for (let q = 0; q < 3; q++) im.data[i + q] = lut[Math.min(255, im.data[i + q] / a) | 0]; }
  g.putImageData(im, 0, 0); const out = document.createElement('canvas'); out.width = W; out.height = H; const og = out.getContext('2d'); og.imageSmoothingQuality = 'high'; og.drawImage(big, 0, 0, W, H); return out;
}

export { THREE };
