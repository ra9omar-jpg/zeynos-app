import type { Powerup, EnemyType, AnimState } from './types'

type Drawable = HTMLImageElement | OffscreenCanvas

const cache = new Map<string, Drawable>()
const loading = new Set<string>()

function removeBg(img: HTMLImageElement): OffscreenCanvas {
  const oc = new OffscreenCanvas(img.naturalWidth, img.naturalHeight)
  const ctx = oc.getContext('2d')!
  ctx.drawImage(img, 0, 0)
  const d = ctx.getImageData(0, 0, oc.width, oc.height)
  for (let i = 0; i < d.data.length; i += 4) {
    if (d.data[i] > 218 && d.data[i + 1] > 218 && d.data[i + 2] > 218) d.data[i + 3] = 0
  }
  ctx.putImageData(d, 0, 0)
  return oc
}

function load(src: string, bg = true): void {
  if (cache.has(src) || loading.has(src)) return
  loading.add(src)
  const img = new Image()
  img.crossOrigin = 'anonymous'
  img.onload = () => { cache.set(src, bg ? removeBg(img) : img); loading.delete(src) }
  img.onerror = () => loading.delete(src)
  img.src = src
}

const HERO: Record<string, Record<string, string>> = {
  none: {
    idle: '/game-new/hero/001_hero_default_idle.png',
    run: '/game-new/hero/002_hero_default_run.png',
    jump: '/game-new/hero/003_hero_default_jump.png',
  },
  chili: {
    idle: '/game-new/hero/007_hero_chili_powerup_idle.png',
    run: '/game-new/hero/008_hero_chili_powerup_run.png',
    jump: '/game-new/hero/009_hero_chili_powerup_jump.png',
  },
  garlic: {
    idle: '/game-new/hero/013_hero_garlic_shield_idle_v2_transparent.png',
    run: '/game-new/hero/014_hero_garlic_shield_run_v2_transparent.png',
    jump: '/game-new/hero/015_hero_garlic_shield_jump_v2_transparent.png',
  },
  mega: {
    idle: '/game-new/hero/016_hero_mega_durum_idle.png',
    run: '/game-new/hero/017_hero_mega_durum_run.png',
    jump: '/game-new/hero/018_hero_mega_durum_jump.png',
  },
}

const ENEMY: Record<string, Record<string, string>> = {
  onion: {
    idle: '/game-new/enemies/036_enemy_onion_idle.png',
    run: '/game-new/enemies/023_enemy_onion_run.png',
    jump: '/game-new/enemies/024_enemy_onion_jump.png',
  },
  sauce: {
    idle: '/game-new/enemies/037_enemy_hooded_sauce_carrier_idle.png',
    run: '/game-new/enemies/025_enemy_hooded_sauce_carrier_run.png',
    jump: '/game-new/enemies/026_enemy_hooded_sauce_carrier_jump.png',
  },
  fire: {
    idle: '/game-new/enemies/038_enemy_fire_demon_idle.png',
    run: '/game-new/enemies/027_enemy_fire_demon_run.png',
    jump: '/game-new/enemies/028_enemy_fire_demon_jump.png',
  },
  envelope: {
    idle: '/game-new/enemies/039_enemy_sad_winged_envelope_idle.png',
    run: '/game-new/enemies/029_enemy_sad_winged_envelope_run.png',
    jump: '/game-new/enemies/030_enemy_sad_winged_envelope_jump.png',
  },
  fries: {
    idle: '/game-new/enemies/040_enemy_angry_fries_idle.png',
    run: '/game-new/enemies/031_enemy_angry_fries_run.png',
    jump: '/game-new/enemies/032_enemy_angry_fries_jump.png',
  },
  scooter: {
    idle: '/game-new/enemies/041_enemy_angry_scooter_idle.png',
    run: '/game-new/enemies/033_enemy_angry_scooter_run.png',
    jump: '/game-new/enemies/034_enemy_angry_scooter_jump.png',
  },
}

const POWERUP: Record<string, string> = {
  chili: '/game-new/powerups/020_powerup_chili_flower.png',
  garlic: '/game-new/powerups/021_powerup_garlic_orb.png',
  mega: '/game-new/powerups/022_powerup_mega_durum_star.png',
  master: '/game-new/powerups/019_powerup_kebab_master_item.png',
}

const BG: Record<number, string> = {
  1: '/game-new/bg/level1.png',
  2: '/game-new/bg/level2.png',
  3: '/game-new/bg/level3.png',
}

const OBSTACLE: Record<string, string> = {
  questionBox: '/game-new/obstacles/035_obstacle_mystery_kebab_box_sideview_v3_final.png',
  questionBoxHit: '/game-new/obstacles/034_obstacle_mega_burger_crate_sideview_v2.png',
  platform: '/game-new/obstacles/033_obstacle_toast_stack_sideview_v2.png',
}

export function preloadAll(): void {
  for (const form of Object.values(HERO)) for (const src of Object.values(form)) load(src)
  for (const type of Object.values(ENEMY)) for (const src of Object.values(type)) load(src)
  for (const src of Object.values(POWERUP)) load(src)
  for (const src of Object.values(BG)) load(src, false)
  for (const src of Object.values(OBSTACLE)) load(src)
}

export function heroSrc(powerup: Powerup, state: AnimState): string {
  const form = powerup === 'none' ? 'none' : powerup
  return HERO[form]?.[state] ?? HERO.none.idle
}

export function enemySrc(type: EnemyType, state: string): string {
  return ENEMY[type]?.[state] ?? ENEMY.onion.idle
}

export function powerupSrc(type: string): string {
  return POWERUP[type] ?? POWERUP.chili
}

export function bgSrc(index: 1 | 2 | 3): string {
  return BG[index]
}

export function questionBoxSrc(state: 'active' | 'hit'): string {
  return state === 'active' ? OBSTACLE.questionBox : OBSTACLE.questionBoxHit
}

export function platformSrc(): string {
  return OBSTACLE.platform
}

export function getSprite(src: string): CanvasImageSource | null {
  return (cache.get(src) as CanvasImageSource) ?? null
}

export function drawSprite(
  ctx: CanvasRenderingContext2D,
  src: string,
  x: number, y: number, w: number, h: number,
  flipX = false,
  fallback = '#d32f2f',
): void {
  const sprite = cache.get(src)
  if (!sprite) { ctx.fillStyle = fallback; ctx.fillRect(x, y, w, h); return }
  if (flipX) {
    ctx.save(); ctx.translate(x + w, y); ctx.scale(-1, 1)
    ctx.drawImage(sprite as CanvasImageSource, 0, 0, w, h)
    ctx.restore()
  } else {
    ctx.drawImage(sprite as CanvasImageSource, x, y, w, h)
  }
}

export function isAssetsReady(): boolean {
  return loading.size === 0 && cache.size > 0
}

export function drawFireball(
  ctx: CanvasRenderingContext2D,
  x: number, y: number,
  frameCount: number
): void {
  const pulse = 0.7 + 0.3 * Math.sin(frameCount * 0.3)
  // Outer glow
  ctx.fillStyle = `rgba(255, 80, 0, ${0.4 * pulse})`
  ctx.beginPath()
  ctx.arc(x, y, 10, 0, Math.PI * 2)
  ctx.fill()
  // Core
  ctx.fillStyle = '#FF6B00'
  ctx.beginPath()
  ctx.arc(x, y, 6, 0, Math.PI * 2)
  ctx.fill()
  // Bright center
  ctx.fillStyle = '#FFDD00'
  ctx.beginPath()
  ctx.arc(x, y, 3, 0, Math.PI * 2)
  ctx.fill()
}

export function drawPowerupAura(
  ctx: CanvasRenderingContext2D,
  player: { x: number; y: number; w: number; h: number; powerup: string },
  frameCount: number
): void {
  if (player.powerup === 'none') return
  const cx = player.x + player.w / 2
  const cy = player.y + player.h / 2
  const pulse = 0.6 + 0.4 * Math.sin(frameCount * 0.18)
  const r = player.w * 0.85 * pulse

  const auraColors: Record<string, string> = {
    chili: `rgba(255, 90, 0, ${0.35 * pulse})`,
    garlic: `rgba(80, 255, 100, ${0.35 * pulse})`,
    mega: `rgba(255, 200, 0, ${0.45 * pulse})`,
  }
  const color = auraColors[player.powerup]
  if (!color) return

  ctx.save()
  ctx.beginPath()
  ctx.ellipse(cx, cy, r, r * 1.3, 0, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

export function drawBg(ctx: CanvasRenderingContext2D, bgIndex: 1 | 2 | 3, camera: number, levelWidth: number): void {
  const src = BG[bgIndex]
  const sprite = cache.get(src)
  if (!sprite) { ctx.fillStyle = '#1a0a00'; ctx.fillRect(0, 0, 360, 560); return }
  const img = sprite as CanvasImageSource
  const parallax = camera * 0.3
  const iw = (sprite as HTMLImageElement).naturalWidth || (sprite as OffscreenCanvas).width || 800
  const ih = (sprite as HTMLImageElement).naturalHeight || (sprite as OffscreenCanvas).height || 450
  const scale = 560 / ih
  const sw = iw * scale
  const startX = -(parallax % sw)
  for (let ox = startX; ox < 360; ox += sw) {
    ctx.drawImage(img, ox, 0, sw, 560)
  }
}
