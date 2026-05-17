import { C, GAME_WIDTH, GAME_HEIGHT, HUD_HEIGHT, MEGA_SCALE } from './constants';
import {
  Player,
  Enemy,
  Collectible,
  PowerupItem,
  Platform,
  Projectile,
  Particle,
  FloatingText,
  RainDrop,
  LevelTheme,
  QuestionBlock,
  GoalFlag,
} from './types';

// ─── Yasin pixel-art character drawing ───────────────────────────────────────

function drawYasin(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  u: number,
  animState: string,
  animFrame: number,
  powerup: string | null,
  isHurt: boolean,
): void {
  const run  = animState === 'run';
  const jump = animState === 'jump';
  const step = run ? Math.floor(animFrame / 6) % 2 : 0;

  const hoodie = isHurt ? C.chiliRed
    : powerup === 'chili' ? '#7f1d1d'
    : powerup === 'mega'  ? '#1e3a8a'
    : '#111827';
  const jeans   = '#1d4ed8';
  const skin    = C.skinTone;

  // ── HEAD ──
  const headX = sx + px(5 * u);
  const headY = sy + px(2 * u);
  const headW = px(16 * u);
  const headH = px(12 * u);
  rect(ctx, headX, headY + px(3 * u), headW, headH - px(3 * u), skin);
  rect(ctx, headX - px(1 * u), headY, headW + px(2 * u), px(6 * u), '#1c1917');
  rect(ctx, headX - px(1 * u), headY + px(5 * u), headW + px(2 * u), px(2 * u), '#374151');
  rect(ctx, headX + px(2 * u), headY + headH - px(3 * u), headW - px(4 * u), px(3 * u), '#78350f');
  rect(ctx, headX + px(2 * u), headY + px(5 * u), px(3 * u), px(3 * u), C.white);
  rect(ctx, headX + px(9 * u), headY + px(5 * u), px(3 * u), px(3 * u), C.white);
  rect(ctx, headX + px(3 * u), headY + px(6 * u), px(2 * u), px(2 * u), C.black);
  rect(ctx, headX + px(10 * u), headY + px(6 * u), px(2 * u), px(2 * u), C.black);
  rect(ctx, headX + px(2 * u), headY + px(4 * u), px(4 * u), px(1 * u), '#78350f');
  rect(ctx, headX + px(9 * u), headY + px(4 * u), px(4 * u), px(1 * u), '#78350f');

  // ── BODY ──
  const bodyX = sx + px(3 * u);
  const bodyY = sy + px(14 * u);
  const bodyW = px(20 * u);
  const bodyH = px(16 * u);
  rect(ctx, bodyX, bodyY, bodyW, bodyH, hoodie);
  rect(ctx, bodyX + px(4 * u), bodyY + px(10 * u), bodyW - px(8 * u), px(2 * u), '#1f2937');
  rect(ctx, bodyX + px(8 * u), bodyY, px(4 * u), px(5 * u), '#1f2937');

  // ── ARMS ──
  const armH = jump ? px(9 * u) : px(11 * u);
  const armYL = jump ? bodyY - px(5 * u) : bodyY + px(2 * u) + (step === 1 ? px(3 * u) : 0);
  const armYR = jump ? bodyY - px(5 * u) : bodyY + px(2 * u) + (step === 0 ? px(3 * u) : 0);
  rect(ctx, sx, armYL, px(5 * u), armH, hoodie);
  rect(ctx, sx + px(21 * u), armYR, px(5 * u), armH, hoodie);
  rect(ctx, sx + px(1 * u), armYL + armH, px(4 * u), px(3 * u), skin);
  rect(ctx, sx + px(21 * u), armYR + armH, px(4 * u), px(3 * u), skin);

  // ── LEGS ──
  const legY = bodyY + bodyH;
  const legH = px(10 * u);
  const legW = px(8 * u);
  const lOff = step === 0 && run ? -px(2 * u) : step === 1 && run ? px(2 * u) : 0;
  const rOff = step === 1 && run ? -px(2 * u) : step === 0 && run ? px(2 * u) : 0;
  const jSpread = jump ? px(3 * u) : 0;
  rect(ctx, sx + px(3 * u) - jSpread, legY + lOff, legW, legH, jeans);
  rect(ctx, sx + px(15 * u) + jSpread, legY + rOff, legW, legH, jeans);
  rect(ctx, sx + px(2 * u) - jSpread, legY + lOff + legH, px(10 * u), px(4 * u), '#e2e8f0');
  rect(ctx, sx + px(14 * u) + jSpread, legY + rOff + legH, px(10 * u), px(4 * u), '#e2e8f0');

  // ── CHILI flames ──
  if (powerup === 'chili') {
    const t2 = Date.now();
    ctx.save();
    for (let fi = 0; fi < 3; fi++) {
      const fh = px(8 * u) + Math.floor(Math.sin(t2 / 70 + fi) * 4);
      ctx.globalAlpha = 0.8 + Math.sin(t2 / 80 + fi) * 0.15;
      rect(ctx, sx + px(5 * u) + fi * px(6 * u), bodyY - fh, px(4 * u), fh, '#dc2626');
      rect(ctx, sx + px(6 * u) + fi * px(6 * u), bodyY - fh + 2, px(2 * u), fh - 4, '#facc15');
    }
    ctx.restore();
  }

  // ── MEGA gold shimmer ──
  if (powerup === 'mega') {
    const t2 = Date.now();
    ctx.save();
    ctx.globalAlpha = Math.sin(t2 / 100) * 0.4 + 0.5;
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(px(sx - px(4 * u)), py(headY - px(6 * u)), 4, 4);
    ctx.fillRect(px(sx + px(22 * u)), py(headY - px(4 * u)), 4, 4);
    ctx.fillRect(px(sx + px(10 * u)), py(headY - px(8 * u)), 4, 4);
    ctx.restore();
  }
}

function py(n: number): number {
  return Math.floor(n);
}

// ─── helpers ──────────────────────────────────────────────────────────────────

function px(n: number): number {
  return Math.floor(n);
}

function rect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
): void {
  ctx.fillStyle = color;
  ctx.fillRect(px(x), px(y), px(w), px(h));
}

function outline(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  thickness = 1,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = thickness;
  ctx.strokeRect(px(x) + 0.5, px(y) + 0.5, px(w) - 1, px(h) - 1);
}

function hline(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number,
  color: string,
  thickness = 1,
): void {
  ctx.fillStyle = color;
  ctx.fillRect(px(x1), px(y), px(x2 - x1), thickness);
}

function pixel(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, size = 2): void {
  ctx.fillStyle = color;
  ctx.fillRect(px(x), px(y), size, size);
}

function circle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  color: string,
): void {
  // blocky circle using rect approximation for pixel-art feel
  const ri = Math.floor(r);
  for (let dy = -ri; dy <= ri; dy++) {
    for (let dx = -ri; dx <= ri; dx++) {
      if (dx * dx + dy * dy <= ri * ri) {
        ctx.fillStyle = color;
        ctx.fillRect(px(cx + dx), px(cy + dy), 1, 1);
      }
    }
  }
}

function glowRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
  spread: number,
): void {
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = spread;
  ctx.fillStyle = color;
  ctx.fillRect(px(x - spread / 2), px(y - spread / 2), px(w + spread), px(h + spread));
  ctx.restore();
}

// ─── PLAYER ───────────────────────────────────────────────────────────────────

export function drawPlayer(
  ctx: CanvasRenderingContext2D,
  player: Player,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;

  // blink during invincibility
  if (player.invincibilityTimer > 0 && Math.floor(player.invincibilityTimer) % 8 < 4) {
    return;
  }

  const isMega = player.powerup === 'mega';
  const scale = isMega ? MEGA_SCALE : 1;

  const bw = Math.floor(player.width * scale);
  const bh = Math.floor(player.height * scale);

  const sx = px(player.x - camX - (bw - player.width) / 2);
  const sy = px(player.y - (bh - player.height));

  const flip = !player.facingRight;

  ctx.save();

  // shield glow
  if (player.powerup === 'shield') {
    ctx.shadowColor = C.garlicWhite;
    ctx.shadowBlur = 12;
  }
  // chili glow
  if (player.powerup === 'chili') {
    ctx.shadowColor = C.chiliRed;
    ctx.shadowBlur = 14;
  }
  // mega glow
  if (isMega) {
    ctx.shadowColor = C.sauceYellow;
    ctx.shadowBlur = 16;
  }
  // star glow
  if (player.powerup === 'star') {
    const glow = 6 + Math.sin(Date.now() * 0.02) * 3;
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = glow;
  }

  // mirror for facing direction
  if (flip) {
    ctx.translate(px(sx + bw / 2), 0);
    ctx.scale(-1, 1);
    ctx.translate(-px(sx + bw / 2), 0);
  }

  const isHurt = player.animState === 'hurt' || player.animState === 'dead';

  drawYasin(ctx, sx, sy, scale, player.animState, player.animFrame, player.powerup, isHurt);

  // hurt tint overlay
  if (isHurt) {
    ctx.save();
    ctx.globalAlpha = 0.45;
    rect(ctx, sx, sy, bw, bh, C.chiliRed);
    ctx.restore();
  }

  // shield bubble
  if (player.powerup === 'shield') {
    ctx.save();
    ctx.globalAlpha = 0.25;
    ctx.strokeStyle = C.garlicWhite;
    ctx.lineWidth = 3;
    ctx.strokeRect(px(sx - 4), px(sy - 4), bw + 8, bh + 8);
    ctx.globalAlpha = 0.08;
    ctx.fillStyle = C.garlicWhite;
    ctx.fillRect(px(sx - 4), px(sy - 4), bw + 8, bh + 8);
    ctx.restore();
  }

  // star outline — pulsing golden frame
  if (player.powerup === 'star') {
    ctx.save();
    const starPulse = Math.sin(Date.now() * 0.015) * 0.5 + 0.5;
    ctx.globalAlpha = 0.4 + starPulse * 0.5;
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.strokeRect(px(sx - 3), px(sy - 3), bw + 6, bh + 6);
    ctx.globalAlpha = 0.08 + starPulse * 0.1;
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(px(sx - 3), px(sy - 3), bw + 6, bh + 6);
    ctx.restore();
  }

  ctx.restore();
}

// ─── ENEMIES ──────────────────────────────────────────────────────────────────

export function drawEnemy(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;
  if (!enemy.alive) return;

  const sx = px(enemy.x - camX);
  const sy = px(enemy.y);
  const w = enemy.width;
  const h = enemy.height;
  const t = Date.now();

  ctx.save();

  switch (enemy.type) {
    case 'coldFries':
      drawColdFries(ctx, sx, sy, w, h, enemy.animFrame);
      break;
    case 'badReview':
      drawBadReview(ctx, sx, sy, w, h, t);
      break;
    case 'dressingThief':
      drawDressingThief(ctx, sx, sy, w, h, enemy.direction, enemy.animFrame);
      break;
    case 'chiliDemon':
      drawChiliDemon(ctx, sx, sy, w, h, enemy.animFrame, t);
      break;
    case 'pizzaScooter':
      drawPizzaScooter(ctx, sx, sy, w, h, enemy.direction, enemy.animFrame);
      break;
    case 'boss':
      drawBoss(ctx, sx, sy, w, h, enemy, t);
      break;
  }

  ctx.restore();
}

function drawColdFries(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  frame: number,
): void {
  // cardboard fries box — brown/red box bottom, yellow fries sticking out top
  const boxTop = sy + h - 20;
  const boxH = 20;

  // fries sticking out above the box
  const fryColor = '#facc15';
  const fryDark = '#b45309';
  const droop = frame % 2 === 0 ? 0 : 2;
  const fryCols = [sx + 3, sx + 7, sx + 11, sx + 15, sx + 19, sx + 23];
  const fryLens = [14, 10, 16, 12, 14, 10];
  for (let i = 0; i < fryCols.length; i++) {
    const fh = fryLens[i] + droop;
    rect(ctx, fryCols[i], boxTop - fh, 3, fh, fryColor);
    rect(ctx, fryCols[i], boxTop - fh, 1, fh, fryDark); // dark left edge
    // cold blue tip on each fry
    rect(ctx, fryCols[i], boxTop - fh, 3, 2, '#bfdbfe');
  }

  // box body (brown/red cardboard)
  rect(ctx, sx + 2, boxTop, w - 4, boxH, '#7c3424');
  // red label stripe across box front
  rect(ctx, sx + 2, boxTop + 4, w - 4, 5, '#dc2626');
  // inner box shadow
  rect(ctx, sx + 4, boxTop + 2, w - 8, 2, '#5c2318');

  // angry eyes on box front (NOT sad — angry brows)
  const eyeY = boxTop + 10;
  rect(ctx, sx + 5, eyeY, 5, 4, C.white);
  rect(ctx, sx + w - 10, eyeY, 5, 4, C.white);
  rect(ctx, sx + 6, eyeY + 1, 3, 2, C.black); // pupils
  rect(ctx, sx + w - 9, eyeY + 1, 3, 2, C.black);
  // angry brows — slanted inward toward the nose
  rect(ctx, sx + 4, eyeY - 3, 5, 2, C.black); // left brow (tilts down-right)
  rect(ctx, sx + 6, eyeY - 2, 3, 1, C.black);
  rect(ctx, sx + w - 9, eyeY - 3, 5, 2, C.black); // right brow (tilts down-left)
  rect(ctx, sx + w - 9, eyeY - 2, 3, 1, C.black);

  // angry mouth — flat grimace
  rect(ctx, sx + 7, boxTop + boxH - 4, w - 14, 2, C.black);
}

function drawBadReview(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  const bob = Math.sin(t / 300) * 3;
  const cx = sx + w / 2;
  const cy = sy + h / 2 + bob;
  const r = Math.floor(w / 2) - 2;

  // draw 5-pointed star (pixel blocky)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = C.chiliRed;
  // star via polygon
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    const px2 = Math.cos(angle) * radius;
    const py2 = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(Math.floor(px2), Math.floor(py2));
    else ctx.lineTo(Math.floor(px2), Math.floor(py2));
  }
  ctx.closePath();
  ctx.fill();
  // dark border
  ctx.strokeStyle = '#7f1d1d';
  ctx.lineWidth = 2;
  ctx.stroke();

  // angry face
  ctx.fillStyle = '#7f1d1d';
  // eyes (angry slant)
  ctx.fillRect(-6, -4, 3, 3);
  ctx.fillRect(3, -4, 3, 3);
  // angry brows
  ctx.fillRect(-8, -8, 5, 2);
  ctx.fillRect(3, -8, 5, 2);
  // angry mouth
  ctx.fillRect(-4, 3, 8, 2);
  ctx.restore();
}

function drawDressingThief(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  direction: number,
  frame: number,
): void {
  ctx.save();
  if (direction < 0) {
    ctx.translate(sx + w / 2, 0);
    ctx.scale(-1, 1);
    ctx.translate(-(sx + w / 2), 0);
  }
  // body (small, white/yellow dressing colours)
  rect(ctx, sx + 4, sy + h - 26, w - 8, 20, '#fef3c7'); // pale yellow body
  rect(ctx, sx + 5, sy + h - 27, w - 10, 4, '#facc15'); // yellow collar stripe
  // dressing drips on body
  rect(ctx, sx + 7, sy + h - 22, 3, 8, '#fef9c3');
  rect(ctx, sx + w - 10, sy + h - 20, 3, 6, '#fef9c3');
  // legs
  const legBob = frame % 2 === 0 ? 0 : 2;
  rect(ctx, sx + 5, sy + h - 8, 5, 8 - legBob, '#d97706');
  rect(ctx, sx + w - 10, sy + h - 8, 5, 8 + legBob, '#d97706');
  // head
  rect(ctx, sx + 5, sy + h - 40, w - 10, 16, '#fef3c7');
  // eyes
  rect(ctx, sx + 8, sy + h - 36, 3, 3, C.black);
  rect(ctx, sx + w - 12, sy + h - 36, 3, 3, C.black);
  // sneaky grin
  rect(ctx, sx + 9, sy + h - 28, 2, 2, C.black);
  rect(ctx, sx + w - 11, sy + h - 28, 2, 2, C.black);
  rect(ctx, sx + 11, sy + h - 26, w - 22, 2, C.black);
  // dressing bottle in hand (right side)
  rect(ctx, sx + w - 4, sy + h - 32, 4, 10, C.garlicWhite);
  rect(ctx, sx + w - 4, sy + h - 36, 3, 5, '#facc15'); // cap
  ctx.restore();
}

function drawChiliDemon(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  frame: number,
  t: number,
): void {
  const glow = Math.sin(t / 200) * 0.3 + 0.7;
  ctx.save();
  ctx.shadowColor = C.kebabOrange;
  ctx.shadowBlur = 10 * glow;

  // body — chili pepper shape
  const bx = sx + 4;
  const by = sy + 8;
  const bw = w - 8;
  const bh = h - 16;
  rect(ctx, bx, by, bw, bh, C.chiliRed);
  rect(ctx, bx + 2, by + 2, bw - 4, bh - 4, '#ef4444'); // highlight
  // stem on top
  rect(ctx, bx + bw / 2 - 2, by - 8, 4, 10, C.saladGreen);
  // horns (demon)
  rect(ctx, sx + 2, sy + 4, 5, 10, '#7f1d1d');
  rect(ctx, sx + w - 7, sy + 4, 5, 10, '#7f1d1d');
  rect(ctx, sx + 2, sy, 5, 5, C.chiliRed); // horn tip
  rect(ctx, sx + w - 7, sy, 5, 5, C.chiliRed);
  // eyes (glowing orange)
  const eyeGlow = frame % 2 === 0;
  rect(ctx, sx + 8, sy + 18, 6, 6, eyeGlow ? C.kebabOrange : C.sauceYellow);
  rect(ctx, sx + w - 14, sy + 18, 6, 6, eyeGlow ? C.kebabOrange : C.sauceYellow);
  // pupils
  rect(ctx, sx + 10, sy + 20, 2, 2, C.black);
  rect(ctx, sx + w - 12, sy + 20, 2, 2, C.black);
  // mouth (fangs)
  rect(ctx, sx + 9, sy + 28, w - 18, 4, C.black);
  rect(ctx, sx + 11, sy + 32, 4, 4, C.garlicWhite); // fang l
  rect(ctx, sx + w - 15, sy + 32, 4, 4, C.garlicWhite); // fang r
  // legs
  const legBob = frame % 2 === 0 ? 0 : 3;
  rect(ctx, sx + 6, sy + h - 8, 7, 8 - legBob, '#7f1d1d');
  rect(ctx, sx + w - 13, sy + h - 8, 7, 8 + legBob, '#7f1d1d');
  ctx.restore();
}

function drawPizzaScooter(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  direction: number,
  frame: number,
): void {
  ctx.save();
  if (direction < 0) {
    ctx.translate(sx + w / 2, 0);
    ctx.scale(-1, 1);
    ctx.translate(-(sx + w / 2), 0);
  }

  const wheelSpin = frame % 4;

  // wheels
  const wheelY = sy + h - 10;
  rect(ctx, sx + 4, wheelY, 14, 10, '#374151'); // rear wheel
  rect(ctx, sx + w - 18, wheelY, 14, 10, '#374151'); // front wheel
  // wheel spokes (animation)
  if (wheelSpin < 2) {
    rect(ctx, sx + 10, wheelY + 1, 2, 8, '#6b7280');
    rect(ctx, sx + w - 12, wheelY + 1, 2, 8, '#6b7280');
  } else {
    rect(ctx, sx + 5, wheelY + 4, 12, 2, '#6b7280');
    rect(ctx, sx + w - 17, wheelY + 4, 12, 2, '#6b7280');
  }

  // scooter body
  rect(ctx, sx + 6, sy + h - 24, w - 12, 16, '#f97316'); // orange scooter frame
  rect(ctx, sx + 8, sy + h - 26, w - 16, 4, '#ea580c'); // stripe

  // pizza box on back
  rect(ctx, sx + 4, sy + h - 38, 20, 16, '#fef3c7');
  rect(ctx, sx + 4, sy + h - 38, 20, 3, C.chiliRed); // pizza box lid
  rect(ctx, sx + 6, sy + h - 35, 16, 2, '#d97706'); // box detail

  // rider body
  rect(ctx, sx + w - 22, sy + 4, 16, 22, '#1d4ed8'); // blue jacket
  // head + helmet
  rect(ctx, sx + w - 22, sy - 4, 16, 12, '#374151'); // dark helmet
  rect(ctx, sx + w - 22, sy - 6, 16, 4, '#f97316'); // helmet stripe
  // visor
  rect(ctx, sx + w - 20, sy - 2, 12, 6, '#38bdf8');
  // exhaust puff
  ctx.globalAlpha = 0.4;
  rect(ctx, sx - 4, wheelY - 2, 8, 6, '#9ca3af');
  ctx.globalAlpha = 1;

  ctx.restore();
}

function drawBoss(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  enemy: Enemy,
  t: number,
): void {
  const bounce = Math.floor(Math.sin(t / 180) * 3);
  const phase2 = enemy.hp <= Math.floor(enemy.maxHp / 2);
  const phase3 = enemy.hp <= 3;
  const rage = enemy.animFrame >= 100 && enemy.animFrame < 130;

  ctx.save();
  ctx.shadowColor = rage ? '#ff0000' : phase2 ? '#f97316' : '#dc2626';
  ctx.shadowBlur = phase2 ? 22 : 14;

  // ── Animated flames on top ──
  for (let fi = 0; fi < 6; fi++) {
    const flicker = Math.sin(t / 90 + fi * 1.4) * 0.35 + 0.65;
    const fxOff = px(sx + 8 + fi * (w - 16) / 5);
    const fh = px(28 + Math.sin(t / 70 + fi) * 10);
    ctx.globalAlpha = flicker;
    rect(ctx, fxOff, sy + bounce - fh, 10, fh, '#dc2626');
    rect(ctx, fxOff + 2, sy + bounce - fh, 6, fh - 6, '#f97316');
    rect(ctx, fxOff + 3, sy + bounce - fh, 4, fh - 14, '#facc15');
    ctx.globalAlpha = 1;
  }

  // ── TOP BUN (dome) ──
  const topBunH = px(h * 0.35);
  const topBunY = sy + bounce;
  rect(ctx, sx + 6, topBunY + px(topBunH * 0.55), w - 12, px(topBunH * 0.45), '#b45309');
  rect(ctx, sx + 12, topBunY + px(topBunH * 0.30), w - 24, px(topBunH * 0.35), '#b45309');
  rect(ctx, sx + 20, topBunY + px(topBunH * 0.10), w - 40, px(topBunH * 0.28), '#b45309');
  rect(ctx, sx + 28, topBunY, w - 56, px(topBunH * 0.14), '#b45309');
  // Bun highlights
  rect(ctx, sx + 20, topBunY + px(topBunH * 0.10) + 2, w - 40, 6, '#ca8a04');
  rect(ctx, sx + 14, topBunY + px(topBunH * 0.32), w - 28, 8, '#d97706');
  // Sesame seeds
  ctx.fillStyle = '#fef9c3';
  const seeds: [number, number][] = [
    [0.18, 0.20], [0.38, 0.12], [0.58, 0.18], [0.75, 0.14],
    [0.25, 0.42], [0.50, 0.38], [0.70, 0.35], [0.42, 0.55],
  ];
  for (const [ox, oy] of seeds) {
    ctx.fillRect(px(sx + ox * w), px(topBunY + oy * topBunH), 8, 3);
  }

  // ── ONION ──
  const onionY = sy + topBunH + bounce;
  rect(ctx, sx + 2, onionY, w - 4, 10, '#7e22ce');
  rect(ctx, sx + 5, onionY + 1, w - 10, 4, '#a855f7');

  // ── TOMATO ──
  const tomatoY = onionY + 10;
  rect(ctx, sx + 2, tomatoY, w - 4, 12, '#dc2626');
  rect(ctx, sx + 5, tomatoY + 1, w - 10, 5, '#ef4444');
  for (let ti = 0; ti < 4; ti++) {
    rect(ctx, sx + 18 + ti * px(w * 0.2), tomatoY + 2, 7, 7, '#b91c1c');
  }

  // ── CHEESE ──
  const cheeseY = tomatoY + 12;
  rect(ctx, sx - 4, cheeseY, w + 8, 14, '#f59e0b');
  rect(ctx, sx - 2, cheeseY + 2, w + 4, 6, '#fbbf24');
  // Cheese drips
  for (let cd = 0; cd < 4; cd++) {
    const dripX = sx + 10 + cd * px(w * 0.25);
    rect(ctx, dripX, cheeseY + 14, 8, 10 + (cd % 2) * 4, '#f59e0b');
  }

  // ── MAIN PATTY (angry eyes here) ──
  const pattyY = cheeseY + 14;
  const pattyH = px(h * 0.24);
  rect(ctx, sx + 2, pattyY, w - 4, pattyH, phase2 ? '#5c1a0a' : '#7c2d12');
  rect(ctx, sx + 6, pattyY + 4, w - 12, 9, '#92350f');
  hline(ctx, sx + 8, sx + w - 8, pattyY + 16, '#6b2010', 3);
  hline(ctx, sx + 8, sx + w - 8, pattyY + 25, '#6b2010', 2);
  // Ketchup drips on patty
  rect(ctx, sx + 22, pattyY, 7, 14, '#dc2626');
  rect(ctx, sx + px(w * 0.5), pattyY, 6, 11, '#dc2626');
  rect(ctx, sx + px(w * 0.78), pattyY, 7, 13, '#dc2626');

  // ANGRY EYES
  const eyeY = pattyY + 8;
  const eyeW = px(w * 0.17);
  const eyeH = 16;
  rect(ctx, sx + px(w * 0.11), eyeY, eyeW, eyeH, C.white);
  rect(ctx, sx + px(w * 0.66), eyeY, eyeW, eyeH, C.white);
  rect(ctx, sx + px(w * 0.15), eyeY + 4, px(eyeW * 0.6), eyeH - 6, '#dc2626');
  rect(ctx, sx + px(w * 0.70), eyeY + 4, px(eyeW * 0.6), eyeH - 6, '#dc2626');
  // Pupils narrow to slits in rage
  if (rage || phase3) {
    rect(ctx, sx + px(w * 0.16), eyeY + 5, 4, eyeH - 8, '#1c0a02');
    rect(ctx, sx + px(w * 0.71), eyeY + 5, 4, eyeH - 8, '#1c0a02');
  }
  // Angry brows (thick V)
  rect(ctx, sx + px(w * 0.08), eyeY - 10, px(w * 0.13), 6, '#1c0a02');
  rect(ctx, sx + px(w * 0.16), eyeY - 6, px(w * 0.09), 6, '#1c0a02');
  rect(ctx, sx + px(w * 0.63), eyeY - 6, px(w * 0.09), 6, '#1c0a02');
  rect(ctx, sx + px(w * 0.72), eyeY - 10, px(w * 0.13), 6, '#1c0a02');

  // Angry mouth (snarl with teeth)
  const mouthY = pattyY + pattyH - 14;
  rect(ctx, sx + px(w * 0.18), mouthY, px(w * 0.64), 5, '#1c0a02');
  ctx.fillStyle = C.white;
  for (let tooth = 0; tooth < 6; tooth++) {
    ctx.fillRect(px(sx + px(w * 0.19) + tooth * px(w * 0.10)), mouthY - 8, px(w * 0.08), 9);
  }

  // Phase 2: cracks with fire glow
  if (phase2) {
    rect(ctx, sx + 30, pattyY + 5, 3, pattyH - 6, '#1c0a02');
    rect(ctx, sx + 33, pattyY + 18, 20, 3, '#1c0a02');
    rect(ctx, sx + px(w * 0.65), pattyY + 8, 3, pattyH - 10, '#1c0a02');
    ctx.globalAlpha = 0.5 + Math.sin(t / 120) * 0.2;
    rect(ctx, sx + 31, pattyY + 6, 1, pattyH - 8, '#f97316');
    rect(ctx, sx + px(w * 0.655), pattyY + 9, 1, pattyH - 12, '#f97316');
    ctx.globalAlpha = 1;
  }

  // ── LETTUCE (fringe at bottom of patty) ──
  const lettuceY = pattyY + pattyH;
  for (let li = 0; li < 11; li++) {
    const lx = sx + 2 + li * px((w - 4) / 10);
    const lh = li % 2 === 0 ? 20 : 13;
    rect(ctx, lx, lettuceY, px((w - 4) / 11) + 2, lh, '#16a34a');
    rect(ctx, lx + 1, lettuceY, px((w - 4) / 11), 4, '#22c55e');
  }

  // ── BOTTOM BUN ──
  const botBunY = sy + h - 22 + bounce;
  rect(ctx, sx + 2, botBunY, w - 4, 22, '#92400e');
  rect(ctx, sx + 6, botBunY + 2, w - 12, 7, '#a16207');
  rect(ctx, sx + 2, botBunY + 16, w - 4, 6, '#78350f');

  // ── RAGE FLASH ──
  if (rage) {
    ctx.save();
    ctx.globalAlpha = 0.25 + Math.sin(t / 40) * 0.15;
    rect(ctx, sx - 4, sy + bounce - 10, w + 8, h + 10, '#ff0000');
    ctx.restore();
  }

  ctx.restore();
}

// ─── COLLECTIBLES ─────────────────────────────────────────────────────────────

export function drawCollectible(
  ctx: CanvasRenderingContext2D,
  coll: Collectible,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;
  if (coll.collected) return;

  const sx = px(coll.x - camX);
  const sy = px(coll.y);
  const w = coll.width;
  const h = coll.height;
  const t = Date.now();
  const bob = Math.sin(t / 400 + coll.id) * 3;

  ctx.save();

  switch (coll.type) {
    case 'review':
      drawReviewStar(ctx, sx, sy + bob, w, h);
      break;
    case 'coin':
      drawKebabCoin(ctx, sx, sy + bob, w, h, t + coll.id * 100);
      break;
    case 'secretSauce':
      drawSecretSauce(ctx, sx, sy + bob, w, h);
      break;
  }

  ctx.restore();
}

function drawReviewStar(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
): void {
  // Gold shield-shaped badge with "5" and 3 stars
  const cx = sx + Math.floor(w / 2);

  ctx.save();
  ctx.shadowColor = C.gold;
  ctx.shadowBlur = 10;

  // Shield outer (gold)
  ctx.fillStyle = C.gold;
  ctx.beginPath();
  ctx.moveTo(cx - 9, sy);
  ctx.lineTo(cx + 9, sy);
  ctx.lineTo(cx + 9, sy + h - 8);
  ctx.quadraticCurveTo(cx + 9, sy + h, cx, sy + h);
  ctx.quadraticCurveTo(cx - 9, sy + h, cx - 9, sy + h - 8);
  ctx.closePath();
  ctx.fill();

  // Shield inner (darker gold)
  ctx.fillStyle = '#d97706';
  ctx.beginPath();
  ctx.moveTo(cx - 6, sy + 2);
  ctx.lineTo(cx + 6, sy + 2);
  ctx.lineTo(cx + 6, sy + h - 7);
  ctx.quadraticCurveTo(cx + 6, sy + h - 3, cx, sy + h - 3);
  ctx.quadraticCurveTo(cx - 6, sy + h - 3, cx - 6, sy + h - 7);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;

  // "5" number
  ctx.fillStyle = C.garlicWhite;
  ctx.font = 'bold 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('5', cx, sy + Math.floor(h * 0.52));

  // 3 stars below the number
  ctx.fillStyle = C.sauceYellow;
  ctx.font = '6px monospace';
  ctx.fillText('★★★', cx, sy + Math.floor(h * 0.78));
  ctx.textAlign = 'left';

  ctx.restore();
}

function drawKebabCoin(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  const cx = sx + w / 2;
  const cy = sy + h / 2;
  // squish to simulate spinning
  const squish = Math.abs(Math.cos(t / 300));
  const cw = Math.max(2, Math.floor((w - 4) * squish));
  const ch = h - 4;

  ctx.save();
  ctx.shadowColor = C.gold;
  ctx.shadowBlur = 6;
  // coin body
  rect(ctx, cx - cw / 2, cy - ch / 2, cw, ch, C.gold);
  if (cw > 4) {
    rect(ctx, cx - cw / 2 + 2, cy - ch / 2 + 2, cw - 4, ch - 4, '#fbbf24');
    // kebab symbol (K)
    ctx.fillStyle = C.brown;
    ctx.fillRect(Math.floor(cx - 2), Math.floor(cy - 4), 2, 8);
    ctx.fillRect(Math.floor(cx), Math.floor(cy - 4), 4, 2);
    ctx.fillRect(Math.floor(cx), Math.floor(cy - 1), 3, 2);
    ctx.fillRect(Math.floor(cx), Math.floor(cy + 2), 4, 2);
  }
  ctx.restore();
}

function drawSecretSauce(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
): void {
  // Brown scroll / rolled paper with a red wax seal
  const cx = sx + Math.floor(w / 2);

  ctx.save();
  ctx.shadowColor = '#92400e';
  ctx.shadowBlur = 8;

  // scroll body (parchment)
  rect(ctx, cx - 7, sy + 4, 14, h - 8, '#d6b88a');
  rect(ctx, cx - 6, sy + 5, 12, h - 10, '#e8d5a8'); // lighter centre

  // rolled top end
  rect(ctx, cx - 8, sy + 2, 16, 4, '#b8966a');
  rect(ctx, cx - 7, sy, 14, 3, '#d6b88a'); // top roll highlight

  // rolled bottom end
  rect(ctx, cx - 8, sy + h - 6, 16, 4, '#b8966a');
  rect(ctx, cx - 7, sy + h - 3, 14, 3, '#d6b88a');

  ctx.shadowBlur = 0;

  // text lines on scroll
  hline(ctx, cx - 5, cx + 5, sy + 9, '#a07040', 1);
  hline(ctx, cx - 5, cx + 5, sy + 12, '#a07040', 1);
  hline(ctx, cx - 5, cx + 5, sy + 15, '#a07040', 1);

  // red wax seal (circle with "S")
  ctx.save();
  ctx.shadowColor = '#dc2626';
  ctx.shadowBlur = 4;
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(cx, sy + Math.floor(h * 0.58), 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = '#fca5a5';
  ctx.font = 'bold 6px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('S', cx, sy + Math.floor(h * 0.58) + 2);
  ctx.textAlign = 'left';
  ctx.restore();

  ctx.restore();
}

// ─── POWERUP ITEMS ────────────────────────────────────────────────────────────

export function drawPowerupItem(
  ctx: CanvasRenderingContext2D,
  item: PowerupItem,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;
  if (item.collected) return;

  const sx = px(item.x - camX);
  const sy = px(item.y);
  const w = item.width;
  const h = item.height;
  const t = Date.now();
  const bob = Math.sin(t / 350 + item.id * 1.3) * 3;

  ctx.save();

  switch (item.type) {
    case 'shield':
      drawShieldItem(ctx, sx, sy + bob, w, h, t);
      break;
    case 'chili':
      drawChiliItem(ctx, sx, sy + bob, w, h, t);
      break;
    case 'mega':
      drawMegaItem(ctx, sx, sy + bob, w, h, t);
      break;
    case 'ayran':
      drawAyranItem(ctx, sx, sy + bob, w, h, t);
      break;
    case 'star': {
      const cx = sx + Math.floor(w / 2);
      const cy = sy + bob + Math.floor(h / 2);
      const pulse = Math.sin(t * 0.01) * 2;
      drawStarShape(ctx, cx, cy, 14 + pulse, 5, '#fbbf24');
      drawStarShape(ctx, cx, cy, 8 + pulse, 5, '#fef3c7');
      ctx.fillStyle = '#fbbf24';
      ctx.font = '8px "Courier New"';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('*', cx, cy + 18);
      ctx.textBaseline = 'alphabetic';
      break;
    }
  }

  ctx.restore();
}

function drawStarShape(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  points: number,
  color: string,
): void {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const radius = i % 2 === 0 ? r : r * 0.45;
    if (i === 0) ctx.moveTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
    else ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawShieldItem(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  // White squeeze bottle labeled "GARLIC SAUCE" (hvidløgsdressing)
  const pulse = Math.sin(t / 200) * 0.3 + 0.7;
  const cx = sx + Math.floor(w / 2);

  ctx.save();
  ctx.shadowColor = C.garlicWhite;
  ctx.shadowBlur = 12 * pulse;

  // bottle body (wide squeeze bottle, tapered bottom)
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(cx - 7, sy + 6);
  ctx.lineTo(cx + 7, sy + 6);
  ctx.lineTo(cx + 6, sy + h - 2);
  ctx.lineTo(cx - 6, sy + h - 2);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.stroke();

  // bottle shoulder (slightly narrower at top)
  rect(ctx, cx - 7, sy + 4, 14, 4, '#f1f5f9');

  // nozzle tip
  rect(ctx, cx - 3, sy, 6, 6, '#cbd5e1');
  rect(ctx, cx - 2, sy - 3, 4, 4, '#94a3b8'); // nozzle cap

  ctx.shadowBlur = 0;

  // green label band
  rect(ctx, cx - 6, sy + 10, 12, 14, '#16a34a');
  // "GARLIC" text on label
  ctx.fillStyle = C.garlicWhite;
  ctx.font = '4px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('GARLIC', cx, sy + 18);
  ctx.fillText('SAUCE', cx, sy + 22);
  ctx.textAlign = 'left';

  // bottle ribbing detail
  hline(ctx, cx - 6, cx + 6, sy + 26, '#e2e8f0', 1);
  hline(ctx, cx - 6, cx + 6, sy + 29, '#e2e8f0', 1);

  ctx.restore();
}

function drawChiliItem(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  const pulse = Math.sin(t / 150) * 0.4 + 0.6;
  ctx.save();
  ctx.shadowColor = C.chiliRed;
  ctx.shadowBlur = 12 * pulse;

  // chili pepper shape
  const cx = sx + w / 2;
  // stem
  rect(ctx, cx - 1, sy, 3, 6, C.saladGreen);
  rect(ctx, cx + 1, sy + 2, 5, 4, C.saladGreen); // curled stem
  // body
  ctx.fillStyle = C.chiliRed;
  ctx.beginPath();
  ctx.moveTo(cx - 4, sy + 6);
  ctx.lineTo(cx + 5, sy + 6);
  ctx.lineTo(cx + 8, sy + h - 4);
  ctx.lineTo(cx + 4, sy + h - 2);
  ctx.lineTo(cx, sy + h + 2);
  ctx.lineTo(cx - 4, sy + h - 2);
  ctx.lineTo(cx - 2, sy + h - 4);
  ctx.closePath();
  ctx.fill();
  // highlight
  ctx.fillStyle = '#f87171';
  ctx.fillRect(Math.floor(cx - 2), Math.floor(sy + 8), 3, Math.floor(h * 0.4));

  ctx.restore();
}

function drawMegaItem(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  const pulse = Math.sin(t / 180) * 0.3 + 0.7;
  ctx.save();
  ctx.shadowColor = C.sauceYellow;
  ctx.shadowBlur = 16 * pulse;

  // durum/wrap sandwich top view
  // bread (outer wrap)
  rect(ctx, sx + 2, sy + 4, w - 4, h - 8, '#d97706');
  rect(ctx, sx + 4, sy + 6, w - 8, h - 12, '#fbbf24');
  // filling layers
  rect(ctx, sx + 6, sy + 8, w - 12, 4, C.chiliRed); // meat
  rect(ctx, sx + 6, sy + 12, w - 12, 3, C.saladGreen); // salad
  rect(ctx, sx + 6, sy + 15, w - 12, 3, C.garlicWhite); // garlic sauce
  rect(ctx, sx + 6, sy + 18, w - 12, 4, '#d97706'); // bread end
  // sesame seeds on top
  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(sx + 8, sy + 6, 2, 1);
  ctx.fillRect(sx + 14, sy + 6, 2, 1);
  ctx.fillRect(sx + 20, sy + 6, 2, 1);
  // "MEGA" label
  ctx.fillStyle = C.chiliRed;
  ctx.font = 'bold 7px monospace';
  ctx.fillText('MEGA', sx + 3, sy + h - 2);

  ctx.restore();
}

function drawAyranItem(
  ctx: CanvasRenderingContext2D,
  sx: number,
  sy: number,
  w: number,
  h: number,
  t: number,
): void {
  const pulse = Math.sin(t / 220) * 0.2 + 0.8;
  ctx.save();
  ctx.shadowColor = C.neonBlue;
  ctx.shadowBlur = 10 * pulse;

  const cx = sx + w / 2;
  // can body
  rect(ctx, sx + 4, sy + 4, w - 8, h - 8, C.garlicWhite);
  // can top/bottom ribs
  rect(ctx, sx + 6, sy + 4, w - 12, 3, '#e2e8f0');
  rect(ctx, sx + 6, sy + h - 7, w - 12, 3, '#e2e8f0');
  // blue label stripe
  rect(ctx, sx + 4, sy + 12, w - 8, h - 24, C.neonBlue);
  // "AYRAN" text on label
  ctx.fillStyle = C.garlicWhite;
  ctx.font = 'bold 6px monospace';
  ctx.fillText('AYRAN', sx + 5, sy + 21);
  // can tab on top
  rect(ctx, cx - 3, sy + 2, 6, 3, '#9ca3af');
  rect(ctx, cx - 1, sy, 2, 4, '#6b7280');

  ctx.restore();
}

// ─── PLATFORMS ────────────────────────────────────────────────────────────────

export function drawPlatform(
  ctx: CanvasRenderingContext2D,
  plat: Platform,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;
  const sx = px(plat.x - camX);
  const sy = px(plat.y);
  const w = plat.width;
  const h = plat.height;

  switch (plat.type) {
    case 'ground': {
      // asphalt body
      rect(ctx, sx, sy, w, h, C.asphalt);
      // lighter top layer
      rect(ctx, sx, sy, w, 4, C.streetGray);
      // bright top edge line
      hline(ctx, sx, sx + w, sy, C.gray, 1);
      // texture dots (random-ish but deterministic)
      ctx.fillStyle = '#374151';
      for (let i = 0; i < Math.floor(w / 16); i++) {
        ctx.fillRect(sx + 6 + i * 16, sy + 8, 3, 2);
        ctx.fillRect(sx + 12 + i * 16, sy + 14, 2, 2);
      }
      break;
    }
    case 'platform': {
      // wooden platform
      rect(ctx, sx, sy, w, h, C.brown);
      // wood grain lines
      rect(ctx, sx, sy, w, 4, '#b45309'); // top plank
      hline(ctx, sx, sx + w, sy, '#fef3c7', 1); // bright top edge
      // plank gaps
      ctx.fillStyle = '#78350f';
      for (let i = 0; i < Math.floor(w / 20); i++) {
        ctx.fillRect(sx + 19 + i * 20, sy + 1, 1, h - 1);
      }
      // left/right end caps
      rect(ctx, sx, sy, 3, h, '#78350f');
      rect(ctx, sx + w - 3, sy, 3, h, '#78350f');
      break;
    }
    case 'hazard': {
      // burning/lava platform
      const t = Date.now();
      rect(ctx, sx, sy, w, h, '#7f1d1d');
      rect(ctx, sx, sy, w, 3, C.chiliRed);
      // animated flame pixels along the top
      ctx.fillStyle = C.kebabOrange;
      for (let i = 0; i < Math.floor(w / 8); i++) {
        const flicker = Math.sin(t / 100 + i * 0.7) > 0;
        const fh = flicker ? 6 : 4;
        ctx.fillRect(sx + i * 8, sy - fh + 2, 6, fh);
      }
      ctx.fillStyle = C.sauceYellow;
      for (let i = 0; i < Math.floor(w / 12); i++) {
        const flicker = Math.sin(t / 80 + i * 1.1) > 0;
        const fh = flicker ? 4 : 2;
        ctx.fillRect(sx + 2 + i * 12, sy - fh + 2, 3, fh);
      }
      // glow
      ctx.save();
      ctx.globalAlpha = 0.15;
      ctx.fillStyle = C.chiliRed;
      ctx.fillRect(sx, sy - 8, w, 10);
      ctx.restore();
      break;
    }
  }
}

// ─── BACKGROUND ───────────────────────────────────────────────────────────────

export function drawBackground(
  ctx: CanvasRenderingContext2D,
  theme: LevelTheme,
  camX: number,
  levelWidth: number,
): void {
  ctx.imageSmoothingEnabled = false;

  switch (theme) {
    case 'street':
      drawStreetBackground(ctx, camX, levelWidth);
      break;
    case 'kitchen':
      drawKitchenBackground(ctx, camX, levelWidth);
      break;
    case 'night':
      drawNightBackground(ctx, camX, levelWidth);
      break;
  }
}

function drawStreetBackground(
  ctx: CanvasRenderingContext2D,
  camX: number,
  levelWidth: number,
): void {
  const t = Date.now();

  // sky gradient (dark navy night)
  rect(ctx, 0, 0, GAME_WIDTH, GAME_HEIGHT, C.darkNavy);
  // moon
  rect(ctx, GAME_WIDTH - 80, 20, 24, 24, '#fef9c3');
  rect(ctx, GAME_WIDTH - 76, 24, 16, 16, '#fef3c7');
  // stars (static — pixel dots)
  ctx.fillStyle = '#e2e8f0';
  const stars = [
    [30, 15], [80, 40], [150, 10], [220, 30], [310, 12], [400, 45],
    [500, 20], [600, 35], [700, 8], [820, 28], [870, 50], [920, 15],
  ];
  for (const [sx2, sy2] of stars) {
    ctx.fillRect(sx2, sy2, 2, 2);
  }

  // ── layer 1: far buildings (0.15x parallax) ──
  const p1off = Math.floor(camX * 0.15) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p1off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawBuildingSkyline(ctx, bx, 80, GAME_WIDTH, 250, '#172554');
  }
  ctx.restore();

  // ── layer 2: mid buildings (0.35x parallax) ──
  const p2off = Math.floor(camX * 0.35) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p2off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawBuildingMid(ctx, bx, 160, GAME_WIDTH, t);
  }
  ctx.restore();

  // ── layer 3: street level facades (0.65x parallax) ──
  const p3off = Math.floor(camX * 0.65) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p3off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawStreetFacades(ctx, bx, t);
  }
  ctx.restore();
}

function drawBuildingSkyline(
  ctx: CanvasRenderingContext2D,
  bx: number,
  baseY: number,
  width: number,
  height: number,
  color: string,
): void {
  const buildings = [
    { x: 0, w: 60, h: 120 },
    { x: 70, w: 80, h: 160 },
    { x: 160, w: 50, h: 100 },
    { x: 220, w: 100, h: 200 },
    { x: 330, w: 60, h: 140 },
    { x: 400, w: 90, h: 180 },
    { x: 500, w: 70, h: 120 },
    { x: 580, w: 110, h: 220 },
    { x: 700, w: 65, h: 130 },
    { x: 775, w: 85, h: 170 },
    { x: 870, w: 50, h: 110 },
    { x: 930, w: 70, h: 150 },
  ];
  for (const b of buildings) {
    rect(ctx, bx + b.x, baseY + height - b.h, b.w, b.h, color);
  }
}

function drawBuildingMid(
  ctx: CanvasRenderingContext2D,
  bx: number,
  baseY: number,
  width: number,
  t: number,
): void {
  const color = '#1e3a5f';
  const buildings = [
    { x: 10, w: 70, h: 100 },
    { x: 95, w: 55, h: 80 },
    { x: 165, w: 90, h: 130 },
    { x: 270, w: 60, h: 90 },
    { x: 345, w: 80, h: 110 },
    { x: 440, w: 100, h: 150 },
    { x: 555, w: 70, h: 100 },
    { x: 640, w: 85, h: 120 },
    { x: 740, w: 60, h: 80 },
    { x: 815, w: 95, h: 140 },
    { x: 925, w: 55, h: 90 },
  ];

  for (const b of buildings) {
    rect(ctx, bx + b.x, baseY + 260 - b.h, b.w, b.h, color);
    // windows (blinking lights)
    for (let wx = b.x + 8; wx < b.x + b.w - 8; wx += 14) {
      for (let wy = baseY + 260 - b.h + 8; wy < baseY + 260 - 10; wy += 16) {
        const lit = Math.sin(t / 2000 + wx * 0.3 + wy * 0.2) > 0.1;
        if (lit) {
          rect(ctx, bx + wx, wy, 8, 8, C.windowBlue);
        } else {
          rect(ctx, bx + wx, wy, 8, 8, '#1f2937');
        }
      }
    }
  }
}

// ─── SHOP FACADE HELPER ───────────────────────────────────────────────────────

function drawShopFacade(
  ctx: CanvasRenderingContext2D,
  x: number,
  baseY: number,
  name: string,
  color: string,
  signColor: string,
  width: number = 120,
): void {
  const shopH = Math.floor(80 + name.length * 3);

  // Building body
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x), baseY - shopH, width, shopH);

  // Darker side shading
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(Math.floor(x) + width - 10, baseY - shopH, 10, shopH);

  // Sign background
  ctx.fillStyle = signColor;
  ctx.fillRect(Math.floor(x) + 4, baseY - shopH + 10, width - 8, 24);

  // Sign text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 10px "Courier New"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(name, Math.floor(x) + width / 2, baseY - shopH + 22);

  // Reset baselines
  ctx.textBaseline = 'alphabetic';

  // Door
  ctx.fillStyle = '#1a1a2e';
  ctx.fillRect(Math.floor(x) + Math.floor(width / 2) - 10, baseY - 40, 20, 40);

  // Windows
  ctx.fillStyle = 'rgba(255, 200, 100, 0.6)';
  ctx.fillRect(Math.floor(x) + 8, baseY - shopH + 45, 30, 24);
  ctx.fillRect(Math.floor(x) + width - 38, baseY - shopH + 45, 30, 24);
}

function drawStreetFacades(
  ctx: CanvasRenderingContext2D,
  bx: number,
  t: number,
): void {
  const groundY = 350;

  // ── Frederikssundsvej / Brønshøj real shops (layer 3, 0.65x parallax) ──

  // KEBAB KONGEN — hero shop, orange/red, neon sign
  drawShopFacade(ctx, bx + 20, groundY, 'KEBAB KONGEN', '#374151', C.kebabOrange, 160);
  // Neon KEBAB KONGEN sign (blinking), inside the facade
  const kebabOn = Math.sin(t / 700) > 0;
  ctx.save();
  ctx.shadowColor = C.kebabOrange;
  ctx.shadowBlur = kebabOn ? 16 : 0;
  ctx.fillStyle = kebabOn ? C.kebabOrange : '#78350f';
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('GRILL · 24H', bx + 28, groundY - 54);
  ctx.restore();
  // rotating meat silhouette in left window
  rect(ctx, bx + 36, groundY - 100, 12, 24, '#92400e');

  // ZEYNOS KEBAB — orange neon, rival kebab
  drawShopFacade(ctx, bx + 200, groundY, 'ZEYNOS KEBAB', '#7c2d12', '#f97316', 130);
  const zeynoOn = Math.sin(t / 550 + 3) > -0.1;
  ctx.save();
  ctx.shadowColor = C.kebabOrange;
  ctx.shadowBlur = zeynoOn ? 14 : 0;
  ctx.fillStyle = zeynoOn ? C.kebabOrange : '#78350f';
  ctx.font = '6px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('EST. 1998', bx + 208, groundY - 48);
  ctx.restore();
  // warm grill glow in window
  ctx.save();
  ctx.globalAlpha = 0.3 + Math.sin(t / 400 + 1) * 0.15;
  ctx.fillStyle = '#f97316';
  ctx.fillRect(bx + 208, groundY - 100, 30, 24);
  ctx.restore();

  // PIZZA PALACE — red rival sign, enemy spawn point flavour
  drawShopFacade(ctx, bx + 355, groundY, 'PIZZA PALACE', '#991b1b', '#dc2626', 115);
  // Enemy origin marker — skull above door
  ctx.fillStyle = '#f87171';
  ctx.font = '9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('!!!', bx + 355 + 57, groundY - 48);
  // Pizza icon in window
  ctx.fillStyle = '#fbbf24';
  ctx.font = '9px monospace';
  ctx.fillText('O', bx + 369, groundY - 75);

  // NETTO — yellow/red supermarket, wide
  const nettoW = 140;
  ctx.fillStyle = '#b45309';
  ctx.fillRect(bx + 490, groundY - 110, nettoW, 110);
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(bx + 490, groundY - 118, nettoW, 12);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 18px "Courier New"';
  ctx.textAlign = 'center';
  ctx.fillText('NETTO', bx + 490 + nettoW / 2, groundY - 106);
  // N logo block
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(bx + 490 + nettoW / 2 - 14, groundY - 95, 28, 20);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 14px "Courier New"';
  ctx.fillText('N', bx + 490 + nettoW / 2, groundY - 80);
  // automatic door
  ctx.fillStyle = '#b8c400';
  ctx.fillRect(bx + 540, groundY - 55, 30, 55);
  ctx.fillStyle = '#e5f500';
  ctx.fillRect(bx + 542, groundY - 53, 26, 51);

  // HAJI FRISØR — pink/purple barber pole
  drawShopFacade(ctx, bx + 655, groundY, 'HAJI FRISØR', '#5b21b6', '#ec4899', 110);
  const hajiOn = Math.sin(t / 480 + 5) > 0;
  ctx.save();
  ctx.shadowColor = C.neonPink;
  ctx.shadowBlur = hajiOn ? 10 : 0;
  ctx.fillStyle = hajiOn ? '#f9a8d4' : '#831843';
  ctx.font = '6px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('& BARBER', bx + 663, groundY - 44);
  ctx.restore();
  // Barber pole stripes
  for (let s = 0; s < 4; s++) {
    const stripeY = ((t / 60 + s * 10) % 40);
    ctx.fillStyle = s % 2 === 0 ? '#ec4899' : '#ffffff';
    ctx.fillRect(bx + 648, groundY - 60 + Math.floor(stripeY), 7, 10);
  }

  // MOBILKLINIK — white/blue, small electronics shop
  drawShopFacade(ctx, bx + 790, groundY, 'MOBILKLINIK', '#1e3a5f', '#38bdf8', 120);
  // Phone icon in sign
  ctx.fillStyle = '#ffffff';
  ctx.font = '8px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('[TEL]', bx + 798, groundY - 52);
  // Repair tools
  ctx.fillStyle = '#38bdf8';
  ctx.fillRect(bx + 810, groundY - 78, 2, 14);
  ctx.fillRect(bx + 814, groundY - 78, 6, 4);

  // FALAFEL BAREN — green, steam from grill
  drawShopFacade(ctx, bx + 935, groundY, 'FALAFEL BAREN', '#14532d', '#22c55e', 135);
  const falafelOn = Math.sin(t / 700 + 7) > 0;
  ctx.save();
  ctx.shadowColor = C.saladGreen;
  ctx.shadowBlur = falafelOn ? 12 : 0;
  ctx.fillStyle = falafelOn ? C.saladGreen : '#14532d';
  ctx.font = '6px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FRISK · HALAL', bx + 943, groundY - 44);
  ctx.restore();
  // Steam wisps from cooking
  for (let s2 = 0; s2 < 3; s2++) {
    const steamY2 = ((t / 18 + s2 * 18) % 36);
    ctx.save();
    ctx.globalAlpha = 0.3 - steamY2 / 120;
    ctx.fillStyle = C.garlicWhite;
    ctx.fillRect(bx + 948 + s2 * 16, groundY - 112 - Math.floor(steamY2), 4, 8);
    ctx.restore();
  }

  // BRØNSHØJ BAGER — brown/yellow, bakery
  drawShopFacade(ctx, bx + 1095, groundY, 'BRØNSHØJ BAGER', '#78350f', '#fbbf24', 155);
  ctx.fillStyle = '#fbbf24';
  ctx.font = '6px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('FRISKBAGT DAGLIGT', bx + 1100, groundY - 44);
  // Bread loaf in window
  ctx.fillStyle = '#d97706';
  ctx.fillRect(bx + 1108, groundY - 82, 18, 12);
  ctx.fillStyle = '#fbbf24';
  ctx.fillRect(bx + 1110, groundY - 84, 14, 8);

  // SHAWARMA CITY — orange rival kebab, further along
  drawShopFacade(ctx, bx + 1275, groundY, 'SHAWARMA CITY', '#7c2d12', '#f97316', 145);
  const shawOn = Math.sin(t / 620 + 9) > 0;
  ctx.save();
  ctx.shadowColor = '#f97316';
  ctx.shadowBlur = shawOn ? 14 : 0;
  ctx.fillStyle = shawOn ? '#f97316' : '#78350f';
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('BEST IN DK', bx + 1282, groundY - 44);
  ctx.restore();
  // Rival neon in window
  ctx.save();
  ctx.globalAlpha = 0.4 + Math.sin(t / 350 + 2) * 0.3;
  ctx.fillStyle = '#f97316';
  ctx.fillRect(bx + 1283, groundY - 90, 28, 22);
  ctx.restore();

  // ── Street furniture ──

  // Bus stop (bus 5C/13 fra Frederikssundsvej)
  rect(ctx, bx + 110, groundY - 90, 48, 90, '#1f2937');
  rect(ctx, bx + 110, groundY - 94, 48, 6, '#374151');
  rect(ctx, bx + 112, groundY - 88, 44, 60, '#1d4ed8');
  rect(ctx, bx + 114, groundY - 86, 40, 56, '#1e3a5f');
  ctx.fillStyle = C.sauceYellow;
  ctx.font = 'bold 12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('5C', bx + 122, groundY - 60);
  ctx.font = '7px monospace';
  ctx.fillText('FREDERIKSSUNDSVEJ', bx + 112, groundY - 40);

  // Parked bicycle
  rect(ctx, bx + 760, groundY - 24, 40, 4, '#6b7280');
  rect(ctx, bx + 760, groundY - 24, 4, 24, '#6b7280');
  rect(ctx, bx + 796, groundY - 24, 4, 24, '#6b7280');
  rect(ctx, bx + 760, groundY - 24, 40, 2, '#9ca3af');
  rect(ctx, bx + 770, groundY - 34, 20, 2, '#4b5563');
  rect(ctx, bx + 778, groundY - 34, 2, 10, '#4b5563');

  // Scooters parked
  rect(ctx, bx + 630, groundY - 20, 36, 8, C.kebabOrange);
  rect(ctx, bx + 630, groundY - 28, 12, 10, '#374151');
  rect(ctx, bx + 636, groundY, 8, 6, '#374151');
  rect(ctx, bx + 650, groundY, 8, 6, '#374151');

  rect(ctx, bx + 1430, groundY - 20, 36, 8, C.neonPink);
  rect(ctx, bx + 1430, groundY - 28, 12, 10, '#374151');
  rect(ctx, bx + 1436, groundY, 8, 6, '#374151');
  rect(ctx, bx + 1450, groundY, 8, 6, '#374151');

  // Litter bin
  rect(ctx, bx + 550, groundY - 28, 14, 28, '#374151');
  rect(ctx, bx + 550, groundY - 32, 14, 6, '#4b5563');
  ctx.fillStyle = '#6b7280';
  ctx.font = '5px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SKR', bx + 557, groundY - 14);
}

function drawKitchenBackground(
  ctx: CanvasRenderingContext2D,
  camX: number,
  levelWidth: number,
): void {
  const t = Date.now();
  // warm kitchen fill
  rect(ctx, 0, 0, GAME_WIDTH, GAME_HEIGHT, '#1c0a00');
  // warm ambient glow from above
  ctx.save();
  ctx.globalAlpha = 0.25;
  rect(ctx, 0, 0, GAME_WIDTH, 200, '#f97316');
  ctx.restore();

  // ── layer 1: far wall tiles (0.1x parallax) ──
  const p1off = Math.floor(camX * 0.1) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p1off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    // tile wall
    ctx.fillStyle = '#374151';
    ctx.fillRect(bx, 40, GAME_WIDTH, 300);
    ctx.fillStyle = '#4b5563';
    for (let tx = 0; tx < GAME_WIDTH; tx += 32) {
      for (let ty = 40; ty < 340; ty += 20) {
        ctx.fillRect(bx + tx, ty, 31, 19);
      }
    }
    ctx.fillStyle = '#1f2937';
    for (let tx = 0; tx < GAME_WIDTH; tx += 32) {
      ctx.fillRect(bx + tx, 40, 1, 300);
    }
    for (let ty = 40; ty < 340; ty += 20) {
      ctx.fillRect(bx, ty, GAME_WIDTH, 1);
    }
  }
  ctx.restore();

  // ── layer 2: kitchen equipment (0.4x parallax) ──
  const p2off = Math.floor(camX * 0.4) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p2off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawKitchenEquipment(ctx, bx, t);
  }
  ctx.restore();

  // ── layer 3: foreground counters (0.7x parallax) ──
  const p3off = Math.floor(camX * 0.7) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p3off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawKitchenCounters(ctx, bx, t);
  }
  ctx.restore();
}

function drawKitchenEquipment(
  ctx: CanvasRenderingContext2D,
  bx: number,
  t: number,
): void {
  const groundY = 350;

  // large grill plate
  rect(ctx, bx + 60, groundY - 60, 140, 50, '#374151');
  rect(ctx, bx + 64, groundY - 56, 132, 42, '#4b5563');
  // grill grates
  for (let g = 0; g < 7; g++) {
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(bx + 66, groundY - 54 + g * 6, 128, 2);
  }
  // heat glow
  ctx.save();
  ctx.globalAlpha = 0.3 + Math.sin(t / 300) * 0.1;
  ctx.fillStyle = C.chiliRed;
  ctx.fillRect(bx + 64, groundY - 56, 132, 42);
  ctx.restore();
  // steam wisps
  for (let s = 0; s < 4; s++) {
    const steamX = bx + 80 + s * 26;
    const steamY = groundY - 60 - (((t / 20 + s * 40) % 60));
    ctx.save();
    ctx.globalAlpha = 0.25 - ((t / 20 + s * 40) % 60) / 240;
    ctx.fillStyle = C.garlicWhite;
    ctx.fillRect(Math.floor(steamX), Math.floor(steamY), 6, 10);
    ctx.restore();
  }

  // hanging lamps
  for (let l = 0; l < 3; l++) {
    const lx = bx + 100 + l * 280;
    const warmLight = Math.sin(t / 800 + l) * 0.1 + 0.9;
    ctx.save();
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 18 * warmLight;
    // lamp housing
    rect(ctx, lx, 60, 30, 16, '#374151');
    // lamp bulb glow
    ctx.globalAlpha = warmLight;
    rect(ctx, lx + 4, 72, 22, 8, '#fef3c7');
    ctx.restore();
    // lamp cord
    rect(ctx, lx + 14, 0, 2, 60, '#1f2937');
    // light cone
    ctx.save();
    ctx.globalAlpha = 0.06 * warmLight;
    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.moveTo(lx + 6, 78);
    ctx.lineTo(lx - 60, groundY);
    ctx.lineTo(lx + 90, groundY);
    ctx.lineTo(lx + 24, 78);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // meat skewer hanging (doner)
  rect(ctx, bx + 350, 80, 12, 260, '#92400e');
  for (let sl = 0; sl < 8; sl++) {
    rect(ctx, bx + 344, 90 + sl * 28, 24, 20, '#d97706');
    rect(ctx, bx + 346, 92 + sl * 28, 20, 16, '#b45309');
  }
  // rotation anim
  ctx.save();
  ctx.globalAlpha = 0.5;
  rect(ctx, bx + 342, 80, 2, 260, '#78350f');
  ctx.restore();

  // extraction fan on wall
  rect(ctx, bx + 700, 100, 80, 50, '#374151');
  rect(ctx, bx + 704, 104, 72, 42, '#1f2937');
  // fan blades
  ctx.save();
  ctx.translate(bx + 740, 125);
  const fanAngle = (t / 80) % (Math.PI * 2);
  for (let b2 = 0; b2 < 4; b2++) {
    ctx.save();
    ctx.rotate(fanAngle + (b2 * Math.PI) / 2);
    ctx.fillStyle = '#4b5563';
    ctx.fillRect(-16, -4, 16, 8);
    ctx.restore();
  }
  ctx.restore();

  // ── MEGABURGER INC. corporate sign — sinister boss branding ──
  const bgX = bx;
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(bgX + 300, 80, 200, 40);
  // Red border pulse
  ctx.save();
  ctx.globalAlpha = 0.4 + Math.sin(t / 400) * 0.3;
  ctx.strokeStyle = '#7f1d1d';
  ctx.lineWidth = 3;
  ctx.strokeRect(bgX + 300, 80, 200, 40);
  ctx.restore();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 14px "Courier New"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('MEGABURGER INC.', bgX + 400, 100);
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 9px "Courier New"';
  ctx.fillText('© WORLDDOMINATION', bgX + 400, 116);
  ctx.textBaseline = 'alphabetic';
  // Small skull icon left of sign
  ctx.fillStyle = '#f87171';
  ctx.font = '12px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('!', bgX + 282, 108);
  ctx.fillText('!', bgX + 506, 108);
}

function drawKitchenCounters(
  ctx: CanvasRenderingContext2D,
  bx: number,
  t: number,
): void {
  const groundY = 350;

  // counter top
  rect(ctx, bx, groundY - 32, GAME_WIDTH, 6, '#6b7280');
  rect(ctx, bx, groundY - 26, GAME_WIDTH, 26, '#374151');

  // pots and pans
  const pots = [
    { x: 80, color: '#4b5563' },
    { x: 200, color: '#374151' },
    { x: 500, color: '#4b5563' },
    { x: 700, color: '#374151' },
  ];
  for (const pot of pots) {
    rect(ctx, bx + pot.x, groundY - 58, 44, 30, pot.color);
    rect(ctx, bx + pot.x + 2, groundY - 56, 40, 26, '#1f2937');
    // steam
    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = C.garlicWhite;
    ctx.fillRect(bx + pot.x + 14, groundY - 66 - ((t / 15 + pot.x) % 20), 4, 10);
    ctx.fillRect(bx + pot.x + 24, groundY - 62 - ((t / 15 + pot.x + 8) % 20), 4, 10);
    ctx.restore();
    // handle
    rect(ctx, bx + pot.x - 6, groundY - 50, 8, 4, '#6b7280');
    rect(ctx, bx + pot.x + 44, groundY - 50, 8, 4, '#6b7280');
  }
}

function drawNightBackground(
  ctx: CanvasRenderingContext2D,
  camX: number,
  levelWidth: number,
): void {
  const t = Date.now();

  // very dark sky
  rect(ctx, 0, 0, GAME_WIDTH, GAME_HEIGHT, '#060b14');

  // ── layer 1: very far (0.1x) ──
  const p1off = Math.floor(camX * 0.1) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p1off, 0);
  for (let rep = 0; rep < 3; rep++) {
    drawBuildingSkyline(ctx, rep * GAME_WIDTH, 60, GAME_WIDTH, 260, '#0f172a');
  }
  ctx.restore();

  // ── layer 2: mid buildings with neon (0.3x) ──
  const p2off = Math.floor(camX * 0.3) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p2off, 0);
  for (let rep = 0; rep < 3; rep++) {
    const bx = rep * GAME_WIDTH;
    drawBuildingMid(ctx, bx, 120, GAME_WIDTH, t);
    // neon sign reflections on wet ground (faint)
    ctx.save();
    ctx.globalAlpha = 0.08;
    for (let ns = 0; ns < 4; ns++) {
      ctx.fillStyle = ns % 2 === 0 ? C.neonPink : C.neonBlue;
      ctx.fillRect(bx + ns * 250, 360, 100, 80);
    }
    ctx.restore();
  }
  ctx.restore();

  // rain reflections on ground
  const groundY = 380;
  ctx.save();
  ctx.globalAlpha = 0.15;
  for (let r = 0; r < 12; r++) {
    const rx = (r * 83 - Math.floor(camX * 0.5)) % GAME_WIDTH;
    const rcolor = r % 3 === 0 ? C.neonPink : r % 3 === 1 ? C.neonBlue : C.kebabOrange;
    ctx.fillStyle = rcolor;
    ctx.fillRect(rx < 0 ? rx + GAME_WIDTH : rx, groundY, 60, 6);
  }
  ctx.restore();

  // ── layer 3: street facades (0.7x) ──
  const p3off = Math.floor(camX * 0.7) % GAME_WIDTH;
  ctx.save();
  ctx.translate(-p3off, 0);
  for (let rep = 0; rep < 3; rep++) {
    drawStreetFacades(ctx, rep * GAME_WIDTH, t);
    // extra night: scooter headlights blinking
    const bx2 = rep * GAME_WIDTH;
    ctx.save();
    const headlightOn = Math.sin(t / 400 + rep) > 0;
    ctx.shadowColor = C.sauceYellow;
    ctx.shadowBlur = headlightOn ? 18 : 0;
    ctx.fillStyle = headlightOn ? C.sauceYellow : '#ca8a04';
    ctx.fillRect(bx2 + 620, 320, 6, 4);
    ctx.restore();

    // ── blinking neon signs in night (screen-space anchored to layer 3) ──
    const blinkA = Math.floor(Date.now() / 800) % 2 === 0;
    const blinkB = Math.floor(Date.now() / 1200) % 2 === 0;

    if (blinkA) {
      ctx.save();
      ctx.shadowColor = '#ec4899';
      ctx.shadowBlur = 18;
      ctx.fillStyle = '#ec4899';
      ctx.font = 'bold 12px "Courier New"';
      ctx.textAlign = 'left';
      ctx.fillText('NATMAD', bx2 + 28, 310);
      ctx.restore();
    } else {
      ctx.fillStyle = '#4c0519';
      ctx.font = 'bold 12px "Courier New"';
      ctx.textAlign = 'left';
      ctx.fillText('NATMAD', bx2 + 28, 310);
    }

    if (blinkB) {
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 16;
      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 12px "Courier New"';
      ctx.textAlign = 'left';
      ctx.fillText('24/7', bx2 + 154, 310);
      ctx.restore();
    } else {
      ctx.fillStyle = '#082f49';
      ctx.font = 'bold 12px "Courier New"';
      ctx.textAlign = 'left';
      ctx.fillText('24/7', bx2 + 154, 310);
    }

    // Extra: ÅBEN sign blinks out of phase
    const blinkC = Math.floor(Date.now() / 950) % 3 !== 0;
    if (blinkC) {
      ctx.save();
      ctx.shadowColor = C.saladGreen;
      ctx.shadowBlur = 12;
      ctx.fillStyle = C.saladGreen;
      ctx.font = 'bold 10px "Courier New"';
      ctx.textAlign = 'left';
      ctx.fillText('ÅBEN', bx2 + 660, 308);
      ctx.restore();
    }
  }
  ctx.restore();

  // blinking neon on-screen overlay strips (purely decorative, screen-space)
  ctx.save();
  const strip1 = Math.sin(t / 600) > 0.3;
  if (strip1) {
    ctx.globalAlpha = 0.04;
    ctx.fillStyle = C.neonPink;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
  }
  ctx.restore();
}

// ─── EASTER EGGS ──────────────────────────────────────────────────────────────

export function drawEasterEgg(
  ctx: CanvasRenderingContext2D,
  type: 'yasin-wink' | 'kebab-rain' | 'secret',
  x: number,
  y: number,
): void {
  ctx.save();
  ctx.imageSmoothingEnabled = false;

  if (type === 'yasin-wink') {
    // Speech bubble
    const bubbleW = 80;
    const bubbleH = 32;
    const bx = Math.floor(x);
    const by = Math.floor(y - bubbleH - 12);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(bx, by, bubbleW, bubbleH);
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bubbleW, bubbleH);
    // Bubble tail pointing down-left
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(bx + 14, by + bubbleH);
    ctx.lineTo(bx + 6, by + bubbleH + 10);
    ctx.lineTo(bx + 26, by + bubbleH);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(bx + 14, by + bubbleH);
    ctx.lineTo(bx + 6, by + bubbleH + 10);
    ctx.moveTo(bx + 6, by + bubbleH + 10);
    ctx.lineTo(bx + 26, by + bubbleH);
    ctx.stroke();
    // Winking face text
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 11px "Courier New"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(';)', bx + bubbleW / 2, by + bubbleH / 2 - 3);
    ctx.font = '7px "Courier New"';
    ctx.fillStyle = '#374151';
    ctx.fillText('YASIN SER DIG', bx + bubbleW / 2, by + bubbleH / 2 + 8);
    ctx.textBaseline = 'alphabetic';

    // Mini Yasin head below bubble
    const hx = Math.floor(x) + 2;
    const hy = Math.floor(y) - 10;
    ctx.fillStyle = '#92400e';
    ctx.fillRect(hx, hy - 14, 18, 14);
    // hair
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(hx, hy - 14, 18, 4);
    // wink: one eye closed, one open
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(hx + 3, hy - 9, 3, 3);
    ctx.fillStyle = '#000000';
    ctx.fillRect(hx + 4, hy - 8, 2, 2);
    // winking eye (line)
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy - 8);
    ctx.lineTo(hx + 14, hy - 8);
    ctx.stroke();
    // beard
    ctx.fillStyle = '#1c1917';
    ctx.fillRect(hx, hy - 6, 18, 6);
  }

  if (type === 'kebab-rain') {
    // Shower of tiny kebab icons falling
    const now = Date.now();
    for (let i = 0; i < 8; i++) {
      const kx = Math.floor(x + ((now / 4 + i * 37) % 160) - 80);
      const ky = Math.floor(y + ((now / 3 + i * 53) % 120));
      // Tiny kebab wrap
      ctx.fillStyle = '#f97316';
      ctx.fillRect(kx, ky, 6, 10);
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(kx + 1, ky + 1, 4, 4);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(kx + 1, ky + 5, 4, 2);
    }
  }

  if (type === 'secret') {
    // Pixel art hidden door plaque
    const px2 = Math.floor(x);
    const py2 = Math.floor(y);
    // Dark plaque background
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(px2, py2, 100, 22);
    ctx.fillStyle = '#fbbf24';
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#fbbf24';
    ctx.strokeRect(px2, py2, 100, 22);
    // Arrow + text
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 9px "Courier New"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SKJULT RUM ->', px2 + 50, py2 + 11);
    ctx.textBaseline = 'alphabetic';
    // Blinking glow
    const blink = Math.floor(Date.now() / 600) % 2 === 0;
    if (blink) {
      ctx.save();
      ctx.globalAlpha = 0.3;
      ctx.shadowColor = '#fbbf24';
      ctx.shadowBlur = 12;
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(px2, py2, 100, 22);
      ctx.restore();
    }
  }

  ctx.restore();
}

// ─── PARTICLES ────────────────────────────────────────────────────────────────

export function drawParticle(
  ctx: CanvasRenderingContext2D,
  p: Particle,
  camX: number,
): void {
  const alpha = p.life / p.maxLife;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = p.color;
  const s = Math.max(1, Math.floor(p.size * alpha));
  ctx.fillRect(px(p.x - camX - s / 2), px(p.y - s / 2), s, s);
  ctx.restore();
}

export function drawFloatingText(
  ctx: CanvasRenderingContext2D,
  ft: FloatingText,
  camX: number,
): void {
  const alpha = ft.life / ft.maxLife;
  const scale = 0.8 + 0.2 * (1 - alpha); // slightly shrinks as it fades
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = ft.color;
  ctx.strokeStyle = C.black;
  ctx.lineWidth = 3;
  ctx.font = `bold ${Math.floor(14 * scale)}px monospace`;
  ctx.textAlign = 'center';
  const sx = px(ft.x - camX);
  const sy = px(ft.y);
  ctx.strokeText(ft.text, sx, sy);
  ctx.fillText(ft.text, sx, sy);
  ctx.restore();
}

// ─── RAIN ─────────────────────────────────────────────────────────────────────

export function drawRain(
  ctx: CanvasRenderingContext2D,
  rain: RainDrop[],
  camX: number,
): void {
  ctx.save();
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.45;

  for (const drop of rain) {
    // diagonal rain: slight rightward angle
    const dx = drop.length * 0.3;
    ctx.beginPath();
    ctx.moveTo(px(drop.x), px(drop.y));
    ctx.lineTo(px(drop.x + dx), px(drop.y + drop.length));
    ctx.stroke();
  }

  ctx.restore();

  // puddle splashes on ground level (screen-space)
  ctx.save();
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = '#bfdbfe';
  for (const drop of rain) {
    if (drop.y > GAME_HEIGHT - 100) {
      ctx.fillRect(px(drop.x - 2), GAME_HEIGHT - 5, 4, 1);
    }
  }
  ctx.restore();
}

// ─── GOAL ─────────────────────────────────────────────────────────────────────

export function drawGoal(
  ctx: CanvasRenderingContext2D,
  goalX: number,
  camX: number,
  theme: LevelTheme,
): void {
  ctx.imageSmoothingEnabled = false;
  const sx = px(goalX - camX);
  const t = Date.now();
  const pulse = Math.sin(t / 300) * 0.3 + 0.7;

  ctx.save();

  if (theme === 'kitchen') {
    // flagpole with chef's hat flag
    rect(ctx, sx + 10, 200, 6, 260, '#6b7280');
    // chef hat flag
    ctx.save();
    ctx.shadowColor = C.garlicWhite;
    ctx.shadowBlur = 10 * pulse;
    rect(ctx, sx + 16, 200, 60, 40, C.garlicWhite);
    rect(ctx, sx + 20, 190, 52, 16, C.garlicWhite); // hat top dome
    rect(ctx, sx + 24, 184, 44, 12, C.garlicWhite); // hat puff
    rect(ctx, sx + 20, 230, 52, 6, '#e2e8f0'); // hat brim
    ctx.restore();
    // pole base
    rect(ctx, sx + 4, 456, 18, 8, '#4b5563');
  } else {
    // kebab shop sign / flagpole
    rect(ctx, sx + 10, 180, 6, 280, '#4b5563'); // pole

    // kebab sign (box)
    ctx.save();
    ctx.shadowColor = C.kebabOrange;
    ctx.shadowBlur = 16 * pulse;
    rect(ctx, sx + 16, 180, 100, 60, '#1f2937');
    rect(ctx, sx + 18, 182, 96, 56, '#111827');
    // KEBAB text
    ctx.fillStyle = C.kebabOrange;
    ctx.font = 'bold 12px monospace';
    ctx.fillText('KEBAB', sx + 22, 210);
    ctx.fillStyle = C.sauceYellow;
    ctx.font = 'bold 9px monospace';
    ctx.fillText('KONGEN', sx + 22, 226);
    ctx.restore();

    // flag (pennant) with stars
    const flagY = 190;
    ctx.save();
    ctx.shadowColor = C.sauceYellow;
    ctx.shadowBlur = 8 * pulse;
    ctx.fillStyle = C.chiliRed;
    ctx.beginPath();
    ctx.moveTo(sx + 16, flagY);
    ctx.lineTo(sx + 80, flagY + 16);
    ctx.lineTo(sx + 16, flagY + 32);
    ctx.closePath();
    ctx.fill();
    // star on flag
    ctx.fillStyle = C.sauceYellow;
    ctx.font = '10px monospace';
    ctx.fillText('*', sx + 30, flagY + 20);
    ctx.restore();

    // pole base / weight
    rect(ctx, sx + 4, 456, 18, 8, '#374151');
  }

  // spinning star collectible to mark goal
  ctx.save();
  ctx.translate(sx + 12, 420);
  ctx.rotate((t / 600) % (Math.PI * 2));
  ctx.fillStyle = C.sauceYellow;
  ctx.shadowColor = C.sauceYellow;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI / 5) * i - Math.PI / 2;
    const r = i % 2 === 0 ? 14 : 6;
    const px2 = Math.cos(angle) * r;
    const py2 = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(Math.floor(px2), Math.floor(py2));
    else ctx.lineTo(Math.floor(px2), Math.floor(py2));
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

// ─── BOSS HP BAR ──────────────────────────────────────────────────────────────

export function drawBossHpBar(
  ctx: CanvasRenderingContext2D,
  boss: Enemy,
  player: Player,
): void {
  const t = Date.now();
  const PANEL_Y = HUD_HEIGHT + 4;
  const PANEL_H = 72;

  ctx.save();

  // ── Dark panel background ──
  ctx.globalAlpha = 0.90;
  rect(ctx, 0, PANEL_Y, GAME_WIDTH, PANEL_H, '#080a0f');
  ctx.globalAlpha = 1;
  rect(ctx, 0, PANEL_Y + PANEL_H - 2, GAME_WIDTH, 2, '#dc2626');
  rect(ctx, 0, PANEL_Y, GAME_WIDTH, 2, '#374151');

  // ── LEFT: Player portrait + HP / energy bars ──
  const portX = 10;
  const portY = PANEL_Y + 8;
  const portSize = 48;

  // Portrait border (red frame)
  rect(ctx, portX - 2, portY - 2, portSize + 4, portSize + 4, '#7f1d1d');
  rect(ctx, portX, portY, portSize, portSize, '#1c1917');

  // Pixel Yasin face
  // Beanie cap
  rect(ctx, portX + 6, portY + 4, 36, 14, '#111827');
  rect(ctx, portX + 4, portY + 12, 40, 6, '#1f2937');
  // Face / skin
  rect(ctx, portX + 10, portY + 16, 28, 22, '#b45309');
  // Eyes
  rect(ctx, portX + 12, portY + 20, 8, 6, C.white);
  rect(ctx, portX + 28, portY + 20, 8, 6, C.white);
  rect(ctx, portX + 14, portY + 21, 4, 4, '#1e3a8a');
  rect(ctx, portX + 30, portY + 21, 4, 4, '#1e3a8a');
  rect(ctx, portX + 15, portY + 22, 2, 2, C.black);
  rect(ctx, portX + 31, portY + 22, 2, 2, C.black);
  // Brows
  rect(ctx, portX + 11, portY + 17, 10, 3, '#78350f');
  rect(ctx, portX + 27, portY + 17, 10, 3, '#78350f');
  // Nose
  rect(ctx, portX + 21, portY + 26, 6, 4, '#92400e');
  // Beard / lower face
  rect(ctx, portX + 10, portY + 30, 28, 4, '#78350f');
  // Hoodie collar
  rect(ctx, portX + 6, portY + 36, portSize - 12, 12, '#111827');
  rect(ctx, portX + 16, portY + 36, 16, 12, '#1f2937');

  // Name
  ctx.save();
  ctx.font = 'bold 8px monospace';
  ctx.fillStyle = '#f8fafc';
  ctx.textAlign = 'left';
  ctx.fillText('YASIN', portX, portY + portSize + 11);
  ctx.restore();

  // HP bar
  const barLeft = portX + portSize + 10;
  const barW = 130;
  const hpRatio = Math.max(0, player.lives / 5);
  const hpFill = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#f59e0b' : '#dc2626';

  ctx.save();
  ctx.font = '7px monospace';
  ctx.fillStyle = '#9ca3af';
  ctx.textAlign = 'left';
  ctx.fillText('HP', barLeft, PANEL_Y + 18);
  ctx.restore();
  rect(ctx, barLeft, PANEL_Y + 20, barW, 12, '#1f2937');
  rect(ctx, barLeft, PANEL_Y + 20, Math.floor(barW * hpRatio), 12, hpFill);
  if (hpRatio > 0) {
    rect(ctx, barLeft, PANEL_Y + 20, Math.floor(barW * hpRatio), 3, '#bbf7d0');
  }
  outline(ctx, barLeft, PANEL_Y + 20, barW, 12, '#374151', 1);

  ctx.save();
  ctx.font = '7px monospace';
  ctx.fillStyle = '#9ca3af';
  ctx.textAlign = 'left';
  ctx.fillText('EN', barLeft, PANEL_Y + 38);
  ctx.restore();
  rect(ctx, barLeft, PANEL_Y + 40, barW, 10, '#1f2937');
  rect(ctx, barLeft, PANEL_Y + 40, barW, 10, '#1d4ed8');
  rect(ctx, barLeft, PANEL_Y + 40, barW, 3, '#60a5fa');
  outline(ctx, barLeft, PANEL_Y + 40, barW, 10, '#374151', 1);

  // ── CENTER: "MEGA RIVAL BURGER" + segmented boss HP ──
  const centerX = GAME_WIDTH / 2;

  ctx.save();
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#450a0a';
  ctx.lineWidth = 3;
  ctx.strokeText('MEGA RIVAL BURGER', centerX, PANEL_Y + 22);
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('MEGA RIVAL BURGER', centerX, PANEL_Y + 22);
  ctx.restore();

  // Segmented HP bar
  const segBarW = 290;
  const segBarX = px(centerX - segBarW / 2);
  const segBarY = PANEL_Y + 28;
  const segH = 16;
  const totalSeg = boss.maxHp;
  const segW = Math.floor((segBarW - (totalSeg - 1)) / totalSeg);

  rect(ctx, segBarX - 2, segBarY - 2, segBarW + 4, segH + 4, '#0a0a0a');

  for (let i = 0; i < totalSeg; i++) {
    const segX = segBarX + i * (segW + 1);
    const alive = i < boss.hp;
    rect(ctx, segX, segBarY, segW, segH, alive ? '#dc2626' : '#3f0a0a');
    if (alive) {
      rect(ctx, segX, segBarY, segW, 3, '#f87171');
      if (i === boss.hp - 1 && boss.hp <= 3) {
        ctx.save();
        ctx.globalAlpha = 0.5 + Math.sin(t / 80) * 0.4;
        rect(ctx, segX, segBarY, segW, segH, '#ff4444');
        ctx.restore();
      }
    }
  }

  // "BOSS HEALTH" label
  ctx.save();
  ctx.font = 'bold 7px monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#6b7280';
  ctx.fillText('BOSS HEALTH', centerX, segBarY + segH + 10);
  ctx.restore();

  ctx.restore();
}

// ─── PROJECTILE ───────────────────────────────────────────────────────────────

export function drawProjectile(
  ctx: CanvasRenderingContext2D,
  proj: Projectile,
  camX: number,
): void {
  ctx.imageSmoothingEnabled = false;
  if (!proj.alive) return;

  const sx = px(proj.x - camX);
  const sy = px(proj.y);
  const t = Date.now();

  ctx.save();

  if (proj.fromEnemy) {
    // Boss projectile: frozen french fry with ice trail
    const trailDir = proj.vx > 0 ? -1 : 1;
    // Ice trail (blue glow behind the fry)
    ctx.save();
    ctx.globalAlpha = 0.35;
    rect(ctx, sx + trailDir * 6, sy + 1, proj.width, proj.height - 2, '#60a5fa');
    ctx.globalAlpha = 0.18;
    rect(ctx, sx + trailDir * 13, sy + 2, proj.width, proj.height - 4, '#93c5fd');
    ctx.globalAlpha = 0.08;
    rect(ctx, sx + trailDir * 20, sy + 3, proj.width, proj.height - 6, '#bfdbfe');
    ctx.restore();
    // Fry body (golden)
    ctx.shadowColor = '#fbbf24';
    ctx.shadowBlur = 8;
    rect(ctx, sx, sy, proj.width, proj.height, '#facc15');
    rect(ctx, sx + 1, sy, proj.width - 2, 3, '#fde68a');
    rect(ctx, sx + 1, sy + proj.height - 3, proj.width - 2, 3, '#d97706');
    // Frozen tip (lighter, icy)
    const tipX = proj.vx > 0 ? sx + proj.width - 5 : sx;
    rect(ctx, tipX, sy, 5, proj.height, '#bfdbfe');
    rect(ctx, tipX + 1, sy + 1, 3, proj.height - 2, '#e0f2fe');
  } else {
    // player projectile (if ever needed): sauce blob
    ctx.shadowColor = C.saladGreen;
    ctx.shadowBlur = 6;
    rect(ctx, sx, sy, proj.width, proj.height, C.saladGreen);
    rect(ctx, sx + 1, sy + 1, proj.width - 2, proj.height - 2, '#4ade80');
  }

  ctx.restore();
}

// ─── BOSS ARENA BACKGROUND ────────────────────────────────────────────────────

export function drawBossArenaBackground(
  ctx: CanvasRenderingContext2D,
  camX: number,
  hasBoss: boolean,
): void {
  const ARENA_START = 4700;
  const FADE_RANGE = 300;
  if (!hasBoss || camX < ARENA_START) return;

  const fade = Math.min(1, (camX - ARENA_START) / FADE_RANGE);
  const t = Date.now();

  ctx.save();
  ctx.globalAlpha = fade;

  // ── Full dark industrial background ──
  rect(ctx, 0, 0, GAME_WIDTH, GAME_HEIGHT, '#0f1117');

  // ── Ceiling pipe strip ──
  rect(ctx, 0, HUD_HEIGHT, GAME_WIDTH, 30, '#1f2937');
  rect(ctx, 0, HUD_HEIGHT + 6, GAME_WIDTH, 8, '#374151');
  rect(ctx, 0, HUD_HEIGHT + 18, GAME_WIDTH, 6, '#374151');
  // Pipe rivets
  for (let rx = 40; rx < GAME_WIDTH; rx += 80) {
    rect(ctx, rx, HUD_HEIGHT + 4, 10, 20, '#4b5563');
    rect(ctx, rx + 2, HUD_HEIGHT + 6, 6, 16, '#6b7280');
  }

  // ── Vertical pipes from ceiling ──
  const pipeCols = [80, 200, 360, 560, 760, 880];
  for (const pcx of pipeCols) {
    const pipeH = 80 + Math.floor(Math.sin(pcx * 0.03) * 28);
    rect(ctx, pcx, HUD_HEIGHT + 30, 20, pipeH, '#374151');
    rect(ctx, pcx + 2, HUD_HEIGHT + 30, 6, pipeH, '#4b5563');
    // Valve block at bottom of pipe
    rect(ctx, pcx - 6, HUD_HEIGHT + 30 + pipeH - 12, 32, 12, '#1f2937');
    rect(ctx, pcx - 4, HUD_HEIGHT + 30 + pipeH - 10, 28, 8, '#374151');
  }

  // ── Side walls (brick panels) ──
  rect(ctx, 0, HUD_HEIGHT, 58, GAME_HEIGHT - HUD_HEIGHT, '#1a1f2e');
  rect(ctx, GAME_WIDTH - 58, HUD_HEIGHT, 58, GAME_HEIGHT - HUD_HEIGHT, '#1a1f2e');
  for (let by = HUD_HEIGHT + 30; by < GAME_HEIGHT - 80; by += 18) {
    rect(ctx, 4, by, 50, 2, '#0f1117');
    rect(ctx, 4, by + 9, 50, 2, '#0f1117');
    rect(ctx, GAME_WIDTH - 54, by, 50, 2, '#0f1117');
    rect(ctx, GAME_WIDTH - 54, by + 9, 50, 2, '#0f1117');
  }

  // ── Mid-ground wall ──
  rect(ctx, 58, HUD_HEIGHT + 70, GAME_WIDTH - 116, GAME_HEIGHT - HUD_HEIGHT - 150, '#141820');
  for (let wy = HUD_HEIGHT + 90; wy < GAME_HEIGHT - 100; wy += 40) {
    rect(ctx, 58, wy, GAME_WIDTH - 116, 3, '#1f2937');
  }

  // ── "DURUM FACTORY" sign ──
  const signX = px(GAME_WIDTH / 2 - 104);
  const signY = 108;
  rect(ctx, signX, signY, 208, 38, '#064e3b');
  rect(ctx, signX + 2, signY + 2, 204, 34, '#065f46');
  outline(ctx, signX, signY, 208, 38, '#10b981', 2);
  ctx.save();
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#064e3b';
  ctx.lineWidth = 2;
  ctx.strokeText('DURUM FACTORY', GAME_WIDTH / 2, signY + 24);
  ctx.fillStyle = '#6ee7b7';
  ctx.fillText('DURUM FACTORY', GAME_WIDTH / 2, signY + 24);
  ctx.restore();
  // Down arrow below sign
  const arrX = px(GAME_WIDTH / 2);
  const arrY = signY + 38;
  for (let ai = 0; ai < 5; ai++) {
    const aw = 16 - ai * 3;
    rect(ctx, arrX - aw / 2, arrY + ai * 5, aw, 4, '#10b981');
  }

  // ── Rotating gears ──
  const gearTime = t / 2000;
  const gears: Array<{ cx: number; cy: number; r: number; dir: number }> = [
    { cx: 100, cy: 200, r: 28, dir: 1 },
    { cx: 145, cy: 222, r: 20, dir: -1 },
    { cx: GAME_WIDTH - 100, cy: 200, r: 28, dir: -1 },
    { cx: GAME_WIDTH - 145, cy: 222, r: 20, dir: 1 },
  ];
  for (const g of gears) {
    ctx.save();
    ctx.translate(g.cx, g.cy);
    ctx.rotate(gearTime * g.dir * Math.PI * 2);
    ctx.fillStyle = '#374151';
    ctx.beginPath(); ctx.arc(0, 0, g.r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#4b5563';
    ctx.beginPath(); ctx.arc(0, 0, g.r - 4, 0, Math.PI * 2); ctx.fill();
    // 8 teeth
    ctx.fillStyle = '#374151';
    for (let ti = 0; ti < 8; ti++) {
      const angle = (ti / 8) * Math.PI * 2;
      ctx.save();
      ctx.translate(Math.cos(angle) * (g.r + 4), Math.sin(angle) * (g.r + 4));
      ctx.rotate(angle);
      ctx.fillRect(-3, -5, 6, 10);
      ctx.restore();
    }
    ctx.fillStyle = '#6b7280';
    ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ── Wooden crates on sides ──
  const crateData: Array<{ x: number; y: number }> = [
    { x: 10, y: 362 }, { x: 10, y: 318 },
    { x: 56, y: 362 }, { x: 56, y: 318 },
    { x: GAME_WIDTH - 54, y: 362 }, { x: GAME_WIDTH - 54, y: 318 },
    { x: GAME_WIDTH - 98, y: 362 }, { x: GAME_WIDTH - 98, y: 318 },
  ];
  const cs = 42;
  for (const cr of crateData) {
    rect(ctx, cr.x, cr.y, cs, cs, '#78350f');
    rect(ctx, cr.x + 2, cr.y + 2, cs - 4, cs - 4, '#92400e');
    rect(ctx, cr.x, cr.y + cs / 2 - 2, cs, 4, '#78350f');
    rect(ctx, cr.x + cs / 2 - 2, cr.y, 4, cs, '#78350f');
    outline(ctx, cr.x, cr.y, cs, cs, '#b45309', 1);
  }

  // ── Conveyor belt at ground ──
  const convY = GAME_HEIGHT - 80;
  rect(ctx, 58, convY, GAME_WIDTH - 116, 20, '#1f2937');
  rect(ctx, 58, convY + 2, GAME_WIDTH - 116, 5, '#374151');
  const beltOff = (t / 10) % 40;
  for (let bx2 = 58 - 40 + beltOff; bx2 < GAME_WIDTH - 58; bx2 += 40) {
    ctx.fillStyle = '#4b5563';
    ctx.beginPath(); ctx.arc(bx2, convY + 10, 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6b7280';
    ctx.beginPath(); ctx.arc(bx2, convY + 10, 3, 0, Math.PI * 2); ctx.fill();
  }

  // ── Ground fire effects ──
  const firePts = [180, 350, 610, 790];
  for (const fpx2 of firePts) {
    const flicker = Math.sin(t / 100 + fpx2 * 0.05) * 0.4 + 0.7;
    const fh = 18 + Math.sin(t / 80 + fpx2) * 8;
    ctx.save();
    ctx.globalAlpha = fade * flicker;
    rect(ctx, fpx2, GAME_HEIGHT - 80 - fh, 16, fh, '#dc2626');
    rect(ctx, fpx2 + 2, GAME_HEIGHT - 80 - fh + 4, 12, fh - 4, '#f97316');
    rect(ctx, fpx2 + 4, GAME_HEIGHT - 80 - fh + 10, 8, fh - 10, '#facc15');
    ctx.restore();
  }

  // ── Blinking red alert light (top-right) ──
  const alertOn = Math.floor(t / 500) % 2 === 0;
  const alertX = GAME_WIDTH - 30;
  const alertY = HUD_HEIGHT + 48;
  rect(ctx, alertX - 10, alertY - 10, 20, 20, '#1f2937');
  if (alertOn) {
    ctx.save();
    ctx.shadowColor = '#ef4444';
    ctx.shadowBlur = 16;
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(alertX, alertY, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.globalAlpha = 0.12;
    rect(ctx, GAME_WIDTH - 130, HUD_HEIGHT, 130, 70, '#ef4444');
    ctx.restore();
  } else {
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath(); ctx.arc(alertX, alertY, 8, 0, Math.PI * 2); ctx.fill();
  }

  ctx.restore();
}

// ─── QUESTION BLOCK ───────────────────────────────────────────────────────────

export function drawQuestionBlock(ctx: CanvasRenderingContext2D, block: QuestionBlock, camX: number): void {
  const x = Math.floor(block.x - camX);
  const y = Math.floor(block.y - (block.bumpTimer > 0 ? Math.sin(block.bumpTimer / 15 * Math.PI) * 8 : 0));
  const w = block.width;  // 32
  const h = block.height; // 32

  if (block.used) {
    // Used block: dark gray/brown
    ctx.fillStyle = '#4a3728';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#2d1f14';
    ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    ctx.fillStyle = '#6b4c35';
    ctx.fillRect(x, y, w, 3); // top edge
    return;
  }

  // Active ? block: Mario-style gold/orange
  ctx.fillStyle = '#c77c08'; // dark orange border
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#f5a623'; // main gold
  ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
  ctx.fillStyle = '#ffd700'; // bright gold highlight
  ctx.fillRect(x + 2, y + 2, w - 4, 4); // top shine
  ctx.fillRect(x + 2, y + 2, 4, h - 4); // left shine

  // Draw ?
  ctx.fillStyle = '#7a4200';
  ctx.font = 'bold 16px "Courier New"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('?', x + w / 2, y + h / 2 + 1);
  ctx.fillStyle = '#ffffff';
  ctx.fillText('?', x + w / 2, y + h / 2);
  ctx.textBaseline = 'alphabetic';
}

// ─── GOAL FLAG ────────────────────────────────────────────────────────────────

export function drawGoalFlag(ctx: CanvasRenderingContext2D, flag: GoalFlag, camX: number): void {
  const fpx = Math.floor(flag.x - camX);

  // Pole (thick vertical bar)
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(fpx - 4, flag.poleTopY, 8, flag.poleBottomY - flag.poleTopY);
  ctx.fillStyle = '#9ca3af';
  ctx.fillRect(fpx - 4, flag.poleTopY, 3, flag.poleBottomY - flag.poleTopY);

  // Pole ball on top
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(fpx, flag.poleTopY, 8, 0, Math.PI * 2);
  ctx.fill();

  // Flag (orange — kebab themed)
  const flagY = Math.floor(flag.flagY);
  ctx.fillStyle = '#f97316';
  ctx.fillRect(fpx + 4, flagY, 40, 28);
  // White K on flag
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px "Courier New"';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText('K', fpx + 18, flagY + 5);
  ctx.textBaseline = 'alphabetic';

  // Base stone
  ctx.fillStyle = '#6b7280';
  ctx.fillRect(fpx - 12, flag.poleBottomY - 4, 24, 12);
  ctx.fillStyle = '#4b5563';
  ctx.fillRect(fpx - 16, flag.poleBottomY + 4, 32, 8);
}
