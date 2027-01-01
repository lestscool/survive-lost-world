// Spielfigur: Bewegung, Kamera, Kampf, Ernten, Fähigkeiten, Hunger und Temperatur
import { THREE } from './gfx.js';
import { G, TAU, clamp, sat, lerp, damp, dampAng, angDiff, dist2, emit, on } from './util.js';
import { ITEMS, FLORA, ROLES, WORLDS } from './data.js';
import { makeHuman, animHuman, heldMesh, gliderDraw, simpleMesh, makeBuggy } from './models.js';
import { input, take } from './input.js';
import { gear, gearPow, up, addItem, gainXp, track, count, takeItem, gainGold } from './progress.js';

const EL = { fire: 0xff8a3a, ice: 0x9fe8ff, tech: 0x46f0ff, light: 0xffe08a }, CAPE = { kaempfer: 0xb8392a, sammler: 0x3f8a3c, baumeister: 0x2f6ab0 };
export const roleLook = (look, role, armor) => ({ ...look, cape: CAPE[role], ...(armor ? { armor: ITEMS[armor].m[1] } : {}) });
export class Player {
  constructor() {
    const P = G.profile; this.p = { x: 0, y: 0, z: 0 }; this.vel = { x: 0, y: 0, z: 0 }; this.yaw = 0; this.cyaw = 0; this.pitch = 0.3; this.dist = 6; this.cd = 6; this.hp = P.hp || 100; this.food = P.food ?? 90; this.st = 100; this.temp = 100; this.cool = 0; this.ph = 0; this.sp = 0; this.act = null; this.combo = 0; this.comboT = 0; this.roll = -1; this.dead = 0; this.inv = 0; this.mode = 'melee'; this.air = 0; this.ride = null; this.hurtT = 0; this.look = new THREE.Vector3(); this.idleLook = 9; this.group = new THREE.Group(); G.scene.add(this.group); this.holding = ''; this.heroDay = 0; this.build(); this.glider = simpleMesh(k => gliderDraw(k, 0xe0533a)); this.glider.visible = false; this.group.add(this.glider); this.buggy = null;
    this.off = [];
  }
  build() { const P = G.profile, a = gear('armor'); this.rig?.dispose(); this.rig = makeHuman(roleLook(P.look, P.role, a?.id)); this.group.add(this.rig.root); this.holding = ''; this.hold(this.mode); }
  hold(w) { // Waffe oder Werkzeug in die Hand nehmen
    const e = gear(w), key = w + (e?.id || ''); if (key === this.holding) return; this.holding = key; this.held = w; this.rig.hand.clear(); this.rig.off.clear(); if (e) (w === 'ranged' ? this.rig.off : this.rig.hand).add(heldMesh(ITEMS[e.id].m));
  }
  get max() { return 100 + 20 * up('k_leben') + (G.profile.lvl - 1) * 4; }
  get stMax() { return 100 + 30 * up('s_ausdauer'); }
  get buff() { return G.profile.buffs; }
  // Was die Füße beim Laufen aufwirbeln: Spritzer bei Nässe, Halme im Gras
  kick(hs, W) {
    const p = this.p, wet = W.isDungeon ? 0 : p.y < 0.35 && W.hRaw(p.x, p.z) < 0.35 && W.def.liquid === 'water' ? 1 : G.world.wet > 0.35 && Math.random() < 0.7 ? 0.6 : 0;
    if (wet) G.fx.burst(p.x, p.y + 0.05, p.z, 0xd4ecf8, wet === 1 ? 8 : 5, 1.9, { s: 0.045, l: 0.42, a: 0.7, k: 0 });
    else if (hs > 4 && W.id === 'green' && p.y > 1.2) G.fx.burst(p.x, p.y + 0.05, p.z, 0x8ab83e, 2, 1.5, { s: 0.045, l: 0.6, g: 6 });
    else if (hs > 4 && W.id === 'frost') G.fx.burst(p.x, p.y + 0.05, p.z, 0xf4faff, 4, 1.3, { s: 0.05, l: 0.55, g: 5 });
  }
  hasBuff(b) { return (this.buff[b] || 0) > 0; }
  power(w) { const P = G.profile, b = gearPow(w) || 4; return b * (1 + 0.1 * up('k_schaden')) * (P.role === 'kaempfer' ? 1.1 : 1) * (this.hasBuff('stark') ? 1.15 : 1) * (1 + 0.02 * (P.lvl - 1)); }
  place(x, z, y) { this.p.x = x; this.p.z = z; this.p.y = y ?? G.world.groundAt(x, z, 200, 300).y; this.vel.x = this.vel.y = this.vel.z = 0; this.snap = 1; }
  // ───────── Ablauf je Bild ─────────
  update(dt) {
    const W = G.world, p = this.p, v = this.vel, ui = G.ui?.open || this.dead, ix = ui ? 0 : input.x, iy = ui ? 0 : input.y; this.needs(dt); this.comboT -= dt; this.inv -= dt; this.hurtT = Math.max(0, this.hurtT - dt * 2.4); this.cool -= dt; if (G.combat > 0) G.combat -= dt;
    this.camera(dt, ui); const s = Math.sin(this.cyaw), c = Math.cos(this.cyaw); let mx = c * ix + s * iy, mz = -s * ix + c * iy; const il = Math.min(1, Math.hypot(mx, mz));
    if (this.ride) { this.drive(dt, mx, mz, il, ui); this.finish(dt); return; }
    const g = W.groundAt(p.x, p.z, p.y), liq = W.liquidAt(p.x, p.z, p.y), swim = liq && liq !== 'lava' && p.y < -0.35; let run = 6.4 * (1 + 0.08 * up('s_lauf')) * (this.food <= 0 ? 0.85 : 1) * (this.slow > 0 ? 0.55 : 1); this.slow = Math.max(0, (this.slow || 0) - dt);
    if (this.act && this.act.kind !== 'tool') run *= this.act.kind === 'ranged' ? 0.6 : 0.45; else if (this.act) run *= 0.2; if (swim) run *= 0.62; if (this.glide) run = 9.5; if (G.build?.on) run *= 0.8;
    // Rolle
    if (!ui && take('dodge') && this.roll < 0 && !swim && !this.glide) { const k = up('k_rolle') ? 11 : 22; if (this.st >= k) { this.st -= k; this.roll = 0; this.act = null; const a = il > 0.1 ? Math.atan2(mx, mz) : this.yaw; this.rx = Math.sin(a); this.rz = Math.cos(a); this.yaw = a; this.inv = 0.42; emit('sfx', 'roll'); G.fx.puff(p.x, p.y, p.z); } else emit('tired'); }
    const ice = W.solid && !W.isDungeon && g.y < 0.05 && !g.on, grip = this.air > 0.1 ? 3.5 : ice ? 2.2 : 13;
    if (this.roll >= 0) { this.roll += dt / 0.5; const q = 11.5 * (1 - this.roll * 0.45); v.x = this.rx * q; v.z = this.rz * q; if (this.roll >= 1) this.roll = -1; } else { v.x = damp(v.x, mx * run, grip, dt); v.z = damp(v.z, mz * run, grip, dt); if (this.lunge > 0) { this.lunge -= dt; v.x += Math.sin(this.yaw) * 26 * dt * 3; v.z += Math.cos(this.yaw) * 26 * dt * 3; } }
    // Springen, Gleiten, Schwimmen
    const grounded = p.y <= g.y + 0.06 && v.y <= 0.01; if (grounded) { if (this.air > 0.25) { emit('sfx', 'land'); G.fx.puff(p.x, g.y, p.z); if (this.fallV < -24) this.hurt((-this.fallV - 22) * 4, null, 1); } this.air = 0; this.coy = 0.12; } else { this.air += dt; this.coy -= dt; }
    if (take('jump') && !ui) this.jb = 0.14; this.jb = (this.jb || 0) - dt; if (this.jb > 0 && (this.coy > 0 || swim) && this.roll < 0) { v.y = swim ? 6.5 : 8.4; this.jb = 0; this.coy = 0; this.air = 0.11; emit('sfx', swim ? 'splash' : 'jump'); }
    const gl = gear('special')?.id === 'gleiter'; this.glide = gl && !swim && this.air > 0.28 && input.held.jump && v.y < 1 && this.st > 0 && !ui && p.y > g.y + 0.8; if (this.glide) { this.st -= dt * 5; v.y = damp(v.y, -2.1, 6, dt); }
    if (swim) { const t = -1.02 + Math.sin(G.time * 2) * 0.05; v.y = damp(v.y, (t - p.y) * 5, 6, dt); this.st -= dt * (il > 0.1 ? 3 : 0); if (this.st <= 0) this.hurt(6 * dt, null, 1, 1); if (Math.random() < dt * 5 * il) G.fx.ring(p.x, 0, p.z, 0xa8d8e8, 1.1, 0.7); } else if (!this.glide) v.y -= 23 * dt; this.fallV = v.y;
    if (liq === 'lava' && p.y < -0.25) { this.hurt(this.hasBuff('kuehl') ? 7 : 14, null, 1); v.y = 9; emit('sfx', 'fire'); G.fx.burst(p.x, 0, p.z, 0xff7a1a, 16, 6, { glow: 1 }); }
    // Bewegung mit Hangprüfung und Kollision
    const n = Math.max(1, Math.ceil(Math.hypot(v.x, v.z) * dt / 0.35)); for (let i = 0; i < n; i++) { const ox = p.x, oz = p.z; p.x += v.x * dt / n; p.z += v.z * dt / n; if (!W.isDungeon && !g.on && !swim && this.air < 0.3) { const d = Math.hypot(p.x - ox, p.z - oz); if (d > 1e-4 && (W.terrain(p.x, p.z) - W.terrain(ox, oz)) / d > 1.5) { p.x = ox; p.z = oz; v.x *= 0.3; v.z *= 0.3; } } W.push(p, 0.36); }
    p.y += v.y * dt; const q = W.groundAt(p.x, p.z, p.y); if (p.y < q.y || (this.air < 0.12 && v.y <= 0 && p.y - q.y < 0.55 && !swim)) { p.y = q.y; if (v.y < 0) v.y = 0; } if (p.y < -30) this.place(p.x, p.z);
    for (const e of G.cre?.list || []) { if (e.dead || this.roll >= 0) continue; const R = e.E.r * (e.s || 1) * 0.8 + 0.35, d2 = dist2(p.x, p.z, e.p.x, e.p.z); if (d2 < R * R && d2 > 1e-4 && Math.abs(p.y - e.p.y) < 2.5) { const d = Math.sqrt(d2), m = (R - d) / d * 0.5; p.x += (p.x - e.p.x) * m; p.z += (p.z - e.p.z) * m; } }
    const hs = Math.hypot(v.x, v.z); this.sp = damp(this.sp, hs / 6.4, 12, dt); const ph = this.ph; this.ph += hs * dt * 1.72; if (Math.floor(ph / Math.PI) !== Math.floor(this.ph / Math.PI) && this.air < 0.1 && hs > 2 && this.roll < 0) { emit('sfx', swim ? 'splash' : 'step'); if (hs > 5) G.fx.puff(p.x, p.y, p.z, W.def.pal.path, 1, 0.14); this.kick(hs, W); }
    if (il > 0.08 && this.roll < 0 && !this.act) this.yaw = dampAng(this.yaw, Math.atan2(mx, mz), 14, dt); if (!swim && !this.glide && this.roll < 0) this.st = Math.min(this.stMax, this.st + dt * (this.act ? 12 : 26)); this.st = Math.max(0, this.st); this.swim = swim;
    if (!ui) this.actions(dt); this.runAct(dt); this.finish(dt);
  }
  finish(dt) {
    const p = this.p, r = this.rig.root; r.position.set(p.x, p.y + (this.ride ? 0.55 : 0), p.z); r.rotation.y = this.yaw; if (this.dead) this.dead = Math.min(1, this.dead + dt * 1.6); const a = this.act; this.cast = Math.max(0, (this.cast || 0) - dt * 1.7);
    animHuman(this.rig, { t: G.time, sp: this.ride ? 0 : this.sp, ph: this.ph, air: this.air > 0.1, glide: this.glide, swim: this.swim, atk: a && a.kind !== 'ranged' ? a.t / a.dur : -1, combo: a?.combo || 0, tool: a?.kind === 'tool', roll: this.roll, dead: this.dead, sit: this.ride, cast: this.cast > 0 ? 1 - this.cast : 0, aim: a?.kind === 'ranged' ? 1 - Math.abs(a.t / a.dur - 0.4) : 0, work: this.work > 0 }); this.work = (this.work || 0) - dt;
    this.rig.u.uFlash.value = this.hurtT > 0.75 ? 0.6 : 0; this.glider.visible = !!this.glide; if (this.glide) { this.glider.position.set(p.x, p.y + 2.05, p.z); this.glider.rotation.set(0.1, this.yaw, 0, 'YXZ'); }
    this.placeCam(dt);
  }
  // ───────── Kamera ─────────
  camera(dt, ui) {
    const k = 0.0052 * G.cfg.sens * (innerWidth < 900 ? 1.25 : 1); if (!ui) { if (Math.abs(input.lookX) + Math.abs(input.lookY) > 0.5) this.idleLook = 0; this.cyaw -= input.lookX * k; this.pitch = clamp(this.pitch + input.lookY * k * (G.cfg.invert ? -1 : 1), -0.55, 1.25); this.dist = clamp(this.dist + input.zoom, 3, 12); } input.lookX = input.lookY = input.zoom = 0; this.idleLook += dt;
    const sp = Math.hypot(this.vel.x, this.vel.z); if (input.touch && this.idleLook > 0.9 && sp > 2.5 && input.y < 0.35 && !this.act) { const behind = Math.atan2(-this.vel.x, -this.vel.z), d = angDiff(this.cyaw, behind); if (Math.abs(d) < 2.2) this.cyaw += d * Math.min(1, dt * (this.ride ? 1.6 : 0.75)); }
  }
  placeCam(dt) {
    const c = G.camera, p = this.p, tall = this.ride ? 2.1 : 1.6, d0 = this.dist + (this.ride ? 2.5 : 0) + (G.build?.on ? 3.5 : 0), sp = Math.sin(this.pitch), cp = Math.cos(this.pitch), dx = Math.sin(this.cyaw) * cp, dz = Math.cos(this.cyaw) * cp; const T = this.look, k = this.snap ? 1 : 1 - Math.exp(-16 * dt); T.x = lerp(T.x, p.x, this.snap ? 1 : 1 - Math.exp(-26 * dt)); T.z = lerp(T.z, p.z, this.snap ? 1 : 1 - Math.exp(-26 * dt)); T.y = lerp(T.y, p.y + tall, k);
    let d = d0; for (let q = 0.5; q <= d0 + 0.3; q += 0.35) if (G.world.blocked(T.x + dx * q, T.y + sp * q, T.z + dz * q)) { d = Math.max(0.9, q - 0.45); break; } this.cd = this.snap ? d : damp(this.cd, d, d < this.cd ? 24 : 4, dt); this.snap = 0; c.position.set(T.x + dx * this.cd, T.y + sp * this.cd, T.z + dz * this.cd); const hy = G.world.terrain(c.position.x, c.position.z) + 0.3; if (c.position.y < hy) c.position.y = hy; if (!G.world.isDungeon && !G.world.solid && c.position.y < 0.35) c.position.y = 0.35;
    const q = G.fx.shakeT; if (q > 0) { const a = q * q * 0.5; c.position.x += Math.sin(G.time * 51) * a; c.position.y += Math.sin(G.time * 63) * a; } c.lookAt(T); this.rig.root.visible = this.cd > 1.3;
  }
  // ───────── Angriff und Ernte ─────────
  target() { // was soll der große Knopf gerade tun?
    const p = this.p, W = G.world, f = this.yaw, en = (r, cone) => { let b = null, bs = 1e9; for (const e of G.cre.list) { if (e.dead) continue; const d = Math.hypot(e.p.x - p.x, e.p.z - p.z) - e.E.r * (e.s || 1) * 0.7; if (d > r || Math.abs(e.p.y - p.y) > 9) continue; const a = Math.abs(angDiff(cone ? this.cyaw + Math.PI : f, Math.atan2(e.p.x - p.x, e.p.z - p.z))); if (cone && a > cone) continue; const s = d + a * 2.2; if (s < bs) { bs = s; b = e; } } return b; };
    if (this.mode === 'ranged' && gear('ranged')) { const e = en(32, 0.95) || en(8); if (e) return { k: 'ranged', e }; } const e = en(3.6); if (e) return { k: 'melee', e }; const cr = W.cracks?.find(c => dist2(c.x, c.z, p.x, p.z) < 12); if (cr) return { k: 'tool', c: cr, tool: 'pick' };
    const an = G.cre.animals?.find(a => !a.dead && dist2(a.p.x, a.p.z, p.x, p.z) < 7); if (an) return { k: 'melee', e: an }; let b = null, bs = 1e9; W.near(p.x, p.z, 4.6, n => { const d = Math.hypot(n.x - p.x, n.z - p.z) - n.F.r * n.s; if (d > 2.3 || Math.abs(n.y - p.y) > 3.5) return; const s = d + Math.abs(angDiff(f, Math.atan2(n.x - p.x, n.z - p.z))) * 0.9; if (s < bs) { bs = s; b = n; } }); if (b) return { k: 'tool', n: b, tool: b.F.tool }; return { k: this.mode === 'ranged' && gear('ranged') ? 'ranged' : 'melee', e: en(8, 0.8) };
  }
  actions(dt) {
    if (take('weapon')) { if (gear('ranged')) { this.mode = this.mode === 'melee' ? 'ranged' : 'melee'; this.hold(this.mode); emit('sfx', 'tab'); emit('weapon'); } else emit('toast', { t: 'Stelle im Rucksack einen Bogen her, um aus der Ferne zu kämpfen.', i: 'bow' }); }
    if (take('ability')) this.ability(); if (take('eat')) this.quickEat(); if (G.build?.on) { take('attack'); return; } this.tg = this.target(); const hit = take('attack'); if (this.act || this.roll >= 0 || this.glide || this.swim) { if (hit) this.queue = 0.25; this.queue = (this.queue || 0) - dt; return; } if (!(hit || input.held.attack || this.queue > 0)) return; this.queue = 0; this.begin(this.tg);
  }
  begin(t) {
    const p = this.p, face = (x, z) => { this.yaw = Math.atan2(x - p.x, z - p.z); }; if (t.k === 'tool') {
      const n = t.n; if (n && !t.tool) { face(n.x, n.z); this.gather(n); this.act = { kind: 'tool', t: 0, dur: 0.3, hit: 1, soft: 1 }; this.work = 0.3; return; } const e = gear(t.tool); if (!e) { emit('toast', { t: t.tool === 'axe' ? 'Dafür brauchst du eine Axt.' : 'Dafür brauchst du eine Spitzhacke.', i: t.tool }); this.act = { kind: 'melee', t: 0, dur: 0.5, hit: 1, combo: 0 }; return; } this.hold(t.tool); face((n || t.c).x, (n || t.c).z); this.act = { kind: 'tool', t: 0, dur: 0.58 / (1 + 0.2 * up('s_abbau')), n, c: t.c }; emit('sfx', 'swing'); return; }
    if (t.k === 'ranged') { this.hold('ranged'); if (t.e) face(t.e.p.x, t.e.p.z); else this.yaw = this.cyaw + Math.PI; const it = ITEMS[gear('ranged').id]; this.act = { kind: 'ranged', t: 0, dur: it.m[0] === 'gun' ? 0.34 : 0.55, e: t.e, it }; return; }
    this.hold('melee'); if (t.e) face(t.e.p.x, t.e.p.z); this.combo = this.comboT > 0 ? (this.combo + 1) % 3 : 0; this.act = { kind: 'melee', t: 0, dur: this.combo === 2 ? 0.56 : 0.42, combo: this.combo }; this.lunge = t.e && Math.hypot(t.e.p.x - p.x, t.e.p.z - p.z) > 1.8 ? 0.12 : 0.03;
  }
  runAct(dt) {
    const a = this.act; if (!a) return; a.t += dt; const k = a.t / a.dur, p = this.p; if (!a.hit && k > (a.kind === 'ranged' ? 0.4 : 0.36)) { a.hit = 1; if (a.kind === 'melee') this.swing(a.combo); else if (a.kind === 'ranged') this.fire(a); else if (a.c) { G.world.crackHit(a.c); G.fx.shake(0.2); } else if (a.n && a.n.hp > 0) this.chop(a.n); } if (k >= 1) { this.comboT = 0.5; this.act = null; if (!input.held.attack && a.kind === 'tool' && !a.soft) setTimeout(() => { if (!this.act && !this.dead) this.hold(this.mode); }, 700); } void p;
  }
  swing(combo, mul = 1, R = 0) {
    const p = this.p, it = gear('melee'), el = it && ITEMS[it.id].el, c = EL[el] || 0xfff0d0; emit('sfx', 'swing'); G.fx.slash(p, this.yaw, c, combo, R ? 1.9 : 1.15); G.net?.zoneSend({ t: 'slash', c: combo, col: c }); let any = 0; const r = R || 2.5; for (const e of [...G.cre.list, ...(G.cre.animals || [])]) { if (e.dead) continue; const er = (e.E?.r || 0.5) * (e.s || 1) * 0.75, d = Math.hypot(e.p.x - p.x, e.p.z - p.z) - er; if (d > r || Math.abs(e.p.y - p.y) > 4) continue; if (!R && Math.abs(angDiff(this.yaw, Math.atan2(e.p.x - p.x, e.p.z - p.z))) > 1.35 && d > 0.3) continue; any = 1; this.strike(e, this.power('melee') * (combo === 2 ? 1.55 : 1) * mul, el, combo === 2 || R ? 7 : 3); } if (any) { G.fx.shake(combo === 2 ? 0.32 : 0.16); this.stop = 0.04; }
  }
  strike(e, dmg, el, kb = 3) { const cr = Math.random() < 0.05 + 0.08 * up('k_krit'); dmg = Math.max(1, Math.round(dmg * (0.9 + Math.random() * 0.2) * (cr ? 2 : 1))); G.combat = 6; G.cre.hit(e, dmg, { cr, el, kx: e.p.x - this.p.x, kz: e.p.z - this.p.z, kb }); }
  fire(a) {
    const p = this.p, it = a.it, o = { x: p.x + Math.sin(this.yaw) * 0.6, y: p.y + 1.35, z: p.z + Math.cos(this.yaw) * 0.6 }; let dx = Math.sin(this.yaw), dy = 0.02, dz = Math.cos(this.yaw); if (a.e && !a.e.dead) { const ty = a.e.p.y + (a.e.hh || 1) * 0.5, l = Math.hypot(a.e.p.x - o.x, ty - o.y, a.e.p.z - o.z) || 1; dx = (a.e.p.x - o.x) / l; dy = (ty - o.y) / l; dz = (a.e.p.z - o.z) / l; }
    const arrow = it.m[0] === 'bow', sp = arrow ? 34 : 26, c = EL[it.el] || 0xffe8b0; emit('sfx', arrow ? 'bow' : it.el === 'tech' ? 'zap' : 'cast'); const shot = { kind: arrow ? 'arrow' : 'orb', ...o, vx: dx * sp, vy: dy * sp, vz: dz * sp, c, s: 0.17, l: 1.6 }; G.net?.zoneSend({ t: 'shot', s: shot }); G.fx.shoot({ ...shot, home: a.e ? () => a.e.dead ? null : { x: a.e.p.x, y: a.e.p.y + (a.e.hh || 1) * 0.5, z: a.e.p.z } : null, hit: (x, y, z) => { for (const e of [...G.cre.list, ...(G.cre.animals || [])]) { if (e.dead) continue; const r = (e.E?.r || 0.5) * (e.s || 1) * 0.9 + 0.25; if (dist2(x, z, e.p.x, e.p.z) < r * r && y > e.p.y - 0.4 && y < e.p.y + (e.hh || 1.4) + 0.5) { this.strike(e, this.power('ranged'), it.el, 2); return true; } } return false; } });
  }
  chop(n) {
    const F = n.F, e = gear(F.tool); G.world.shake(n); const hx = n.x + (this.p.x - n.x) * 0.35, hz = n.z + (this.p.z - n.z) * 0.35, hy = this.p.y + 1.1; emit('sfx', F.tool === 'axe' ? 'chop' : 'rock'); G.fx.shake(0.1); if ((ITEMS[e.id].t || 0) < F.tier) { G.fx.text(n.x, this.p.y + 2, n.z, 'Zu hart', 'grey'); const need = Object.keys(ITEMS).find(i => ITEMS[i].c === F.tool && ITEMS[i].t >= F.tier); emit('toast', { t: `${F.n}: Du brauchst mindestens ${ITEMS[need].n}.`, i: F.tool }); return; }
    const d = gearPow(F.tool); n.hp -= d; G.fx.burst(hx, hy, hz, F.tool === 'axe' ? 0xc89a62 : F.glow ? 0xc8a0ff : 0x9a948a, 9, 3.5); if (n.hp <= 0) this.gather(n); else if (G.cfg.numbers) G.fx.text(n.x, this.p.y + 1.9, n.z, Math.round(n.hp / n.max * 100) + ' %', 'grey');
  }
  gather(n, quiet) { // Vorkommen abgeerntet: Beute für mich, verschwinden für alle
    const F = n.F, W = G.world; W.killNode(n, this.p.x, this.p.z); G.net?.zoneSend({ t: 'node', i: n.id }); emit('sfx', F.tree ? 'tree' : 'gain'); G.fx.burst(n.x, n.y + 0.8, n.z, F.tool === 'pick' ? 0xa8a296 : 0x7ab83c, 14, 4); let m = G.profile.role === 'sammler' ? 1.2 : 1; if (Math.random() < 0.25 * up('s_doppelt')) { m *= 2; G.fx.text(n.x, n.y + 3, n.z, 'Doppelte Ernte!', 'gold big'); } for (const [id, a, b] of F.drop) { const c = Math.round((a + Math.random() * (b - a)) * m); if (c > 0) { const l = addItem(id, c); if (l) G.game.spill(id, l, n.x, n.z); } } gainXp(Math.max(1, Math.round(F.hp / 11)), quiet); G.profile.stat.nodes = (G.profile.stat.nodes || 0) + 1;
  }
  ability() {
    const P = G.profile, R = ROLES[P.role], p = this.p; if (this.cool > 0 || this.ride) { emit('sfx', 'no'); return; } this.cool = R.cd * (up('k_faehig') ? 0.7 : 1); this.cast = 1; emit('sfx', 'ability'); this.act = null;
    if (P.role === 'kaempfer') { this.hold('melee'); this.swing(0, 3, 5.2); G.fx.slash(p, this.yaw + Math.PI, 0xff8a3a, 1, 1.9); G.fx.ring(p.x, p.y, p.z, 0xff8a3a, 5.5); G.fx.shake(0.5); this.inv = 0.5; } else if (P.role === 'sammler') { G.fx.ring(p.x, p.y, p.z, 0x8aff5a, 14, 0.8); G.fx.ring(p.x, p.y, p.z, 0xffe08a, 9, 0.6); G.reveal = G.time + 60; const l = []; G.world.near(p.x, p.z, 13, n => { const e = n.F.tool && gear(n.F.tool); if (!n.F.tool || (e && ITEMS[e.id].t >= n.F.tier)) l.push(n); }); l.sort((a, b) => dist2(a.x, a.z, p.x, p.z) - dist2(b.x, b.z, p.x, p.z)); l.slice(0, 9).forEach((n, i) => setTimeout(() => { if (n.hp > 0 && G.player === this) this.gather(n, 1); }, 120 * i)); for (const e of G.cre.list) if (!e.dead && dist2(e.p.x, e.p.z, p.x, p.z) < 50) this.strike(e, this.power('melee') * 0.8, null, 9); } else { this.dome(p.x, p.y, p.z); G.net?.zoneSend({ t: 'dome', x: p.x, y: p.y, z: p.z }); }
  }
  dome(x, y, z) { G.fx.dome({ x, y, z }, 0x3fb8ff, 8, 4.6); (G.domes ||= []).push({ x, z, r: 4.6, t: G.time + 8 }); }
  get inDome() { return (G.domes ||= []).some(d => d.t > G.time && dist2(d.x, d.z, this.p.x, this.p.z) < d.r * d.r); }
  // ───────── Schaden, Heilung, Bedürfnisse ─────────
  hurt(d, from, raw, quiet) {
    if (this.dead || G.mode !== 'play' || (!raw && (this.inv > 0 || this.safe > 0))) return; if (!raw) { if (this.inDome) d *= 0.2; d *= 1 - Math.min(0.75, gearPow('armor') / 100); this.inv = 0.45; G.combat = 6; if (this.ride && d > 12) this.dismount(); } this.hp -= d; if (!quiet) { this.hurtT = 1; emit('sfx', 'hurt'); G.fx.shake(0.35); G.fx.text(this.p.x, this.p.y + 2, this.p.z, '-' + Math.max(1, Math.round(d)), 'red'); if (from) { const dx = this.p.x - from.x, dz = this.p.z - from.z, l = Math.hypot(dx, dz) || 1; this.vel.x += dx / l * 6; this.vel.z += dz / l * 6; } }
    if (this.hp <= 0) { if (up('k_held') && this.heroDay !== G.ws.day) { this.heroDay = G.ws.day; this.hp = this.max * 0.4; this.inv = 2; emit('banner', { t: 'Heldenmut', s: 'Du stehst noch!', i: 'crown' }); G.fx.ring(this.p.x, this.p.y, this.p.z, 0xffd86a, 6); return; } this.hp = 0; this.dead = 0.01; this.dismount(); this.act = null; emit('sfx', 'death'); emit('death'); }
  }
  heal(n, quiet) { const h = Math.min(this.max - this.hp, n); this.hp += h; if (!quiet && h > 0.5) { G.fx.text(this.p.x, this.p.y + 2.1, this.p.z, '+' + Math.round(h), 'green'); for (let i = 0; i < 9; i++) G.fx.part({ x: this.p.x + (Math.random() - 0.5), y: this.p.y + Math.random() * 1.4, z: this.p.z + (Math.random() - 0.5), vy: 1.2, c: 0x7aff8a, l: 0.9, s: 0.1, k: 2 }, 1); } }
  needs(dt) {
    if (this.dead) return; const W = G.world, P = G.profile, B = this.buff; for (const b in B) if (B[b] > 0) { B[b] -= dt; if (B[b] <= 0) { delete B[b]; emit('buff'); } } P.time += dt; if (this.safe > 0) this.safe -= dt; this.food = Math.max(0, this.food - dt * 0.062); if (this.food > 0 && !(G.combat > 0)) this.hp = Math.min(this.max, this.hp + dt * (1 + this.max * 0.006)); if (this.food <= 0 && this.hp > 25) this.hp -= dt * 0.5; if (this.food < 20 && !this.hungry) { this.hungry = 1; emit('hint', 'Du hast Hunger. Iss etwas aus deinem Rucksack oder tippe auf das Essen-Symbol.'); } if (this.food > 40) this.hungry = 0; if (this.inDome) this.heal(dt * 5, 1);
    const D = W.def, res = ITEMS[gear('armor')?.id]?.res, pet = P.pet; let bad = null; if (!W.isDungeon) { if (D.heat && !this.hasBuff('kuehl') && !['heat', 'both'].includes(res) && !['salamander', 'sternfuchs'].includes(pet)) bad = 'heat'; if (D.cold && !this.hasBuff('warm') && !['cold', 'both'].includes(res) && !['schneeluchs', 'sternfuchs'].includes(pet)) bad = 'cold'; } this.cosyT = (this.cosyT || 0) - dt; if (this.cosyT < 0) { this.cosyT = 0.6; this.cosy = G.build?.cosy(this.p) || W.lms?.some(l => (l.type === 'village' || l.type === 'camp') && dist2(l.x, l.z, this.p.x, this.p.z) < l.r * l.r * 1.4) || (bad === 'cold' && W.fires?.some(f => dist2(f.p[0], f.p[2], this.p.x, this.p.z) < 40)); }
    this.bad = bad; if (bad && !this.cosy) { const k = bad === 'cold' ? 1 + (W.wI || 0) + (G.night || 0) * 0.5 : 1; this.temp = Math.max(0, this.temp - dt * 0.55 * k); if (this.temp < 30 && !this.warned) { this.warned = 1; emit('hint', bad === 'cold' ? 'Dir wird gefährlich kalt. Trink einen Wärmetrank, such ein Feuer oder trag einen Fellmantel.' : 'Die Hitze macht dir zu schaffen. Trink einen Kühltrank, ruh dich im Dorf aus oder trag einen Glutpanzer.'); } if (this.temp <= 0) this.hurt(dt * 2.2, null, 1, 1); } else { this.temp = Math.min(100, this.temp + dt * 14); if (this.temp > 60) this.warned = 0; }
  }
  eat(id) { const it = ITEMS[id]; if (!it?.eat || this.dead) return false; if (it.eat.f > 5 && !it.eat.h && this.food > 99) return false; if (!takeItem(id, 1)) return false; this.food = Math.min(100, this.food + it.eat.f); if (it.eat.h > 0) this.heal(it.eat.h); else if (it.eat.h < 0) this.hp = Math.max(1, this.hp + it.eat.h); if (it.eat.buff) { this.buff[it.eat.buff[0]] = Math.max(this.buff[it.eat.buff[0]] || 0, it.eat.buff[1]); emit('buff'); } emit('sfx', 'eat'); return true; }
  // bestes Essen für die Lage
  quickFood() { const l = Object.keys(ITEMS).filter(i => ITEMS[i].eat && count(i)); if (!l.length) return null; const low = this.hp < this.max * 0.55, D = G.world.def; if (this.bad && this.temp < 60) { const t = D.cold ? 'waermetrank' : 'kuehltrank'; if (l.includes(t)) return t; } if (low && l.includes('heiltrank')) return 'heiltrank'; const miss = 100 - this.food; return l.filter(i => i !== 'heiltrank' && !ITEMS[i].eat.buff?.[0].match(/warm|kuehl/) && ITEMS[i].eat.h >= 0).sort((a, b) => Math.abs(miss - ITEMS[a].eat.f) - Math.abs(miss - ITEMS[b].eat.f))[0] || l[0]; }
  quickEat() { const f = this.quickFood(); if (!f) emit('toast', { t: 'Du hast nichts zu essen dabei. Beeren wachsen an Büschen.', i: 'food' }); else if (this.food > 96 && this.hp > this.max * 0.95 && !(this.bad && this.temp < 60)) emit('toast', { t: 'Du bist satt und gesund.', i: 'heart' }); else { this.eat(f); emit('toast', { t: `${ITEMS[f].n} gegessen`, item: f }); } }
  revive(x, z, keep) { this.dead = 0; this.hp = this.max * (keep ? 0.45 : 0.7); this.food = Math.max(30, this.food); this.temp = 100; this.safe = 4; this.inv = 2; if (x !== undefined) this.place(x, z); emit('revived'); }
  // ───────── Buggy ─────────
  mount(b) { this.buggy?.g.removeFromParent(); const g = makeBuggy(b.lv); this.buggy = { g, lv: b.lv, v: 0, yaw: this.yaw }; G.scene.add(g); this.ride = this.buggy; this.act = null; emit('sfx', 'build'); emit('ride'); }
  dismount() { if (!this.ride) return; const b = this.ride; this.ride = null; b.g.removeFromParent(); this.buggy = null; this.p.x += Math.cos(this.yaw) * 1.4; this.p.z -= Math.sin(this.yaw) * 1.4; G.world.push(this.p, 0.36); G.fx.puff(this.p.x, this.p.y, this.p.z); emit('ride'); }
  drive(dt, mx, mz, il, ui) {
    const b = this.ride, p = this.p, W = G.world, vm = (b.lv > 1 ? 23 : 17) * (W.solid && W.terrain(p.x, p.z) < 0.05 ? 1.15 : 1); if (il > 0.1) { const a = Math.atan2(mx, mz), d = angDiff(b.yaw, a); b.yaw += clamp(d, -1, 1) * dt * 3.4; b.v = damp(b.v, vm * il * Math.max(0.15, Math.cos(d)), 1.5, dt); } else b.v = damp(b.v, 0, 1.7, dt); this.yaw = b.yaw; this.vel.x = Math.sin(b.yaw) * b.v; this.vel.z = Math.cos(b.yaw) * b.v;
    const ox = p.x, oz = p.z, n = Math.ceil(b.v * dt / 0.4) || 1; for (let i = 0; i < n; i++) { const qx = p.x, qz = p.z; p.x += this.vel.x * dt / n; p.z += this.vel.z * dt / n; const h0 = W.terrain(qx, qz), h1 = W.terrain(p.x, p.z), st = Math.hypot(p.x - qx, p.z - qz); if (W.liquidAt(p.x, p.z, h1) || (st > 1e-4 && (h1 - h0) / st > 1.3)) { p.x = qx; p.z = qz; b.v *= 0.4; break; } if (W.push(p, 1.15, 1.7, 0.75)) b.v *= 0.9; } const y = W.groundAt(p.x, p.z, p.y, 0.9).y; this.vel.y -= 23 * dt; p.y += this.vel.y * dt; if (p.y <= y || p.y - y < 0.35) { p.y = y; this.vel.y = 0; }
    const fw = W.groundAt(p.x + Math.sin(b.yaw) * 1.1, p.z + Math.cos(b.yaw) * 1.1, p.y, 0.9).y, bw = W.groundAt(p.x - Math.sin(b.yaw) * 1.1, p.z - Math.cos(b.yaw) * 1.1, p.y, 0.9).y; b.tilt = damp(b.tilt || 0, Math.atan2(bw - fw, 2.2), 8, dt); b.g.position.set(p.x, p.y, p.z); b.g.rotation.set(b.tilt, b.yaw, 0, 'YXZ'); for (const w of b.g.wheels || []) w.rotation.x += b.v * dt / 0.42; if (b.v > 6 && Math.random() < dt * 20) G.fx.puff(ox, p.y, oz, W.def.pal.path, 1, 0.3); if (b.v > 8) for (const e of G.cre.list) if (!e.dead && !(e.ram > G.time) && dist2(e.p.x, e.p.z, p.x, p.z) < 5) { e.ram = G.time + 1; this.strike(e, this.power('melee') * 1.5, null, 12); b.v *= 0.7; }
    if (!ui && (take('jump') || take('dodge') || take('attack'))) this.dismount(); this.sp = 0; this.air = 0; if (!ui && take('ability')) emit('sfx', 'no');
  }
  state() { const p = this.p, a = this.act; return [+p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2), +this.yaw.toFixed(2), +this.sp.toFixed(2), (this.air > 0.1 ? 1 : 0) | (this.glide ? 2 : 0) | (this.swim ? 4 : 0) | (this.ride ? 8 : 0) | (this.dead ? 16 : 0) | (this.roll >= 0 ? 32 : 0), a ? { melee: 1, tool: 2, ranged: 3 }[a.kind] : 0, a ? a.combo || 0 : 0, this.holding, Math.round(this.hp), this.max]; }
  dispose() { this.group.removeFromParent(); this.rig.dispose(); this.buggy?.g.removeFromParent(); }
}
on('equip', d => { const p = G.player; if (!p) return; if (d.c === 'armor') p.build(); else { p.holding = ''; if (p.mode === 'ranged' && !gear('ranged')) p.mode = 'melee'; p.hold(p.mode); emit('weapon'); } });
export function lootRoll(drops, mul = 1) { const o = []; for (const [id, c, n] of drops) if (Math.random() < c) o.push([id, Math.max(1, Math.round((n ? n * (0.7 + Math.random() * 0.5) : 1 + (Math.random() < 0.3 ? 1 : 0)) * mul))]); return o; }
void FLORA; void WORLDS; void TAU; void sat; void gainGold; void track;
