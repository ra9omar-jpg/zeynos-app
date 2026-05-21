import TopBar from '../components/TopBar'
import { useStore } from '../store'
import { menuItems } from '../data/menu'

const LEADERBOARD = [
  { rank: 1, name: 'Yasin', score: 12450 },
  { rank: 2, name: 'Mads', score: 11200 },
  { rank: 3, name: 'Sofia', score: 9800 },
]

const LOYALTY = [
  { name: 'Bronce', min: 0, max: 9 },
  { name: 'Sølv', min: 10, max: 24 },
  { name: 'Guld', min: 25, max: 49 },
  { name: 'Kebab Kongen', min: 50, max: Infinity },
]

function getLoyaltyLevel(orders: number) {
  return LOYALTY.find(l => orders >= l.min && orders <= l.max) ?? LOYALTY[0]
}

function getLevel(orders: number): { name: string; color: string } {
  if (orders >= 25) return { name: 'Kebab King', color: '#FEB300' }
  if (orders >= 10) return { name: 'Durum Master', color: '#D32F2F' }
  return { name: 'Chili Rookie', color: '#6B5E58' }
}

function getInitials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

export default function HomePage() {
  const { user, setPage, addToCart } = useStore()
  const stamps = user?.stamps ?? 0
  const totalOrders = user?.totalOrders ?? 0
  const level = getLevel(totalOrders)
  const points = totalOrders * 89
  const pointsToNext = 500 - (points % 500)
  const featuredItem = menuItems.find(m => m.popular) ?? menuItems[0]

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '100dvh', paddingBottom: 88, fontFamily: 'Poppins, sans-serif' }}>
      <TopBar showCart />

      <div style={{ padding: '20px 20px 0' }}>

        {/* Header greeting */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
          <div style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            backgroundColor: '#D32F2F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: 700,
            fontSize: 16,
            color: '#FFFFFF',
            flexShrink: 0,
          }}>
            {getInitials(user?.name ?? 'G')}
          </div>
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: '#6B5E58' }}>Goddag,</div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: 22, color: '#1A1A1A', lineHeight: 1.2 }}>
              {user?.name ?? 'Gest'}
            </div>
          </div>
        </div>

        {/* Loyalty level progress bar */}
        {(() => {
          const orders = user?.totalOrders ?? 0
          const current = getLoyaltyLevel(orders)
          const currentIndex = LOYALTY.indexOf(current)
          const isMax = current.name === 'Kebab Kongen'
          const next = isMax ? null : LOYALTY[currentIndex + 1]
          const ordersToNext = isMax ? 0 : (next!.min - orders)
          const rangeSize = isMax ? 1 : (next!.min - current.min)
          const progress = isMax ? 100 : Math.min(100, ((orders - current.min) / rangeSize) * 100)
          return (
            <div style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5DDD9',
              borderRadius: 16,
              padding: '16px 20px',
              marginBottom: 16,
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{
                  display: 'inline-block',
                  backgroundColor: '#D32F2F',
                  color: '#FFFFFF',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 11,
                  padding: '3px 10px',
                  borderRadius: 9999,
                  letterSpacing: '0.06em',
                }}>
                  {current.name}
                </span>
                {!isMax && (
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#B8A9A4' }}>
                    {next!.name}
                  </span>
                )}
              </div>
              <div style={{ backgroundColor: '#F5F1EE', borderRadius: 9999, height: 8, overflow: 'hidden' }}>
                <div style={{
                  height: '100%',
                  borderRadius: 9999,
                  backgroundColor: '#D32F2F',
                  width: `${progress}%`,
                  transition: 'width 0.5s ease',
                }} />
              </div>
              <div style={{ marginTop: 6, fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#B8A9A4' }}>
                {isMax ? 'Max niveau nået' : `${ordersToNext} ordrer til ${next!.name}`}
              </div>
            </div>
          )
        })()}

        {/* Points card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: 24,
          marginBottom: 16,
          border: '1px solid #E5DDD9',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
        }}>
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#B8A9A4', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
              Dine point
            </div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900, fontSize: 48, color: '#1A1A1A', lineHeight: 1 }}>
              {points}
            </div>
            <div style={{
              display: 'inline-block',
              marginTop: 10,
              backgroundColor: '#D32F2F',
              color: '#FFFFFF',
              fontFamily: 'Poppins, sans-serif',
              fontSize: 10,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 9999,
              letterSpacing: '0.06em',
            }}>
              Level: {level.name}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{
              width: 52,
              height: 52,
              borderRadius: '50%',
              backgroundColor: '#FEB300',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 8,
              marginLeft: 'auto',
            }}>
              <span className="material-symbols-rounded material-fill" style={{ fontSize: 26, color: '#FFFFFF' }}>military_tech</span>
            </div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 10, color: '#B8A9A4', textAlign: 'right', lineHeight: 1.4 }}>
              Næste reward<br />
              ved {points + pointsToNext} point
            </div>
          </div>
        </div>

        {/* Stamp card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          padding: '18px 20px',
          marginBottom: 16,
          border: '1px solid #E5DDD9',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: '#1A1A1A' }}>Kebab Kortet</span>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 11, color: '#6B5E58' }}>{stamps}/10 stempler</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 5 }}>
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                style={{
                  aspectRatio: '1',
                  borderRadius: 4,
                  backgroundColor: i < stamps ? '#D32F2F' : '#F5F1EE',
                  border: i < stamps ? 'none' : '1px solid #E5DDD9',
                }}
              />
            ))}
          </div>
          {stamps >= 10 && (
            <div style={{ marginTop: 12, fontFamily: 'Poppins, sans-serif', fontSize: 12, color: '#D32F2F', textAlign: 'center', letterSpacing: '0.08em', fontWeight: 700 }}>
              GRATIS KEBAB OPTJENT
            </div>
          )}
        </div>

        {/* Featured deal */}
        <div style={{
          borderRadius: 16,
          overflow: 'hidden',
          marginBottom: 16,
          border: '1px solid #E5DDD9',
          backgroundColor: '#FFFFFF',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          {featuredItem.imageUrl && (
            <div style={{ height: 160, overflow: 'hidden', position: 'relative' }}>
              <img src={featuredItem.imageUrl} alt={featuredItem.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{
                position: 'absolute',
                top: 12,
                left: 12,
                backgroundColor: '#D32F2F',
                color: '#FFFFFF',
                fontFamily: 'Poppins, sans-serif',
                fontSize: 10,
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: 9999,
                letterSpacing: '0.08em',
              }}>
                DAGENS DEAL
              </div>
            </div>
          )}
          <div style={{ padding: '16px 18px' }}>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#1A1A1A', marginBottom: 4 }}>
              {featuredItem.name}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 20, color: '#1A1A1A' }}>
                {featuredItem.price},-
              </span>
              <button
                onClick={() => addToCart({ id: featuredItem.id, name: featuredItem.name, price: featuredItem.price, qty: 1 })}
                style={{
                  backgroundColor: '#D32F2F',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: 9999,
                  padding: '10px 22px',
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: 'pointer',
                }}
              >
                Bestil nu
              </button>
            </div>
          </div>
        </div>

        {/* Reorder strip */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '18px 20px',
          marginBottom: 16,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}>
          <div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontSize: 10, color: '#B8A9A4', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>
              Sidst bestilling
            </div>
            <div style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: '#1A1A1A' }}>
              {menuItems[0].name}
            </div>
          </div>
          <button
            onClick={() => setPage('order')}
            style={{
              backgroundColor: 'transparent',
              border: '1px solid #D32F2F',
              borderRadius: 9999,
              padding: '10px 18px',
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: 13,
              color: '#D32F2F',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Genbestil
          </button>
        </div>

        {/* Leaderboard */}
        <div style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5DDD9',
          borderRadius: 16,
          padding: '18px 20px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: '#1A1A1A' }}>Leaderboard</span>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 10, color: '#B8A9A4' }}>UGE 42</span>
          </div>
          {LEADERBOARD.map(entry => (
            <div key={entry.rank} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '10px 0',
              borderBottom: entry.rank < 3 ? '1px solid #F5F1EE' : 'none',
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
              <span style={{ flex: 1, fontFamily: 'Poppins, sans-serif', fontSize: 15, color: '#1A1A1A', fontWeight: entry.rank === 1 ? 700 : 400 }}>
                {entry.name} {entry.name.toLowerCase() === (user?.name ?? '').toLowerCase() ? '(dig)' : ''}
              </span>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: 13, color: entry.rank === 1 ? '#FEB300' : '#B8A9A4' }}>
                {entry.score.toLocaleString('da-DK')}
              </span>
            </div>
          ))}
          <button
            onClick={() => setPage('game')}
            style={{
              marginTop: 14,
              width: '100%',
              padding: '12px',
              backgroundColor: 'transparent',
              border: '1px solid #D32F2F',
              borderRadius: 9999,
              fontFamily: 'Poppins, sans-serif',
              fontWeight: 700,
              fontSize: 14,
              color: '#D32F2F',
              cursor: 'pointer',
            }}
          >
            Spil og slå rekorden
          </button>
        </div>

      </div>
    </div>
  )
}
