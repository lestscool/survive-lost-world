// Mehrspieler: Sternnetz über WebRTC (PeerJS). Der Gastgeber leitet weiter, jede Zone berechnet ein Spieler.
import { G, on, emit, damp, dampAng } from './util.js';
import { ITEMS, CARDS, PROJECTS, WORLDS } from './data.js';
import { makeHuman, animHuman, heldMesh, makeBuggy } from './models.js';
import { roleLook } from './player.js';
import { addProject, applyGive, gear, count, takeItem, addItem, addCard } from './progress.js';

const PRE = 'slw1-', ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', MAXP = 9, LOCAL = new URLSearchParams(location.search).get('net') === 'local';
const clip = (s, n = 16) => String(s ?? '').slice(0, n), num = v => Number.isFinite(v) ? v : 0;
export const zoneKey = () => { const w = G.world; return !w ? '' : w.isDungeon ? `d:${w.id}:${w.tier}` : w.id; };
export const zoneName = z => { if (!z) return 'unterwegs'; if (z[0] === 'd') return 'in einem Dungeon'; return WORLDS[z]?.n || z; };

// ───────── Übertragungswege ─────────
let libP; const lib = () => libP ||= new Promise((ok, no) => { if (window.Peer) return ok(); const s = document.createElement('script'); s.src = 'lib/peerjs.min.js'; s.onload = ok; s.onerror = () => { libP = null; no(new Error('Die Netzwerk-Bibliothek konnte nicht geladen werden.')); }; document.head.append(s); });
const ERR = { 'peer-unavailable': 'Unter diesem Code ist gerade keine Welt geöffnet.', network: 'Keine Verbindung zum Vermittlungsdienst. Prüfe dein Internet.', 'browser-incompatible': 'Dieser Browser unterstützt kein WebRTC.', 'unavailable-id': 'Der Code war schon vergeben. Versuche es noch einmal.', 'server-error': 'Der Vermittlungsdienst antwortet nicht. Versuche es gleich noch einmal.' };
const errTxt = e => ERR[e?.type] || e?.message || 'Unbekannter Verbindungsfehler.';
class PeerLink { // echte Verbindung
  async open(id) { await lib(); return new Promise((ok, no) => { const p = this.p = id ? new window.Peer(id) : new window.Peer(); let up = 0; const t = setTimeout(() => no(new Error('Zeitüberschreitung beim Verbinden.')), 15000); p.on('open', i => { clearTimeout(t); this.id = i; up = 1; ok(i); }); p.on('connection', c => this.wire(c)); p.on('disconnected', () => { if (up && !p.destroyed) setTimeout(() => { if (!p.destroyed && p.disconnected) p.reconnect(); }, 1500); }); p.on('error', e => { if (!up || this.fail) { clearTimeout(t); (this.fail || no)(new Error(errTxt(e))); } else console.warn('Netz:', e.type); }); }); }
  wire(c) { c.on('open', () => this.onconn?.(c.peer)); c.on('data', d => this.ondata?.(c.peer, d)); const end = () => { if (this.cs.get(c.peer) === c) { this.cs.delete(c.peer); this.onleave?.(c.peer); } }; c.on('close', end); c.on('error', end); c.on('iceStateChanged', s => { if (s === 'failed' || s === 'closed') end(); }); (this.cs ||= new Map()).set(c.peer, c); }
  connect(id) { return new Promise((ok, no) => { const t = setTimeout(() => no(new Error('Der Gastgeber antwortet nicht.')), 15000); this.fail = e => { clearTimeout(t); this.fail = null; no(e); }; const c = this.p.connect(id, { reliable: true }); this.wire(c); c.on('open', () => { clearTimeout(t); this.fail = null; ok(); }); }); }
  send(to, s) { const c = this.cs?.get(to); if (c?.open) c.send(s); }
  drop(id) { this.cs?.get(id)?.close(); }
  close() { this.p?.destroy(); }
}
class LocalLink { // zum Testen mit zwei Tabs: ?net=local
  async open(id) { this.id = id || PRE + 'g' + Math.random().toString(36).slice(2, 8); this.b = new BroadcastChannel('slw-net'); this.cs = new Map(); this.b.onmessage = ({ data: m }) => { if (m.to !== this.id) return; if (m.k === 'c') { this.cs.set(m.f, 1); this.post(m.f, 'a'); this.onconn?.(m.f); } else if (m.k === 'a') { this.cs.set(m.f, 1); this.ack?.(); } else if (m.k === 'x') { this.cs.delete(m.f); this.onleave?.(m.f); } else if (this.cs.has(m.f)) this.ondata?.(m.f, m.s); }; addEventListener('pagehide', () => this.close()); return this.id; }
  post(to, k, s) { this.b?.postMessage({ f: this.id, to, k, s }); }
  connect(id) { return new Promise((ok, no) => { const t = setTimeout(() => no(new Error(ERR['peer-unavailable'])), 2500); this.ack = () => { clearTimeout(t); ok(); }; this.post(id, 'c'); }); }
  send(to, s) { this.post(to, 'd', s); } drop(id) { this.post(id, 'x'); this.cs.delete(id); } close() { for (const c of this.cs?.keys() || []) this.post(c, 'x'); this.b?.close(); this.b = null; }
}

const card = () => { const p = G.profile; return { name: p.name, look: p.look, role: p.role, lvl: p.lvl, armor: gear('armor')?.id || null }; };
const safeCard = c => ({ name: clip(c?.name) || 'Gast', look: typeof c?.look === 'object' && c.look ? Object.fromEntries(Object.entries(c.look).filter(([, v]) => Number.isFinite(v))) : {}, role: ['kaempfer', 'sammler', 'baumeister'].includes(c?.role) ? c.role : 'sammler', lvl: num(c?.lvl) || 1, armor: ITEMS[c?.armor]?.c === 'armor' ? c.armor : null });
export class Net {
  constructor() { this.peers = new Map(); this.log = []; this.rank = 0; this.t = 0; this.tt = 0; this.perm = new Set(); this.canBuild = true; this.trades = new Map(); }
  // ───────── Auf- und Abbau ─────────
  async host() { this.isHost = true; for (let i = 0; ; i++) { this.code = Array.from({ length: 5 }, () => ABC[Math.floor(Math.random() * ABC.length)]).join(''); this.link = LOCAL ? new LocalLink() : new PeerLink(); try { this.me = this.hostId = await this.link.open(PRE + this.code); break; } catch (e) { this.link.close(); if (i > 1) throw e; } } this.link.ondata = (f, s) => this.recv(f, s); this.link.onleave = f => this.gone(f); this.zone = zoneKey(); return this.code; }
  async join(code) { code = code.toUpperCase().replace(/[^A-Z0-9]/g, ''); if (code.length !== 5) throw new Error('Der Code hat fünf Zeichen.'); this.guest = true; this.canBuild = false; this.code = code; this.link = LOCAL ? new LocalLink() : new PeerLink(); this.me = await this.link.open(); this.hostId = PRE + code; this.link.ondata = (f, s) => this.recv(f, s); this.link.onleave = () => { if (!this.closed) emit('netlost'); }; await this.link.connect(this.hostId); return new Promise((ok, no) => { const t = setTimeout(() => no(new Error('Der Gastgeber antwortet nicht.')), 15000); this.welcome = m => { clearTimeout(t); m.err ? no(new Error(m.err)) : ok(m); }; this.raw(this.hostId, { m: { t: 'hi', p: card() } }); }); }
  close() { this.closed = true; for (const p of this.peers.values()) this.unrig(p); this.peers.clear(); this.link?.close(); }
  gone(id) { const p = this.peers.get(id); if (!p) return; this.peers.delete(id); this.perm.delete(id); this.unrig(p); emit('toast', { t: `${p.name} hat die Welt verlassen.`, i: 'friends' }); emit('left', { id }); if (this.isHost) this.send({ t: 'bye', id }); emit('net'); }
  // ───────── Senden ─────────
  raw(to, o) { o.f = this.me; this.link.send(to, JSON.stringify(o)); }
  send(m, z) { if (this.isHost) { for (const id of this.peers.keys()) if (!z || this.peers.get(id).zone === z) this.raw(id, { m, z }); } else this.raw(this.hostId, { m, z }); }
  zoneSend(m) { if (this.zone && this.mates().length) this.send(m, this.zone); }
  to(id, m) { if (this.isHost) this.raw(id, { m }); else this.raw(this.hostId, { m, to: id }); }
  // ───────── Empfangen ─────────
  recv(via, s) {
    let o; try { o = JSON.parse(s); } catch { return; } if (!o?.m?.t) return; if (this.isHost) { o.f = via; const p = this.peers.get(via); if (!p && o.m.t !== 'hi') return; if (o.m.t === 'b' && o.m.op !== 'time' && !this.perm.has(via)) return; if (o.to && o.to !== this.me) { if (this.peers.has(o.to)) this.link.send(o.to, JSON.stringify({ f: via, m: o.m })); return; } if (!o.to && o.m.t !== 'hi') { const q = JSON.stringify({ f: via, m: o.m, z: o.z }); for (const [id, r] of this.peers) if (id !== via && (!o.z || r.zone === o.z)) this.link.send(id, q); } } else if (via !== this.hostId) return;
    if (o.z && o.z !== this.zone) return; try { this.handle(o.f, o.m); } catch (e) { console.warn('Nachricht verworfen:', o.m.t, e); }
  }
  add(id, c, zone = '', rank = 0) { const p = { id, ...safeCard(c), zone, rank, x: 0, y: -99, z: 0, yaw: 0, sp: 0, ph: 0, fl: 0, atk: -1, hp: 1, max: 1 }; this.peers.set(id, p); return p; }
  handle(f, m) {
    const p = this.peers.get(f), C = G.cre, W = G.world; switch (m.t) {
      case 'hi': { if (!this.isHost) return; if (this.peers.size >= MAXP - 1) { this.raw(f, { m: { t: 'wel', err: 'Die Welt ist voll (höchstens 8 Freunde).' } }); return; } const q = this.add(f, m.p); this.raw(f, { m: { t: 'wel', ws: G.ws, host: { id: this.me, c: card(), zone: this.zone, rank: this.rank }, l: [...this.peers.values()].filter(r => r !== q).map(r => ({ id: r.id, c: r, zone: r.zone, rank: r.rank })) } }); for (const id of this.peers.keys()) if (id !== f) this.raw(id, { m: { t: 'join', id: f, c: m.p } }); emit('toast', { t: `${q.name} ist beigetreten.`, i: 'friends' }); emit('sfx', 'quest'); emit('net'); return; }
      case 'wel': if (m.err) { this.welcome?.(m); return; } this.add(m.host.id, m.host.c, m.host.zone, m.host.rank); for (const q of m.l) this.add(q.id, q.c, q.zone, q.rank); this.welcome?.(m); return;
      case 'join': this.add(m.id, m.c); emit('toast', { t: `${clip(m.c.name)} ist beigetreten.`, i: 'friends' }); emit('net'); return; case 'bye': this.gone(m.id); return;
      case 'kick': if (f === this.hostId) { this.closed = true; emit('netlost', { t: 'Der Gastgeber hat dich aus der Welt entfernt.' }); } return;
      case 'perm': if (f === this.hostId) { this.canBuild = !!m.v; emit('toast', { t: m.v ? 'Du darfst jetzt in dieser Welt bauen.' : 'Deine Baurechte wurden entzogen.', i: 'hammer' }); emit('net'); } return;
      case 'time': if (this.guest && f === this.hostId) { if (Math.abs(G.ws.time - m.v) > 0.003) G.ws.time = num(m.v); G.ws.day = num(m.d); } return;
    }
    if (!p) return; switch (m.t) {
      case 'zone': { const old = p.zone; p.zone = clip(m.z, 30); p.rank = num(m.r); if (old !== p.zone) this.unrig(p); emit('net'); return; } case 'prof': { Object.assign(p, safeCard(m.c)); this.unrig(p); emit('net'); return; }
      case 'p': { const s = m.s; if (!Array.isArray(s)) return; p.nx = num(s[0]); p.ny = num(s[1]); p.nz = num(s[2]); p.nyaw = num(s[3]); p.nsp = num(s[4]); p.fl = s[5]; if (s[6] && s[6] !== p.ak) { p.atk = 0; } p.ak = s[6]; p.cb = s[7]; p.hold = clip(s[8], 30); p.hp = num(s[9]); p.max = num(s[10]) || 1; p.dead = !!(s[5] & 16); if (p.y < -50) { p.x = p.nx; p.y = p.ny; p.z = p.nz; } return; }
      case 'slash': G.fx.slash(p, p.yaw, m.col, m.c, 1.15); return; case 'shot': if (m.s) G.fx.shoot({ ...m.s, l: 1.6 }); return; case 'dome': G.player.dome(num(m.x), num(m.y), num(m.z)); return;
      case 'node': { const n = W.nodes[m.i]; if (n && n.hp > 0) { W.killNode(n, p.x, p.z); if (n.F.tree) emit('sfx', 'tree'); } return; }
      case 'spawn': if (!C.map.has(m.id)) C.spawn(m.type, num(m.x), num(m.z), { ...m.o, id: m.id, net: 1, y: p.y > -50 ? p.y + 2 : 200 }); return; case 'gone': { const e = C.map.get(m.id); if (e) C.remove(e); return; }
      case 'atk': C.runAttack(m); return; case 'die': { const e = C.map.get(m.id); if (e) { e.hp = 0; C.die(e); } return; } case 'rage': { const e = C.map.get(m.id); if (e) { e.phase++; emit('sfx', 'roar'); } return; }
      case 'hit': { const e = C.map.get(m.id); if (e && this.isAuth()) { e.flash = 1; C.damage(e, Math.min(1e5, Math.max(0, num(m.d))), m.o || {}); } return; } case 'en': if (!this.isAuth() && this.authId() === f) C.applySync(m.l); return;
      case 'room': { const R = W.rooms?.find(r => r.i === m.i); if (R) { R.sp = true; W.clear(R, 1); } return; } case 'crack': if (W.cracks?.[0]) { W.cracks[0].hp = 1; W.crackHit(W.cracks[0]); } return; case 'rune': if (W.runes?.[m.i]) W.touchRune(W.runes[m.i], 1); return; case 'block': if (W.blocks?.[0]) { W.blocks[0].x = num(m.x); W.blocks[0].z = num(m.z); } return;
      case 'ask': if (this.isAuth()) { const d = W.isDungeon ? { rooms: W.rooms.filter(r => r.done).map(r => r.i), crack: !W.cracks.length } : { dead: [...W.dead.keys()] }; this.to(f, { t: 'sync', z: this.zone, ...d }); } return;
      case 'sync': if (m.z !== this.zone) return; if (m.rooms && W.rooms) { for (const r of W.rooms) if (m.rooms.includes(r.i) && !r.done) { r.sp = true; W.clear(r, 1); } if (m.crack && W.cracks[0]) { W.cracks[0].hp = 1; W.crackHit(W.cracks[0]); } } for (const i of m.dead || []) { const n = W.nodes[i]; if (n && n.hp > 0) { n.hp = 0; W.dead.set(i, G.time); } } if (m.dead) W.flush?.(); return;
      case 'b': { const l = G.ws.builds[m.w] ||= [], i = l.findIndex(b => b.id === m.b?.id); if (m.op === 'time') { if (i >= 0) l[i].t = num(m.b.t); return; } if (G.build?.w.id === m.w && G.build.list === l) G.build.apply(m.op, m.b); else if (m.op === 'del') { if (i >= 0) l.splice(i, 1); } else if (i >= 0) l[i] = m.b; else l.push(m.b); return; }
      case 'proj': { const P = PROJECTS.find(q => q.id === m.id); if (P) addProject(P, num(m.n) || 1, 1); return; } case 'give': { const P = PROJECTS.find(q => q.id === m.id); if (P?.give[m.i]) applyGive(P, m.i, num(m.n)); return; } case 'st': { const s = G.ws.store[m.w] ||= {}; s[m.k] = Math.max(0, (s[m.k] || 0) + num(m.n)); if (!s[m.k]) delete s[m.k]; emit('store'); return; }
      case 'anc': if (!G.ws.ancient.includes(m.id)) { G.ws.ancient.push(m.id); emit('ancient', { id: m.id, by: p.name }); } return; case 'sleep': emit('sleep', { by: p.name, remote: 1 }); return;
      case 'rev': if (G.player.dead) { G.player.revive(undefined, undefined, 1); emit('toast', { t: `${p.name} hat dir aufgeholfen.`, i: 'heart' }); } return;
      case 'chat': this.say(p, clip(m.s, 120)); return; case 'emo': p.emo = G.time + 2.5; this.say(p, clip(m.s, 30)); return;
      case 'binv': case 'bjoin': case 'bstart': case 'bact': case 'bev': case 'bend': emit('net:' + m.t, { f, p, ...m }); return;
      // Handel in drei Schritten: anbieten, annehmen, austauschen
      case 'tr': emit('trade', { f, p, id: clip(m.id, 20), g: safeGoods(m.g), w: safeGoods(m.w) }); return;
      case 'trok': { const o = this.trades.get(m.id); if (!o || o.to !== f) return; this.trades.delete(m.id); if (!hasGoods(o.g)) { this.to(f, { t: 'trback', g: o.w, s: 'Der Tausch ist geplatzt: Die Ware ist nicht mehr da.' }); emit('toast', { t: 'Tausch geplatzt: Dir fehlt etwas aus deinem Angebot.', i: 'x' }); return; } takeGoods(o.g); giveGoods(o.w); this.to(f, { t: 'trfin', g: o.g }); emit('toast', { t: `${p.name} hat den Tausch angenommen.`, i: 'check' }); emit('sfx', 'coin'); return; }
      case 'trno': this.trades.delete(m.id); emit('toast', { t: `${p.name} hat den Tausch abgelehnt.`, i: 'x' }); return; case 'trfin': if (this.await_ === f) { this.await_ = null; giveGoods(safeGoods(m.g)); emit('toast', { t: 'Tausch abgeschlossen.', i: 'check' }); emit('sfx', 'coin'); } return; case 'trback': if (this.await_ === f) { this.await_ = null; giveGoods(safeGoods(m.g)); emit('toast', { t: clip(m.s, 90), i: 'x' }); } return;
    }
  }
  say(p, s) { const me = p === G.profile; this.log.push({ n: p.name, s, t: G.time }); if (this.log.length > 40) this.log.shift(); if (!me) { p.bub = [s, G.time + 6]; emit('sfx', 'msg'); } emit('chat'); }
  chat(s) { s = clip(s.trim(), 120); if (!s) return; this.say(G.profile, s); this.send({ t: 'chat', s }); } emote(s) { this.say(G.profile, s); this.send({ t: 'emo', s }); if (G.player) G.player.cast = 1; }
  setPerm(id, v) { v ? this.perm.add(id) : this.perm.delete(id); this.to(id, { t: 'perm', v }); emit('net'); } kick(id) { this.to(id, { t: 'kick' }); setTimeout(() => { this.link.drop(id); this.gone(id); }, 300); }
  offer(to, g, w) { const id = Math.random().toString(36).slice(2, 9); this.trades.set(id, { to, g, w }); this.to(to, { t: 'tr', id, g, w }); } accept(o) { if (!hasGoods(o.w)) return false; takeGoods(o.w); this.await_ = o.f; this.to(o.f, { t: 'trok', id: o.id }); return true; } decline(o) { this.to(o.f, { t: 'trno', id: o.id }); }
  // ───────── Zonen ─────────
  setZone() { const z = zoneKey(); for (const p of this.peers.values()) this.unrig(p); const m = [...this.peers.values()].filter(p => p.zone === z); this.rank = m.length ? Math.max(...m.map(p => p.rank)) + 1 : 1; this.zone = z; this.send({ t: 'zone', z, r: this.rank }); if (m.length) setTimeout(() => this.zoneSend({ t: 'ask' }), 200); }
  leaveZone() { for (const p of this.peers.values()) this.unrig(p); this.zone = ''; this.send({ t: 'zone', z: '', r: 0 }); }
  mates() { return [...this.peers.values()].filter(p => p.zone && p.zone === this.zone); }
  authId() { let id = this.me, r = this.rank; for (const p of this.mates()) if (p.rank < r || (p.rank === r && p.id < id)) { id = p.id; r = p.rank; } return id; }
  isAuth() { return this.authId() === this.me; }
  zonePlayers() { const q = G.player, l = this.mates().filter(p => p.y > -50).map(p => ({ x: p.x, y: p.y, z: p.z, dead: p.dead, id: p.id, n: p.name })); if (q) l.unshift({ x: q.p.x, y: q.p.y, z: q.p.z, dead: !!q.dead, id: this.me, me: 1 }); return l; }
  // ───────── Mitspieler darstellen ─────────
  unrig(p) { p.rig?.dispose(); p.rig = null; p.bug?.removeFromParent(); p.bug = null; p.held = ''; p.y = -99; if (p.tag) { p.tag.remove(); p.tag = null; } }
  hold(p) { if (p.held === p.hold) return; p.held = p.hold; p.rig.hand.clear(); p.rig.off.clear(); const m = /^(melee|ranged|axe|pick)(.*)$/.exec(p.hold || ''); if (m && ITEMS[m[2]]) (m[1] === 'ranged' ? p.rig.off : p.rig.hand).add(heldMesh(ITEMS[m[2]].m)); }
  update(dt) {
    if ((this.t -= dt) < 0) { this.t = 0.085; if (G.player && G.mode !== 'title') this.zoneSend({ t: 'p', s: G.player.state() }); } if (this.isHost && (this.tt -= dt) < 0) { this.tt = 4; this.send({ t: 'time', v: +G.ws.time.toFixed(5), d: G.ws.day }); }
    for (const p of this.mates()) { if (p.nx === undefined || p.y < -50) continue; if (!p.rig) { p.rig = makeHuman(roleLook(p.look, p.role, p.armor)); G.scene.add(p.rig.root); } this.hold(p); if (Math.hypot(p.nx - p.x, p.nz - p.z) > 14) { p.x = p.nx; p.y = p.ny; p.z = p.nz; } p.x = damp(p.x, p.nx, 11, dt); p.y = damp(p.y, p.ny, 13, dt); p.z = damp(p.z, p.nz, 11, dt); p.yaw = dampAng(p.yaw, p.nyaw, 12, dt); p.sp = damp(p.sp, p.nsp, 10, dt); p.ph += p.sp * 6.4 * dt * 1.72; if (p.atk >= 0) { p.atk += dt * 2.3; if (p.atk >= 1) p.atk = -1; } p.rl = p.fl & 32 ? Math.min(1, (p.rl ?? 0) + dt * 2) : undefined; p.dk = p.dead ? Math.min(1, (p.dk || 0) + dt * 1.6) : 0;
      animHuman(p.rig, { t: G.time, sp: p.fl & 8 ? 0 : p.sp, ph: p.ph, air: !!(p.fl & 1), glide: !!(p.fl & 2), swim: !!(p.fl & 4), atk: p.ak === 3 ? -1 : p.atk, combo: p.cb || 0, tool: p.ak === 2, roll: p.rl ?? -1, dead: p.dk, sit: !!(p.fl & 8), cast: 0, aim: p.ak === 3 ? 1 : 0, work: false, wave: p.emo > G.time }); const r = p.rig.root; r.position.set(p.x, p.y + (p.fl & 8 ? 0.55 : 0), p.z); r.rotation.y = p.yaw; if (p.fl & 8) { if (!p.bug) { p.bug = makeBuggy(1); G.scene.add(p.bug); } p.bug.position.set(p.x, p.y, p.z); p.bug.rotation.y = p.yaw; } else if (p.bug) { p.bug.removeFromParent(); p.bug = null; } }
  }
}
// ───────── Waren: { Gegenstand: Menge, 'c:karte': Menge, gold: Menge } ─────────
const safeGoods = o => { const r = {}; for (const k in o || {}) { const n = Math.floor(num(o[k])); if (n > 0 && n < 1e6 && (k === 'gold' || ITEMS[k] || (k.startsWith('c:') && CARDS[k.slice(2)]))) r[k] = n; } return r; };
export const haveGood = k => k === 'gold' ? G.profile.gold : k.startsWith('c:') ? Math.max(0, (G.profile.cards[k.slice(2)]?.n || 0) - Math.max(1, G.profile.deck[k.slice(2)] || 0)) : count(k);
const hasGoods = g => Object.entries(g).every(([k, n]) => haveGood(k) >= n);
function takeGoods(g) { for (const k in g) if (k === 'gold') G.profile.gold -= g[k]; else if (k.startsWith('c:')) G.profile.cards[k.slice(2)].n -= g[k]; else takeItem(k, g[k]); emit('inv'); }
function giveGoods(g) { for (const k in g) if (k === 'gold') G.profile.gold += g[k]; else if (k.startsWith('c:')) for (let i = 0; i < g[k]; i++) addCard(k.slice(2), i > 0); else { const r = addItem(k, g[k], true); if (r) G.game.spill(k, r, G.player.p.x, G.player.p.z); } emit('inv'); }
on('equip', d => { if (d.c === 'armor') G.net?.send({ t: 'prof', c: card() }); }); on('level', () => G.net?.send({ t: 'prof', c: card() })); on('role', () => G.net?.send({ t: 'prof', c: card() }));
