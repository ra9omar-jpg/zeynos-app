import { useState, useEffect } from 'react'
import TopBar from '../components/TopBar'
import { useStore } from '../store'
import { leaderboard } from '../data/leaderboard'
import GameCanvas from '../game/GameCanvas'
import TouchControls from '../game/ui/TouchControls'
import { GAME_WIDTH, GAME_HEIGHT } from '../game/constants'

const HEADER_H = 52

export default function GamePage() {
  const { user } = useStore()
  const [showGame, setShowGame] = useState(false)
  const [gameScale, setGameScale] = useState(1)

  useEffect(() => {
    function handleResize() {
      // Scale to fill the screen width exactly. On portrait phone this is the
      // binding constraint (960px wide game on ~390px screen = 0.406).
      // Cap at 1 on desktop so the game never scales up beyond native size.
      const scale = Math.min(window.innerWidth / GAME_WIDTH, 1)
      setGameScale(scale)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [showGame])

  const gameHighscore = parseInt(
    localStorage.getItem('kebab-kongen-highscore') ?? '0',
    10,
  ) || 0

  const top3 = leaderboard.slice(0, 3)
  const currentUserEntry = user
    ? leaderboard.find(
        (e) => e.name.toLowerCase() === user.name.toLowerCase(),
      )
    : undefined

  if (showGame) {
    const gameH = Math.round(GAME_HEIGHT * gameScale)
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          // z-index 100 covers the bottom nav (z-50) and any other overlay
          zIndex: 100,
          backgroundColor: '#101827',
        }}
      >
        {/* Back bar */}
        <div
          style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: HEADER_H,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '0 16px',
            background: 'rgba(16,24,39,0.95)',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            zIndex: 10,
          }}
        >
          <button
            onClick={() => setShowGame(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e5e2e1', display: 'flex', alignItems: 'center' }}
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <span style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700, fontSize: 14, color: '#ffb3b1', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            KEBAB KONGEN
          </span>
        </div>

        {/* Game canvas — scaled to fill width, anchored top-left */}
        <div
          style={{
            position: 'absolute',
            top: HEADER_H,
            left: 0,
            width: gameH > 0 ? Math.round(GAME_WIDTH * gameScale) : '100%',
            height: gameH,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: GAME_WIDTH,
              height: GAME_HEIGHT,
              transform: `scale(${gameScale})`,
              transformOrigin: 'top left',
            }}
          >
            <GameCanvas
              startLevel={1}
              active={showGame}
              onGameOver={() => setShowGame(false)}
              onVictory={() => setShowGame(false)}
              onMenu={() => setShowGame(false)}
            />
          </div>
        </div>

        {/* Touch controls — fixed at bottom, above game overlay */}
        <TouchControls visible={showGame} />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full" style={{ backgroundColor: '#FAF8F5' }}>
      <TopBar title="Spil & Vind" />

      <div className="flex-1 overflow-y-auto px-4 pb-28 pt-4">
        {/* Header */}
        <div className="text-center mb-5">
          <h1
            className="font-headline text-center"
            style={{ fontSize: 28, fontWeight: 700, color: '#1C1917' }}
          >
            Spil og vind gratis mad
          </h1>
          <p className="mt-1" style={{ color: '#78716C' }}>
            Din score:{' '}
            <span style={{ color: '#C0920A', fontWeight: 600 }}>
              {gameHighscore.toLocaleString('da-DK')}
            </span>
          </p>
        </div>

        {/* Game preview card — intentionally dark */}
        <div
          className="relative w-full rounded-[20px] overflow-hidden cursor-pointer"
          style={{ aspectRatio: '16/9', backgroundColor: '#1A1A1A' }}
          onClick={() => setShowGame(true)}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <span
              className="font-headline tracking-widest"
              style={{ fontSize: 32, fontWeight: 700, color: '#FFFFFF', letterSpacing: '0.15em' }}
            >
              KEBAB KONGEN
            </span>
            <span
              className="font-headline"
              style={{ fontSize: 16, color: '#F4A261' }}
            >
              Herlev Nights
            </span>
            <button
              className="w-20 h-20 rounded-full flex items-center justify-center shadow-fab mt-4"
              style={{ backgroundColor: '#E63946' }}
              onClick={(e) => { e.stopPropagation(); setShowGame(true) }}
            >
              <span
                className="material-symbols-outlined text-white"
                style={{ fontSize: 36, fontVariationSettings: "'FILL' 1" }}
              >
                play_arrow
              </span>
            </button>
          </div>
        </div>

        {/* Monthly Challenge card */}
        <div
          className="rounded-[20px] p-5 relative overflow-hidden mt-4"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-red to-brand-orange" />

          <div className="flex items-center justify-between">
            <span className="font-headline" style={{ fontSize: 18, color: '#1C1917' }}>
              Månedens Zeynos Challenge
            </span>
            <div
              className="flex items-center gap-1 rounded-full px-3 py-1"
              style={{ backgroundColor: '#F5F2EF' }}
            >
              <span
                className="material-symbols-outlined"
                style={{ fontSize: 16, color: '#C0920A' }}
              >
                timer
              </span>
              <span className="text-sm" style={{ color: '#44403C' }}>12 dage tilbage</span>
            </div>
          </div>

          <p className="mt-1 text-sm" style={{ color: '#F4A261' }}>
            Vind gratis menu
          </p>

          <div
            className="mt-3 rounded-xl p-3 flex items-center gap-3"
            style={{ backgroundColor: '#F5F2EF', border: '1px solid rgba(0,0,0,0.06)' }}
          >
            <span
              className="material-symbols-outlined text-2xl"
              style={{ color: '#F4A261', fontVariationSettings: "'FILL' 1" }}
            >
              emoji_events
            </span>
            <span className="text-sm" style={{ color: '#44403C' }}>
              Top 1 vinder gratis Zeynos Menu
            </span>
          </div>
        </div>

        {/* Leaderboard */}
        <div
          className="rounded-[20px] p-5 mt-4"
          style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 1px 6px rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="font-headline" style={{ fontSize: 18, color: '#1C1917' }}>
              Topspillere
            </span>
            <button className="text-sm" style={{ color: '#E63946' }}>Se alle</button>
          </div>

          <div className="flex flex-col gap-2">
            {top3.map((entry) => {
              const isUser =
                user && user.name.toLowerCase() === entry.name.toLowerCase()
              const displayName = isUser ? `${entry.name} (dig)` : entry.name

              if (entry.rank === 1) {
                return (
                  <div
                    key={entry.rank}
                    className="rounded-xl p-3 flex items-center gap-4 relative overflow-hidden"
                    style={{
                      backgroundColor: '#FFF8F3',
                      border: '1px solid rgba(233,196,106,0.3)',
                    }}
                  >
                    <div
                      className="absolute left-0 top-0 bottom-0 w-1"
                      style={{ backgroundColor: '#E9C46A' }}
                    />
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                      style={{ backgroundColor: 'rgba(233,196,106,0.2)', color: '#C0920A' }}
                    >
                      {entry.rank}
                    </div>
                    <span className="flex-1 font-medium" style={{ color: '#1C1917' }}>{displayName}</span>
                    <span className="font-bold text-sm" style={{ color: '#C0920A' }}>
                      {entry.score.toLocaleString('da-DK')}
                    </span>
                  </div>
                )
              }

              return (
                <div key={entry.rank} className="flex items-center gap-4 p-2">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{ backgroundColor: '#F0EDE9', color: '#78716C' }}
                  >
                    {entry.rank}
                  </div>
                  <span className="flex-1" style={{ color: '#1C1917' }}>{displayName}</span>
                  <span className="text-sm" style={{ color: '#78716C' }}>
                    {entry.score.toLocaleString('da-DK')}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Current user position if outside top 3 */}
          {currentUserEntry && currentUserEntry.rank > 3 && (
            <div
              className="mt-4 rounded-full px-4 py-2 text-center text-sm"
              style={{ backgroundColor: '#F5F2EF', color: '#44403C' }}
            >
              Din placering: #{currentUserEntry.rank} med{' '}
              {currentUserEntry.score.toLocaleString('da-DK')} point
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
