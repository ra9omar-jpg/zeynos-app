import type { Enemy, Player, Platform, LevelData, PowerupItem } from './types'
import { GRAVITY, MAX_FALL, resolveTopCollision, overlaps } from './physics'
import { hurtPlayer, addScore } from './player'

const SPEEDS: Record<string, number> = {
  onion:   1.4,
  fries:   2.2,
  sauce:   1.6,
  scooter: 4.0,
}

const SIZES: Record<string, { w: number; h: number }> = {
  onion:   { w: 36, h: 44 },
  fries:   { w: 32, h: 44 },
  sauce:   { w: 36, h: 48 },
  scooter: { w: 54, h: 44 },
}

export function spawnEnemies(levelData: LevelData): Enemy[] {
  return levelData.enemySpawns.map((spawn) => ({
    x: spawn.x,
    y: spawn.y,
    w: SIZES[spawn.type].w,
    h: SIZES[spawn.type].h,
    vx: -SPEEDS[spawn.type],
    vy: 0,
    onGround: false,
    alive: true,
    type: spawn.type,
    animState: 'run' as const,
    dir: -1 as const,
    patrolLeft: spawn.patrolLeft,
    patrolRight: spawn.patrolRight,
  }))
}

export function spawnPowerups(levelData: LevelData): PowerupItem[] {
  return levelData.powerupSpawns.map((spawn) => ({
    x: spawn.x,
    y: spawn.y,
    w: 32,
    h: 32,
    type: spawn.type,
    collected: false,
  }))
}

export function updateEnemies(
  enemies: Enemy[],
  player: Player,
  platforms: Platform[],
  dt: number,
): void {
  for (const enemy of enemies) {
    if (!enemy.alive) continue

    // Patrol
    enemy.x += enemy.vx * dt
    if (enemy.x <= enemy.patrolLeft) {
      enemy.x = enemy.patrolLeft
      enemy.vx = Math.abs(enemy.vx)
      enemy.dir = 1
    }
    if (enemy.x + enemy.w >= enemy.patrolRight) {
      enemy.x = enemy.patrolRight - enemy.w
      enemy.vx = -Math.abs(enemy.vx)
      enemy.dir = -1
    }

    // Gravity
    enemy.vy = Math.min(enemy.vy + GRAVITY * dt, MAX_FALL)
    const prevY = enemy.y
    enemy.y += enemy.vy * dt
    enemy.onGround = false
    for (const plat of platforms) {
      const result = resolveTopCollision(
        enemy.x, enemy.y, enemy.w, enemy.h,
        prevY, enemy.vy,
        plat,
      )
      if (result) {
        enemy.y = result.py
        enemy.vy = result.vy
        enemy.onGround = true
      }
    }

    // Anim
    enemy.animState = Math.abs(enemy.vx) > 0.1 ? 'run' : 'idle'

    // Player collision
    if (!overlaps(player, enemy)) continue

    const wasAbove = player.prevY + player.h <= enemy.y + 8
    if (wasAbove && player.vy >= 0) {
      // Stomp — kill enemy, bounce player
      enemy.alive = false
      player.vy = -8
      addScore(player, 50)
    } else {
      hurtPlayer(player)
    }
  }
}
