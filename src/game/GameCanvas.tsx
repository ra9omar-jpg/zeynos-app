import React, { useRef, useEffect, useState, useCallback } from 'react'
import { GameData, GameState, LevelId } from './types'
import { GAME_WIDTH, GAME_HEIGHT } from './constants'
import { createInputState, attachInputListeners } from './input'
import { updateGame } from './engine'
import { initAudio, playSound } from './audio'
import {
  createPlayer,
  spawnEnemiesFromLevel,
  spawnCollectiblesFromLevel,
  spawnPowerupsFromLevel,
  spawnQuestionBlocksFromLevel,
  createGoalFlag,
  createRain,
} from './engine'
import { getLevel } from './levels'
import {
  drawBackground,
  drawPlayer,
  drawEnemy,
  drawCollectible,
  drawPowerupItem,
  drawPlatform,
  drawGoal,
  drawRain,
  drawParticle,
  drawFloatingText,
  drawProjectile,
  drawBossHpBar,
  drawBossArenaBackground,
  drawQuestionBlock,
  drawGoalFlag,
} from './sprites'
import Hud from './ui/Hud'
import PauseScreen from './ui/PauseScreen'
import LevelCompleteScreen from './ui/LevelCompleteScreen'

interface GameCanvasProps {
  startLevel: LevelId
  active: boolean
  onGameOver: (score: number, highscore: number) => void
  onVictory: (score: number, reviewsCollected: number, highscore: number) => void
  onMenu: () => void
}

// UI state that drives React overlays (separate from GameData.state
// so we only re-render when a transition actually happens)
type UiOverlay = 'playing' | 'paused' | 'levelComplete' | 'done'

export default function GameCanvas({
  startLevel,
  active,
  onGameOver,
  onVictory,
  onMenu,
}: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null)
  const gameDataRef = useRef<GameData | null>(null)
  const inputRef = useRef(createInputState())
  const rafRef = useRef<number>(0)
  const lastTimeRef = useRef<number>(0)
  const activeRef = useRef(active)
  // Prevent firing callbacks more than once per lifecycle
  const callbacksFiredRef = useRef(false)
  // Screen flash intensity (0 = none, 1 = full)
  const flashRef = useRef(0)

  // React state — only used for overlays, not for the canvas
  const [overlay, setOverlay] = useState<UiOverlay>('playing')
  // Tick to force HUD re-render with fresh game data
  const [hudTick, setHudTick] = useState(0)

  // Keep activeRef in sync without re-creating the game loop
  useEffect(() => {
    activeRef.current = active
  }, [active])

  // ---------------------------------------------------------------------------
  // Build a fresh GameData from a level ID
  // ---------------------------------------------------------------------------
  const initGameData = useCallback((levelId: LevelId): GameData => {
    const level = getLevel(levelId)
    let idCounter = 0
    const getNextId = () => idCounter++

    const player = createPlayer()
    const enemies = spawnEnemiesFromLevel(level.enemySpawns, getNextId)
    const collectibles = spawnCollectiblesFromLevel(level.collectibleSpawns, getNextId)
    const powerupItems = spawnPowerupsFromLevel(level.powerupSpawns, getNextId)
    const questionBlocks = spawnQuestionBlocksFromLevel(level.questionBlockSpawns, getNextId)
    const goalFlag = createGoalFlag(level.goalX)
    const rain = level.hasRain ? createRain() : []

    const stored = parseInt(localStorage.getItem('kebab-kongen-highscore') ?? '0', 10)

    const data: GameData = {
      state: 'playing',
      currentLevel: levelId,
      player,
      enemies,
      collectibles,
      powerupItems,
      questionBlocks,
      projectiles: [],
      particles: [],
      floatingTexts: [],
      goalFlag,
      camera: { x: 0, y: 0 },
      platforms: level.platforms,
      levelWidth: level.width,
      goalX: level.goalX,
      theme: level.theme,
      levelName: level.name,
      screenShake: 0,
      rain,
      timeElapsed: 0,
      levelStartTime: Date.now(),
      highscore: stored,
      hasRain: level.hasRain,
      nextId: idCounter,
      storyPhase: 0,
      totalCoins: 0,
    }

    return data
  }, [])

  // ---------------------------------------------------------------------------
  // Render one frame onto the canvas
  // ---------------------------------------------------------------------------
  const renderFrame = useCallback((ctx: CanvasRenderingContext2D, data: GameData) => {
    ctx.clearRect(0, 0, GAME_WIDTH, GAME_HEIGHT)

    // Screen shake: translate by random amount proportional to shake value
    const shake = data.screenShake > 0.5
      ? (Math.random() - 0.5) * data.screenShake * 2
      : 0

    if (shake !== 0) {
      ctx.save()
      ctx.translate(shake, shake)
    }

    const cam = data.camera.x

    // Background (sky, buildings etc based on theme)
    drawBackground(ctx, data.theme, cam, data.levelWidth)

    // Boss arena overlay (industrial factory — fades in near boss zone)
    const hasBossInLevel = data.enemies.some((e) => e.type === 'boss')
    drawBossArenaBackground(ctx, cam, hasBossInLevel)

    // Rain (only on night level)
    if (data.hasRain) {
      drawRain(ctx, data.rain, cam)
    }

    // Platforms (ground + floating + hazards)
    for (const plat of data.platforms) {
      drawPlatform(ctx, plat, cam)
    }

    // Question blocks (drawn before enemies/player so they sit in the mid-ground)
    for (const block of data.questionBlocks) {
      drawQuestionBlock(ctx, block, cam)
    }

    // Goal flag (animated, state-aware)
    drawGoalFlag(ctx, data.goalFlag, cam)

    // Legacy static goal marker (kept for visual layering)
    drawGoal(ctx, data.goalX, cam, data.theme)

    // Collectibles (only uncollected)
    for (const coll of data.collectibles) {
      if (!coll.collected) {
        drawCollectible(ctx, coll, cam)
      }
    }

    // Powerup items (only uncollected)
    for (const item of data.powerupItems) {
      if (!item.collected) {
        drawPowerupItem(ctx, item, cam)
      }
    }

    // Enemies (only alive)
    for (const enemy of data.enemies) {
      if (enemy.alive) {
        drawEnemy(ctx, enemy, cam)
      }
    }

    // Projectiles (only alive)
    for (const proj of data.projectiles) {
      if (proj.alive) {
        drawProjectile(ctx, proj, cam)
      }
    }

    // Particles
    for (const p of data.particles) {
      drawParticle(ctx, p, cam)
    }

    // Floating score texts
    for (const ft of data.floatingTexts) {
      drawFloatingText(ctx, ft, cam)
    }

    // Player (always rendered — sprites.ts handles blink during invincibility)
    drawPlayer(ctx, data.player, cam)

    // Boss HP bar if boss is alive
    const boss = data.enemies.find((e) => e.type === 'boss' && e.alive)
    if (boss) {
      drawBossHpBar(ctx, boss, data.player)
    }

    if (shake !== 0) {
      ctx.restore()
    }

    // Screen flash (drawn outside shake transform so it covers the full canvas)
    if (flashRef.current > 0.01) {
      ctx.save()
      ctx.globalAlpha = flashRef.current * 0.6
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT)
      ctx.restore()
      flashRef.current *= 0.7
    }
  }, [])

  // ---------------------------------------------------------------------------
  // Main game loop
  // ---------------------------------------------------------------------------
  const gameLoop = useCallback((timestamp: number) => {
    rafRef.current = requestAnimationFrame(gameLoop)

    const data = gameDataRef.current
    if (!data || !canvasRef.current) return

    const ctx = ctxRef.current
    if (!ctx) return

    // Cap delta to avoid spiral of death when tab is hidden
    const raw = timestamp - lastTimeRef.current
    const deltaTime = Math.min(raw / 16.667, 3)
    lastTimeRef.current = timestamp

    // -- Logic update (only when we are active and in a live state) --
    if (activeRef.current && (data.state === 'playing' || data.state === 'paused')) {
      // Merge touch input from mobile controls (no-op on desktop).
      // We build a merged snapshot per-frame so keyboard and touch don't
      // bleed into each other across frames.
      const touch = (window as Window & { _touchInput?: { left: boolean; right: boolean; jump: boolean; jumpJustPressed: boolean } })._touchInput
      let mergedInput = inputRef.current
      if (touch && (touch.left || touch.right || touch.jump || touch.jumpJustPressed)) {
        mergedInput = {
          left:              inputRef.current.left  || touch.left,
          right:             inputRef.current.right || touch.right,
          jump:              inputRef.current.jump  || touch.jump,
          jumpJustPressed:   inputRef.current.jumpJustPressed || touch.jumpJustPressed,
          pause:             inputRef.current.pause,
          pauseJustPressed:  inputRef.current.pauseJustPressed,
          enter:             inputRef.current.enter,
          enterJustPressed:  inputRef.current.enterJustPressed,
        }
        if (touch.jumpJustPressed) touch.jumpJustPressed = false // consume one-shot
      }

      // Capture state BEFORE update for sound diffing
      const prevScore = data.player.score
      const prevLives = data.player.lives
      const prevState = data.state as GameState
      const prevVy = data.player.vy
      const bossHpBefore = data.enemies.find((e) => e.type === 'boss')?.hp

      updateGame(data, mergedInput, deltaTime)

      // --- Sound events based on state changes ---
      // Score gained
      if (data.player.score > prevScore) {
        const diff = data.player.score - prevScore
        if (diff >= 100) playSound('review')
        else playSound('coin')
      }

      // Player hurt
      if (data.player.lives < prevLives) {
        playSound('hurt')
        flashRef.current = 1.0
      }

      // Jump detected: vy went from non-negative to a large negative (just launched)
      if (prevVy >= 0 && data.player.vy < -5 && !data.player.onGround) {
        playSound('jump')
      }

      // Boss hurt
      const boss = data.enemies.find((e) => e.type === 'boss')
      if (boss && bossHpBefore !== undefined && boss.hp < bossHpBefore) {
        playSound('bossHurt')
      }

      const newState = data.state

      if (newState === 'paused') {
        setOverlay('paused')
      } else if (newState === 'playing') {
        setOverlay((prev) => (prev === 'paused' ? 'playing' : prev))
      } else if (newState === 'levelComplete' && prevState !== 'levelComplete' && !callbacksFiredRef.current) {
        playSound('levelComplete')
        callbacksFiredRef.current = true
        setOverlay('levelComplete')
      } else if (newState === 'gameOver' && prevState !== 'gameOver' && !callbacksFiredRef.current) {
        playSound('gameOver')
        callbacksFiredRef.current = true
        setOverlay('done')
        // Short delay so player can see the death frame
        const score = data.player.score
        const hs = data.highscore
        setTimeout(() => onGameOver(score, hs), 800)
      } else if (newState === 'victory' && prevState !== 'victory' && !callbacksFiredRef.current) {
        playSound('victory')
        callbacksFiredRef.current = true
        setOverlay('done')
        const score = data.player.score
        const reviews = data.player.reviewsCollected
        const hs = data.highscore
        setTimeout(() => onVictory(score, reviews, hs), 600)
      }
    }

    // -- Render (always, even when paused/complete, so canvas stays visible) --
    renderFrame(ctx, data)

    // Throttled HUD re-render (~15fps for HUD is plenty)
    if (Math.floor(timestamp / 66) !== Math.floor((timestamp - raw) / 66)) {
      setHudTick((t) => t + 1)
    }
  }, [renderFrame, onGameOver, onVictory])

  // ---------------------------------------------------------------------------
  // initAudio on first keydown or touchstart (browser requires user gesture)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let audioInited = false
    const handleFirstGesture = () => {
      if (!audioInited) {
        initAudio()
        audioInited = true
      }
    }
    window.addEventListener('keydown', handleFirstGesture, { once: true })
    window.addEventListener('touchstart', handleFirstGesture, { once: true })
    return () => {
      window.removeEventListener('keydown', handleFirstGesture)
      window.removeEventListener('touchstart', handleFirstGesture)
    }
  }, [])

  // ---------------------------------------------------------------------------
  // Mount / level change effect
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!active) return

    // Reset and initialise game data for the chosen level
    callbacksFiredRef.current = false
    gameDataRef.current = initGameData(startLevel)
    setOverlay('playing')
    lastTimeRef.current = performance.now()

    // Cache context and configure rendering
    const canvas = canvasRef.current
    if (canvas) {
      ctxRef.current = canvas.getContext('2d')
      canvas.style.imageRendering = 'pixelated'
    }

    // Attach keyboard listeners
    const detachInput = attachInputListeners(inputRef.current)

    // Kick off the RAF loop
    rafRef.current = requestAnimationFrame(gameLoop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      detachInput()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, startLevel])

  // ---------------------------------------------------------------------------
  // Level complete: advance to next level or trigger victory
  // ---------------------------------------------------------------------------
  const handleNextLevel = useCallback(() => {
    const data = gameDataRef.current
    if (!data) return

    const current = data.currentLevel
    const next = (current + 1) as LevelId

    if (next > 3) {
      // Completed all levels
      if (!callbacksFiredRef.current) {
        callbacksFiredRef.current = true
        onVictory(data.player.score, data.player.reviewsCollected, data.highscore)
      }
      return
    }

    // Carry forward score / lives / reviews / coins
    const carriedScore = data.player.score
    const carriedLives = data.player.lives
    const carriedReviews = data.player.reviewsCollected
    const carriedCoins = data.player.coins
    const carriedHighscore = data.highscore

    callbacksFiredRef.current = false
    const newData = initGameData(next)
    newData.player.score = carriedScore
    newData.player.lives = carriedLives
    newData.player.reviewsCollected = carriedReviews
    newData.player.coins = carriedCoins
    newData.highscore = carriedHighscore
    gameDataRef.current = newData

    setOverlay('playing')
    lastTimeRef.current = performance.now()
  }, [initGameData, onVictory])

  // ---------------------------------------------------------------------------
  // Pause: resume via button (P key is handled by engine via input listener)
  // ---------------------------------------------------------------------------
  const handleResume = useCallback(() => {
    const data = gameDataRef.current
    if (!data) return
    data.state = 'playing'
    setOverlay('playing')
  }, [])

  // ---------------------------------------------------------------------------
  // Snapshot of game data for React overlays
  // (gameDataRef is mutable, so we read it at render time — hudTick forces update)
  // ---------------------------------------------------------------------------
  const data = gameDataRef.current
  void hudTick // suppress unused-variable warning; it drives re-renders

  return (
    <div style={{ position: 'relative', width: GAME_WIDTH, height: GAME_HEIGHT }}>
      <canvas
        ref={canvasRef}
        className="game-canvas"
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
      />

      {/* HUD — visible while playing or paused */}
      {data && (overlay === 'playing' || overlay === 'paused') && (
        <Hud
          score={data.player.score}
          lives={data.player.lives}
          coins={data.player.coins}
          reviewsCollected={data.player.reviewsCollected}
          powerup={data.player.powerup}
          powerupTimer={data.player.powerupTimer}
          levelName={data.levelName}
          paused={overlay === 'paused'}
          highscore={data.highscore}
          comboCount={data.player.comboCount}
        />
      )}

      {/* Pause overlay */}
      {overlay === 'paused' && (
        <PauseScreen onResume={handleResume} />
      )}

      {/* Level complete overlay */}
      {overlay === 'levelComplete' && data && (
        <LevelCompleteScreen
          levelName={data.levelName}
          score={data.player.score}
          reviewsCollected={data.player.reviewsCollected}
          timeElapsed={data.timeElapsed}
          currentLevel={data.currentLevel}
          onNext={handleNextLevel}
          onMenu={onMenu}
        />
      )}
    </div>
  )
}
