// main.js — boots The Lantern Keeper: canvas, input, loop, screenshot presets.
import { HOTSPOTS, clickHotspot, drawGame, newState, say } from './game.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const params = new URLSearchParams(location.search);
const state = newState(params.get('shot') || undefined);
let W = 1280, H = 720;

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resize);
resize();

function pick(x, y) {
  for (const h of HOTSPOTS) {
    const dx = x - h.x * W, dy = y - h.y * H;
    if (dx * dx + dy * dy < (h.r * W) * (h.r * W)) return h.id;
  }
  return null;
}

canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  const id = pick(e.clientX - r.left, e.clientY - r.top);
  state.hover = id;
  canvas.style.cursor = id ? 'pointer' : 'default';
  if (id) { const h = HOTSPOTS.find((s) => s.id === id); say(state, h.hint); }
  else if (!state.log.length) say(state, 'Mara: “The storm is coming. The light must not go out.”');
});

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const id = pick(e.clientX - r.left, e.clientY - r.top);
  if (id) clickHotspot(state, id);
});

// Keyboard: 1/2/3/4 select the hotspots, Enter uses the hovered one.
const KEYS = { 1: 'key', 2: 'chest', 3: 'window', 4: 'mara' };
window.addEventListener('keydown', (e) => {
  if (KEYS[e.key]) clickHotspot(state, KEYS[e.key]);
  if (e.key === 'Enter' && state.hover) clickHotspot(state, state.hover);
});

function frame(t) {
  drawGame(ctx, W, H, state, t);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
say(state, state.line);
