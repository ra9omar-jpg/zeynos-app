import type { GameData, InputState, PowerupItem } from './types'
import { GAME_WIDTH, GAME_HEIGHT, clampCamera } from './physics'
import { createPlayer, updatePlayer } from './player'
import { spawnEnemies, spawnPowerups, updateEnemies } from './enemies'
import { getLevel } from './levels'
import {
  preloadAll,
  drawBackground,
  drawPlatform,
  drawGoalFlag,
  drawPlayer,
  drawEnemy,
  drawPowerup,
  drawHUD,
  drawGameOver,
  drawLevelComplete,
  drawVictory,
} from './sprites'

export function createGameData(levelIndex: number): GameData {
  const levelData = getLevel(levelIndex)
  const player = createPlayer()
  const enemies = spawnEnemies(levelData)
  const powerups = spawnPowerups(levelData) as PowerupItem[]

  return {
    status: 'playing',
    levelIndex,
    levelData,
    player,
    enemies,
    powerups,
    camera: 0,
    frameCount: 0,
  }
}

export function updateGame(data: GameData, input: InputState, dt: number): void {
  if (data.status !== 'playing') return

  updatePlayer(data.player, input, data.levelData.platforms, data.powerups, dt)
  updateEnemies(data.enemies, data.player, data.levelData.platforms, dt)

  // Camera follow (lerp towards player with 35% lead)
  const targetCam = data.player.x - GAME_WIDTH * 0.35
  data.camera += (targetCam - data.camera) * 0.12 * dt
  data.camera = clampCamera(data.camera, data.levelData.width)

  data.frameCount++

  // Goal reached
  if (data.player.x + data.player.w >= data.levelData.goalX) {
    data.status = data.levelIndex >= 2 ? 'victory' : 'levelComplete'
  }

  // Game over
  if (data.player.lives <= 0) {
    data.status = 'gameOver'
  }
}

export function renderFrame(ctx: CanvasRenderingContext2D, data: GameData): void {
  ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

  drawBackground(ctx, data.levelData.bgSrc, data.camera)

  for (const plat of data.levelData.platforms) {
    drawPlatform(ctx, plat, data.camera)
  }

  drawGoalFlag(ctx, data.levelData.goalX, data.camera, data.frameCount)

  for (const item of data.powerups) {
    drawPowerup(ctx, item, data.camera)
  }

  for (const enemy of data.enemies) {
    if (enemy.alive) drawEnemy(ctx, enemy, data.camera)
  }

  drawPlayer(ctx, data.player, data.camera)

  drawHUD(ctx, data.player.lives, data.player.score, `Level ${data.levelData.id}`)

  if (data.status === 'gameOver') drawGameOver(ctx, data.player.score)
  if (data.status === 'levelComplete') drawLevelComplete(ctx, `Level ${data.levelData.id}`, data.player.score)
  if (data.status === 'victory') drawVictory(ctx, data.player.score)
}

export { preloadAll }
