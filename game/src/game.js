// game.js — state, hotspots, dialogue, inventory and clicks for The Lantern Keeper.
import { drawRoom } from './scene.js';

export const HOTSPOTS = [
  { id: 'key', name: 'Brass key', x: 0.155, y: 0.33, r: 0.035, hint: 'A brass key hangs above the hearth.' },
  { id: 'chest', name: "Grandmother's chest", x: 0.475, y: 0.665, r: 0.06, hint: 'An old sea-chest, locked tight.' },
  { id: 'window', name: 'Storm window', x: 0.845, y: 0.25, r: 0.085, hint: 'The window looks out on the rising storm.' },
  { id: 'mara', name: 'Mara', x: 0.30, y: 0.62, r: 0.075, hint: 'Mara, the Lantern Keeper.' },
];

export function newState(preset) {
  const s = {
    hasKey: false, chestOpen: false, storm: false, lanternLit: false,
    waving: false, selected: null, won: false, hover: null,
    line: 'Mara: “The storm is coming. The light must not go out.”',
    log: [],
  };
  if (preset === 'key') { s.hasKey = true; s.line = 'You take the brass key. It is warm from the hearth.'; }
  if (preset === 'open') {
    s.hasKey = true; s.chestOpen = true; s.lanternLit = true; s.won = true;
    s.line = 'The Storm Wick burns again — the light is safe tonight. You did it!';
  }
  if (preset === 'storm') { s.storm = true; s.line = 'Mara: “See the clouds? The sea will try the light tonight.”'; }
  return s;
}

export function say(state, line) {
  state.line = line;
  state.log.push(line);
  const el = document.getElementById('status');
  if (el) el.textContent = line;
}

export function clickHotspot(state, id) {
  if (id === 'key') {
    if (state.hasKey) return say(state, 'The hook is empty now. The key is yours.');
    state.hasKey = true;
    return say(state, 'You take the brass key. It is warm from the hearth.');
  }
  if (id === 'chest') {
    if (state.chestOpen) return say(state, 'Inside the chest: the Storm Wick, glowing gold.');
    if (!state.hasKey) return say(state, 'Locked. The keyhole is shaped like a small flame.');
    state.chestOpen = true; state.lanternLit = true; state.won = true;
    return say(state, 'The key turns! The Storm Wick burns again — the light is safe tonight. You did it!');
  }
  if (id === 'window') {
    state.storm = true;
    return say(state, 'Mara: “See the clouds? The sea will try the light tonight.”');
  }
  if (id === 'mara') {
    state.waving = true;
    return say(state, 'Mara: “Grandmother hid the Storm Wick in her chest. Find the key, keeper.”');
  }
  return null;
}

export function drawGame(ctx, W, H, state, t) {
  drawRoom(ctx, W, H, state);
  // Hotspot glows.
  for (const h of HOTSPOTS) {
    const cx = h.x * W, cy = h.y * H, r = h.r * W;
    const pulse = 0.5 + 0.35 * Math.sin(t / 450 + h.x * 20);
    ctx.strokeStyle = state.hover === h.id ? `rgba(255,230,150,${0.9})` : `rgba(255,220,130,${0.25 + pulse * 0.35})`;
    ctx.lineWidth = state.hover === h.id ? 4 : 2.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(cx, cy, r * (1 + 0.04 * Math.sin(t / 450)), 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    if (state.hover === h.id) {
      ctx.fillStyle = 'rgba(20,12,28,0.85)'; ctx.font = 'bold 16px serif';
      const tw = ctx.measureText(h.name).width;
      ctx.fillRect(cx - tw / 2 - 10, cy - r - 34, tw + 20, 26);
      ctx.fillStyle = '#ffe9a8'; ctx.fillText(h.name, cx - tw / 2, cy - r - 15);
    }
  }
  drawDialogue(ctx, W, H, state);
  drawInventory(ctx, W, H, state);
  if (state.won) {
    ctx.fillStyle = 'rgba(20,12,28,0.55)'; ctx.fillRect(0, H * 0.30, W, 90);
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'bold 34px serif'; ctx.textAlign = 'center';
    ctx.fillText('THE LIGHT IS SAFE', W / 2, H * 0.30 + 56);
    ctx.font = '18px serif'; ctx.fillText('The Lantern Keeper — thank you for playing', W / 2, H * 0.30 + 82);
    ctx.textAlign = 'left';
  }
}

function drawDialogue(ctx, W, H, state) {
  const y = H - 132, h = 62;
  ctx.fillStyle = 'rgba(20,12,28,0.88)'; ctx.fillRect(28, y, W - 56, h);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2; ctx.strokeRect(28, y, W - 56, h);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 20px serif';
  ctx.fillText(state.line, 48, y + 38, W - 96);
}

function drawInventory(ctx, W, H, state) {
  const y = H - 58, h = 46;
  ctx.fillStyle = 'rgba(20,12,28,0.88)'; ctx.fillRect(28, y, W - 56, h);
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 2; ctx.strokeRect(28, y, W - 56, h);
  ctx.fillStyle = '#c9a86a'; ctx.font = 'bold 15px serif'; ctx.fillText('INVENTORY', 44, y + 29);
  const items = [
    { name: 'Lantern', have: true },
    { name: 'Brass key', have: state.hasKey },
  ];
  items.forEach((it, i) => {
    const x = 170 + i * 170;
    ctx.fillStyle = it.have ? 'rgba(255,220,130,0.18)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y + 6, 156, 34);
    ctx.strokeStyle = it.have ? '#d9a441' : '#555'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y + 6, 156, 34);
    ctx.fillStyle = it.have ? '#ffe9a8' : '#777'; ctx.font = '17px serif';
    ctx.fillText(it.have ? it.name : `${it.name} — ?`, x + 10, y + 29);
  });
  ctx.fillStyle = '#c9a86a'; ctx.font = '15px serif';
  ctx.fillText(state.chestOpen ? 'Goal: light the lantern — done!' : 'Goal: open the chest', W - 260, y + 29);
}
