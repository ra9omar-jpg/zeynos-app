import type { Platform } from './types'

export const GRAVITY = 0.52
export const JUMP_VY = -12.5
export const MOVE_SPEED = 3.8
export const FRICTION_GROUND = 0.78
export const FRICTION_AIR = 0.92
export const MAX_FALL = 15
export const COYOTE_FRAMES = 7
export const JUMP_BUFFER_FRAMES = 8

export const GAME_WIDTH = 390
export const GAME_HEIGHT = 540
export const GROUND_Y = 460
export const GROUND_H = 80

export interface Bounds {
  x: number
  y: number
  w: number
  h: number
}

export function overlaps(a: Bounds, b: Bounds): boolean {
  return (
    a.x < b.x + b.w &&
    a.x + a.w > b.x &&
    a.y < b.y + b.h &&
    a.y + a.h > b.y
  )
}

// Returns new py and vy if player lands on top of platform, null otherwise.
// prevPY: player.y from last frame (before this frame's gravity).
export function resolveTopCollision(
  px: number,
  py: number,
  pw: number,
  ph: number,
  prevPY: number,
  vy: number,
  plat: Platform,
): { py: number; vy: number } | null {
  if (px + pw <= plat.x || px >= plat.x + plat.w) return null
  if (py + ph <= plat.y || py >= plat.y + plat.h) return null
  if (prevPY + ph > plat.y + 2) return null
  if (vy < 0) return null

  return { py: plat.y - ph, vy: 0 }
}

export function clampCamera(camX: number, levelWidth: number): number {
  return Math.max(0, Math.min(camX, levelWidth - GAME_WIDTH))
}
