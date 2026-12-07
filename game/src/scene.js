// scene.js — paints the keeper's cottage room: dusk light, fireplace, chest, window, Mara.
export function drawRoom(ctx, W, H, state) {
  // Walls and floor.
  const wall = ctx.createLinearGradient(0, 0, 0, H * 0.72);
  wall.addColorStop(0, '#5a3d55'); wall.addColorStop(1, '#3c2a44');
  ctx.fillStyle = wall; ctx.fillRect(0, 0, W, H * 0.72);
  const floor = ctx.createLinearGradient(0, H * 0.72, 0, H);
  floor.addColorStop(0, '#6b4a2f'); floor.addColorStop(1, '#4a3018');
  ctx.fillStyle = floor; ctx.fillRect(0, H * 0.72, W, H * 0.28);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(0, H * 0.72 + i * 34); ctx.lineTo(W, H * 0.72 + i * 34); ctx.stroke(); }
  // Rug.
  ctx.fillStyle = '#7a2e3a'; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.86, 300, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#d9a441'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(W * 0.5, H * 0.86, 270, 36, 0, 0, Math.PI * 2); ctx.stroke();
  drawWindow(ctx, W, H, state);
  drawFireplace(ctx, W, H, state);
  drawChest(ctx, W, H, state);
  drawTable(ctx, W, H, state);
  drawMara(ctx, W, H, state);
  drawCat(ctx, W, H);
}

function drawWindow(ctx, W, H, state) {
  const x = W * 0.78, y = H * 0.10, w = 190, h = 220;
  ctx.fillStyle = '#2c1e33'; ctx.fillRect(x - 10, y - 10, w + 20, h + 20);
  const sky = ctx.createLinearGradient(0, y, 0, y + h);
  sky.addColorStop(0, '#2b1d4e'); sky.addColorStop(0.6, '#b34a6e'); sky.addColorStop(1, '#e8863a');
  ctx.fillStyle = sky; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#f4e6c2'; ctx.beginPath(); ctx.arc(x + 140, y + 42, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b1d4e'; ctx.beginPath(); ctx.arc(x + 132, y + 36, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1d1426';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x + 20 + i * 55, y + h); ctx.lineTo(x + 45 + i * 55, y + h - 70); ctx.lineTo(x + 70 + i * 55, y + h); ctx.fill(); }
  ctx.strokeStyle = '#2c1e33'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2); ctx.stroke();
  ctx.fillStyle = '#6b4a2f'; ctx.fillRect(x - 18, y + h + 8, w + 36, 14);
  if (state.storm) { ctx.fillStyle = 'rgba(180,200,255,0.25)'; ctx.fillRect(x, y, w, h); }
}

function drawFireplace(ctx, W, H, state) {
  const x = W * 0.06, y = H * 0.30, w = 250, h = 260;
  ctx.fillStyle = '#4d3a3a'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#241a1a'; ctx.fillRect(x + 40, y + 90, w - 80, h - 90);
  const fire = ctx.createLinearGradient(0, y + 90, 0, y + h);
  fire.addColorStop(0, '#ff9a2e'); fire.addColorStop(1, '#c22e1e');
  ctx.fillStyle = fire;
  ctx.beginPath(); ctx.moveTo(x + 70, y + h); ctx.quadraticCurveTo(x + 95, y + 150, x + 125, y + h - 30);
  ctx.quadraticCurveTo(x + 155, y + 150, x + 180, y + h); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a5a3a'; ctx.fillRect(x - 14, y + 66, w + 28, 26);
  ctx.fillStyle = '#d9a441'; ctx.beginPath(); ctx.moveTo(x + 24, y + 40); ctx.lineTo(x + 30, y + 52); ctx.lineTo(x + 18, y + 52); ctx.closePath(); ctx.fill();
  // Brass key on a hook above the mantel.
  if (!state.hasKey) {
    ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x + 200, y + 30, 13, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 200, y + 43); ctx.lineTo(x + 200, y + 78); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 200, y + 66); ctx.lineTo(x + 214, y + 66); ctx.moveTo(x + 200, y + 78); ctx.lineTo(x + 214, y + 78); ctx.stroke();
  }
  ctx.fillStyle = '#c9a86a'; ctx.font = '16px serif'; ctx.fillText('The hearth', x + 8, y + h + 24);
}

function drawChest(ctx, W, H, state) {
  const x = W * 0.40, y = H * 0.62, w = 220, h = 110;
  ctx.fillStyle = '#5a3a1e'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#6f4a26'; ctx.beginPath(); ctx.ellipse(x + w / 2, y, w / 2, 34, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = '#2e1c0c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 30, y); ctx.lineTo(x + 30, y + h); ctx.moveTo(x + w - 30, y); ctx.lineTo(x + w - 30, y + h); ctx.stroke();
  if (state.chestOpen) {
    ctx.fillStyle = '#ffd977'; ctx.beginPath(); ctx.ellipse(x + w / 2, y - 8, 60, 22, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3c2'; ctx.font = 'bold 15px serif'; ctx.fillText('the Storm Wick', x + 62, y - 58);
    ctx.save(); ctx.translate(x + w / 2, y - 30); ctx.rotate(-0.5);
    ctx.fillStyle = '#6f4a26'; ctx.fillRect(-110, -16, 220, 16); ctx.restore();
  } else {
    ctx.fillStyle = '#e8b64c'; ctx.fillRect(x + w / 2 - 14, y - 6, 28, 30);
    ctx.fillStyle = '#3a2408'; ctx.beginPath(); ctx.arc(x + w / 2, y + 9, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c9a86a'; ctx.font = '16px serif'; ctx.fillText("Grandmother's chest", x + 30, y + h + 24);
}

function drawTable(ctx, W, H, state) {
  const x = W * 0.66, y = H * 0.58;
  ctx.fillStyle = '#4a3018'; ctx.fillRect(x, y, 130, 14);
  ctx.fillRect(x + 12, y + 14, 12, 90); ctx.fillRect(x + 106, y + 14, 12, 90);
  // Lantern on the table.
  const lx = x + 65, ly = y - 52;
  ctx.fillStyle = '#2c2c34'; ctx.fillRect(lx - 26, ly - 8, 52, 44);
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#8a7a5a'; ctx.fillRect(lx - 18, ly, 36, 28);
  ctx.fillStyle = '#2c2c34'; ctx.fillRect(lx - 30, ly - 14, 60, 8); ctx.fillRect(lx - 22, ly + 36, 44, 6);
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(lx, ly + 14, 4, lx, ly + 14, 120);
    glow.addColorStop(0, 'rgba(255,220,130,0.5)'); glow.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(lx, ly + 14, 120, 0, Math.PI * 2); ctx.fill();
  }
}

function drawMara(ctx, W, H, state) {
  const x = W * 0.30, y = H * 0.86;
  ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x, y + 4, 52, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a5a7a'; ctx.beginPath(); ctx.moveTo(x - 34, y); ctx.lineTo(x - 22, y - 150); ctx.lineTo(x + 22, y - 150); ctx.lineTo(x + 34, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8c39a'; ctx.beginPath(); ctx.arc(x, y - 172, 24, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a1e'; ctx.beginPath(); ctx.arc(x, y - 178, 26, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#5a3a1e'; ctx.fillRect(x - 26, y - 178, 10, 46); ctx.fillRect(x + 16, y - 178, 10, 46);
  ctx.fillStyle = '#2c1e33'; ctx.beginPath(); ctx.arc(x - 8, y - 174, 2.5, 0, Math.PI * 2); ctx.arc(x + 8, y - 174, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c1e33'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - 164, 7, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.strokeStyle = '#e8c39a'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18, y - 140); ctx.lineTo(x - 44, y - 96); ctx.moveTo(x + 18, y - 140); ctx.lineTo(x + 44, y - 96); ctx.stroke();
  ctx.fillStyle = '#d9a441'; ctx.font = 'bold 17px serif'; ctx.fillText('Mara, the Lantern Keeper', x - 78, y - 208);
  if (state.waving) { ctx.fillStyle = '#fff'; ctx.font = '15px serif'; ctx.fillText('“The storm is coming. The light must not go out.”', x - 150, y - 238); }
}

function drawCat(ctx, W, H) {
  const x = W * 0.58, y = H * 0.90;
  ctx.fillStyle = '#1d1426'; ctx.beginPath(); ctx.ellipse(x, y, 40, 16, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 34, y - 8, 13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 26, y - 18); ctx.lineTo(x + 30, y - 30); ctx.lineTo(x + 36, y - 18); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 38, y - 4); ctx.quadraticCurveTo(x - 62, y - 22, x - 44, y - 30); ctx.strokeStyle = '#1d1426'; ctx.lineWidth = 7; ctx.stroke();
}
