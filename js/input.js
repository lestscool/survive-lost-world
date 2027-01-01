// Eingabe: Touch zuerst (schwebender Joystick links, Blick rechts, Knöpfe), dazu Tastatur, Maus und Gamepad
import { G, clamp, emit } from './util.js';
import { initAudio } from './audio.js';

export const input = { x: 0, y: 0, lookX: 0, lookY: 0, zoom: 0, held: {}, pressed: {}, touch: false };
const keys = {}; let stick = null, look = null, els = {}; const R = 62, looks = new Map(); let pinch = 0;
const KEY = { Space: 'jump', ShiftLeft: 'dodge', KeyQ: 'ability', KeyE: 'use', KeyF: 'use', KeyR: 'weapon', KeyV: 'ride', KeyB: 'build', KeyI: 'bag', Tab: 'bag', KeyM: 'map', Escape: 'menu', KeyH: 'eat', Enter: 'chat', KeyK: 'cards', KeyP: 'skills', KeyJ: 'quests' };
export const press = n => { if (!input.held[n]) input.pressed[n] = true; input.held[n] = true; };
export const release = n => { input.held[n] = false; };
export const take = n => { const p = input.pressed[n]; input.pressed[n] = false; return p; };
export function resetInput() { input.x = input.y = 0; input.held = {}; input.pressed = {}; for (const k in keys) keys[k] = false; stick = null; looks.clear(); els.base?.classList.remove('on'); }
export function initInput() {
  const pad = document.getElementById('pad'); els = { base: document.getElementById('stick'), knob: document.getElementById('knob') };
  // Safari: kein Zoomen, kein Gummiband-Scrollen, kein Kontextmenü
  for (const e of ['gesturestart', 'gesturechange', 'gestureend', 'contextmenu', 'dblclick']) document.addEventListener(e, v => v.preventDefault(), { passive: false }); document.addEventListener('touchmove', e => { if (!e.target.closest?.('.scroll,.scrollx,.det,.rail,input')) e.preventDefault(); }, { passive: false });
  const wake = () => initAudio(); for (const e of ['pointerdown', 'touchend', 'keydown']) addEventListener(e, wake, { passive: true });
  const place = (x, y) => { els.base.style.transform = `translate(${x}px,${y}px)`; els.base.classList.add('on'); };
  pad.addEventListener('pointerdown', e => {
    input.touch = e.pointerType !== 'mouse'; document.body.classList.toggle('mouse', !input.touch); if (document.activeElement?.blur) document.activeElement.blur(); pad.setPointerCapture?.(e.pointerId);
    if (input.touch && (G.cfg.left ? e.clientX > innerWidth * 0.58 : e.clientX < innerWidth * 0.42) && !stick) { stick = { id: e.pointerId, x: e.clientX, y: e.clientY }; place(e.clientX, e.clientY); els.knob.style.transform = 'translate(0,0)'; }
    else { looks.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() }); if (!input.touch && e.button === 0 && !G.build?.on) press('attack'); if (looks.size === 2) { const [a, b] = [...looks.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); } }
  });
  pad.addEventListener('pointermove', e => {
    if (stick?.id === e.pointerId) { let dx = e.clientX - stick.x, dy = e.clientY - stick.y, d = Math.hypot(dx, dy); if (d > R * 1.35) { const k = (d - R * 1.35) / d; stick.x += dx * k; stick.y += dy * k; place(stick.x, stick.y); dx = e.clientX - stick.x; dy = e.clientY - stick.y; d = Math.hypot(dx, dy); } const m = Math.min(1, d / R), dead = 0.12, v = m < dead ? 0 : (m - dead) / (1 - dead); input.x = d ? dx / d * v : 0; input.y = d ? dy / d * v : 0; const k = Math.min(R, d) / (d || 1); els.knob.style.transform = `translate(${dx * k}px,${dy * k}px)`; return; }
    const l = looks.get(e.pointerId); if (l) { if (looks.size >= 2) { l.x = e.clientX; l.y = e.clientY; const [a, b] = [...looks.values()], q = Math.hypot(a.x - b.x, a.y - b.y); input.zoom += (pinch - q) * 0.018; pinch = q; return; } input.lookX += e.clientX - l.x; input.lookY += e.clientY - l.y; l.x = e.clientX; l.y = e.clientY; }
  });
  const end = e => { if (stick?.id === e.pointerId) { stick = null; input.x = input.y = 0; els.base.classList.remove('on'); } const l = looks.get(e.pointerId); if (l) { looks.delete(e.pointerId); if (!input.touch) release('attack'); if (performance.now() - l.t < 260 && Math.hypot(e.clientX - l.sx, e.clientY - l.sy) < 12) emit('tap', { x: e.clientX, y: e.clientY }); } }; for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(n, end);
  for (const b of document.querySelectorAll('[data-act]')) { const n = b.dataset.act; b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); b.setPointerCapture?.(e.pointerId); b.classList.add('down'); press(n); navigator.vibrate?.(8); }); const up = () => { b.classList.remove('down'); release(n); }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up); }
  addEventListener('keydown', e => { if (e.target.matches?.('input,textarea')) return; if (e.repeat) return; keys[e.code] = true; if (KEY[e.code]) { press(KEY[e.code]); e.preventDefault(); } }); addEventListener('keyup', e => { keys[e.code] = false; if (KEY[e.code]) release(KEY[e.code]); }); addEventListener('wheel', e => { if (G.mode === 'play' && !G.ui?.open) input.zoom += e.deltaY * 0.004; }, { passive: true }); addEventListener('blur', resetInput);
}
let gpOn = false; const GP = ['jump', 'dodge', 'attack', 'use', 'ride', 'weapon', 'ability', 'attack', 'map', 'menu'];
export function pollInput() {
  const k = (a, b) => (keys[a] || keys[b] ? 1 : 0); let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), y = k('KeyS', 'ArrowDown') - k('KeyW', 'ArrowUp');
  const gp = navigator.getGamepads?.()[0]; if (gp && gp.axes.length >= 2) { const a = gp.axes, dz = v => Math.abs(v) < 0.16 ? 0 : v; if (dz(a[0]) || dz(a[1])) { x = dz(a[0]); y = dz(a[1]); } input.lookX += dz(a[2] || 0) * 14; input.lookY += dz(a[3] || 0) * 9; GP.forEach((n, i) => { const b = gp.buttons[i]; if (!b) return; const q = 'gp' + i; if (b.pressed && !keys[q]) { keys[q] = true; press(n); gpOn = true; } else if (!b.pressed && keys[q]) { keys[q] = false; release(n); } }); }
  void gpOn; if (!stick) { const l = Math.hypot(x, y); input.x = l > 1 ? x / l : x; input.y = l > 1 ? y / l : y; } input.zoom = clamp(input.zoom, -6, 6);
}
