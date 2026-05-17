import type { Player, Enemy, PowerupItem } from './types'
import { GAME_WIDTH, GAME_HEIGHT } from './physics'

// Cache stores processed OffscreenCanvas (white bg removed) or HTMLImageElement for backgrounds
const _cache: Record<string, OffscreenCanvas | HTMLImageElement> = {}

// Sprite paths that need white-background removal
const SPRITE_PATHS = [
  '/game/hero/idle.png', '/game/hero/run.png', '/game/hero/jump.png',
  '/game/hero/chili_idle.png', '/game/hero/chili_run.png', '/game/hero/chili_jump.png',
  '/game/hero/garlic_idle.png', '/game/hero/garlic_run.png', '/game/hero/garlic_jump.png',
  '/game/hero/mega_idle.png', '/game/hero/mega_run.png', '/game/hero/mega_jump.png',
  '/game/enemies/onion_idle.png', '/game/enemies/onion_run.png',
  '/game/enemies/fries_idle.png', '/game/enemies/fries_run.png',
  '/game/enemies/sauce_idle.png', '/game/enemies/sauce_run.png',
  '/game/enemies/scooter_idle.png', '/game/enemies/scooter_run.png',
  '/game/powerups/chili.png', '/game/powerups/garlic.png', '/game/powerups/mega.png',
]

const BG_PATHS = ['/game/bg/bg1.png', '/game/bg/bg2.png', '/game/bg/bg3.png']

function removeWhiteBg(image: HTMLImageElement): OffscreenCanvas {
  const oc = new OffscreenCanvas(image.naturalWidth, image.naturalHeight)
  const octx = oc.getContext('2d')!
  octx.drawImage(image, 0, 0)
  const data = octx.getImageData(0, 0, oc.width, oc.height)
  const px = data.data
  for (let i = 0; i < px.length; i += 4) {
    const r = px[i], g = px[i + 1], b = px[i + 2]
    // Remove near-white pixels (tolerance 30 handles slight jpg artifacts)
    if (r > 225 && g > 225 && b > 225) {
      px[i + 3] = 0
    }
  }
  octx.putImageData(data, 0, 0)
  return oc
}

function loadSprite(src: string): void {
  const el = new Image()
  el.crossOrigin = 'anonymous'
  el.onload = () => { _cache[src] = removeWhiteBg(el) }
  el.src = src
}

function loadBg(src: string): void {
  const el = new Image()
  el.onload = () => { _cache[src] = el }
  el.src = src
}

function getDrawable(src: string): OffscreenCanvas | HTMLImageElement | null {
  return _cache[src] ?? null
}

export function preloadAll(): void {
  SPRITE_PATHS.forEach(loadSprite)
  BG_PATHS.forEach(loadBg)
}

function heroSrc(player: Player): string {
  const state = player.animState
  const p = player.powerup
  if (p === 'chili') return `/game/hero/chili_${state}.png`
  if (p === 'garlic') return `/game/hero/garlic_${state}.png`
  if (p === 'mega') return `/game/hero/mega_${state}.png`
  return `/game/hero/${state}.png`
}

// VISUAL_SCALE: sprites drawn larger than hitbox so pixel-art characters
// (centered in 1254×1254 canvas with lots of whitespace) appear at a good size.
// Sprites are bottom-anchored and horizontally centered on the hitbox.
const VISUAL_SCALE = 3.2

function drawImg(
  ctx: CanvasRenderingContext2D,
  src: string,
  x: number,
  y: number,
  w: number,
  h: number,
  fallbackColor: string,
  flipX = false,
): void {
  const drawable = getDrawable(src)
  const dw = w * VISUAL_SCALE
  const dh = h * VISUAL_SCALE
  // Center horizontally, anchor bottom to hitbox bottom
  const dx = x - (dw - w) / 2
  const dy = y + h - dh

  ctx.save()
  if (flipX) {
    ctx.translate(dx + dw, dy)
    ctx.scale(-1, 1)
    if (drawable) {
      ctx.drawImage(drawable, 0, 0, dw, dh)
    } else {
      ctx.fillStyle = fallbackColor
      ctx.fillRect(0, 0, w, h)
    }
  } else {
    ctx.translate(dx, dy)
    if (drawable) {
      ctx.drawImage(drawable, 0, 0, dw, dh)
    } else {
      ctx.fillStyle = fallbackColor
      ctx.fillRect(0, 0, w, h)
    }
  }
  ctx.restore()
}

export function drawBackground(ctx: CanvasRenderingContext2D, bgSrc: string, camera: number): void {
  const bg = getDrawable(bgSrc) as HTMLImageElement | null
  if (!bg) {
    ctx.fillStyle = '#1a1a2e'
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
    return
  }
  const bw = bg instanceof HTMLImageElement ? bg.naturalWidth : (bg as OffscreenCanvas).width
  const parallaxX = -(camera * 0.3) % bw
  const tilesNeeded = Math.ceil(GAME_WIDTH / bw) + 2
  for (let i = 0; i < tilesNeeded; i++) {
    ctx.drawImage(bg, parallaxX + i * bw, 0, bw, GAME_HEIGHT)
  }
}

export function drawPlayer(ctx: CanvasRenderingContext2D, player: Player, camera: number): void {
  if (player.invincible > 0 && Math.floor(player.invincible / 5) % 2 === 0) return
  drawImg(
    ctx,
    heroSrc(player),
    player.x - camera,
    player.y,
    player.w,
    player.h,
    '#f97316',
    player.dir === -1,
  )
}

export function drawEnemy(ctx: CanvasRenderingContext2D, enemy: Enemy, camera: number): void {
  const state = enemy.animState === 'idle' ? 'idle' : 'run'
  drawImg(
    ctx,
    `/game/enemies/${enemy.type}_${state}.png`,
    enemy.x - camera,
    enemy.y,
    enemy.w,
    enemy.h,
    '#dc2626',
    enemy.dir === -1,
  )
}

export function drawPowerup(ctx: CanvasRenderingContext2D, item: PowerupItem, camera: number): void {
  if (item.collected) return
  drawImg(
    ctx,
    `/game/powerups/${item.type}.png`,
    item.x - camera,
    item.y,
    item.w,
    item.h,
    '#facc15',
  )
}

export function drawPlatform(
  ctx: CanvasRenderingContext2D,
  plat: { x: number; y: number; w: number; h: number },
  camera: number,
): void {
  const sx = plat.x - camera
  if (sx + plat.w < 0 || sx > GAME_WIDTH) return
  ctx.fillStyle = '#4b2e1a'
  ctx.fillRect(sx, plat.y, plat.w, plat.h)
  ctx.fillStyle = '#7c4a2a'
  ctx.fillRect(sx, plat.y, plat.w, 6)
}

export function drawGoalFlag(
  ctx: CanvasRenderingContext2D,
  goalX: number,
  camera: number,
  frameCount: number,
): void {
  const sx = goalX - camera
  if (sx < -60 || sx > GAME_WIDTH + 60) return
  ctx.fillStyle = '#d1d5db'
  ctx.fillRect(sx, GAME_HEIGHT - 400, 4, 340)
  const wave = Math.sin(frameCount * 0.12) * 6
  ctx.fillStyle = '#E63946'
  ctx.beginPath()
  ctx.moveTo(sx + 4, GAME_HEIGHT - 390)
  ctx.lineTo(sx + 54 + wave, GAME_HEIGHT - 365 + wave * 0.3)
  ctx.lineTo(sx + 4, GAME_HEIGHT - 340)
  ctx.fill()
}

export function drawHUD(
  ctx: CanvasRenderingContext2D,
  lives: number,
  score: number,
  levelName: string,
): void {
  ctx.fillStyle = 'rgba(0,0,0,0.55)'
  ctx.fillRect(0, 0, GAME_WIDTH, 36)
  ctx.fillStyle = '#f97316'
  ctx.font = 'bold 14px Montserrat, sans-serif'
  ctx.textAlign = 'left'
  ctx.fillText(`HP: ${'♥'.repeat(lives)}${'♡'.repeat(Math.max(0, 3 - lives))}`, 8, 23)
  ctx.fillStyle = '#ffffff'
  ctx.textAlign = 'center'
  ctx.fillText(levelName, GAME_WIDTH / 2, 23)
  ctx.fillStyle = '#facc15'
  ctx.textAlign = 'right'
  ctx.fillText(`${score}`, GAME_WIDTH - 8, 23)
}

export function drawGameOver(ctx: CanvasRenderingContext2D, score: number): void {
  ctx.fillStyle = 'rgba(0,0,0,0.72)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#E63946'
  ctx.font = 'bold 36px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('GAME OVER', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 16)
  ctx.fillStyle = '#d1d5db'
  ctx.font = '14px Inter, sans-serif'
  ctx.fillText('Tryk for at spille igen', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48)
}

export function drawLevelComplete(
  ctx: CanvasRenderingContext2D,
  levelName: string,
  score: number,
): void {
  ctx.fillStyle = 'rgba(0,0,0,0.72)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#22c55e'
  ctx.font = 'bold 28px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('LEVEL GENNEMFOERT!', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`${levelName} — Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 16)
  ctx.fillStyle = '#d1d5db'
  ctx.font = '14px Inter, sans-serif'
  ctx.fillText('Tryk for naeste niveau', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 48)
}

export function drawVictory(ctx: CanvasRenderingContext2D, score: number): void {
  ctx.fillStyle = 'rgba(16,24,39,0.88)'
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
  ctx.fillStyle = '#facc15'
  ctx.font = 'bold 32px Montserrat, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText('DU VANDT!', GAME_WIDTH / 2, GAME_HEIGHT / 2 - 40)
  ctx.fillStyle = '#ffffff'
  ctx.font = '18px Inter, sans-serif'
  ctx.fillText(`Score: ${score}`, GAME_WIDTH / 2, GAME_HEIGHT / 2 + 4)
  ctx.fillStyle = '#22c55e'
  ctx.font = 'bold 16px Inter, sans-serif'
  ctx.fillText('Du far et gratis stempel!', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 36)
  ctx.fillStyle = '#d1d5db'
  ctx.font = '14px Inter, sans-serif'
  ctx.fillText('Tryk for at fortsaette', GAME_WIDTH / 2, GAME_HEIGHT / 2 + 64)
}
