import { useEffect, useRef, useCallback, useState } from 'react'
import { GAME_WIDTH, GAME_HEIGHT } from './types'
import { createGameData, updateGame, renderGame, preloadAll } from './engine'
import { isAssetsReady } from './sprites'
import { createInput, attachKeyboard, setLeft, setRight, setJump, setDown, setFire } from './input'
import type { GameData, InputState } from './types'

interface GameCanvasProps {
  onClose: () => void
  onGameOver: (score: number) => void
}

const SLIDES = [
  {
    title: 'Herlev, en stille aften...',
    body: 'Zeynos er ved at lukke sin restaurant for natten.',
  },
  {
    title: 'Pludselig!',
    body: 'En tyv bryder ind og stjaeler den hemmelige kebab-opskrift!',
  },
  {
    title: 'Ingen opskrift. Ingen kebab.',
    body: 'Fang ham — og red Zeynos!',
  },
]

async function buildShareCanvas(score: number, won: boolean): Promise<HTMLCanvasElement> {
  await document.fonts.ready
  const S = 1080
  const c2 = document.createElement('canvas')
  c2.width = S
  c2.height = S
  const g = c2.getContext('2d')!
  g.textAlign = 'center'

  // Background
  const bg = g.createRadialGradient(S / 2, S * 0.28, 0, S / 2, S / 2, S * 0.9)
  bg.addColorStop(0, '#420800')
  bg.addColorStop(0.6, '#180300')
  bg.addColorStop(1, '#060100')
  g.fillStyle = bg
  g.fillRect(0, 0, S, S)

  // Subtle noise texture dots
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`
    g.fillRect(Math.random() * S, Math.random() * S, 1, 1)
  }

  // Top red bar
  const topBar = g.createLinearGradient(0, 0, S, 0)
  topBar.addColorStop(0, '#8B0000')
  topBar.addColorStop(0.5, '#D32F2F')
  topBar.addColorStop(1, '#8B0000')
  g.fillStyle = topBar
  g.fillRect(0, 0, S, 14)
  g.fillRect(0, S - 14, S, 14)

  // Logo
  const logoEl = document.querySelector('img[alt="Zeynos"]') as HTMLImageElement | null
  if (logoEl?.complete && logoEl.naturalWidth > 0) {
    g.save()
    g.beginPath()
    ;(g as CanvasRenderingContext2D & { roundRect: (...a: unknown[]) => void }).roundRect(S / 2 - 72, 42, 144, 144, 22)
    g.clip()
    g.drawImage(logoEl, S / 2 - 72, 42, 144, 144)
    g.restore()
  }

  // Brand name
  g.fillStyle = '#FFFFFF'
  g.font = '800 52px Poppins, sans-serif'
  g.fillText('ZEYNOS KEBAB', S / 2, 240)
  g.fillStyle = 'rgba(255,255,255,0.32)'
  g.font = '30px Poppins, sans-serif'
  g.fillText('HERLEV  ·  KEBAB  ·  STREET FOOD', S / 2, 284)

  // Divider
  const div = g.createLinearGradient(S / 2 - 120, 0, S / 2 + 120, 0)
  div.addColorStop(0, 'transparent')
  div.addColorStop(0.5, '#D32F2F')
  div.addColorStop(1, 'transparent')
  g.fillStyle = div
  g.fillRect(S / 2 - 120, 308, 240, 3)

  // Status badge
  g.fillStyle = won ? '#D32F2F' : 'rgba(255,255,255,0.09)'
  g.beginPath()
  ;(g as CanvasRenderingContext2D & { roundRect: (...a: unknown[]) => void }).roundRect(S / 2 - 170, 330, 340, 72, 36)
  g.fill()
  if (!won) {
    g.strokeStyle = 'rgba(255,255,255,0.15)'
    g.lineWidth = 2
    g.stroke()
  }
  g.fillStyle = won ? '#FFFFFF' : 'rgba(255,255,255,0.42)'
  g.font = '28px "Press Start 2P", monospace'
  g.fillText(won ? 'DU VANDT SPILLET!' : 'GAME OVER', S / 2, 376)

  // Huge score
  const scoreStr = score.toLocaleString('da-DK')
  const sfz = scoreStr.length <= 3 ? 230 : scoreStr.length <= 4 ? 190 : scoreStr.length <= 5 ? 160 : 130
  g.shadowColor = 'rgba(254,179,0,0.85)'
  g.shadowBlur = 55
  g.fillStyle = '#FEB300'
  g.font = `bold ${sfz}px "Press Start 2P", monospace`
  g.fillText(scoreStr, S / 2, 620)
  g.shadowBlur = 0

  g.fillStyle = 'rgba(255,255,255,0.22)'
  g.font = '30px "Press Start 2P", monospace'
  g.fillText('P O I N T', S / 2, 672)

  // Challenge box
  g.fillStyle = 'rgba(211,47,47,0.18)'
  g.strokeStyle = 'rgba(211,47,47,0.45)'
  g.lineWidth = 2
  g.beginPath()
  ;(g as CanvasRenderingContext2D & { roundRect: (...a: unknown[]) => void }).roundRect(60, 698, S - 120, 148, 18)
  g.fill()
  g.stroke()

  g.fillStyle = '#FFFFFF'
  g.font = `bold 50px Poppins, sans-serif`
  g.fillText(`Kan DU slå ${scoreStr} point?`, S / 2, 762)
  g.fillStyle = 'rgba(255,255,255,0.62)'
  g.font = '34px Poppins, sans-serif'
  g.fillText('Ugens topscorer vinder en GRATIS menu!', S / 2, 816)

  // App CTA bar
  g.fillStyle = 'rgba(255,255,255,0.06)'
  g.fillRect(0, 868, S, 68)
  g.fillStyle = '#FEB300'
  g.font = 'bold 30px Poppins, sans-serif'
  g.fillText('Hent Zeynos-appen gratis  ·  zeynos.dk', S / 2, 910)

  // Hashtags
  g.fillStyle = '#4a9eff'
  g.font = '30px Poppins, sans-serif'
  g.fillText('#ZeynosKebab  #OpskriftTyven  #Herlev', S / 2, 970)

  // Game title watermark
  g.fillStyle = 'rgba(211,47,47,0.55)'
  g.font = '20px "Press Start 2P", monospace'
  g.fillText('ZEYNOS: OPSKRIFT-TYVEN', S / 2, 1034)

  return c2
}

async function generateAndShare(score: number, won: boolean) {
  const canvas = await buildShareCanvas(score, won)
  return new Promise<void>((resolve) => {
    canvas.toBlob(async (blob) => {
      if (!blob) { resolve(); return }
      const file = new File([blob], 'zeynos-score.png', { type: 'image/png' })
      try {
        if (navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], title: 'Zeynos: Opskrift-Tyven' })
        } else if (navigator.share) {
          await navigator.share({
            title: 'Zeynos: Opskrift-Tyven',
            text: `Jeg scorede ${score.toLocaleString('da-DK')} point! Kan du slå det? Download Zeynos-appen gratis! #ZeynosKebab`,
          })
        } else {
          const url = URL.createObjectURL(blob)
          const a = document.createElement('a')
          a.href = url; a.download = 'zeynos-score.png'; a.click()
          setTimeout(() => URL.revokeObjectURL(url), 1500)
        }
      } catch { /* cancelled */ }
      resolve()
    }, 'image/png')
  })
}

export default function GameCanvas({ onClose, onGameOver }: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameRef = useRef<GameData | null>(null)
  const inputRef = useRef<InputState | null>(null)
  const restartRef = useRef<(() => void) | undefined>(undefined)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const [showShare, setShowShare] = useState<{ score: number; won: boolean } | null>(null)
  const [assetsReady, setAssetsReady] = useState(false)
  const [phase, setPhase] = useState<'story' | 'video' | 'tutorial' | 'game'>('story')
  const [slide, setSlide] = useState(0)
  const [displayedTitle, setDisplayedTitle] = useState('')
  const [displayedBody, setDisplayedBody] = useState('')
  const [typingDone, setTypingDone] = useState(false)
  const [generating, setGenerating] = useState(false)

  const restart = useCallback(() => {
    gameRef.current = createGameData(0)
  }, [])

  useEffect(() => {
    void restart
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!

    const dpr = window.devicePixelRatio || 1
    canvas.width = GAME_WIDTH * dpr
    canvas.height = GAME_HEIGHT * dpr
    canvas.style.width = GAME_WIDTH + 'px'
    canvas.style.height = GAME_HEIGHT + 'px'
    ctx.scale(dpr, dpr)

    preloadAll()

    const readyPoll = setInterval(() => {
      if (isAssetsReady()) { setAssetsReady(true); clearInterval(readyPoll) }
    }, 100)

    const input = createInput()
    inputRef.current = input
    const detachKeys = attachKeyboard(input)

    let game = createGameData(0)
    gameRef.current = game
    let lastTime = performance.now()
    let rafId: number
    let ended = false

    restartRef.current = () => {
      ended = false
      game = createGameData(0)
      gameRef.current = game
    }

    function loop(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      updateGame(game, input, dt)
      renderGame(ctx, game)

      if (game.status === 'gameOver' && game.deathTimer > 1.5 && !ended) {
        ended = true
        const hi = parseInt(localStorage.getItem('zeynos-hiscore') ?? '0')
        if (game.score > hi) localStorage.setItem('zeynos-hiscore', String(game.score))
        onGameOver(game.score)
        setShowShare({ score: game.score, won: false })
      }

      if (game.status === 'victory' && game.deathTimer > 1.5 && !ended) {
        ended = true
        const hi = parseInt(localStorage.getItem('zeynos-hiscore') ?? '0')
        if (game.score > hi) localStorage.setItem('zeynos-hiscore', String(game.score))
        onGameOver(game.score)
        setShowShare({ score: game.score, won: true })
      }

      if (game.status === 'levelComplete' && game.deathTimer > 2) {
        const prevScore = game.score
        game = createGameData(game.levelIndex + 1)
        game.score = prevScore
        gameRef.current = game
      }

      rafId = requestAnimationFrame(loop)
    }

    canvas.addEventListener('click', () => {})
    rafId = requestAnimationFrame(loop)

    return () => { cancelAnimationFrame(rafId); clearInterval(readyPoll); detachKeys() }
  }, [onGameOver])

  useEffect(() => {
    if (phase !== 'tutorial') return
    const t = setTimeout(() => setPhase('game'), 3000)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (phase !== 'story') return
    const fullTitle = SLIDES[slide].title
    const fullBody = SLIDES[slide].body
    setDisplayedTitle(''); setDisplayedBody(''); setTypingDone(false)
    let ti = 0, bi = 0
    let tTimer: ReturnType<typeof setInterval> | null = null
    let bTimer: ReturnType<typeof setInterval> | null = null
    tTimer = setInterval(() => {
      ti++
      setDisplayedTitle(fullTitle.slice(0, ti))
      if (ti >= fullTitle.length) {
        if (tTimer) clearInterval(tTimer); tTimer = null
        bTimer = setInterval(() => {
          bi++
          setDisplayedBody(fullBody.slice(0, bi))
          if (bi >= fullBody.length) { if (bTimer) clearInterval(bTimer); bTimer = null; setTypingDone(true) }
        }, 22)
      }
    }, 35)
    return () => { if (tTimer) clearInterval(tTimer); if (bTimer) clearInterval(bTimer) }
  }, [slide, phase])

  function handleSlideClick() {
    if (!typingDone) {
      setDisplayedTitle(SLIDES[slide].title)
      setDisplayedBody(SLIDES[slide].body)
      setTypingDone(true)
    } else if (slide < SLIDES.length - 1) {
      setSlide(s => s + 1)
    } else {
      setPhase('video')
    }
  }

  function handleCanvasTouchStart(e: React.TouchEvent) {
    const t = e.touches[0]
    touchStartRef.current = { x: t.clientX, y: t.clientY }
  }

  function handleCanvasTouchEnd(e: React.TouchEvent) {
    if (!touchStartRef.current || !inputRef.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStartRef.current.x
    const dy = t.clientY - touchStartRef.current.y
    touchStartRef.current = null
    if (dy < -45 && Math.abs(dy) > Math.abs(dx) * 1.2) {
      setJump(inputRef.current, true)
      setTimeout(() => setJump(inputRef.current!, false), 120)
    }
  }


  return (
    <>
      {/* Full-screen share card — rendered outside canvas stack */}
      {showShare && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 400,
          backgroundColor: '#060100',
          display: 'flex', flexDirection: 'column',
          fontFamily: 'Poppins, sans-serif',
        }}>
          {/* Background glow */}
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(120,0,0,0.55) 0%, transparent 70%)',
          }} />

          {/* Top bar */}
          <div style={{
            position: 'relative', zIndex: 2,
            background: 'linear-gradient(90deg, #8B0000, #D32F2F, #8B0000)',
            height: 6, flexShrink: 0,
          }} />

          {/* Scrollable card body */}
          <div style={{
            position: 'relative', zIndex: 2,
            flex: 1, overflowY: 'auto',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            padding: '24px 20px 12px',
            gap: 0,
          }}>
            {/* Brand header */}
            <img
              src="/logo.png"
              alt="Zeynos"
              style={{ height: 72, width: 'auto', borderRadius: 10, objectFit: 'contain', marginBottom: 8 }}
            />
            <div style={{ fontSize: 13, fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.12em', marginBottom: 3 }}>
              ZEYNOS KEBAB
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.32)', letterSpacing: '0.06em', marginBottom: 18 }}>
              HERLEV  ·  KEBAB  ·  STREET FOOD
            </div>

            {/* Red divider */}
            <div style={{
              width: 80, height: 2, marginBottom: 18,
              background: 'linear-gradient(90deg, transparent, #D32F2F, transparent)',
            }} />

            {/* Status badge */}
            <div style={{
              padding: '7px 22px', borderRadius: 30, marginBottom: 14,
              backgroundColor: showShare.won ? '#D32F2F' : 'rgba(255,255,255,0.08)',
              border: `1px solid ${showShare.won ? 'rgba(255,80,80,0.6)' : 'rgba(255,255,255,0.12)'}`,
            }}>
              <span style={{
                fontFamily: '"Press Start 2P", monospace', fontSize: 8,
                color: showShare.won ? '#FFFFFF' : 'rgba(255,255,255,0.4)',
                letterSpacing: '0.12em',
              }}>
                {showShare.won ? 'DU VANDT SPILLET!' : 'GAME OVER'}
              </span>
            </div>

            {/* Score */}
            <div style={{
              fontFamily: '"Press Start 2P", monospace',
              fontSize: showShare.score >= 10000 ? 38 : showShare.score >= 1000 ? 46 : 56,
              color: '#FEB300',
              lineHeight: 1,
              textShadow: '0 0 28px rgba(254,179,0,0.8), 0 0 60px rgba(254,179,0,0.3)',
              marginBottom: 6,
            }}>
              {showShare.score.toLocaleString('da-DK')}
            </div>
            <div style={{
              fontFamily: '"Press Start 2P", monospace', fontSize: 7,
              color: 'rgba(255,255,255,0.22)', letterSpacing: '0.2em', marginBottom: 20,
            }}>
              P O I N T  ·  ZEYNOS: OPSKRIFT-TYVEN
            </div>

            {/* Challenge box */}
            <div style={{
              width: '100%', maxWidth: 340,
              backgroundColor: 'rgba(211,47,47,0.13)',
              border: '1px solid rgba(211,47,47,0.35)',
              borderRadius: 14, padding: '16px 18px',
              textAlign: 'center', marginBottom: 14,
            }}>
              <div style={{ fontWeight: 800, fontSize: 17, color: '#FFFFFF', marginBottom: 6, lineHeight: 1.3 }}>
                Kan DU sla {showShare.score.toLocaleString('da-DK')} point?
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.62)', lineHeight: 1.55 }}>
                Ugens topscorer vinder en<br />
                <span style={{ color: '#FEB300', fontWeight: 700 }}>GRATIS menu</span> hos Zeynos Kebab!
              </div>
            </div>

            {/* App CTA */}
            <div style={{
              width: '100%', maxWidth: 340,
              backgroundColor: 'rgba(254,179,0,0.08)',
              border: '1px solid rgba(254,179,0,0.2)',
              borderRadius: 10, padding: '10px 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              marginBottom: 14,
            }}>
              <span className="material-symbols-rounded" style={{ fontSize: 18, color: '#FEB300' }}>phone_iphone</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
                Hent Zeynos-appen gratis  ·  zeynos.dk
              </span>
            </div>

            {/* Hashtags */}
            <div style={{ fontSize: 12, color: '#4a9eff', marginBottom: 4 }}>
              #ZeynosKebab  #OpskriftTyven  #Herlev
            </div>
          </div>

          {/* Bottom action area */}
          <div style={{
            position: 'relative', zIndex: 2,
            padding: '12px 16px 28px',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex', flexDirection: 'column', gap: 8,
          }}>
            <button
              disabled={generating}
              onClick={async () => {
                setGenerating(true)
                await generateAndShare(showShare.score, showShare.won)
                setGenerating(false)
              }}
              style={{
                width: '100%', padding: '16px',
                background: generating
                  ? 'rgba(120,0,0,0.5)'
                  : 'linear-gradient(135deg, #D32F2F 0%, #9B0000 100%)',
                color: '#FFFFFF', border: 'none', borderRadius: 10,
                fontFamily: '"Press Start 2P", monospace', fontSize: 9,
                letterSpacing: '0.1em', cursor: generating ? 'default' : 'pointer',
                opacity: generating ? 0.7 : 1,
              }}
            >
              {generating ? 'GENERERER BILLEDE...' : 'GEM & DEL PA INSTAGRAM'}
            </button>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.28)', textAlign: 'center', lineHeight: 1.5 }}>
              Gem billedet til kamerarullen → åbn Instagram → del som story
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => { setShowShare(null); restartRef.current?.() }}
                style={{
                  flex: 1, padding: '12px',
                  backgroundColor: 'transparent',
                  color: 'rgba(255,255,255,0.45)',
                  border: '1px solid rgba(255,255,255,0.13)',
                  borderRadius: 8, fontSize: 13, fontWeight: 600,
                  fontFamily: 'Poppins, sans-serif', cursor: 'pointer',
                }}
              >
                Spil igen
              </button>
              <button
                onClick={onClose}
                style={{
                  flex: 1, padding: '12px',
                  backgroundColor: 'transparent',
                  color: 'rgba(255,255,255,0.45)',
                  border: '1px solid rgba(255,255,255,0.13)',
                  borderRadius: 8, fontSize: 13, fontWeight: 600,
                  fontFamily: 'Poppins, sans-serif', cursor: 'pointer',
                }}
              >
                Ga tilbage
              </button>
            </div>
          </div>

          {/* Bottom bar */}
          <div style={{
            background: 'linear-gradient(90deg, #8B0000, #D32F2F, #8B0000)',
            height: 6, flexShrink: 0,
          }} />
        </div>
      )}

      {/* Game shell */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 200,
        backgroundColor: '#000',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <div style={{ position: 'relative' }}>
          <canvas
            ref={canvasRef}
            style={{ touchAction: 'none', display: 'block' }}
            onTouchStart={handleCanvasTouchStart}
            onTouchEnd={handleCanvasTouchEnd}
          />

          {/* Floating close button */}
          {!showShare && (
            <button
              onClick={onClose}
              style={{
                position: 'absolute', top: 52, right: 8, zIndex: 50,
                width: 32, height: 32, borderRadius: '50%',
                backgroundColor: 'rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: 'rgba(255,255,255,0.75)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <span className="material-symbols-rounded" style={{ fontSize: 16 }}>close</span>
            </button>
          )}

          {/* Loading overlay */}
          {!assetsReady && phase === 'game' && (
            <div style={{
              position: 'absolute', inset: 0, zIndex: 5,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: '#0a0a0a',
            }}>
              <div style={{ textAlign: 'center' }}>
                <img src="/logo.png" alt="Zeynos" style={{ height: 80, width: 'auto', marginBottom: 16, borderRadius: 8 }} />
                <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 9, color: '#D32F2F', letterSpacing: '0.1em' }}>
                  INDLAASER...
                </div>
              </div>
            </div>
          )}

          {/* Story slides */}
          {phase === 'story' && (
            <div
              onClick={handleSlideClick}
              style={{
                position: 'absolute', inset: 0, zIndex: 30,
                backgroundColor: '#0a0a0a', cursor: 'pointer', userSelect: 'none',
              }}
            >
              <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)',
                zIndex: 1,
              }} />
              <div style={{
                position: 'relative', zIndex: 2,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                height: '100%', padding: '0 24px',
              }}>
                <img src="/logo.png" alt="Zeynos" style={{ height: 60, width: 'auto', marginBottom: 6, borderRadius: 8, objectFit: 'contain' }} />
                <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: '#D32F2F', letterSpacing: '0.08em', marginBottom: 4 }}>
                  ZEYNOS: OPSKRIFT-TYVEN
                </span>
                <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 13, color: '#FEB300', textAlign: 'center', marginTop: 28, lineHeight: 1.8, minHeight: '2em' }}>
                  {displayedTitle}
                </div>
                <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 8, color: 'rgba(255,255,255,0.8)', textAlign: 'center', lineHeight: 2, maxWidth: 280, minHeight: '4em', marginTop: 12 }}>
                  {displayedBody}
                  {typingDone && <span className="blink">_</span>}
                </div>
                <div style={{ position: 'absolute', bottom: 54, display: 'flex', gap: 6 }}>
                  {SLIDES.map((_, i) => (
                    <div key={i} style={{ width: i === slide ? 20 : 6, height: 6, borderRadius: 3, backgroundColor: i === slide ? '#D32F2F' : 'rgba(255,255,255,0.2)', transition: 'width 0.2s' }} />
                  ))}
                </div>
                <div style={{ position: 'absolute', bottom: 28, fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
                  {slide < SLIDES.length - 1 ? 'TRYK FOR AT FORTSAETTE' : 'TRYK FOR AT STARTE'}
                </div>
              </div>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, backgroundColor: '#D32F2F' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 4, backgroundColor: '#D32F2F' }} />
            </div>
          )}

          {/* Intro video */}
          {phase === 'video' && (
            <div style={{ position: 'absolute', inset: 0, zIndex: 30, backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <video
                src="/intro.mp4"
                autoPlay
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                onEnded={() => setPhase('tutorial')}
              />
              <button
                onClick={() => setPhase('tutorial')}
                style={{
                  position: 'absolute', top: 12, right: 12,
                  background: 'rgba(0,0,0,0.55)', color: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20,
                  padding: '6px 16px', fontFamily: 'Poppins, sans-serif', fontSize: 12, cursor: 'pointer',
                }}
              >
                Spring over
              </button>
            </div>
          )}

          {/* Tutorial */}
          {phase === 'tutorial' && (
            <div
              onClick={() => setPhase('game')}
              style={{
                position: 'absolute', inset: 0, zIndex: 30,
                backgroundColor: 'rgba(0,0,0,0.9)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                cursor: 'pointer', userSelect: 'none',
              }}
            >
              <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 10, color: '#FEB300', letterSpacing: '0.12em', marginBottom: 32 }}>
                KONTROLLER
              </div>
              {([
                { icon: 'keyboard_arrow_up',     label: 'HOP',      sub: 'knap eller swipe op', color: '#D32F2F' },
                { icon: 'swap_horiz',            label: 'LØB',      sub: 'pil venstre / højre', color: '#FFFFFF' },
                { icon: 'local_fire_department', label: 'SKYD ILD', sub: 'orange knap (chili-power)', color: '#FF6B00' },
                { icon: 'arrow_downward',        label: 'TUNNEL',   sub: 'hold ned på grønt rør', color: '#4CAF50' },
              ] as const).map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18, width: 250 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span className="material-symbols-rounded" style={{ fontSize: 24, color: item.color }}>{item.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: '#FFFFFF', letterSpacing: '0.05em' }}>{item.label}</div>
                    <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>{item.sub}</div>
                  </div>
                </div>
              ))}
              <div style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: 'rgba(255,255,255,0.22)', marginTop: 20, letterSpacing: '0.06em' }}>
                TRYK FOR AT STARTE
              </div>
            </div>
          )}

          {/* Game controls — dark gradient overlay, no white bar */}
          {phase === 'game' && (
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: 104,
              background: 'linear-gradient(to top, rgba(0,0,0,0.78) 55%, transparent)',
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
              padding: '0 14px 14px', pointerEvents: 'none', userSelect: 'none',
            }}>

              {/* Left cluster: movement pill + secondary row */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, pointerEvents: 'auto' }}>

                {/* ← → as unified pill */}
                <div style={{
                  display: 'flex',
                  borderRadius: 13,
                  overflow: 'hidden',
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(4px)',
                }}>
                  <button
                    onPointerDown={e => { e.preventDefault(); setLeft(inputRef.current!, true) }}
                    onPointerUp={() => setLeft(inputRef.current!, false)}
                    onPointerLeave={() => setLeft(inputRef.current!, false)}
                    style={{ width: 62, height: 46, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitTapHighlightColor: 'transparent', touchAction: 'none' }}
                    aria-label="Venstre"
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: 24 }}>arrow_back</span>
                  </button>
                  <div style={{ width: 1, backgroundColor: 'rgba(255,255,255,0.12)', alignSelf: 'stretch' }} />
                  <button
                    onPointerDown={e => { e.preventDefault(); setRight(inputRef.current!, true) }}
                    onPointerUp={() => setRight(inputRef.current!, false)}
                    onPointerLeave={() => setRight(inputRef.current!, false)}
                    style={{ width: 62, height: 46, background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitTapHighlightColor: 'transparent', touchAction: 'none' }}
                    aria-label="Højre"
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: 24 }}>arrow_forward</span>
                  </button>
                </div>

                {/* ↓ and fire as slim secondary row */}
                <div style={{ display: 'flex', gap: 5 }}>
                  <button
                    onPointerDown={e => { e.preventDefault(); setDown(inputRef.current!, true) }}
                    onPointerUp={() => setDown(inputRef.current!, false)}
                    onPointerLeave={() => setDown(inputRef.current!, false)}
                    style={{ width: 60, height: 30, borderRadius: 8, backgroundColor: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.45)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitTapHighlightColor: 'transparent', touchAction: 'none' }}
                    aria-label="Ned"
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: 15 }}>arrow_downward</span>
                  </button>
                  <button
                    onPointerDown={e => { e.preventDefault(); setFire(inputRef.current!, true) }}
                    onPointerUp={() => setFire(inputRef.current!, false)}
                    onPointerLeave={() => setFire(inputRef.current!, false)}
                    style={{ width: 60, height: 30, borderRadius: 8, backgroundColor: 'rgba(255,80,0,0.55)', border: '1px solid rgba(255,120,0,0.25)', color: 'rgba(255,255,255,0.85)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', WebkitTapHighlightColor: 'transparent', touchAction: 'none' }}
                    aria-label="Skyd"
                  >
                    <span className="material-symbols-rounded" style={{ fontSize: 15 }}>local_fire_department</span>
                  </button>
                </div>
              </div>

              {/* Jump — large, right side */}
              <button
                onPointerDown={e => { e.preventDefault(); setJump(inputRef.current!, true) }}
                onPointerUp={() => setJump(inputRef.current!, false)}
                onPointerLeave={() => setJump(inputRef.current!, false)}
                style={{
                  width: 70, height: 70, borderRadius: '50%',
                  backgroundColor: '#D32F2F',
                  border: '2px solid rgba(255,120,120,0.3)',
                  color: '#FFFFFF', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: '0 6px 20px rgba(211,47,47,0.55)',
                  pointerEvents: 'auto', WebkitTapHighlightColor: 'transparent', touchAction: 'none',
                }}
                aria-label="Hop"
              >
                <span className="material-symbols-rounded" style={{ fontSize: 30 }}>keyboard_arrow_up</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
