import React, { useRef, useEffect, useCallback } from 'react'
import { GAME_WIDTH, GAME_HEIGHT } from './physics'
import { createInputState, attachInputListeners, mergeTouchInput } from './input'
import { createGameData, updateGame, renderFrame, preloadAll } from './engine'
import type { GameData } from './types'

interface GameV2Props {
  onVictory: () => void
  onMenu: () => void
}

type TouchInput = { left: boolean; right: boolean; jump: boolean; jumpJustPressed: boolean }

export default function GameV2({ onVictory, onMenu }: GameV2Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameRef = useRef<GameData | null>(null)
  const rafRef = useRef<number>(0)
  const inputRef = useRef(createInputState())
  const touchRef = useRef<TouchInput>({ left: false, right: false, jump: false, jumpJustPressed: false })
  const lastTimeRef = useRef<number>(0)
  const callbackFiredRef = useRef(false)

  const startLevel = useCallback((idx: number, carriedScore = 0, carriedLives = 3) => {
    callbackFiredRef.current = false
    const data = createGameData(idx)
    data.player.score = carriedScore
    data.player.lives = carriedLives
    gameRef.current = data
  }, [])

  // Tap/click on terminal screens: game over → restart, level complete → next
  const handleCanvasClick = useCallback(() => {
    const data = gameRef.current
    if (!data) return
    if (data.status === 'gameOver') {
      startLevel(0)
    } else if (data.status === 'levelComplete') {
      startLevel(data.levelIndex + 1, data.player.score, data.player.lives)
    }
  }, [startLevel])

  useEffect(() => {
    preloadAll()
    startLevel(0)

    const canvas = canvasRef.current
    if (canvas) canvas.style.imageRendering = 'pixelated'

    const detachKeys = attachInputListeners(inputRef.current)

    const loop = (ts: number) => {
      rafRef.current = requestAnimationFrame(loop)
      const ctx = canvasRef.current?.getContext('2d')
      const data = gameRef.current
      if (!ctx || !data) return

      const raw = ts - lastTimeRef.current
      const dt = Math.min(raw / 16.667, 3)
      lastTimeRef.current = ts

      const merged = mergeTouchInput(inputRef.current, touchRef.current)
      if (touchRef.current.jumpJustPressed) touchRef.current.jumpJustPressed = false

      const prevStatus = data.status
      updateGame(data, merged, dt)

      if (!callbackFiredRef.current && data.status === 'victory' && prevStatus !== 'victory') {
        callbackFiredRef.current = true
        setTimeout(onVictory, 1800)
      }

      renderFrame(ctx, data)
    }

    lastTimeRef.current = performance.now()
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafRef.current)
      detachKeys()
    }
  }, [startLevel, onVictory])

  // Touch button helpers
  const press = (key: keyof TouchInput, down: boolean) => () => {
    if (key === 'jump' && down && !touchRef.current.jump) {
      touchRef.current.jumpJustPressed = true
    }
    touchRef.current[key] = down
  }

  const circleBtnStyle = (bg: string): React.CSSProperties => ({
    width: 64,
    height: 64,
    borderRadius: '50%',
    border: 'none',
    backgroundColor: bg,
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 700,
    cursor: 'pointer',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    touchAction: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  })

  return (
    <div style={{ position: 'relative', width: GAME_WIDTH, backgroundColor: '#101827' }}>
      {/* Game canvas */}
      <canvas
        ref={canvasRef}
        width={GAME_WIDTH}
        height={GAME_HEIGHT}
        style={{ display: 'block' }}
        onClick={handleCanvasClick}
      />

      {/* Touch control row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          backgroundColor: 'rgba(0,0,0,0.5)',
        }}
      >
        {/* Left + Right */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            style={circleBtnStyle('rgba(255,255,255,0.18)')}
            onPointerDown={press('left', true)}
            onPointerUp={press('left', false)}
            onPointerLeave={press('left', false)}
          >
            ←
          </button>
          <button
            style={circleBtnStyle('rgba(255,255,255,0.18)')}
            onPointerDown={press('right', true)}
            onPointerUp={press('right', false)}
            onPointerLeave={press('right', false)}
          >
            →
          </button>
        </div>

        {/* Menu button */}
        <button
          style={{ ...circleBtnStyle('rgba(255,255,255,0.1)'), width: 44, height: 44, fontSize: 14 }}
          onClick={onMenu}
        >
          ✕
        </button>

        {/* Jump */}
        <button
          style={circleBtnStyle('#E63946')}
          onPointerDown={press('jump', true)}
          onPointerUp={press('jump', false)}
          onPointerLeave={press('jump', false)}
        >
          ↑
        </button>
      </div>
    </div>
  )
}
