import type { Player, InputState, Platform, PowerupItem } from './types'
import { GRAVITY, JUMP_FORCE, PLAYER_SPEED, CHILI_SPEED_MULT } from './physics'
import { resolvePlatformCollision } from './physics'

export function createPlayer(): Player {
  return {
    x: 60, y: 400, w: 48, h: 66,
    vx: 0, vy: 0,
    onGround: false,
    animState: 'idle',
    powerup: 'none',
    powerupTimer: 0,
    lives: 3,
    invincibleTimer: 0,
    animTimer: 0,
    facingLeft: false,
    coyoteTime: 0,
    jumpBuffer: 0,
  }
}

export function updatePlayer(
  player: Player,
  input: InputState,
  platforms: Platform[],
  powerups: PowerupItem[],
  dt: number,
): void {
  const speedMult = player.powerup === 'chili' ? CHILI_SPEED_MULT : 1
  const megaMult = player.powerup === 'mega' ? 1.3 : 1

  // Jump buffer: queue jump if pressed in the air
  if (input.jump && !input.jumpConsumed) {
    player.jumpBuffer = 0.12
  }
  if (player.jumpBuffer > 0) player.jumpBuffer -= dt

  // Coyote time: allow jump briefly after leaving ground
  const wasOnGround = player.onGround
  player.onGround = false

  player.vy += GRAVITY * dt

  if (input.left)  { player.vx = -PLAYER_SPEED * speedMult; player.facingLeft = true }
  else if (input.right) { player.vx = PLAYER_SPEED * speedMult; player.facingLeft = false }
  else player.vx = 0

  player.x += player.vx * dt
  player.y += player.vy * dt

  // Clamp to left edge of level
  if (player.x < 0) { player.x = 0; player.vx = 0 }

  for (const p of platforms) resolvePlatformCollision(player, p)

  // Manage coyote time
  if (wasOnGround && !player.onGround && player.vy > 0) {
    // Just walked off a ledge — start coyote window
    player.coyoteTime = 0.10
  }
  if (player.onGround) {
    player.coyoteTime = 0
  } else {
    player.coyoteTime = Math.max(0, player.coyoteTime - dt)
  }

  // Can jump if: on ground, or in coyote window (and not from a real jump)
  const canJump = player.onGround || player.coyoteTime > 0
  // Trigger jump if: jump buffer active AND canJump
  if (player.jumpBuffer > 0 && canJump && !input.jumpConsumed) {
    const chiliJumpMult = player.powerup === 'chili' ? 1.15 : 1
    player.vy = JUMP_FORCE * megaMult * chiliJumpMult
    input.jumpConsumed = true
    player.coyoteTime = 0
    player.jumpBuffer = 0
  }

  if (player.invincibleTimer > 0) player.invincibleTimer -= dt
  if (player.powerupTimer > 0) {
    player.powerupTimer -= dt
    if (player.powerupTimer <= 0) player.powerup = 'none'
  }

  for (const pu of powerups) {
    if (!pu.collected && collidesWith(player, pu)) {
      pu.collected = true
      player.powerup = pu.type
      player.powerupTimer = 12
      if (pu.type === 'mega') { player.w = 56; player.h = 72 }
      else { player.w = 44; player.h = 60 }
    }
  }

  const moving = Math.abs(player.vx) > 5
  if (!player.onGround) player.animState = 'jump'
  else if (moving) player.animState = 'run'
  else player.animState = 'idle'

  player.animTimer += dt
}

function collidesWith(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}
