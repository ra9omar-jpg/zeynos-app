import type { Player, InputState, Platform, PowerupItem } from './types'
import {
  GRAVITY, JUMP_VY, MOVE_SPEED, FRICTION_GROUND, FRICTION_AIR,
  MAX_FALL, COYOTE_FRAMES, JUMP_BUFFER_FRAMES,
  GAME_HEIGHT, GROUND_Y,
  resolveTopCollision, overlaps,
} from './physics'
import { consumeJump } from './input'

const PLAYER_W = 32
const PLAYER_H = 48
const AIR_ACCEL_RATIO = 0.6
const POWERUP_DURATION = 480
const INVINCIBLE_FRAMES = 120

export function createPlayer(): Player {
  return {
    x: 80,
    y: GROUND_Y - PLAYER_H,
    w: PLAYER_W,
    h: PLAYER_H,
    vx: 0,
    vy: 0,
    onGround: false,
    prevY: GROUND_Y - PLAYER_H,
    lives: 3,
    score: 0,
    powerup: null,
    powerupTimer: 0,
    invincible: 0,
    animState: 'idle',
    dir: 1,
    coyoteFrames: 0,
    jumpBuffer: 0,
  }
}

export function updatePlayer(
  player: Player,
  input: InputState,
  platforms: Platform[],
  powerupItems: PowerupItem[],
  dt: number,
): void {
  // Powerup timer
  if (player.powerupTimer > 0) {
    player.powerupTimer -= dt
    if (player.powerupTimer <= 0) {
      player.powerup = null
      player.powerupTimer = 0
      player.w = PLAYER_W
      player.h = PLAYER_H
    }
  }

  // Invincibility countdown
  if (player.invincible > 0) player.invincible -= dt

  // Speed multiplier
  const speedMult =
    player.powerup === 'chili' ? 1.7 :
    player.powerup === 'mega'  ? 1.3 : 1.0

  // Horizontal movement
  const accelRatio = player.onGround ? 1 : AIR_ACCEL_RATIO
  if (input.left) {
    player.vx -= MOVE_SPEED * speedMult * accelRatio * dt
    player.dir = -1
  } else if (input.right) {
    player.vx += MOVE_SPEED * speedMult * accelRatio * dt
    player.dir = 1
  }

  // Friction
  const fric = player.onGround ? FRICTION_GROUND : FRICTION_AIR
  player.vx *= Math.pow(fric, dt)

  // Clamp horizontal speed
  const maxVx = MOVE_SPEED * speedMult * 1.2
  if (player.vx > maxVx) player.vx = maxVx
  if (player.vx < -maxVx) player.vx = -maxVx

  // Coyote time
  if (player.onGround) {
    player.coyoteFrames = COYOTE_FRAMES
  } else if (player.coyoteFrames > 0) {
    player.coyoteFrames -= dt
  }

  // Jump buffer
  if (input.jumpJustPressed) {
    player.jumpBuffer = JUMP_BUFFER_FRAMES
    consumeJump(input)
  }
  if (player.jumpBuffer > 0) player.jumpBuffer -= dt

  // Jump
  if (player.jumpBuffer > 0 && player.coyoteFrames > 0) {
    player.vy = JUMP_VY
    player.coyoteFrames = 0
    player.jumpBuffer = 0
    player.onGround = false
  }

  // Gravity
  player.vy = Math.min(player.vy + GRAVITY * dt, MAX_FALL)

  // Move
  player.prevY = player.y
  player.x += player.vx * dt
  player.y += player.vy * dt

  // Clamp left edge
  if (player.x < 0) { player.x = 0; player.vx = 0 }

  // Platform collision
  player.onGround = false
  for (const plat of platforms) {
    const result = resolveTopCollision(
      player.x, player.y, player.w, player.h,
      player.prevY, player.vy,
      plat,
    )
    if (result) {
      player.y = result.py
      player.vy = result.vy
      player.onGround = true
    }
  }

  // Fell out of world
  if (player.y > GAME_HEIGHT + 100) {
    hurtPlayer(player)
    player.x = 80
    player.y = GROUND_Y - player.h
    player.vx = 0
    player.vy = 0
  }

  // Powerup collection
  for (const item of powerupItems) {
    if (!item.collected && overlaps(player, item)) {
      item.collected = true
      player.powerup = item.type
      player.powerupTimer = POWERUP_DURATION
      if (item.type === 'mega') {
        player.w = 48
        player.h = 64
      }
    }
  }

  // Anim state
  if (!player.onGround) {
    player.animState = 'jump'
  } else if (Math.abs(player.vx) > 0.3) {
    player.animState = 'run'
  } else {
    player.animState = 'idle'
  }
}

export function hurtPlayer(player: Player): void {
  if (player.invincible > 0) return
  if (player.powerup === 'garlic') {
    // Garlic absorbs one hit
    player.powerup = null
    player.powerupTimer = 0
    player.invincible = INVINCIBLE_FRAMES
    return
  }
  player.lives -= 1
  player.invincible = INVINCIBLE_FRAMES
  player.powerup = null
  player.powerupTimer = 0
  player.w = PLAYER_W
  player.h = PLAYER_H
}

export function addScore(player: Player, points: number): void {
  player.score += points
}
