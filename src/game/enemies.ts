import type { Enemy, Platform, Player, LevelData } from './types'
import { GRAVITY, ENEMY_SPEED } from './physics'
import { resolvePlatformCollision, rectsOverlap } from './physics'

export function spawnEnemies(level: LevelData): Enemy[] {
  return level.enemyDefs.map(def => ({
    type: def.type,
    x: def.x, y: def.type === 'envelope' ? def.y - 24 : def.y, w: 46, h: 58,
    vx: ENEMY_SPEED, vy: 0,
    onGround: false,
    alive: true,
    animState: 'run' as const,
    animTimer: 0,
    facingLeft: false,
    patrolDir: 1 as const,
  }))
}

export function updateEnemies(enemies: Enemy[], player: Player, platforms: Platform[], dt: number): void {
  for (const e of enemies) {
    if (!e.alive) continue

    const wasOnGround = e.onGround
    e.onGround = false

    e.vy += GRAVITY * dt
    e.vx = ENEMY_SPEED * e.patrolDir

    e.x += e.vx * dt
    e.y += e.vy * dt

    for (const p of platforms) resolvePlatformCollision(e, p)

    // Remove enemies that fall into pits
    if (e.y > 600) { e.alive = false; continue }

    // Edge detection: only reverse when on the ground AND about to step off the current platform
    if (e.onGround) {
      const checkX = e.patrolDir > 0 ? e.x + e.w + 4 : e.x - 4
      const footY = e.y + e.h
      const platformAhead = platforms.some(p =>
        checkX >= p.x &&
        checkX <= p.x + p.w &&
        Math.abs(footY - p.y) < 12,
      )
      if (!platformAhead) {
        e.patrolDir = e.patrolDir === 1 ? -1 : 1
      }
    }

    // Wall bounce: if horizontal movement is blocked
    if (wasOnGround && e.onGround && Math.abs(e.vx) < 1) {
      e.patrolDir = e.patrolDir === 1 ? -1 : 1
    }

    // Type-specific behavior
    if (e.type === 'envelope') {
      // Envelope floats — override gravity with gentle bobbing
      e.vy = Math.sin(e.animTimer * 2.5) * 45
      // Don't fall off platforms, float above ground level
      if (e.onGround) {
        e.y -= 24  // float above platform
        e.onGround = false
      }
    } else if (e.type === 'scooter') {
      // Scooter is 1.6x faster than normal
      e.vx = ENEMY_SPEED * 1.6 * e.patrolDir
    } else if (e.type === 'fire') {
      // Fire demon: slightly faster, keeps moving even near edges (brave)
      e.vx = ENEMY_SPEED * 1.2 * e.patrolDir
    }

    e.facingLeft = e.patrolDir < 0
    e.animState = e.onGround ? 'run' : 'jump'
    e.animTimer += dt
  }
}

export function checkPlayerEnemyCollisions(
  player: Player,
  enemies: Enemy[],
  onStomp: (e: Enemy) => void,
  onHit: () => void,
): void {
  if (player.invincibleTimer > 0) return
  for (const e of enemies) {
    if (!e.alive) continue
    if (!rectsOverlap(player, e)) continue
    const stompWindow = 16
    if (player.vy > 0 && player.y + player.h - player.vy * 0.016 < e.y + stompWindow) {
      e.alive = false
      onStomp(e)
    } else if (player.powerup === 'garlic') {
      // Garlic: kill enemy on contact, don't hurt player, bounce player slightly up
      e.alive = false
      onStomp(e)
    } else if (player.powerup === 'mega') {
      // Mega: immune to hits, don't kill enemy, just push through
      // do nothing
    } else {
      onHit()
    }
  }
}
