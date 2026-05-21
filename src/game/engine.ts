import type { GameData, InputState } from './types'
import { GAME_WIDTH, GAME_HEIGHT } from './types'
import { clampCamera } from './physics'
import { createPlayer, updatePlayer } from './player'
import { spawnEnemies, updateEnemies, checkPlayerEnemyCollisions } from './enemies'
import { getLevel } from './levels'
import { preloadAll, heroSrc, enemySrc, powerupSrc, drawSprite, drawBg, questionBoxSrc, platformSrc, getSprite, drawFireball, drawPowerupAura } from './sprites'

export function createGameData(levelIndex: number): GameData {
  const levelData = getLevel(levelIndex)
  return {
    status: 'playing',
    levelIndex,
    levelData,
    player: createPlayer(),
    enemies: spawnEnemies(levelData),
    powerups: levelData.powerupDefs.map(d => ({ ...d, w: 28, h: 28, collected: false })),
    coins: levelData.coinDefs.map(d => ({ ...d, w: 18, h: 18, collected: false })),
    particles: [],
    questionBoxes: levelData.questionBoxDefs.map(d => ({
      ...d, w: 36, h: 36,
      state: 'active' as const,
      powerupType: d.type,
      bounceOffset: 0,
    })),
    camera: 0,
    frameCount: 0,
    score: 0,
    deathTimer: 0,
    checkpointX: 0,
    warpPipes: levelData.warpPipes,
    pipeHoldTimer: 0,
    fireballs: [],
    floatingTexts: [],
    screenShakeTimer: 0,
    fireCooldown: 0,
  }
}

export { preloadAll }

export function updateGame(data: GameData, input: InputState, dt: number): void {
  if (data.status !== 'playing') {
    if (data.status === 'gameOver' || data.status === 'levelComplete' || data.status === 'victory') {
      data.deathTimer += dt
    }
    return
  }

  const { player, levelData } = data

  updatePlayer(player, input, levelData.platforms, data.powerups, dt)

  // Fireball shooting (chili powerup)
  if (data.fireCooldown > 0) data.fireCooldown -= dt
  if (input.fire && player.powerup === 'chili' && data.fireCooldown <= 0) {
    data.fireCooldown = 0.35
    const dir = player.facingLeft ? -1 : 1
    data.fireballs.push({
      x: player.x + (dir > 0 ? player.w : 0),
      y: player.y + player.h / 2 - 6,
      vx: dir * 400,
      vy: -60,
      life: 1.8,
    })
  }

  // Update fireballs
  for (const fb of data.fireballs) {
    fb.x += fb.vx * dt
    fb.y += fb.vy * dt
    fb.vy += 220 * dt
    fb.life -= dt
    for (const e of data.enemies) {
      if (!e.alive) continue
      if (fb.x + 8 > e.x && fb.x - 8 < e.x + e.w && fb.y + 8 > e.y && fb.y - 8 < e.y + e.h) {
        e.alive = false
        fb.life = 0
        data.score += 30
        data.floatingTexts.push({ x: e.x + e.w / 2, y: e.y, vy: -80, text: '+30', life: 1.0, maxLife: 1.0, color: '#FF6B00' })
      }
    }
  }
  data.fireballs = data.fireballs.filter(fb => fb.life > 0)

  // Warp pipe mechanic
  if (input.down && player.onGround) {
    let onPipe = false
    for (const pipe of data.warpPipes) {
      if (
        player.x + player.w > pipe.x + 6 &&
        player.x < pipe.x + pipe.w - 6 &&
        Math.abs((player.y + player.h) - pipe.y) < 8
      ) {
        onPipe = true
        data.pipeHoldTimer += dt
        if (data.pipeHoldTimer > 0.8) {
          const prevScore = data.score
          const targetIdx = Math.min(pipe.targetLevel, 9)
          Object.assign(data, createGameData(targetIdx))
          data.score = prevScore
          return
        }
        break
      }
    }
    if (!onPipe) data.pipeHoldTimer = 0
  } else {
    data.pipeHoldTimer = 0
  }

  // Question box collision — player hits box from below
  for (const box of data.questionBoxes) {
    if (box.state !== 'active') {
      // Animate bounce offset back to 0
      if (box.bounceOffset < 0) {
        box.bounceOffset = Math.min(0, box.bounceOffset + 60 * dt)
      }
      continue
    }
    const boxBottom = box.y + box.h
    if (
      player.vy < 0 &&
      player.x + player.w > box.x + 4 &&
      player.x < box.x + box.w - 4 &&
      player.y < boxBottom + 8 &&
      player.y > box.y - 20
    ) {
      box.state = 'hit'
      box.bounceOffset = -10
      // Spawn powerup above the box
      data.powerups.push({
        type: box.powerupType,
        x: box.x,
        y: box.y - 40,
        w: 28,
        h: 28,
        collected: false,
      })
      // Bounce player back down slightly
      player.vy = Math.max(player.vy, 200)
    }
    // Animate bounce offset back to 0
    if (box.bounceOffset < 0) {
      box.bounceOffset = Math.min(0, box.bounceOffset + 60 * dt)
    }
  }

  // Fall-off-bottom check with checkpoint respawn
  if (player.y > GAME_HEIGHT + 120) {
    player.lives -= 1
    player.x = data.checkpointX
    player.y = 80
    player.vy = 0
    player.onGround = false
    player.invincibleTimer = 1.5
  }

  // Update checkpoint (save every 180px the player moves right while on ground)
  if (player.onGround && player.x > data.checkpointX + 180) {
    data.checkpointX = Math.max(0, player.x - 180)
  }

  updateEnemies(data.enemies, player, levelData.platforms, dt)

  checkPlayerEnemyCollisions(
    player,
    data.enemies,
    (e) => {
      data.score += 50
      player.vy = -420
      data.floatingTexts.push({ x: e.x + e.w / 2, y: e.y, vy: -90, text: '+50', life: 1.0, maxLife: 1.0, color: '#FEB300' })
      const colors = ['#FEB300', '#FF6B35', '#FFFFFF', '#D32F2F']
      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2
        const speed = 80 + Math.random() * 120
        data.particles.push({
          x: e.x + e.w / 2,
          y: e.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 200,
          life: 0.5,
          maxLife: 0.5,
          color: colors[i % colors.length],
          size: 4 + Math.random() * 4,
        })
      }
    },
    () => {
      if (player.powerup !== 'garlic') {
        player.lives -= 1
        player.invincibleTimer = 2.2
        player.x = data.checkpointX
        player.y = 400
        player.vy = 0
        data.screenShakeTimer = 0.35
      }
    },
  )

  // Update particles
  for (const p of data.particles) {
    p.x += p.vx * dt
    p.y += p.vy * dt
    p.vy += 800 * dt  // gravity on particles
    p.life -= dt
  }
  data.particles = data.particles.filter(p => p.life > 0)

  for (const coin of data.coins) {
    if (!coin.collected && overlaps(player, coin)) {
      coin.collected = true
      data.score += 10
      data.floatingTexts.push({ x: coin.x + coin.w / 2, y: coin.y, vy: -70, text: '+10', life: 0.8, maxLife: 0.8, color: '#FEB300' })
    }
  }

  // Update floating texts
  for (const ft of data.floatingTexts) {
    ft.y += ft.vy * dt
    ft.life -= dt
  }
  data.floatingTexts = data.floatingTexts.filter(ft => ft.life > 0)

  // Screen shake decay
  if (data.screenShakeTimer > 0) data.screenShakeTimer -= dt

  const target = player.x - GAME_WIDTH * 0.35
  data.camera += (target - data.camera) * Math.min(1, 10 * dt)
  data.camera = clampCamera(data.camera, levelData.width)

  data.frameCount++

  if (player.x + player.w >= levelData.goalX) {
    data.score += 100
    const isLast = data.levelIndex >= 9
    data.status = isLast ? 'victory' : 'levelComplete'
  }

  if (player.lives <= 0) {
    data.status = 'gameOver'
  }
}

function overlaps(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
}

export function renderGame(ctx: CanvasRenderingContext2D, data: GameData): void {
  const { player, enemies, powerups, coins, camera, levelData } = data

  ctx.clearRect(0, 0, GAME_WIDTH, 560)

  // Screen shake
  const shaking = data.screenShakeTimer > 0
  if (shaking) {
    const mag = data.screenShakeTimer * 7
    ctx.save()
    ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag)
  }

  drawBg(ctx, levelData.bgIndex, camera, levelData.width)

  ctx.save()
  ctx.translate(-camera, 0)

  for (const p of levelData.platforms) {
    const isGround = p.h > 20  // ground segments are 60px tall, floating platforms are 18px

    if (isGround) {
      // Ground: dark asphalt base
      ctx.fillStyle = '#2a1f14'
      ctx.fillRect(p.x, p.y, p.w, p.h)
      // Top edge: worn stone/curb
      ctx.fillStyle = '#5c3d1e'
      ctx.fillRect(p.x, p.y, p.w, 6)
      // Highlight strip
      ctx.fillStyle = '#7a5230'
      ctx.fillRect(p.x, p.y, p.w, 2)
      // Subtle vertical lines for brick texture
      ctx.fillStyle = 'rgba(0,0,0,0.15)'
      for (let bx = p.x; bx < p.x + p.w; bx += 32) {
        ctx.fillRect(bx, p.y + 6, 1, p.h - 6)
      }
    } else {
      // Floating platform: tile the toast sprite
      const sprite = getSprite(platformSrc())
      if (sprite) {
        const tileW = 36
        ctx.save()
        ctx.beginPath()
        ctx.rect(p.x, p.y, p.w, p.h)
        ctx.clip()
        for (let tx = p.x; tx < p.x + p.w; tx += tileW) {
          ctx.drawImage(sprite, tx, p.y, tileW, p.h)
        }
        ctx.restore()
      } else {
        // Fallback while loading
        ctx.fillStyle = '#8B4513'
        ctx.fillRect(p.x, p.y, p.w, p.h)
        ctx.fillStyle = '#CD853F'
        ctx.fillRect(p.x, p.y, p.w, 3)
      }
    }
  }

  // Draw warp pipes
  for (const pipe of data.warpPipes) {
    // Pipe body
    ctx.fillStyle = '#2d8a2d'
    ctx.fillRect(pipe.x + 4, pipe.y + 12, pipe.w - 8, pipe.h - 12)
    // Pipe cap (wider top)
    ctx.fillStyle = '#3da83d'
    ctx.fillRect(pipe.x, pipe.y, pipe.w, 14)
    // Pipe highlight
    ctx.fillStyle = '#5ec25e'
    ctx.fillRect(pipe.x + 4, pipe.y + 2, 6, 10)
    // Hold indicator (if player is holding down on pipe)
    if (data.pipeHoldTimer > 0) {
      const pct = Math.min(data.pipeHoldTimer / 0.8, 1)
      ctx.fillStyle = 'rgba(255,255,255,0.3)'
      ctx.fillRect(pipe.x, pipe.y - 10, pipe.w, 6)
      ctx.fillStyle = '#FEB300'
      ctx.fillRect(pipe.x, pipe.y - 10, pipe.w * pct, 6)
    }
  }

  for (const box of data.questionBoxes) {
    const src = questionBoxSrc(box.state)
    const renderY = box.y + box.bounceOffset
    drawSprite(ctx, src, box.x, renderY, box.w, box.h, false, '#FEB300')
    if (box.state === 'active') {
      ctx.fillStyle = '#FEB300'
      ctx.font = 'bold 16px Poppins, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('?', box.x + box.w / 2, renderY + box.h - 8)
      ctx.textAlign = 'left'
    }
  }

  for (const coin of coins) {
    if (coin.collected) continue
    ctx.fillStyle = '#feb300'
    ctx.beginPath()
    ctx.arc(coin.x + coin.w / 2, coin.y + coin.h / 2, coin.w / 2, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#ffde6a'
    ctx.beginPath()
    ctx.arc(coin.x + coin.w / 2 - 3, coin.y + coin.h / 2 - 3, 4, 0, Math.PI * 2)
    ctx.fill()
  }

  for (const pu of powerups) {
    if (pu.collected) continue
    drawSprite(ctx, powerupSrc(pu.type), pu.x, pu.y, pu.w, pu.h, false, '#ffb3ac')
  }

  for (const e of enemies) {
    if (!e.alive) continue
    const src = enemySrc(e.type, e.animState)
    ctx.globalAlpha = 1
    drawSprite(ctx, src, e.x, e.y, e.w, e.h, e.facingLeft, '#e74c3c')
    ctx.globalAlpha = 1
  }

  for (const particle of data.particles) {
    const alpha = particle.life / particle.maxLife
    ctx.globalAlpha = alpha
    ctx.fillStyle = particle.color
    ctx.beginPath()
    ctx.arc(particle.x, particle.y, particle.size * alpha, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1

  // Fireballs (world space, behind player)
  for (const fb of data.fireballs) {
    drawFireball(ctx, fb.x, fb.y, data.frameCount)
  }

  const blinkVisible = data.player.invincibleTimer <= 0 || Math.floor(data.player.invincibleTimer * 8) % 2 === 0
  if (blinkVisible) {
    // Powerup aura behind player sprite
    if (player.powerup !== 'none') {
      drawPowerupAura(ctx, player, data.frameCount)
    }
    const heroSrcPath = heroSrc(player.powerup, player.animState)
    drawSprite(ctx, heroSrcPath, player.x, player.y, player.w, player.h, player.facingLeft, '#d32f2f')
  }

  if (levelData.goalX > 0) {
    ctx.fillStyle = '#d32f2f'
    ctx.fillRect(levelData.goalX, levelData.platforms[0].y - 80, 6, 80)
    ctx.fillStyle = '#feb300'
    ctx.fillRect(levelData.goalX + 6, levelData.platforms[0].y - 80, 30, 20)
  }

  ctx.restore()

  // Floating score texts (screen space)
  if (data.floatingTexts.length > 0) {
    ctx.font = '7px "Press Start 2P", monospace'
    ctx.textAlign = 'center'
    for (const ft of data.floatingTexts) {
      const alpha = ft.life / ft.maxLife
      ctx.globalAlpha = alpha
      ctx.fillStyle = ft.color
      ctx.fillText(ft.text, ft.x - camera, ft.y)
    }
    ctx.globalAlpha = 1
    ctx.textAlign = 'left'
  }

  if (shaking) ctx.restore()

  drawHUD(ctx, data)

  if (data.status !== 'playing') {
    drawOverlay(ctx, data)
  }
}

function drawHUD(ctx: CanvasRenderingContext2D, data: GameData): void {
  // Full-width black bar at top
  ctx.fillStyle = 'rgba(0,0,0,0.85)'
  ctx.fillRect(0, 0, GAME_WIDTH, 44)

  // Score — left, pixel font small
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '7px "Press Start 2P", monospace'
  ctx.textAlign = 'left'
  ctx.fillText('SCORE', 10, 14)
  ctx.fillStyle = '#FEB300'
  ctx.font = '9px "Press Start 2P", monospace'
  ctx.fillText(String(data.score), 10, 28)

  // Level — center
  ctx.fillStyle = '#FFFFFF'
  ctx.font = '7px "Press Start 2P", monospace'
  ctx.textAlign = 'center'
  ctx.fillText(`BANE ${data.levelIndex + 1}/10`, GAME_WIDTH / 2, 21)

  // Hi score — right
  const hi = Math.max(parseInt(localStorage.getItem('zeynos-hiscore') ?? '0'), data.score)
  ctx.fillStyle = '#FF6B35'
  ctx.font = '7px "Press Start 2P", monospace'
  ctx.textAlign = 'right'
  ctx.fillText('HI', GAME_WIDTH - 10, 14)
  ctx.fillStyle = '#FEB300'
  ctx.font = '8px "Press Start 2P", monospace'
  ctx.fillText(String(hi), GAME_WIDTH - 10, 28)
  ctx.textAlign = 'left'

  // Lives — red hearts row below score area
  ctx.font = '13px sans-serif'
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i < data.player.lives ? '#D32F2F' : 'rgba(255,255,255,0.2)'
    ctx.fillText('♥', 10 + i * 18, 42)
  }

  // Powerup badge
  if (data.player.powerup !== 'none') {
    const labels: Record<string, string> = { chili: 'CHILI', garlic: 'SHIELD', mega: 'MEGA' }
    const colors: Record<string, string> = { chili: '#FF6B35', garlic: '#7CDB7C', mega: '#FEB300' }
    const label = labels[data.player.powerup] ?? data.player.powerup.toUpperCase()
    const color = colors[data.player.powerup] ?? '#FFFFFF'
    ctx.fillStyle = color
    ctx.font = '6px "Press Start 2P", monospace'
    ctx.textAlign = 'right'
    ctx.fillText(label, GAME_WIDTH - 10, 42)
    ctx.textAlign = 'left'
  }
}

function drawOverlay(ctx: CanvasRenderingContext2D, data: GameData): void {
  // Dark translucent cover
  ctx.fillStyle = 'rgba(0,0,0,0.78)'
  ctx.fillRect(0, 0, GAME_WIDTH, 560)
  ctx.textAlign = 'center'

  if (data.status === 'gameOver') {
    // Red flashing border effect
    ctx.strokeStyle = '#D32F2F'
    ctx.lineWidth = 4
    ctx.strokeRect(8, 8, GAME_WIDTH - 16, 560 - 16)

    ctx.fillStyle = '#D32F2F'
    ctx.font = '18px "Press Start 2P", monospace'
    ctx.fillText('GAME', GAME_WIDTH / 2, 560 / 2 - 36)
    ctx.fillText('OVER', GAME_WIDTH / 2, 560 / 2 - 10)

    ctx.fillStyle = '#FFFFFF'
    ctx.font = '10px "Press Start 2P", monospace'
    ctx.fillText(`${data.score} PT`, GAME_WIDTH / 2, 560 / 2 + 24)

    ctx.fillStyle = 'rgba(255,255,255,0.4)'
    ctx.font = '6px "Press Start 2P", monospace'
    ctx.fillText('TRYK FOR AT FORTSAETTE', GAME_WIDTH / 2, 560 / 2 + 54)
  }

  if (data.status === 'levelComplete') {
    ctx.fillStyle = '#FEB300'
    ctx.font = '14px "Press Start 2P", monospace'
    ctx.fillText('BANE', GAME_WIDTH / 2, 560 / 2 - 30)
    ctx.fillText(`${data.levelIndex + 1}`, GAME_WIDTH / 2, 560 / 2 - 4)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '10px "Press Start 2P", monospace'
    ctx.fillText('KLARET!', GAME_WIDTH / 2, 560 / 2 + 24)
    ctx.fillStyle = '#FEB300'
    ctx.font = '8px "Press Start 2P", monospace'
    ctx.fillText('+100 BONUS', GAME_WIDTH / 2, 560 / 2 + 46)
  }

  if (data.status === 'victory') {
    ctx.fillStyle = '#FEB300'
    ctx.font = '16px "Press Start 2P", monospace'
    ctx.fillText('DU', GAME_WIDTH / 2, 560 / 2 - 40)
    ctx.fillText('VANDT!', GAME_WIDTH / 2, 560 / 2 - 14)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '10px "Press Start 2P", monospace'
    ctx.fillText(`${data.score} PT`, GAME_WIDTH / 2, 560 / 2 + 18)
    ctx.fillStyle = 'rgba(255,255,255,0.4)'
    ctx.font = '6px "Press Start 2P", monospace'
    ctx.fillText('TRYK FOR AT LUKKE', GAME_WIDTH / 2, 560 / 2 + 46)
  }

  ctx.textAlign = 'left'
}
