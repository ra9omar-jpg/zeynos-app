import type { Rect } from './types'
import { GAME_HEIGHT } from './types'

export const GRAVITY = 2350
export const JUMP_FORCE = -1050
export const PLAYER_SPEED = 185
export const ENEMY_SPEED = 65
export const CHILI_SPEED_MULT = 1.55

export function rectsOverlap(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

export function resolvePlatformCollision(
  obj: { x: number; y: number; w: number; h: number; vx: number; vy: number; onGround: boolean },
  plat: Rect,
): boolean {
  if (!rectsOverlap(obj, plat)) return false
  const overlapX = Math.min(obj.x + obj.w, plat.x + plat.w) - Math.max(obj.x, plat.x)
  const overlapY = Math.min(obj.y + obj.h, plat.y + plat.h) - Math.max(obj.y, plat.y)
  if (overlapY <= overlapX) {
    if (obj.vy >= 0 && obj.y + obj.h <= plat.y + overlapY + 4) {
      obj.y = plat.y - obj.h
      obj.vy = 0
      obj.onGround = true
    } else if (obj.vy < 0) {
      obj.y = plat.y + plat.h
      obj.vy = 0
    }
  } else {
    if (obj.x < plat.x) obj.x = plat.x - obj.w
    else obj.x = plat.x + plat.w
    obj.vx = 0
  }
  return true
}

export function clampCamera(cam: number, levelWidth: number): number {
  const GAME_WIDTH = 360
  return Math.max(0, Math.min(cam, levelWidth - GAME_WIDTH))
}

export function fallOffBottom(
  obj: { y: number; vy: number; lives: number; x: number; onGround: boolean },
  respawnX: number,
): boolean {
  if (obj.y > GAME_HEIGHT + 120) {
    obj.lives -= 1
    obj.x = respawnX
    obj.y = 80
    obj.vy = 0
    obj.onGround = false
    return true
  }
  return false
}
