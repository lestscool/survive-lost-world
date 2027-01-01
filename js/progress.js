// Fortschritt: Charakter, Inventar, Ausrüstung, Erfahrung, Quests, Karten und Spielstände
import { G, on, emit, rng, hashStr, pick, clamp } from './util.js';
import { ITEMS, RECIPES, TREES, CARDS, RARITY, START_DECK, STORY, SIDE, PROJECTS, GOALS, WORLDS, WORLD_IDS, FLORA, ENEMIES, lvlNeed, BUILD } from './data.js';

const KEY = 'slw.save.', CFG = 'slw.cfg', GEAR = ['axe', 'pick', 'melee', 'ranged', 'armor', 'special'];
let uid = Date.now() % 1e9;
// ───────── Einstellungen ─────────
export const DEFAULT_CFG = { sound: 0.8, music: 0.6, quality: 'auto', sens: 1, invert: 0, shake: 1, mblur: 1, numbers: 1, autoHarvest: 1, left: 0, size: 1, fps: 0 };
export function loadCfg() { let c = {}; try { c = JSON.parse(localStorage.getItem(CFG)) || {}; } catch { /* defekte Einstellungen: Standard nehmen */ } return { ...DEFAULT_CFG, ...c }; }
export const saveCfg = () => { try { localStorage.setItem(CFG, JSON.stringify(G.cfg)); } catch { /* privater Modus */ } };

// ───────── Spielstand ─────────
export function newProfile(name, look, role) {
  const cards = {}; for (const c in START_DECK) cards[c] = { lv: 1, n: START_DECK[c] };
  const p = { v: 1, id: Math.random().toString(36).slice(2, 10), name, look, role, lvl: 1, lx: 0, xp: 0, gold: 50, inv: [], eq: {}, up: {}, worlds: ['green'], world: 'green', pos: null, hp: 100, food: 90, stat: {}, pets: [], pet: null, comps: [], comp: null, cards, deck: { ...START_DECK }, depth: {}, bosses: {}, logs: [], chests: [], seen: [], won: {}, story: 0, sp: [], side: [], offers: {}, bp: [], goals: [], time: 0, tut: {}, buffs: {} };
  G.profile = p; for (const i of ['holzaxt', 'holzhacke', 'holzschwert']) addItem(i, 1, true); addItem('beere', 5, true); startStory(); return p;
}
export const newWorldSave = () => ({ v: 1, time: 0.34, day: 1, builds: {}, store: {}, ancient: [], boss: {}, bigs: {}, proj: {}, give: {}, event: 0, spawn: {} });
export const slots = () => [0, 1, 2].map(i => { try { const s = JSON.parse(localStorage.getItem(KEY + i)); return s?.profile?.name ? s : null; } catch { return null; } });
export function saveGame(quiet) {
  if (!G.profile || G.slot === undefined || G.slot === null) return false; const p = G.profile; if (G.player && G.world && !G.world.isDungeon && !G.net?.guest) { p.pos = [G.player.p.x, G.player.p.y, G.player.p.z]; p.world = G.world.id; } if (G.player) { p.hp = G.player.hp; p.food = G.player.food; }
  try { localStorage.setItem(KEY + G.slot, JSON.stringify({ t: Date.now(), profile: p, ws: G.ownWs })); if (!quiet) emit('saved'); return true; } catch { emit('toast', { t: 'Speichern nicht möglich: Der Browser-Speicher ist voll oder gesperrt.', i: 'x' }); return false; }
}
export function loadGame(i) { const s = slots()[i]; if (!s) return false; G.slot = i; G.profile = fix(s.profile); G.ws = G.ownWs = { ...newWorldSave(), ...s.ws }; for (const e of G.profile.inv) if (e?.u > uid) uid = e.u; return true; }
function fix(p) { const o = { stat: {}, pets: [], comps: [], depth: {}, bosses: {}, logs: [], chests: [], seen: [], won: {}, side: [], offers: {}, bp: [], goals: [], tut: {}, buffs: {}, sp: [], up: {}, eq: {} }; for (const k in o) p[k] ??= o[k]; p.inv = p.inv.filter(e => !e || ITEMS[e.id]); for (const c in p.cards) if (!CARDS[c]) delete p.cards[c]; for (const c in p.deck) if (!p.cards[c]) delete p.deck[c]; return p; }
export const delSlot = i => localStorage.removeItem(KEY + i);
export const exportSave = () => JSON.stringify({ game: 'survive-lost-world', t: Date.now(), profile: G.profile, ws: G.ownWs });
export function importSave(txt, i) { const s = JSON.parse(txt); if (s.game !== 'survive-lost-world' || !s.profile?.name || !Array.isArray(s.profile.inv) || !s.ws) throw new Error('Das ist kein gültiger Spielstand.'); localStorage.setItem(KEY + i, JSON.stringify(s)); }

// ───────── Inventar ─────────
export const up = id => G.profile.up[id] || 0;
export const cap = () => 30 + 8 * up('s_inv');
export const isGear = id => GEAR.includes(ITEMS[id].c);
export const count = id => G.profile.inv.reduce((s, e) => s + (e?.id === id ? e.n : 0), 0);
export const used = () => G.profile.inv.filter(Boolean).length;
// Legt Gegenstände in den Rucksack, liefert die Menge, die nicht mehr hineinpasst
export function addItem(id, n = 1, quiet) {
  const inv = G.profile.inv, n0 = n; if (isGear(id)) { while (n > 0 && used() < cap()) { const e = { id, n: 1, u: ++uid, up: 0 }; put(inv, e); n--; const c = ITEMS[id].c, cur = gear(c); if (!cur || (ITEMS[id].p || 0) > (ITEMS[cur.id].p || 0)) { G.profile.eq[c] = e.u; emit('equip', { c }); } } } else {
    for (const e of inv) if (e && e.id === id && e.n < 99 && n > 0) { const a = Math.min(n, 99 - e.n); e.n += a; n -= a; } while (n > 0 && used() < cap()) { const a = Math.min(99, n); put(inv, { id, n: a }); n -= a; } }
  const got = n0 - n; if (got > 0) { if (!quiet) { emit('gain', { id, n: got }); track('gain', id, got); } if (id === 'weltenklinge') G.profile.stat.legend = 1; emit('inv'); } if (n > 0 && !quiet) emit('full'); return n;
}
function put(inv, e) { const i = inv.findIndex(q => !q); if (i >= 0) inv[i] = e; else inv.push(e); }
export function takeItem(id, n = 1) { if (count(id) < n) return false; const inv = G.profile.inv; for (let i = inv.length - 1; i >= 0 && n > 0; i--) { const e = inv[i]; if (e?.id !== id) continue; const a = Math.min(n, e.n); e.n -= a; n -= a; if (!e.n) { inv[i] = null; for (const c in G.profile.eq) if (e.u && G.profile.eq[c] === e.u) { G.profile.eq[c] = null; emit('equip', { c }); } } } emit('inv'); return true; }
export const canPay = cost => Object.entries(cost).every(([i, n]) => count(i) >= n);
export function pay(cost) { if (!canPay(cost)) return false; for (const i in cost) takeItem(i, cost[i]); return true; }
export const gear = c => { const u = G.profile.eq[c]; return u ? G.profile.inv.find(e => e?.u === u) || null : null; };
export const gearPow = c => { const e = gear(c); return e ? ITEMS[e.id].p * (1 + 0.15 * (e.up || 0)) * (c === 'axe' || c === 'pick' ? 1 + 0.4 * up('s_werkzeug') : 1) : 0; };
export function equip(u) { const e = G.profile.inv.find(q => q?.u === u); if (!e) return; const c = ITEMS[e.id].c; G.profile.eq[c] = G.profile.eq[c] === u && c !== 'axe' && c !== 'pick' ? null : u; emit('equip', { c }); emit('inv'); }
export function sell(i, n) { const e = G.profile.inv[i]; if (!e) return 0; n = Math.min(n, e.n); if (Object.values(G.profile.eq).includes(e.u)) return -1; const g = Math.max(1, Math.round(ITEMS[e.id].v * n * (1 + 0.3 * (e.up || 0)))); e.n -= n; if (!e.n) G.profile.inv[i] = null; gainGold(g, 1); emit('inv'); return g; }
export function sortInv() { const o = ['axe', 'pick', 'melee', 'ranged', 'armor', 'special', 'food', 'mat']; G.profile.inv = G.profile.inv.filter(Boolean).sort((a, b) => o.indexOf(ITEMS[a.id].c) - o.indexOf(ITEMS[b.id].c) || a.id.localeCompare(b.id) || b.n - a.n); emit('inv'); }

// ───────── Herstellen und Veredeln ─────────
export const wsLevel = () => G.build ? G.build.level('werkstatt') : 0;
export const recipeCost = r => r.cost;
export function craft(r, n = 1) { let made = 0; for (let i = 0; i < n; i++) { if (wsLevel() < r.ws) return { e: 'Dafür brauchst du eine bessere Werkstatt.' }; if (!canPay(r.cost)) break; if (used() >= cap() && (isGear(r.id) || !count(r.id))) { emit('full'); break; } const free = up('b_handwerk') && Math.random() < 0.2; if (!free) pay(r.cost); else emit('toast', { t: 'Meisterhandwerk: Nichts verbraucht!', i: 'star' }); addItem(r.id, r.n); track('craft', r.id, 1); made++; } return { made }; }
export const gearCost = e => { const it = ITEMS[e.id], l = (e.up || 0) + 1, h = up('b_veredeln') ? 0.5 : 1, base = ['eisen', 'obsidian', 'mythril', 'chip'][clamp(Math.floor((it.p || 0) / 30), 0, 3)], prim = it.p < 12 ? 'stein' : base; return { gold: Math.round((40 + it.v) * l * h), mat: { [prim]: Math.ceil(5 * l * h), ...(l > 2 ? { kristall: Math.ceil((l - 2) * 2 * h) } : {}) } }; };
export function upgradeGear(u) { const e = G.profile.inv.find(q => q?.u === u); if (!e || (e.up || 0) >= 5) return false; const c = gearCost(e); if (G.profile.gold < c.gold || !canPay(c.mat)) return false; pay(c.mat); G.profile.gold -= c.gold; e.up = (e.up || 0) + 1; emit('sfx', 'craft'); emit('equip', { c: ITEMS[e.id].c }); emit('inv'); return true; }

// ───────── XP, Gold, Upgrades ─────────
const petPerk = id => G.profile.pet === id || G.profile.pet === 'sternfuchs';
export function gainXp(n, quiet) { const p = G.profile; if (petPerk('glutfink')) n *= 1.1; n = Math.round(n); p.xp += n; p.lx += n; let l = 0; while (p.lx >= lvlNeed(p.lvl)) { p.lx -= lvlNeed(p.lvl); p.lvl++; l++; } if (!quiet) emit('xp', { n }); if (l) { p.gold += 50 * l; emit('level', { l: p.lvl }); } }
export function gainGold(n, quiet) { if (petPerk('neonkatze')) n *= 1.1; n = Math.round(n); G.profile.gold += n; if (!quiet) emit('gold', { n }); else emit('inv'); }
export const nodeOf = id => { for (const t in TREES) { const n = TREES[t].nodes.find(q => q.id === id); if (n) return n; } };
export const upCost = n => Math.round(n.cost * (1 + up(n.id) * 0.75));
export const upState = n => up(n.id) >= n.max ? 'max' : n.req && !up(n.req) ? 'lock' : G.profile.xp >= upCost(n) ? 'buy' : 'poor';
export function buyUp(n) { if (upState(n) !== 'buy') return false; G.profile.xp -= upCost(n); G.profile.up[n.id] = up(n.id) + 1; emit('upgrade', { id: n.id }); return true; }

// ───────── Karten ─────────
export function addCard(id, quiet) { const c = G.profile.cards; c[id] ? c[id].n++ : (c[id] = { lv: 1, n: 1 }); if (!quiet) emit('card', { id }); }
export const deckSize = () => Object.values(G.profile.deck).reduce((a, b) => a + b, 0);
export const copyMax = id => CARDS[id].r === 'l' ? 1 : CARDS[id].r === 'e' ? 2 : 5;
export function deckAdd(id) { const d = G.profile.deck, c = G.profile.cards[id]; if (!c || deckSize() >= 20 || (d[id] || 0) >= Math.min(c.n, copyMax(id))) return false; d[id] = (d[id] || 0) + 1; return true; }
export function deckRemove(id) { const d = G.profile.deck; if (!d[id]) return false; if (!--d[id]) delete d[id]; return true; }
export const deckList = () => Object.entries(G.profile.deck).flatMap(([id, n]) => Array(n).fill([id, G.profile.cards[id].lv]));
// Aufwerten: doppelte Karten oder Materialien
export const cardUpCost = id => { const c = CARDS[id], l = G.profile.cards[id].lv, k = { c: 1, r: 2, e: 4, l: 7 }[c.r]; return { dup: RARITY[c.r].dup * l, gold: 60 * k * l, mat: { kristall: 2 * k * l, essenz: k * l } }; };
export function upgradeCard(id, how) { const c = G.profile.cards[id]; if (!c || c.lv >= 3) return false; const k = cardUpCost(id); if (how === 'dup') { if (c.n - 1 < k.dup) return false; c.n -= k.dup; const d = G.profile.deck; if (d[id] > c.n) d[id] = c.n; } else { if (G.profile.gold < k.gold || !canPay(k.mat)) return false; pay(k.mat); G.profile.gold -= k.gold; } c.lv++; emit('sfx', 'level'); emit('inv'); return true; }
export const canCraftCard = id => RARITY[CARDS[id].r].craft && G.profile.worlds.includes(CARDS[id].w);
export function craftCard(id) { const c = RARITY[CARDS[id].r].craft; if (!canCraftCard(id) || !pay(c)) return false; addCard(id); return true; }

// ───────── Quests ─────────
export const story = () => STORY[G.profile.story] || null;
function already(q, g) { // schon Erreichtes zählt mit
  const [t, id, n] = g, p = G.profile; if (t === 'gain' || t === 'craft') return Math.min(n, count(id)); if (t === 'build') return G.ownWs && Object.values(G.ownWs.builds).flat().some(b => b.k === id) ? n : 0;
  if (t === 'visit') return p.seen.some(s => s.startsWith(q.w + id + ':')) ? n : 0; if (t === 'battle') return p.won[id] ? n : 0; if (t === 'world') return p.worlds.includes(id) && p.stat['in_' + id] ? n : 0; if (t === 'ancient') return Math.min(n, G.ownWs?.ancient.length || 0);
  if (t === 'dungeon') return Object.keys(p.depth).some(d => id === '*' || p.stat['dg_' + id]) ? n : 0; if (t === 'log') return p.logs.some(l => l.startsWith(id)) ? n : 0; return 0;
}
export function startStory() { const q = story(); G.profile.sp = q ? q.goals.map(g => already(q, g)) : []; emit('quest', { kind: 'new', q }); checkStory(); }
const fits = (g, t, id, w, qw) => g[0] === t && (t === 'dungeon' || t === 'log' ? g[1] === '*' || g[1] === w : g[1] === '*' || g[1] === id) && (!['kill', 'visit', 'talk'].includes(t) || !qw || qw === w);
// Zentrale Meldestelle: jedes Spielereignis kann Quests voranbringen
export function track(t, id, n = 1) {
  if (!G.profile) return; const p = G.profile, w = G.world?.w || G.world?.id || p.world, q = story(); let ch = 0;
  if (q) q.goals.forEach((g, i) => { if (fits(g, t, id, w, q.w) && p.sp[i] < g[2]) { p.sp[i] = Math.min(g[2], p.sp[i] + n); ch = 1; } });
  for (const s of p.side) if (!s.done && s.t === t && (!s.id || s.id === id)) { s.have = Math.min(s.n, s.have + n); ch = 1; if (s.have >= s.n) { s.done = 1; emit('toast', { t: `Aufgabe erfüllt: ${s.name}`, i: 'check' }); emit('sfx', 'quest'); } }
  for (const P of PROJECTS) if (P.ev === t && (t !== 'battle')) addProject(P, n); if (ch) { emit('quest', { kind: 'step' }); checkStory(); } checkGoals();
}
function checkStory() { const p = G.profile, q = story(); if (!q || !q.goals.every((g, i) => p.sp[i] >= g[2])) return; p.story++; p.sp = (story()?.goals || []).map(() => 0); reward(q.rew); if (q.unlock && !p.worlds.includes(q.unlock)) p.worlds.push(q.unlock); emit('quest', { kind: 'done', q }); if (q.end) emit('ending'); else if (story()) startStory(); }
export function reward(r) { if (r.xp) gainXp(r.xp); if (r.gold) gainGold(r.gold); for (const i in r.items || {}) { const l = addItem(i, r.items[i]); if (l) emit('spill', { id: i, n: l }); } for (const c of r.cards || []) addCard(c); }
// Nebenaufgaben
export function offers(w) { const p = G.profile, day = G.ws.day, o = p.offers[w]; if (o && o.day === day) return o.l; const r = rng(hashStr(w + p.id + day)), W = WORLDS[w], m = W.mul[2], l = []; const mats = W.flora.map(f => FLORA[f[0]].drop[0][0]).filter((v, i, a) => a.indexOf(v) === i && ITEMS[v]); const bag = [...SIDE]; for (let i = 0; i < 3; i++) { const S = bag.splice(Math.floor(r() * bag.length), 1)[0]; let id = null, z = ''; if (S.t === 'kill') { id = S.big ? W.big : pick(W.enemies, r); z = ENEMIES[id].n; } if (S.t === 'gain') { id = pick(mats, r); z = ITEMS[id].n; } const n = S.cnt[0] + Math.floor(r() * (S.cnt[1] - S.cnt[0] + 1)), k = { kill: S.big ? 110 : 14 * n, gain: 4 * n, chest: 45 * n, battle: 90, dungeon: 160 }[S.t]; l.push({ key: w + day + i, w, t: S.t, id, n, have: 0, name: pick(S.n, r), txt: S.txt.replace('{n}', n).replace('{z}', z), xp: Math.round(k * m), gold: Math.round(k * 0.9 * Math.sqrt(m)) }); } p.offers[w] = { day, l }; return l; }
export function acceptSide(o) { const p = G.profile; if (p.side.length >= 4 || p.side.find(s => s.key === o.key) || o.taken) return false; o.taken = 1; p.side.push({ ...o, have: o.t === 'gain' ? Math.min(o.n, count(o.id)) : 0 }); const s = p.side[p.side.length - 1]; if (s.have >= s.n) s.done = 1; emit('quest', { kind: 'step' }); return true; }
export function claimSide(s) { const p = G.profile, i = p.side.indexOf(s); if (i < 0 || !s.done) return false; if (s.t === 'gain' && !takeItem(s.id, s.n)) { emit('toast', { t: `Dir fehlen ${ITEMS[s.id].n} zum Abgeben.`, i: 'x' }); return false; } p.side.splice(i, 1); p.stat.side = (p.stat.side || 0) + 1; reward({ xp: s.xp, gold: s.gold }); if (Math.random() < 0.3) { const l = Object.keys(CARDS).filter(c => CARDS[c].w === s.w && (CARDS[c].r === 'c' || CARDS[c].r === 'r')); addCard(pick(l)); } emit('sfx', 'quest'); emit('quest', { kind: 'step' }); return true; }
export function dropSide(s) { const i = G.profile.side.indexOf(s); if (i >= 0) G.profile.side.splice(i, 1); emit('quest', { kind: 'step' }); }
// Team-Projekte gelten für die Welt des Gastgebers, belohnt werden alle
export function addProject(P, n = 1, remote) { const ws = G.ws, v = ws.proj[P.id] || 0; if (v >= P.need) return; ws.proj[P.id] = P.ev === 'ancient' ? ws.ancient.length : Math.min(P.need, v + n); if (!remote) G.net?.send({ t: 'proj', id: P.id, n }); if (ws.proj[P.id] >= P.need) finishProject(P); emit('quest', { kind: 'step' }); }
export function giveProject(P, id, n) { const ws = G.ws, g = ws.give[P.id] ||= {}, need = P.give[id] - (g[id] || 0); n = Math.min(n, need, count(id)); if (n <= 0) return 0; takeItem(id, n); applyGive(P, id, n); G.net?.send({ t: 'give', id: P.id, i: id, n }); return n; }
export function applyGive(P, id, n) { const g = G.ws.give[P.id] ||= {}; g[id] = (g[id] || 0) + n; if (!G.ws.proj[P.id] && Object.entries(P.give).every(([i, k]) => (g[i] || 0) >= k)) { G.ws.proj[P.id] = 1; finishProject(P); } emit('quest', { kind: 'step' }); }
function finishProject(P) { const p = G.profile; for (const b of P.bp || []) addBlueprint(b, 1); if (P.items) reward({ items: P.items }); if (P.card) addCard(P.card); if (P.world && !p.worlds.includes(P.world)) p.worlds.push(P.world); gainXp(300); emit('banner', { t: 'Projekt geschafft', s: P.n, i: 'crown' }); emit('sfx', 'win'); }
export function addBlueprint(b, quiet) { if (!b || G.profile.bp.includes(b)) return false; G.profile.bp.push(b); if (!quiet) emit('banner', { t: 'Neuer Bauplan', s: BUILD[b].n, i: 'hammer' }); else emit('toast', { t: `Bauplan erhalten: ${BUILD[b].n}`, i: 'hammer' }); return true; }
export function checkGoals() { const p = G.profile; for (const [id, n, fn, rew] of GOALS) { if (p.goals.includes(id)) continue; const [h, k] = fn(p); if (h >= k) { p.goals.push(id); reward(rew); emit('banner', { t: 'Langzeitziel erreicht', s: n, i: 'star' }); } } }

on('dungeon', d => { const p = G.profile; p.depth[d.id] = Math.max(p.depth[d.id] || 0, d.tier); p.stat['dg_' + d.w] = 1; track('dungeon', d.w); });
void WORLD_IDS; void RECIPES;
