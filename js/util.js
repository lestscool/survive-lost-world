// Kleine Helfer: Mathe, Zufall, Rauschen, Ereignis-Bus
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const sat = v => clamp(v, 0, 1);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = sat((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
export const dist2 = (ax, az, bx, bz) => { const x = ax - bx, z = az - bz; return x * x + z * z; };
export const dist = (ax, az, bx, bz) => Math.sqrt(dist2(ax, az, bx, bz));
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const dampAng = (a, b, k, dt) => a + angDiff(a, b) * (1 - Math.exp(-k * dt));
export const pick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];
export const fmt = n => Math.round(n).toLocaleString('de-DE');

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// Gradientenrauschen (2D), Ergebnis etwa -1..1
export class Noise {
  constructor(seed) {
    const r = rng(seed);
    this.p = new Uint8Array(512);
    const p = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    for (let i = 0; i < 512; i++) this.p[i] = p[i & 255];
    this.gx = new Float32Array(256); this.gy = new Float32Array(256);
    for (let i = 0; i < 256; i++) { const a = (i / 256) * TAU; this.gx[i] = Math.cos(a); this.gy[i] = Math.sin(a); }
  }
  get(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const X = xi & 255, Y = yi & 255, p = this.p, gx = this.gx, gy = this.gy;
    const a = p[p[X] + Y], b = p[p[X + 1] + Y], c = p[p[X] + Y + 1], d = p[p[X + 1] + Y + 1];
    const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10);
    const n0 = gx[a] * xf + gy[a] * yf, n1 = gx[b] * (xf - 1) + gy[b] * yf;
    const n2 = gx[c] * xf + gy[c] * (yf - 1), n3 = gx[d] * (xf - 1) + gy[d] * (yf - 1);
    const i0 = n0 + (n1 - n0) * u, i1 = n2 + (n3 - n2) * u;
    return (i0 + (i1 - i0) * v) * 1.5;
  }
  fbm(x, y, o = 4) { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * this.get(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= 0.5; } return s; }
  ridge(x, y, o = 4) {
    let s = 0, a = 0.5, w = 1;
    for (let i = 0; i < o; i++) { let n = 1 - Math.abs(this.get(x, y)); n *= n; s += n * a * w; w = sat(n * 1.4); x = x * 2.1 + 5.3; y = y * 2.1 + 1.7; a *= 0.5; }
    return s;
  }
}

// Ereignis-Bus: verbindet Spielsysteme, ohne dass sie sich gegenseitig kennen müssen
const subs = {};
export const on = (ev, fn) => { (subs[ev] ||= []).push(fn); };
export const emit = (ev, data) => { const l = subs[ev]; if (l) for (const f of l) f(data || {}); };

// Gemeinsamer Spielzustand, auf den alle Module zugreifen
export const G = {
  time: 0, dt: 0, paused: true, mode: 'title', // title | play | battle
  cfg: null, profile: null, ws: null,          // Einstellungen, Charakter, Weltspielstand
  scene: null, camera: null, renderer: null,
  world: null, player: null, net: null, ui: null,
};
