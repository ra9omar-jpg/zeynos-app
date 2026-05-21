import { useState } from 'react'
import TopBar from '../components/TopBar'
import GameCanvas from '../game/index'
import { useStore } from '../store'

const LEADERBOARD = [
  { rank: 1, name: 'Mikkel S.', score: 4850 },
  { rank: 2, name: 'Anders L.', score: 4200 },
  { rank: 3, name: 'Sofie M.', score: 3950 },
  { rank: 4, name: 'Rani', score: 3400 },
  { rank: 5, name: 'Jonas K.', score: 2900 },
]

export default function GamePage() {
  const { user } = useStore()
  const [showGame, setShowGame] = useState(false)
  const [lastScore, setLastScore] = useState<number | null>(null)
  const hiScore = parseInt(localStorage.getItem('zeynos-hiscore') ?? '0')

  function handleGameOver(score: number) {
    setLastScore(score)
  }

  if (showGame) {
    return <GameCanvas onClose={() => setShowGame(false)} onGameOver={handleGameOver} />
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 88, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar title="Game" />

      <div style={{ padding: '20px 20px 0' }}>
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          marginBottom: 16,
        }}>
          <div
            onClick={() => setShowGame(true)}
            style={{
              height: 210,
              position: 'relative',
              cursor: 'pointer',
              overflow: 'hidden',
            }}
          >
            {/* Game background as cover art */}
            <img
              src="/game-new/bg/level1.png"
              alt=""
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
            />

            {/* Dark overlay for legibility */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.55) 100%)',
            }} />

            {/* Scanline texture */}
            <div style={{
              position: 'absolute', inset: 0, pointerEvents: 'none',
              background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0.07) 4px)',
            }} />

            {/* Top score strip */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              padding: '10px 14px',
              display: 'flex', gap: 16, alignItems: 'center',
            }}>
              {lastScore !== null && (
                <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: 'rgba(255,255,255,0.6)' }}>
                  SCORE {lastScore.toLocaleString('da-DK')}
                </span>
              )}
              {hiScore > 0 && (
                <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: '#FEB300' }}>
                  HI {hiScore.toLocaleString('da-DK')}
                </span>
              )}
            </div>

            {/* Center play button */}
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10,
            }}>
              <div style={{
                width: 62, height: 62, borderRadius: '50%',
                backgroundColor: '#D32F2F',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 6px 24px rgba(211,47,47,0.6), 0 0 0 6px rgba(211,47,47,0.15)',
              }}>
                <span className="material-symbols-rounded material-fill" style={{ fontSize: 32, color: '#FFFFFF' }}>play_arrow</span>
              </div>
              <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em' }}>
                TRYK FOR AT SPILLE
              </span>
            </div>

            {/* Bottom title strip */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '8px 14px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            }}>
              <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em' }}>
                ZEYNOS: OPSKRIFT-TYVEN
              </span>
              <span style={{ fontFamily: '"Press Start 2P", monospace', fontSize: 7, color: '#D32F2F' }}>
                10 BANER
              </span>
            </div>
          </div>
          <div style={{ padding: '16px 20px' }}>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 20, color: '#1A1A1A', marginBottom: 4 }}>
              Zeynos: Opskrift-Tyven
            </div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#6B5E58' }}>
              Hver uge vinder topscoreren en gratis menu
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowGame(true)}
          style={{
            width: '100%',
            padding: '18px',
            backgroundColor: '#D32F2F',
            color: '#fff',
            border: 'none',
            borderRadius: 9999,
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            cursor: 'pointer',
            marginBottom: 28,
          }}
        >
          Spil nu
        </button>

        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '14px 20px',
            backgroundColor: '#F5F1EE',
            fontFamily: 'Poppins, sans-serif',
            fontSize: 11,
            fontWeight: 700,
            color: '#6B5E58',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}>
            Top 3 denne uge
          </div>
          {LEADERBOARD.slice(0, 3).map((entry, i) => (
            <div key={entry.rank} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '14px 20px',
              borderBottom: i < 2 ? '1px solid #E5DDD9' : 'none',
            }}>
              <span style={{
                fontFamily: 'Poppins, sans-serif',
                fontWeight: 700,
                fontSize: 13,
                color: entry.rank === 1 ? '#FEB300' : '#B8A9A4',
                width: 20,
                textAlign: 'center',
              }}>
                {entry.rank}
              </span>
              <div style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: '#F5F1EE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span className="material-symbols-rounded" style={{ fontSize: 18, color: '#B8A9A4' }}>person</span>
              </div>
              <span style={{ flex: 1, fontFamily: 'Poppins, sans-serif', fontSize: 15, color: '#1A1A1A', fontWeight: entry.rank === 1 ? 700 : 400 }}>
                {entry.name}
              </span>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: entry.rank === 1 ? '#FEB300' : '#6B5E58', fontWeight: entry.rank === 1 ? 700 : 400 }}>
                {entry.score.toLocaleString('da-DK')} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
